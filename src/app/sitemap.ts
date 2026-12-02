import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { caseStudies } from "@/data/caseStudies";
import { visibleMaterials } from "@/data/materials";

// /hero2 celowo pominięte (wariant testowy strony głównej, noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/o-nas",
    "/case-study",
    "/blog",
    "/kontakt",
    "/polityka-prywatnosci",
  ];

  return [
    ...staticPaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...(visibleMaterials.length > 0 ? [{ url: `${SITE_URL}/materialy` }] : []),
    ...visibleMaterials.map((m) => ({ url: `${SITE_URL}/materialy/${m.slug}` })),
    ...services.map((s) => ({ url: `${SITE_URL}/uslugi/${s.slug}` })),
    ...caseStudies.map((c) => ({ url: `${SITE_URL}/case-study/${c.slug}` })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.date,
    })),
  ];
}
