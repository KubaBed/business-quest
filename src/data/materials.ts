// Baza materiałów (/materialy). Repo jest publiczne, więc PDF-ów tu nie ma: bezpłatny wysyła
// automatyzacja MailerLite przypięta do grupy `group`, płatny sprzedaje i wysyła EasyCart.

export type Access =
  | { type: "free"; group: string }
  | { type: "paid"; price: string; checkoutUrl: string }
  | { type: "waitlist"; group: string; options?: string[] };

export interface Material {
  slug: string;
  kind: string;
  title: string;
  excerpt: string;
  /** Dla kogo, jedno zdanie. */
  audience: string;
  /** Co jest w środku. */
  inside: string[];
  /** Podgląd jednej strony (ścieżka w /public). Bez niego rysujemy kartkę z tytułem. */
  preview?: string;
  episode?: { title: string; url: string };
  access: Access;
  /** Szkic widać tylko w `next dev` albo z MATERIALY_PODGLAD=1. */
  published: boolean;
}

export const companySizes = ["do 9", "10-49", "50 lub więcej"];

const materials: Material[] = [
  {
    slug: "karta-pracy-trudna-rozmowa",
    kind: "Karta pracy",
    title: "Karta pracy do trudnej rozmowy",
    excerpt: "[opis od Ani, 1-2 zdania]",
    audience: "[dla kogo, od Ani]",
    inside: ["[co jest w karcie, punkt 1]", "[punkt 2]", "[punkt 3]"],
    access: { type: "free", group: "" },
    published: false,
  },
  {
    slug: "taryfikator-stanowiskowy",
    kind: "Narzędzie",
    title: "Taryfikator stanowiskowy",
    excerpt: "[opis od Marty, 1-2 zdania]",
    audience: "[dla kogo, od Marty]",
    inside: ["[co jest w środku, punkt 1]", "[punkt 2]", "[punkt 3]"],
    access: { type: "paid", price: "[cena]", checkoutUrl: "" },
    published: false,
  },
  {
    slug: "regulamin-antymobbingowy",
    kind: "Zestaw dokumentów",
    title: "Regulamin antymobbingowy dla małej firmy",
    excerpt: "[opis od Zuzi, 1-2 zdania]",
    audience: "[dla kogo, od Zuzi]",
    inside: ["[co jest w zestawie, punkt 1]", "[punkt 2]", "[punkt 3]"],
    access: {
      type: "waitlist",
      group: "",
      options: ["[wersja 1 z ceną]", "[wersja 2 z ceną]"],
    },
    published: false,
  },
];

const showDrafts =
  process.env.NODE_ENV !== "production" || process.env.MATERIALY_PODGLAD === "1";

export const visibleMaterials = materials.filter((m) => m.published || showDrafts);

export const getMaterial = (slug: string) => visibleMaterials.find((m) => m.slug === slug);

export function accessLabel({ access }: Material) {
  if (access.type === "free") return "bezpłatnie";
  if (access.type === "waitlist") return "w przygotowaniu";
  return access.price;
}
