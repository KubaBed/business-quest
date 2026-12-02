"use client";

import { useState } from "react";
import Link from "next/link";

const CONTACT_EMAIL = "zuzanna.wozniak@businessquest.pl";

const inputClass =
  "w-full rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-text placeholder:text-brand-muted/70 outline-none transition-colors focus:border-magenta focus:ring-2 focus:ring-magenta/15";

type Status = "idle" | "sending" | "sent" | "name" | "email" | "error";

interface Props {
  slug: string;
  mode: "free" | "waitlist";
  sizes: string[];
  options?: string[];
}

export default function MaterialForm({ slug, mode, sizes, options }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const waitlist = mode === "waitlist";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/materialy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          name: data.get("name"),
          email: data.get("email"),
          size: data.get("size"),
          option: data.get("option"),
          newsletter: data.get("newsletter") === "on",
          www: data.get("www"),
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok) setStatus("sent");
      else setStatus(json?.error === "name" || json?.error === "email" ? json.error : "error");
    } catch {
      setStatus("error");
    }
  };

  const contactLink = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-magenta-deep">
      {CONTACT_EMAIL}
    </a>
  );

  // Jeden komunikat dla wszystkich: inny dla wypisanych zdradzałby, kto był na liście.
  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-[1.75rem] border border-magenta/20 bg-magenta/[0.04] p-7 lg:p-9"
      >
        <p className="text-2xl font-bold text-brand-text">
          {waitlist ? "Mamy Twoje zgłoszenie." : "Sprawdź skrzynkę."}
        </p>
        <p className="mt-3 text-brand-body leading-relaxed">
          {waitlist
            ? "Napiszemy, gdy materiał będzie gotowy."
            : "Link do materiału przyjdzie na podany adres."}{" "}
          Jeśli ten adres był kiedyś wypisany z naszych wiadomości, najpierw przyjdzie mail
          z&nbsp;prośbą o&nbsp;potwierdzenie.
        </p>
        {!waitlist && (
          <p className="mt-3 text-brand-body leading-relaxed">
            Jeśli nie widzisz maila, zajrzyj do folderu ze spamem albo ofertami. Gdy i&nbsp;tam
            go nie ma, napisz do nas: {contactLink}.
          </p>
        )}
      </div>
    );
  }

  const hint: Partial<Record<Status, React.ReactNode>> = {
    name: "Wpisz samo imię, bez cyfr i znaków specjalnych.",
    email: "Sprawdź adres e-mail i spróbuj jeszcze raz.",
    error: (
      <>
        Nie udało się wysłać formularza. Spróbuj za chwilę albo napisz na {contactLink}.
      </>
    ),
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-brand-border bg-brand-card p-7 lg:p-9 shadow-sm"
    >
      <h2 className="text-2xl font-bold text-brand-text">
        {waitlist ? "Zapisz się na listę zainteresowanych" : "Wyślemy Ci link do materiału"}
      </h2>
      <p className="mt-2 text-brand-body text-[15px] leading-relaxed">
        {waitlist
          ? "Ten materiał jest jeszcze w przygotowaniu. Zapis nic nie kosztuje i do niczego Cię nie zobowiązuje."
          : "Wystarczy imię i adres e-mail."}
      </p>

      <input
        type="text"
        name="www"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />

      <div className="mt-6 space-y-5">
        <label htmlFor="material-name" className="block">
          <span className="block text-sm font-semibold text-brand-text mb-2.5">Imię</span>
          <input
            id="material-name"
            name="name"
            required
            maxLength={50}
            autoComplete="given-name"
            aria-invalid={status === "name"}
            className={inputClass}
          />
        </label>
        <label htmlFor="material-email" className="block">
          <span className="block text-sm font-semibold text-brand-text mb-2.5">E-mail</span>
          <input
            id="material-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            aria-invalid={status === "email"}
            className={inputClass}
          />
        </label>

        {waitlist && <Radios name="size" legend="Ilu pracowników ma firma?" values={sizes} />}
        {waitlist && options && (
          <Radios name="option" legend="Która wersja Cię interesuje?" values={options} />
        )}

        <label className="flex items-start gap-3 text-brand-body text-[14px] leading-relaxed">
          <input type="checkbox" name="newsletter" className="mt-1 h-4 w-4 flex-shrink-0 accent-magenta" />
          <span>
            Chcę też dostawać newsletter businessQuest o HR w mikro i małych firmach. Zgodę
            mogę wycofać w każdej chwili.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 w-full inline-flex items-center justify-center bg-magenta text-white rounded-full px-7 py-3.5 font-semibold text-[15px] transition-all hover:shadow-lg hover:shadow-magenta/25 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none"
      >
        {status === "sending" ? "Wysyłamy…" : waitlist ? "Zapisz mnie" : "Wyślij mi link"}
      </button>

      <p aria-live="polite" className="mt-3 text-brand-text text-[14px] leading-snug empty:hidden">
        {hint[status]}
      </p>

      <p className="mt-5 text-brand-muted text-xs leading-relaxed">
        Administratorem danych jest Business Quest sp. z o.o. Używamy ich, żeby{" "}
        {waitlist
          ? "dać Ci znać, gdy materiał będzie gotowy, i lepiej go przygotować"
          : "wysłać Ci materiał"}
        . Jeśli zaznaczysz pole wyżej, wyślemy Ci też newsletter. Szczegóły w{" "}
        <Link href="/polityka-prywatnosci" className="underline hover:text-magenta-deep">
          polityce prywatności
        </Link>
        .
      </p>
    </form>
  );
}

function Radios({ name, legend, values }: { name: string; legend: string; values: string[] }) {
  return (
    <fieldset>
      <legend className="block text-sm font-semibold text-brand-text mb-2.5">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {values.map((v) => (
          <label key={v} className="cursor-pointer">
            <input type="radio" name={name} value={v} required className="peer sr-only" />
            <span className="block px-4 py-2 rounded-full text-[13px] font-semibold border border-brand-border bg-white text-brand-muted transition-colors hover:border-magenta peer-checked:bg-magenta peer-checked:text-white peer-checked:border-magenta peer-focus-visible:ring-2 peer-focus-visible:ring-magenta/40">
              {v}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
