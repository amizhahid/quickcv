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
