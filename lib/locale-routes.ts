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
import { CALC_STRINGS } from "./calculator.ts";
import { LINKEDIN_STRINGS } from "./linkedin.ts";
import { EMAIL_STRINGS } from "./email-templates.ts";
import { LETTER_STRINGS } from "./letters.ts";
import { LOCAL_HUBS } from "./local-hubs.ts";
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
  | { kind: "salary-calculator" }
  | { kind: "linkedin" }
  | { kind: "email-templates" }
  | { kind: "resignation-letter" }
  | { kind: "reference-letter" }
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
  | { kind: "result-admit-card" }
  | { kind: "concurso" }
  | { kind: "oposiciones" }
  | { kind: "concours" };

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
    if (key === "salary-calculator") return { kind: "salary-calculator" };
    if (key === "linkedin-summary-generator") return { kind: "linkedin" };
    if (key === "email-templates") return { kind: "email-templates" };
    if (key === "resignation-letter") return { kind: "resignation-letter" };
    if (key === "reference-letter") return { kind: "reference-letter" };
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
    if (key === "concurso") return { kind: "concurso" };
    if (key === "oposiciones") return { kind: "oposiciones" };
    if (key === "concours") return { kind: "concours" };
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


// Guides added after GUIDE_CARD_STRINGS (BD guides + salary guides) have no
// card entry in some locales, which left those pages with NO title,
// description or canonical. Explicit localized SEO for them (all 5 langs).
const GUIDE_SEO: Record<string, Partial<Record<UiLang, { title: string; description: string }>>> = {
  "cv-photo-rules-bd": {
    bn: { title: "বাংলাদেশে সিভির ছবির নিয়ম (সরকারি ও বেসরকারি চাকরি)", description: "বাংলাদেশের সিভিতে কখন ছবি দেবেন, ছবির সাইজ ও পোশাক কেমন হবে এবং কোন ভুলগুলো সরকারি ও বেসরকারি চাকরির আবেদনে ক্ষতি করে।" },
    pt: { title: "Regras da Foto no CV no Bangladesh (Empregos Públicos e Privados)", description: "Quando adicionar uma foto a um CV no Bangladesh, que tamanho e roupa usar e os erros de foto mais comuns nas candidaturas." },
    es: { title: "Reglas de la Foto en el CV en Bangladesh (Empleo Público y Privado)", description: "Cuándo añadir una foto a un CV en Bangladesh, qué tamaño y ropa usar y los errores de foto más comunes en las solicitudes." },
    fr: { title: "Règles de la Photo de CV au Bangladesh (Emplois Publics et Privés)", description: "Quand ajouter une photo à un CV au Bangladesh, quelle taille et quelle tenue choisir et les erreurs de photo à éviter." },
  },
  "govt-job-cv-mistakes-bd": {
    bn: { title: "বাংলাদেশে সরকারি চাকরির সিভির সাধারণ ভুল (ও সমাধান)", description: "বাংলাদেশের সরকারি চাকরির সিভির সাধারণ ভুল এড়িয়ে চলুন: ব্যক্তিগত তথ্য বাদ, ভুল ফরম্যাট, দুর্বল ঘোষণাপত্র ও অগোছালো কাগজপত্র।" },
    pt: { title: "Erros Comuns no CV para Empregos Públicos no Bangladesh", description: "Evite os erros mais comuns no CV para empregos públicos no Bangladesh: dados pessoais em falta, formato errado e declaração fraca." },
    es: { title: "Errores Comunes en el CV para Empleo Público en Bangladesh", description: "Evita los errores más comunes en el CV para empleo público en Bangladesh: datos personales incompletos, formato incorrecto y declaración débil." },
    fr: { title: "Erreurs Fréquentes dans le CV pour Emploi Public au Bangladesh", description: "Évitez les erreurs les plus fréquentes du CV pour emploi public au Bangladesh : informations manquantes, mauvais format et déclaration faible." },
  },
  "ats-keywords-bd": {
    bn: { title: "বাংলাদেশের চাকরির জন্য ATS কীওয়ার্ড: সিভিতে যা লিখবেন", description: "বাংলাদেশের সরকারি, ব্যাংক ও বেসরকারি চাকরির সার্কুলার থেকে ATS কীওয়ার্ড খুঁজে সিভিতে স্বাভাবিকভাবে বসানোর নিয়ম।" },
    pt: { title: "Palavras-chave ATS para Empregos no Bangladesh: o que Incluir no CV", description: "Como encontrar palavras-chave ATS em anúncios de emprego no Bangladesh e incluí-las naturalmente no seu CV." },
    es: { title: "Palabras Clave ATS para Empleos en Bangladesh: qué Incluir en el CV", description: "Cómo encontrar palabras clave ATS en ofertas de empleo en Bangladesh e incluirlas de forma natural en tu CV." },
    fr: { title: "Mots-clés ATS pour les Emplois au Bangladesh : quoi Mettre dans le CV", description: "Comment trouver les mots-clés ATS dans les offres d'emploi au Bangladesh et les intégrer naturellement à votre CV." },
  },
  "fresher-cv-bd": {
    bn: { title: "বাংলাদেশে ফ্রেশার সিভি: অভিজ্ঞতা ছাড়া প্রথম চাকরির সিভি", description: "অভিজ্ঞতা না থাকলেও শিক্ষা, প্রকল্প, ইন্টার্নশিপ ও দক্ষতা দিয়ে বাংলাদেশে শক্তিশালী ফ্রেশার সিভি বানানোর নিয়ম।" },
    pt: { title: "CV de Principiante no Bangladesh: Primeiro Emprego sem Experiência", description: "Transforme educação, projetos, estágios e competências num CV forte de principiante no Bangladesh, mesmo sem experiência." },
    es: { title: "CV de Principiante en Bangladesh: Primer Empleo sin Experiencia", description: "Convierte educación, proyectos, prácticas y habilidades en un CV sólido de principiante en Bangladesh, incluso sin experiencia." },
    fr: { title: "CV Débutant au Bangladesh : Premier Emploi sans Expérience", description: "Transformez formation, projets, stages et compétences en un CV débutant solide au Bangladesh, même sans expérience." },
  },
  "career-objective-examples-bd": {
    bn: { title: "বাংলাদেশের সিভির জন্য ক্যারিয়ার অবজেক্টিভের উদাহরণ", description: "সরকারি, ব্যাংক ও বেসরকারি চাকরির সিভির জন্য তৈরি ক্যারিয়ার অবজেক্টিভের উদাহরণ, যা নিজের মতো করে বদলে নিতে পারবেন।" },
    pt: { title: "Exemplos de Objetivo de Carreira para CV no Bangladesh", description: "Exemplos prontos de objetivo de carreira para CVs de empregos públicos, bancários e privados no Bangladesh." },
    es: { title: "Ejemplos de Objetivo Profesional para CV en Bangladesh", description: "Ejemplos listos de objetivo profesional para CV de empleo público, banca y sector privado en Bangladesh." },
    fr: { title: "Exemples d'Objectif de Carrière pour CV au Bangladesh", description: "Exemples prêts à l'emploi d'objectif de carrière pour les CV d'emplois publics, bancaires et privés au Bangladesh." },
  },
  "reference-section-cv-bd": {
    bn: { title: "বাংলাদেশের সিভিতে রেফারেন্স সেকশন: কাকে ও কীভাবে লিখবেন", description: "বাংলাদেশের সরকারি ও ব্যাংক চাকরির সিভিতে রেফারেন্স কাকে দেবেন, কী তথ্য লিখবেন এবং অনুমতি নেওয়ার নিয়ম।" },
    pt: { title: "Secção de Referências no CV no Bangladesh: Quem e Como Indicar", description: "Quem indicar como referência num CV para empregos públicos e bancários no Bangladesh e que dados incluir." },
    es: { title: "Sección de Referencias en el CV en Bangladesh: a Quién y Cómo", description: "A quién poner como referencia en un CV para empleo público y banca en Bangladesh y qué datos incluir." },
    fr: { title: "Section Références du CV au Bangladesh : Qui Citer et Comment", description: "Qui citer comme référence dans un CV pour emploi public et bancaire au Bangladesh et quelles informations inclure." },
  },
  "email-cv-to-employer": {
    bn: { title: "ইমেইলে সিভি পাঠানোর নিয়ম: সাবজেক্ট ও মেসেজের নমুনা", description: "নিয়োগকর্তাকে ইমেইলে সিভি পাঠানোর সঠিক সাবজেক্ট লাইন, সংক্ষিপ্ত মেসেজ ও ফাইল নামের নিয়ম, নমুনাসহ।" },
    pt: { title: "Como Enviar o CV por Email ao Empregador: Assunto e Modelo", description: "A linha de assunto certa, uma mensagem curta e o nome do ficheiro ao enviar o CV por email, com modelo pronto." },
    es: { title: "Cómo Enviar el CV por Correo al Empleador: Asunto y Modelo", description: "El asunto correcto, un mensaje breve y el nombre de archivo al enviar el CV por correo, con modelo listo." },
    fr: { title: "Envoyer son CV par Email à l'Employeur : Objet et Modèle", description: "L'objet correct, un message court et le nom de fichier pour envoyer votre CV par email, avec modèle prêt à l'emploi." },
  },
  "interview-dress-bd": {
    bn: { title: "বাংলাদেশে চাকরির ইন্টারভিউতে পোশাক: কী পরবেন", description: "বাংলাদেশে সরকারি, ব্যাংক ও বেসরকারি চাকরির ইন্টারভিউতে পুরুষ ও নারীদের জন্য উপযুক্ত পোশাকের নির্দেশনা।" },
    pt: { title: "O que Vestir numa Entrevista de Emprego no Bangladesh", description: "Guia de vestuário para entrevistas de empregos públicos, bancários e privados no Bangladesh, para homens e mulheres." },
    es: { title: "Qué Ponerse en una Entrevista de Trabajo en Bangladesh", description: "Guía de vestimenta para entrevistas de empleo público, banca y sector privado en Bangladesh, para hombres y mujeres." },
    fr: { title: "Que Porter à un Entretien d'Embauche au Bangladesh", description: "Guide vestimentaire pour les entretiens d'emplois publics, bancaires et privés au Bangladesh, pour hommes et femmes." },
  },
  "govt-job-salary-bangladesh": {
    bn: { title: "বাংলাদেশে সরকারি চাকরির বেতন (বেতন স্কেল গাইড)", description: "বাংলাদেশে সরকারি বেতন কীভাবে হয়: জাতীয় বেতন স্কেলের গ্রেড, মূল বেতন, ভাতা এবং সার্কুলারে আবেদনের আগে যা যাচাই করবেন।" },
    pt: { title: "Salário de Empregos Públicos no Bangladesh (Guia da Tabela Salarial)", description: "Como funciona o salário público no Bangladesh: graus da tabela nacional, salário base, subsídios e o que verificar no anúncio." },
    es: { title: "Salario del Empleo Público en Bangladesh (Guía de Escala Salarial)", description: "Cómo funciona el salario público en Bangladesh: grados de la escala nacional, salario base, complementos y qué revisar en la oferta." },
    fr: { title: "Salaire des Emplois Publics au Bangladesh (Guide des Échelles)", description: "Comment fonctionne le salaire public au Bangladesh : grades de l'échelle nationale, salaire de base, indemnités et points à vérifier." },
  },
  "bank-job-salary-bangladesh": {
    bn: { title: "বাংলাদেশে ব্যাংক চাকরির বেতন: অফিসার ও ট্রেইনি", description: "বাংলাদেশে সরকারি ও বেসরকারি ব্যাংকে অফিসার, ট্রেইনি ও ক্যাশ অফিসার পদের বেতনের ধারণা এবং সার্কুলারে যা দেখবেন।" },
    pt: { title: "Salário de Empregos Bancários no Bangladesh: Oficiais e Estagiários", description: "Faixas salariais de oficiais, estagiários e caixas em bancos públicos e privados no Bangladesh e o que verificar no anúncio." },
    es: { title: "Salario de Empleos Bancarios en Bangladesh: Oficiales y Becarios", description: "Rangos salariales de oficiales, becarios y cajeros en bancos públicos y privados en Bangladesh y qué revisar en la oferta." },
    fr: { title: "Salaire des Emplois Bancaires au Bangladesh : Cadres et Stagiaires", description: "Fourchettes de salaire des cadres, stagiaires et caissiers dans les banques publiques et privées au Bangladesh." },
  },
  "primary-teacher-salary-bangladesh": {
    bn: { title: "বাংলাদেশে প্রাথমিক শিক্ষকের বেতন ও ভাতা", description: "বাংলাদেশে সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষকের বেতন স্কেল, গ্রেড ও ভাতার ধারণা।" },
    pt: { title: "Salário de Professores do Ensino Primário no Bangladesh", description: "Tabela salarial, grau e subsídios dos professores assistentes das escolas primárias públicas no Bangladesh." },
    es: { title: "Salario de Maestros de Primaria en Bangladesh", description: "Escala salarial, grado y complementos de los maestros asistentes de escuelas primarias públicas en Bangladesh." },
    fr: { title: "Salaire des Enseignants du Primaire au Bangladesh", description: "Échelle salariale, grade et indemnités des enseignants assistants des écoles primaires publiques au Bangladesh." },
  },
};

const TOOL_TITLES: Record<string, Partial<Record<UiLang, string>>> = {
  "cv-score-checker": {
    bn: "ফ্রি সিভি স্কোর চেকার", pt: "Verificador de Pontuação de CV Grátis",
    es: "Comprobador de Puntuación de CV Gratis", fr: "Vérificateur de Score de CV Gratuit",
  },
  "cover-letter-examples": {
    bn: "কভার লেটার নমুনা — আবেদন পত্র লেখার নিয়ম", pt: "Exemplos de Carta de Apresentação Bangladesh",
    es: "Ejemplos de Carta de Presentación Bangladesh", fr: "Exemples de Lettre de Motivation Bangladesh",
  },
  "resignation-letter": {
    bn: "পদত্যাগ পত্র তৈরি করুন — ফ্রি PDF", pt: "Carta de Demissão — Criador Grátis",
    es: "Carta de Renuncia — Creador Gratis", fr: "Lettre de Démission — Créateur Gratuit",
  },
  "reference-letter": {
    bn: "সুপারিশ পত্র তৈরি করুন — ফ্রি", pt: "Carta de Referência — Criador Grátis",
    es: "Carta de Referencia — Creador Gratis", fr: "Lettre de Recommandation — Créateur Gratuit",
  },
  "photo-resizer": {
    bn: "Teletalk Photo Resize 300x300 ও Signature 300x80 — ছবি রিসাইজ",
    pt: "Redimensionador de Foto e Assinatura", es: "Redimensionador de Foto y Firma",
    fr: "Redimensionneur de Photo et Signature",
  },
  "result-admit-card": {
    pt: "Descarregar Cartão de Admissão e Verificar Resultados BD",
    es: "Descargar Tarjeta de Admisión y Consultar Resultados BD",
    fr: "Télécharger la Carte d'Admission et Vérifier les Résultats BD",
  },
  biodata: {
    pt: "Criador de Biodata de Casamento — Formato Grátis",
    es: "Creador de Biodata de Matrimonio — Formato Gratis",
    fr: "Créateur de Biodata de Mariage — Format Gratuit",
  },
  circulars: {
    pt: "Circular de Empregos Públicos 2027 Bangladesh — BCS e Bancos",
    es: "Circular de Empleo Público 2027 Bangladesh — BCS y Bancos",
    fr: "Circulaire d'Emplois Publics 2027 Bangladesh — BCS et Banques",
  },
  govt: {
    pt: "Formato de CV Público do Bangladesh (PDF) — Criador Grátis",
    es: "Formato de CV Público de Bangladesh (PDF) — Creador Gratis",
    fr: "Format de CV Public du Bangladesh (PDF) — Créateur Gratuit",
  },
};

const DESC_SUFFIX: Record<UiLang, string> = {
  en: " Free to edit online, no signup, download a clean PDF with no watermark.",
  bn: " অনলাইনে ফ্রি এডিট করুন, সাইনআপ ছাড়াই ওয়াটারমার্ক ছাড়া PDF ডাউনলোড করুন।",
  pt: " Edite grátis online, sem registo, e descarregue um PDF limpo sem marca de água.",
  es: " Edita gratis en línea, sin registro, y descarga un PDF limpio sin marca de agua.",
  fr: " Modifiez gratuitement en ligne, sans inscription, et téléchargez un PDF propre sans filigrane.",
};

function normalizeDescription(locale: UiLang, description: string): string {
  let d = description.trim();
  if (d.length < 70) d = d + DESC_SUFFIX[locale];
  if (d.length > 165) {
    const cut = d.slice(0, 162);
    d = cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).trim() + "…";
  }
  return d;
}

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
      const pattern: Record<UiLang, string> = {
        en: `${tpl.name} CV Template — QuickCV.cv`,
        bn: `${tpl.name} সিভি টেমপ্লেট — QuickCV.cv`,
        pt: `Modelo de CV ${tpl.name} — QuickCV.cv`,
        es: `Plantilla de CV ${tpl.name} — QuickCV.cv`,
        fr: `Modèle de CV ${tpl.name} — QuickCV.cv`,
      };
      return { title: pattern[locale], description: tpl.description };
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
      const seo = GUIDE_SEO[route.slug]?.[locale];
      if (seo) return { title: `${seo.title} | QuickCV.cv`, description: seo.description };
      const card = GUIDE_CARD_STRINGS[locale][route.slug as keyof (typeof GUIDE_CARD_STRINGS)["en"]];
      if (card) return { title: `${card.title} | QuickCV.cv`, description: card.description };
      const g = getGuide(route.slug);
      return g ? { title: `${g.title} | QuickCV.cv`, description: g.description } : null;
    }
    case "job": {
      const pack = getJobPack(route.slug);
      if (!pack) return null;
      if (locale === "bn") return { title: pack.bn.seoTitle, description: pack.bn.seoDescription };
      if (locale === "en") return { title: pack.en.seoTitle, description: pack.en.seoDescription };
      const jobName = JOB_PACK_STRINGS[locale].jobs[route.slug as keyof (typeof JOB_PACK_STRINGS)["en"]["jobs"]];
      const jobPattern: Partial<Record<UiLang, string>> = {
        pt: `${jobName} — Modelo de CV Grátis | QuickCV.cv`,
        es: `${jobName} — Plantilla de CV Gratis | QuickCV.cv`,
        fr: `${jobName} — Modèle de CV Gratuit | QuickCV.cv`,
      };
      return { title: jobPattern[locale] ?? `${jobName} — QuickCV.cv`, description: pack.en.seoDescription };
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
    case "salary-calculator":
      return { title: `${CALC_STRINGS[locale].title} | QuickCV.cv`, description: CALC_STRINGS[locale].metaDesc };
    case "linkedin":
      return { title: `${LINKEDIN_STRINGS[locale].title} | QuickCV.cv`, description: LINKEDIN_STRINGS[locale].metaDesc };
    case "email-templates":
      return { title: `${EMAIL_STRINGS[locale].title} | QuickCV.cv`, description: EMAIL_STRINGS[locale].metaDesc };
    case "resignation-letter":
      return { title: `${LETTER_STRINGS[locale].resignation.title} | QuickCV.cv`, description: LETTER_STRINGS[locale].resignation.metaDesc };
    case "reference-letter":
      return { title: `${LETTER_STRINGS[locale].reference.title} | QuickCV.cv`, description: LETTER_STRINGS[locale].reference.metaDesc };
    case "photo-resizer":
      return {
        title: `${TOOL_TITLES["photo-resizer"][locale] ?? PHOTO_RESIZER_STRINGS[locale].title} | QuickCV.cv`,
        description: PHOTO_RESIZER_STRINGS[locale].intro,
      };
    case "ats":
      return {
        title: `${ATS_PAGE_STRINGS[locale].title} | QuickCV.cv`,
        description: ATS_PAGE_STRINGS[locale].intro,
      };
    case "cv-score-checker":
      return { title: `${TOOL_TITLES["cv-score-checker"][locale] ?? "Free CV Score Checker"} | QuickCV.cv`, description: ATS_PAGE_STRINGS[locale].intro };
    case "cover-letter-examples":
      return { title: `${TOOL_TITLES["cover-letter-examples"][locale] ?? "Cover Letter Examples Bangladesh"} | QuickCV.cv`, description: COVER_LETTER_STRINGS[locale].intro };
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
        title: TOOL_TITLES.govt[locale] ?? "Bangladesh Govt CV Format (PDF) — Free BD Job CV Maker | QuickCV",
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
            title: TOOL_TITLES.biodata[locale] ?? "Marriage Biodata Maker — Free Biodata Format | QuickCV",
            description: "Create a marriage biodata in Bangla or English for free and download a clean PDF.",
          };
    case "circulars":
      return locale === "bn"
        ? {
            title: "Govt Job Circular 2027 — সরকারি চাকরির সার্কুলার | QuickCV",
            description: "সরকারি চাকরি, BCS ও ব্যাংক জব সার্কুলার ২০২৭ — আবেদনের শেষ তারিখ ও লিংকসহ।",
          }
        : {
            title: TOOL_TITLES.circulars[locale] ?? "Govt Job Circular 2027 Bangladesh — BCS & Bank Jobs | QuickCV",
            description: "Latest Bangladesh government, BCS and bank job circulars with deadlines and apply links.",
          };
    case "result-admit-card":
      return locale === "bn"
        ? {
            title: "অ্যাডমিট কার্ড ডাউনলোড ও রেজাল্ট চেক BD | QuickCV",
            description: "বাংলাদেশের সরকারি চাকরির অ্যাডমিট কার্ড ডাউনলোড ও রেজাল্ট চেকের অফিসিয়াল লিংক।",
          }
        : {
            title: TOOL_TITLES["result-admit-card"][locale] ?? "Admit Card Download & Result Check BD | QuickCV",
            description: "Official links to download admit cards and check results for Bangladesh government jobs.",
          };
    case "concurso":
      return { title: `${LOCAL_HUBS.concurso.title} | QuickCV`, description: LOCAL_HUBS.concurso.metaDesc };
    case "oposiciones":
      return { title: `${LOCAL_HUBS.oposiciones.title} | QuickCV`, description: LOCAL_HUBS.oposiciones.metaDesc };
    case "concours":
      return { title: `${LOCAL_HUBS.concours.title} | QuickCV`, description: LOCAL_HUBS.concours.metaDesc };
  }
}

export function buildLocaleMetadata(locale: UrlLocale, segments?: string[]): Metadata {
  const route = resolveLocaleRoute(segments);
  if (!route) return {};
  const meta = getLocalePageMeta(locale, route);
  if (!meta) return {};
  const path = localePathFromSegments(segments);
  const canonical = `${BASE_URL}${localizedPath(path, locale)}`;
  const description = normalizeDescription(locale, meta.description);
  return {
    title: meta.title,
    description,
    ...(meta.noindex ? { robots: { index: false, follow: false, noarchive: true } } : {}),
    alternates: {
      canonical,
      languages: hreflangLanguages(path),
    },
    openGraph: {
      title: meta.title,
      description,
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description,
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
    "/salary-calculator",
    "/linkedin-summary-generator",
    "/email-templates",
    "/resignation-letter",
    "/reference-letter",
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
