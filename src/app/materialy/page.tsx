import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/sections/CtaBanner";
import MaterialCover from "@/components/sections/MaterialCover";
import { accessLabel, visibleMaterials } from "@/data/materials";

export const metadata: Metadata = pageMetadata({
  title: "Materiały HR dla małych firm | businessQuest",
  description:
    "Karty pracy i narzędzia HR dla mikro i małych firm. Bezpłatne materiały wysyłamy mailem.",
  path: "/materialy",
});

export default function MaterialsPage() {
  if (visibleMaterials.length === 0) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Materiały"
        crumbs={[{ label: "Start", href: "/" }, { label: "Materiały" }]}
        title={
          <>
            Karty pracy, narzędzia i&nbsp;<span className="text-gradient">dokumenty&nbsp;HR</span>.
          </>
        }
        lead="Dla właścicieli mikro i małych firm, którzy sami zajmują się sprawami zespołu."
      />

      <section className="pb-20 lg:pb-28 bg-brand-bg">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 lg:px-8">
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {visibleMaterials.map((m) => (
              <li key={m.slug}>
                <Link href={`/materialy/${m.slug}`} className="group block h-full">
                  <article className="h-full flex flex-col rounded-[1.5rem] border border-brand-border bg-brand-card p-5 shadow-sm transition-all group-hover:border-magenta/40 group-hover:shadow-md">
                    <MaterialCover material={m} />
                    <div className="flex flex-1 flex-col px-2 pt-6 pb-2">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-magenta/10 text-magenta-deep text-[12px] font-semibold">
                          {m.kind}
                        </span>
                        <span className="text-brand-muted">{accessLabel(m)}</span>
                      </div>
                      <h2 className="mt-4 text-xl lg:text-[1.4rem] font-bold text-brand-text leading-snug group-hover:text-magenta-deep transition-colors">
                        {m.title}
                      </h2>
                      <p className="mt-3 text-brand-muted text-[15px] leading-relaxed">{m.excerpt}</p>
                    </div>
                  </article>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
