import type { Metadata } from "next";
import { TEMPLATE_IDS, isTemplateId } from "./cv.ts";
import { JOB_EXAMPLES, getJobExample } from "./examples.ts";
import { GUIDES, getGuide } from "./guides.ts";
import { JOB_PACKS, getJobPack } from "./job-packs.ts";
import {
  ATS_PAGE_STRINGS,
  BUILDER_STRINGS,
  CONTACT_PAGE_STRINGS,
  COVER_LETTER_STRINGS,
  EXAMPLES_INDEX_STRINGS,
  GUIDE_CARD_STRINGS,
  GUIDES_INDEX_STRINGS,
  JOB_PACK_STRINGS,
  LEGAL_STRINGS,
  PHOTO_RESIZER_STRINGS,
  PRICING_STRINGS,
  TEMPLATE_PAGE_STRINGS,
  type UiLang,
} from "./i18n.ts";

export {
  URL_LOCALES,
  ALL_LOCALES,
  BASE_URL,
  isUrlLocale,
  isLocale,
  stripLocale,
  localizedPath,
  hreflangLanguages,
} from "./locale-path.ts";
export type { UrlLocale, Locale } from "./locale-path.ts";
import { URL_LOCALES, BASE_URL, localizedPath, hreflangLanguages } from "./locale-path.ts";
import type { UrlLocale } from "./locale-path.ts";

export type LocaleRoute =
  | { kind: "home" }
  | { kind: "templates" }
  | { kind: "template"; template: string }
  | { kind: "examples" }
  | { kind: "example"; job: string }
  | { kind: "guides" }
  | { kind: "guide"; slug: string }
  | { kind: "job"; slug: string }
  | { kind: "builder" }
  | { kind: "cover-letter" }
  | { kind: "photo-resizer" }
  | { kind: "ats" }
  | { kind: "cv-score-checker" }
  | { kind: "cover-letter-examples" }
  | { kind: "pricing" }
  | { kind: "contact" }
  | { kind: "privacy" }
  | { kind: "terms" }
  | { kind: "govt" }
  | { kind: "login" }
  | { kind: "dashboard" }
  | { kind: "biodata" }
  | { kind: "circulars" }
  | { kind: "result-admit-card" };

const JOB_PACK_SLUGS = new Set(JOB_PACKS.map((p) => p.slug));

export function resolveLocaleRoute(segments?: string[]): LocaleRoute | null {
  const s = segments ?? [];
  if (s.length === 0) return { kind: "home" };
  if (s.length === 1) {
    const key = s[0];
    if (key === "templates") return { kind: "templates" };
    if (key === "examples") return { kind: "examples" };
    if (key === "guides") return { kind: "guides" };
    if (key === "builder") return { kind: "builder" };
    if (key === "cover-letter") return { kind: "cover-letter" };
    if (key === "photo-resizer") return { kind: "photo-resizer" };
    if (key === "ats") return { kind: "ats" };
    if (key === "cv-score-checker") return { kind: "cv-score-checker" };
    if (key === "cover-letter-examples") return { kind: "cover-letter-examples" };
    if (key === "pricing") return { kind: "pricing" };
    if (key === "contact") return { kind: "contact" };
    if (key === "privacy") return { kind: "privacy" };
    if (key === "terms") return { kind: "terms" };
    if (key === "govt-cv-format-bangladesh") return { kind: "govt" };
    if (key === "login") return { kind: "login" };
    if (key === "dashboard") return { kind: "dashboard" };
    if (key === "biodata") return { kind: "biodata" };
    if (key === "circulars") return { kind: "circulars" };
    if (key === "result-admit-card") return { kind: "result-admit-card" };
    if (JOB_PACK_SLUGS.has(key)) return { kind: "job", slug: key };
    return null;
  }
  if (s.length === 2) {
    const [prefix, value] = s;
    if (prefix === "templates" && isTemplateId(value)) return { kind: "template", template: value };
    if (prefix === "examples" && JOB_EXAMPLES.some((e) => e.slug === value)) return { kind: "example", job: value };
    if (prefix === "guides" && getGuide(value)) return { kind: "guide", slug: value };
  }
  return null;
}

export function localePathFromSegments(segments?: string[]): string {
  const s = segments ?? [];
  return s.length ? `/${s.join("/")}` : "/";
}

const HOME_SEO: Record<UiLang, { title: string; description: string }> = {
  en: {
    title: "Free CV Maker Online — No Signup, PDF Download | QuickCV.cv",
    description: "Create a professional CV for free with no signup. Choose a template, edit your resume, and download a clean PDF with no watermark in minutes.",
  },
  pt: {
    title: "Criador de CV Grátis Online — Sem Registo, PDF | QuickCV.cv",
    description: "Crie um CV profissional grátis sem registo. Escolha um modelo, edite o seu currículo e descarregue um PDF limpo sem marca de água em minutos.",
  },
  es: {
    title: "Creador de CV Gratis Online — Sin Registro, PDF | QuickCV.cv",
    description: "Crea un CV profesional gratis sin registro. Elige una plantilla, edita tu currículum y descarga un PDF limpio sin marca de agua en minutos.",
  },
  fr: {
    title: "Créateur de CV Gratuit en Ligne — Sans Inscription, PDF | QuickCV.cv",
    description: "Créez un CV professionnel gratuitement sans inscription. Choisissez un modèle, modifiez votre CV et téléchargez un PDF propre sans filigrane en quelques minutes.",
  },
  bn: {
    title: "ফ্রি সিভি মেকার — বাংলা সিভি বানানো ও PDF ডাউনলোড | QuickCV",
    description: "অনলাইনে ফ্রি সিভি বানানো — বাংলা ও ইংরেজি সিভি, সরকারি চাকরি ও ব্যাংক জব ফরম্যাট, সাইনআপ ছাড়াই ওয়াটারমার্ক ছাড়া PDF ডাউনলোড। বাংলাদেশের চাকরিপ্রার্থীদের জন্য।",
  },
};

const GOVT_SEO: Partial<Record<UiLang, { title: string; description: string }>> = {
  bn: {
    title: "বাংলাদেশ সরকারি CV ফরম্যাট (PDF) — ফ্রি বিডি CV মেকার | QuickCV",
    description: "বাংলাদেশের সরকারি ও ব্যাংক চাকরির CV ফরম্যাট। ব্যক্তিগত তথ্য, শিক্ষার ছক, ঘোষণাপত্র ও রেফারেন্স দিয়ে ইংরেজি বা বাংলায় পরিচ্ছন্ন A4 PDF ডাউনলোড করুন।",
  },
};

function getLocalePageMeta(locale: UiLang, route: LocaleRoute): { title: string; description: string; noindex?: boolean } | null {
  switch (route.kind) {
    case "home":
      return HOME_SEO[locale];
    case "templates":
      return {
        title: `${TEMPLATE_PAGE_STRINGS[locale].title} | QuickCV.cv`,
        description: TEMPLATE_PAGE_STRINGS[locale].intro,
      };
    case "template": {
      const tpl = TEMPLATE_PAGE_STRINGS[locale].templates[route.template as keyof (typeof TEMPLATE_PAGE_STRINGS)["en"]["templates"]];
      return { title: `${tpl.name} CV — QuickCV.cv`, description: tpl.description };
    }
    case "examples":
      return {
        title: `${EXAMPLES_INDEX_STRINGS[locale].title} | QuickCV.cv`,
        description: EXAMPLES_INDEX_STRINGS[locale].intro,
      };
    case "example": {
      const ex = getJobExample(route.job, locale);
      return ex ? { title: `${ex.heading} — QuickCV.cv`, description: ex.description } : null;
    }
    case "guides":
      return {
        title: `${GUIDES_INDEX_STRINGS[locale].title} | QuickCV.cv`,
        description: GUIDES_INDEX_STRINGS[locale].intro,
      };
    case "guide": {
      const card = GUIDE_CARD_STRINGS[locale][route.slug as keyof (typeof GUIDE_CARD_STRINGS)["en"]];
      return card ? { title: `${card.title} | QuickCV.cv`, description: card.description } : null;
    }
    case "job": {
      const pack = getJobPack(route.slug);
      if (!pack) return null;
      if (locale === "bn") return { title: pack.bn.seoTitle, description: pack.bn.seoDescription };
      if (locale === "en") return { title: pack.en.seoTitle, description: pack.en.seoDescription };
      return {
        title: `${JOB_PACK_STRINGS[locale].jobs[route.slug as keyof (typeof JOB_PACK_STRINGS)["en"]["jobs"]]} — QuickCV.cv`,
        description: pack.en.seoDescription,
      };
    }
    case "builder":
      return {
        title: `${BUILDER_STRINGS[locale].builderTitle} | QuickCV.cv`,
        description: HOME_SEO[locale].description,
      };
    case "cover-letter":
      return {
        title: `${COVER_LETTER_STRINGS[locale].title} | QuickCV.cv`,
        description: COVER_LETTER_STRINGS[locale].intro,
      };
    case "photo-resizer":
      return {
        title: `${PHOTO_RESIZER_STRINGS[locale].title} | QuickCV.cv`,
        description: PHOTO_RESIZER_STRINGS[locale].intro,
      };
    case "ats":
      return {
        title: `${ATS_PAGE_STRINGS[locale].title} | QuickCV.cv`,
        description: ATS_PAGE_STRINGS[locale].intro,
      };
    case "cv-score-checker":
      return { title: "Free CV Score Checker | QuickCV.cv", description: ATS_PAGE_STRINGS[locale].intro };
    case "cover-letter-examples":
      return { title: "Cover Letter Examples Bangladesh | QuickCV.cv", description: COVER_LETTER_STRINGS[locale].intro };
    case "pricing":
      return {
        title: `${PRICING_STRINGS[locale].title} | QuickCV.cv`,
        description: PRICING_STRINGS[locale].intro,
      };
    case "contact":
      return {
        title: `${CONTACT_PAGE_STRINGS[locale].title} | QuickCV.cv`,
        description: CONTACT_PAGE_STRINGS[locale].intro,
      };
    case "privacy":
      return {
        title: `${LEGAL_STRINGS[locale].privacyTitle} | QuickCV.cv`,
        description: LEGAL_STRINGS[locale].privacyParas[0],
      };
    case "terms":
      return {
        title: `${LEGAL_STRINGS[locale].termsTitle} | QuickCV.cv`,
        description: LEGAL_STRINGS[locale].termsParas[0],
      };
    case "govt": {
      const seo = GOVT_SEO[locale] ?? {
        title: "Bangladesh Govt CV Format (PDF) — Free BD Job CV Maker | QuickCV",
        description: "Free Bangladesh government and bank CV format. Fill personal details, education table, declaration and references, then download a clean A4 PDF in English or Bangla.",
      };
      return seo;
    }
    case "login":
      return { title: "QuickCV.cv", description: "QuickCV.cv", noindex: true };
    case "dashboard":
      return { title: "QuickCV.cv", description: "QuickCV.cv", noindex: true };
    case "biodata":
      return locale === "bn"
        ? {
            title: "বিয়ের বায়োডাটা ফরমেট — ফ্রি বায়োডাটা মেকার | QuickCV",
            description: "বাংলা ও ইংরেজিতে বিয়ের বায়োডাটা ফরমেট তৈরি করুন ফ্রি, PDF ডাউনলোড করুন।",
          }
        : {
            title: "Marriage Biodata Maker — Free Biodata Format | QuickCV",
            description: "Create a marriage biodata in Bangla or English for free and download a clean PDF.",
          };
    case "circulars":
      return locale === "bn"
        ? {
            title: "Govt Job Circular 2027 — সরকারি চাকরির সার্কুলার | QuickCV",
            description: "সরকারি চাকরি, BCS ও ব্যাংক জব সার্কুলার ২০২৭ — আবেদনের শেষ তারিখ ও লিংকসহ।",
          }
        : {
            title: "Govt Job Circular 2027 Bangladesh — BCS & Bank Jobs | QuickCV",
            description: "Latest Bangladesh government, BCS and bank job circulars with deadlines and apply links.",
          };
    case "result-admit-card":
      return locale === "bn"
        ? {
            title: "Admit Card Download & Result Check BD | QuickCV",
            description: "বাংলাদেশের সরকারি চাকরির অ্যাডমিট কার্ড ডাউনলোড ও রেজাল্ট চেকের অফিসিয়াল লিংক।",
          }
        : {
            title: "Admit Card Download & Result Check BD | QuickCV",
            description: "Official links to download admit cards and check results for Bangladesh government jobs.",
          };
  }
}

export function buildLocaleMetadata(locale: UrlLocale, segments?: string[]): Metadata {
  const route = resolveLocaleRoute(segments);
  if (!route) return {};
  const meta = getLocalePageMeta(locale, route);
  if (!meta) return {};
  const path = localePathFromSegments(segments);
  const canonical = `${BASE_URL}${localizedPath(path, locale)}`;
  return {
    title: meta.title,
    description: meta.description,
    ...(meta.noindex ? { robots: { index: false, follow: false, noarchive: true } } : {}),
    alternates: {
      canonical,
      languages: hreflangLanguages(path),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/opengraph-image"],
    },
  };
}

export function getLocaleSitemapPaths(): string[] {
  const paths: string[] = [
    "/",
    "/templates",
    ...TEMPLATE_IDS.map((id) => `/templates/${id}`),
    "/examples",
    ...JOB_EXAMPLES.map((e) => `/examples/${e.slug}`),
    "/guides",
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    ...JOB_PACKS.map((p) => `/${p.slug}`),
    "/ats",
    "/cv-score-checker",
    "/cover-letter-examples",
    "/photo-resizer",
    "/cover-letter",
    "/pricing",
    "/govt-cv-format-bangladesh",
    "/biodata",
    "/circulars",
    "/result-admit-card",
    "/privacy",
    "/terms",
    "/contact",
  ];
  return paths;
}

export function getLocaleStaticPaths(): string[][] {
  return [
    ...getLocaleSitemapPaths().map((p) => (p === "/" ? [] : p.slice(1).split("/"))),
    ["builder"],
    ["login"],
    ["dashboard"],
  ];
}

export function getLocaleStaticParams() {
  return URL_LOCALES.flatMap((locale) =>
    getLocaleStaticPaths().map((segments) => (segments.length ? { locale, slug: segments } : { locale })),
  );
}
