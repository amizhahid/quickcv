import type { MetadataRoute } from "next";
import { TEMPLATE_IDS } from "@/lib/cv";
import { JOB_EXAMPLES } from "@/lib/examples";
import { GUIDES } from "@/lib/guides";
import { JOB_PACKS } from "@/lib/job-packs";
import { URL_LOCALES, getLocaleSitemapPaths, hreflangLanguages, localizedPath } from "@/lib/locale-routes";

const BASE = "https://quickcv.cv";
const LAST_MODIFIED = new Date("2027-01-02T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const localeEntries = URL_LOCALES.flatMap((locale) =>
    getLocaleSitemapPaths().map((path) => ({
      url: `${BASE}${localizedPath(path, locale)}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: path === "/" || path === "/templates" || path === "/examples" || path === "/guides" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 0.9 : 0.6,
      alternates: { languages: hreflangLanguages(path) },
    })),
  );
  return [
    { url: `${BASE}/`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/builder`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.95, alternates: { languages: hreflangLanguages("/builder") } },
    { url: `${BASE}/templates`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/govt-cv-format-bangladesh`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    ...TEMPLATE_IDS.map((id) => ({
      url: `${BASE}/templates/${id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/examples`, lastModified: LAST_MODIFIED, changeFrequency: "weekly" as const, priority: 0.85 },
    ...JOB_EXAMPLES.map((e) => ({
      url: `${BASE}/examples/${e.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...JOB_PACKS.map((p) => ({
      url: `${BASE}/${p.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/guides`, lastModified: LAST_MODIFIED, changeFrequency: "weekly" as const, priority: 0.85 },
    ...GUIDES.map((g) => ({
      url: `${BASE}/guides/${g.slug}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/biodata`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/result-admit-card`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/circulars`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/cv-score-checker`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/cover-letter-examples`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ats`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/photo-resizer`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/cover-letter`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/pricing`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/terms`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/contact`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    ...localeEntries,
  ];
}
