import type { MetadataRoute } from "next";
import { TEMPLATE_IDS } from "@/lib/cv";
import { JOB_EXAMPLES } from "@/lib/examples";
import { GUIDES } from "@/lib/guides";
import { JOB_PACKS } from "@/lib/job-packs";
import { URL_LOCALES, getLocaleSitemapPaths, hreflangLanguages, localizedPath } from "@/lib/locale-routes";
import { COVER_JOB_SLUGS } from "@/lib/cover-letter-jobs";
import { ATS_JOB_SLUGS } from "@/lib/ats-jobs";

const BASE = "https://quickcv.cv";
const LAST_MODIFIED = new Date("2027-01-02T00:00:00.000Z");
const alt = (path: string) => ({ alternates: { languages: hreflangLanguages(path) } });

export default function sitemap(): MetadataRoute.Sitemap {
  const localeEntries = URL_LOCALES.flatMap((locale) =>
    getLocaleSitemapPaths().map((path) => ({
      url: `${BASE}${localizedPath(path, locale)}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: path === "/" || path === "/templates" || path === "/examples" || path === "/guides" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 0.9 : 0.6,
      ...alt(path),
    })),
  );
  const en = (path: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number) => ({
    url: `${BASE}${path === "/" ? "/" : path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
    ...alt(path),
  });
  return [
    en("/", "weekly", 1),
    en("/builder", "weekly", 0.95),
    en("/templates", "weekly", 0.9),
    en("/govt-cv-format-bangladesh", "monthly", 0.8),
    ...TEMPLATE_IDS.map((id) => en(`/templates/${id}`, "monthly", 0.8)),
    en("/examples", "weekly", 0.85),
    ...JOB_EXAMPLES.map((e) => en(`/examples/${e.slug}`, "monthly", 0.75)),
    ...JOB_PACKS.map((p) => en(`/${p.slug}`, "monthly", 0.8)),
    en("/guides", "weekly", 0.85),
    ...GUIDES.map((g) => en(`/guides/${g.slug}`, "monthly", 0.7)),
    en("/biodata", "monthly", 0.85),
    en("/result-admit-card", "weekly", 0.85),
    en("/circulars", "weekly", 0.85),
    en("/cv-score-checker", "monthly", 0.85),
    en("/cover-letter-examples", "monthly", 0.8),
    en("/ats", "monthly", 0.85),
    en("/photo-resizer", "monthly", 0.85),
    en("/cover-letter", "monthly", 0.85),
    en("/salary-calculator", "monthly", 0.85),
    en("/resignation-letter", "monthly", 0.85),
    en("/reference-letter", "monthly", 0.8),
    { url: `${BASE}/europass-cv`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.75 },
    ...COVER_JOB_SLUGS.map((slug) => ({ url: `${BASE}/${slug}`, lastModified: LAST_MODIFIED, changeFrequency: "monthly" as const, priority: 0.75 })),
    ...ATS_JOB_SLUGS.map((slug) => ({ url: `${BASE}/${slug}`, lastModified: LAST_MODIFIED, changeFrequency: "monthly" as const, priority: 0.75 })),
    en("/pricing", "monthly", 0.7),
    en("/privacy", "yearly", 0.3),
    en("/terms", "yearly", 0.3),
    en("/contact", "yearly", 0.4),
    { url: `${BASE}/pt/concurso`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/es/oposiciones`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/fr/concours`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    ...localeEntries,
  ];
}
