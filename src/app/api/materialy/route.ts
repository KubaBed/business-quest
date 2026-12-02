// Zapis po materiał: MailerLite, grupa materiału (data/materials.ts), a grupa newslettera tylko po zaznaczeniu osobnego pola.
// Plik wysyła automatyzacja MailerLite przypięta do grupy. Wzorzec: zapis na webinar z mmlc-www.

import { companySizes, getMaterial } from "@/data/materials";

const API = "https://connect.mailerlite.com/api/subscribers";
const validName = /^\p{L}[\p{L} '\-]{0,49}$/u;
const validEmail = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>".]{2,}$/;

const reject = (error: string, status: number) => Response.json({ error }, { status });
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 4000) return reject("data", 413);
  let d: Record<string, unknown>;
  try {
    d = JSON.parse(raw);
  } catch {
    return reject("data", 400);
  }
  if (!d || typeof d !== "object") return reject("data", 400);
  // Pole-pułapka: bot dostaje udawany sukces.
  if (d.www) return Response.json({ ok: true });

  const material = getMaterial(text(d.slug));
  if (!material || material.access.type === "paid") return reject("closed", 410);
  const { access } = material;

  const key = process.env.MAILERLITE_API_KEY;
  const newsletter = process.env.MAILERLITE_NEWSLETTER_GROUP_ID;
  if (!key || !newsletter || !access.group) return reject("disabled", 503);

  const name = text(d.name);
  const email = text(d.email);
  if (!validName.test(name)) return reject("name", 400);
  if (!validEmail.test(email) || email.length > 200) return reject("email", 400);

  const fields: Record<string, string> = { name };
  if (access.type === "waitlist") {
    const size = text(d.size);
    const option = text(d.option);
    if (!companySizes.includes(size)) return reject("data", 400);
    if (access.options && !access.options.includes(option)) return reject("data", 400);
    // Pola własne w MailerLite: wielkosc_firmy, wersja_zestawu.
    fields.wielkosc_firmy = size;
    if (option) fields.wersja_zestawu = option;
  }

  const save = (status: "active" | "unconfirmed") =>
    fetch(API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email,
        fields,
        groups: d.newsletter === true ? [access.group, newsletter] : [access.group],
        status,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

  try {
    // "active": bez tego konto z podwójnym potwierdzeniem wysyła najpierw mail o zapisie na newsletter (MMLC, 18.11).
    let res = await save("active");
    if (res.status === 422) return reject("email", 400);
    if (res.ok && (await res.clone().json()).data?.status === "unsubscribed") {
      // Wypisanej osoby nie aktywujemy bez jej potwierdzenia z maila.
      res = await save("unconfirmed");
    }
    if (!res.ok) {
      console.error("materialy: MailerLite odrzucił zapis", res.status);
      return reject("send", 502);
    }
    // Ta sama odpowiedź dla wypisanych i nowych, żeby nie zdradzać, kto był na liście.
    return Response.json({ ok: true });
  } catch (e) {
    console.error("materialy: brak połączenia z MailerLite", e instanceof Error ? e.name : "");
    return reject("send", 502);
  }
}
