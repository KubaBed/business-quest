import Link from "next/link";
import type { Service } from "@/data/services";

/** Karty usług pod wpisem i case study. Teksty wyłącznie z services.ts. */
export default function RelatedServices({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  return (
    <div className="mt-12 space-y-4">
      {services.map((s) => (
        <Link
          key={s.slug}
          href={`/uslugi/${s.slug}`}
          className="group block rounded-[1.5rem] border border-magenta/20 bg-magenta/[0.04] p-7 transition-all hover:border-magenta/40 hover:shadow-md"
        >
          <p className="text-xl font-bold text-brand-text leading-snug group-hover:text-magenta-deep transition-colors">
            {s.name}
          </p>
          <p className="mt-2 text-brand-body text-[15px] leading-relaxed">
            {s.tagline}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-magenta-deep font-semibold text-[15px] group-hover:gap-3 transition-all">
            Zobacz usługę
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      ))}
    </div>
  );
}
