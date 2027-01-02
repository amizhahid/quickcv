export const URL_LOCALES = ["bn", "pt", "es", "fr"] as const;
export type UrlLocale = (typeof URL_LOCALES)[number];
export const ALL_LOCALES = ["en", ...URL_LOCALES] as const;
export type Locale = (typeof ALL_LOCALES)[number];

export const BASE_URL = "https://quickcv.cv";

export function isUrlLocale(value: unknown): value is UrlLocale {
  return typeof value === "string" && (URL_LOCALES as readonly string[]).includes(value);
}

export function isLocale(value: unknown): value is Locale {
  return value === "en" || isUrlLocale(value);
}

export function stripLocale(pathname: string): { locale: UrlLocale | null; path: string } {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const match = path.match(/^\/(bn|pt|es|fr)(?:\/|$)/);
  if (!match) return { locale: null, path: path || "/" };
  const locale = match[1] as UrlLocale;
  const rest = path.slice(match[0].length);
  return { locale, path: rest ? `/${rest.replace(/^\/+/, "")}` : "/" };
}

export function localizedPath(path: string, locale: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

// Routes that exist under /bn, /pt, /es, /fr (keep in sync with
// resolveLocaleRoute in lib/locale-routes.ts). Anything else (admin,
// share links /c /s, unknown paths) must never get a locale prefix —
// /bn/biodata used to 404 because biodata/circulars/result had no
// localized route; they do now, and the switcher guards the rest.
const LOCALIZABLE_SEGMENTS = new Set([
  "templates", "examples", "guides", "builder", "cover-letter",
  "photo-resizer", "ats", "cv-score-checker", "cover-letter-examples",
  "pricing", "contact", "privacy", "terms", "govt-cv-format-bangladesh",
  "login", "dashboard", "biodata", "circulars", "result-admit-card",
  // job-pack slugs (lib/job-packs.ts)
  "bank-job-cv", "bcs-cv", "primary-teacher-cv", "nurse-cv",
  "garments-cv", "sales-cv", "accounts-cv", "engineer-cv",
  "fresher-cv", "student-cv", "govt-job-cv", "driver-cv", "data-entry-cv",
  "ngo-cv", "pharma-rep-cv", "hr-cv", "graphic-designer-cv",
  "digital-marketer-cv", "electrician-cv", "call-center-cv", "admin-cv",
]);

export function isLocalizablePath(path: string): boolean {
  const { path: base } = stripLocale(path.split(/[?#]/)[0] || "/");
  if (base === "/") return true;
  const seg = base.split("/").filter(Boolean);
  if (seg.length === 1) return LOCALIZABLE_SEGMENTS.has(seg[0]);
  if (seg.length === 2) return ["templates", "examples", "guides"].includes(seg[0]);
  return false;
}

export function hreflangLanguages(path: string): Record<string, string> {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {
    en: `${BASE_URL}${clean}`,
    "x-default": `${BASE_URL}${clean}`,
  };
  for (const locale of URL_LOCALES) {
    languages[locale] = `${BASE_URL}${localizedPath(clean, locale)}`;
  }
  return languages;
}
