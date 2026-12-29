import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/centers";
import { SITE_CLOSED } from "@/lib/sunset";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  // Vacío tras el cierre: `getAllSlugs()` cuelga de `getPublicCenters()`.
  const slugs = await getAllSlugs();
  const now = new Date();

  // Tras el cierre quedan la despedida y la metodología. Dejar `/registrar` en el
  // sitemap invitaría a los buscadores a seguir mandando gente a un formulario
  // que ya no recibe nada.
  if (SITE_CLOSED) {
    return [
      { url: base, lastModified: now, changeFrequency: "yearly", priority: 1 },
      { url: `${base}/metodologia`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    ];
  }

  return [
    { url: base, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${base}/metodologia`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/registrar`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...slugs.map((slug) => ({
      url: `${base}/centros/${slug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
