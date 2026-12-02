import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/seo/JsonLd";
import PageHeader from "@/components/layout/PageHeader";
import MaterialCover from "@/components/sections/MaterialCover";
import MaterialForm from "@/components/sections/MaterialForm";
import { accessLabel, companySizes, getMaterial, visibleMaterials } from "@/data/materials";

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleMaterials.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const m = getMaterial((await params).slug);
  if (!m) return {};
  return pageMetadata({
    title: `${m.title} | businessQuest`,
    description: m.excerpt,
    path: `/materialy/${m.slug}`,
  });
}

export default async function MaterialPage({ params }: Params) {
  const m = getMaterial((await params).slug);
  if (!m) notFound();
  const { access } = m;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Start", path: "/" },
          { name: "Materiały", path: "/materialy" },
          { name: m.title, path: `/materialy/${m.slug}` },
        ])}
      />
      <PageHeader
        eyebrow={m.kind}
        crumbs={[
          { label: "Start", href: "/" },
          { label: "Materiały", href: "/materialy" },
          { label: m.title },
        ]}
        title={m.title}
        lead={m.excerpt}
      />

      <section className="pb-20 lg:pb-28 bg-brand-bg">
        <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
            <div className="order-2 lg:order-1">
              <MaterialCover material={m} />

              <h2 className="mt-10 text-2xl font-bold text-brand-text">
                {access.type === "waitlist" ? "Co będzie w środku" : "Co jest w środku"}
              </h2>
              <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-magenta text-brand-body text-lg leading-relaxed">
                {m.inside.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>

              <h2 className="mt-10 text-2xl font-bold text-brand-text">Dla kogo</h2>
              <p className="mt-4 text-brand-body text-lg leading-relaxed">{m.audience}</p>

              {m.episode && (
                <p className="mt-10 text-brand-body text-lg">
                  Materiał do odcinka:{" "}
                  <a
                    href={m.episode.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-magenta-deep underline"
                  >
                    {m.episode.title}
                  </a>
                </p>
              )}
            </div>

            <div className="order-1 lg:order-2 lg:sticky lg:top-28">
              {access.type === "paid" ? (
                <div className="rounded-[1.75rem] border border-brand-border bg-brand-card p-7 lg:p-9 shadow-sm">
                  <p className="text-3xl font-extrabold text-brand-text">{accessLabel(m)}</p>
                  <p className="mt-2 text-brand-body text-[15px] leading-relaxed">
                    Po płatności plik przyjdzie mailem.
                  </p>
                  <a
                    href={access.checkoutUrl || undefined}
                    aria-disabled={!access.checkoutUrl}
                    className="mt-7 w-full inline-flex items-center justify-center bg-magenta text-white rounded-full px-7 py-3.5 font-semibold text-[15px] transition-all hover:shadow-lg hover:shadow-magenta/25 active:scale-[0.98] aria-disabled:opacity-60"
                  >
                    Kup materiał
                  </a>
                </div>
              ) : (
                <MaterialForm
                  slug={m.slug}
                  mode={access.type}
                  sizes={companySizes}
                  options={access.type === "waitlist" ? access.options : undefined}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
