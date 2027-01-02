import { containsBengali } from "./bengali.ts";

export const COVER_LETTER_TEMPLATES = ["general", "bank", "fresher"] as const;
export type CoverLetterTemplateId = (typeof COVER_LETTER_TEMPLATES)[number];
export const COVER_LETTER_LANGUAGES = ["en", "bn", "pt", "es", "fr"] as const;
export type CoverLetterLanguage = (typeof COVER_LETTER_LANGUAGES)[number];

export interface CoverLetterData {
  template: CoverLetterTemplateId;
  recipientName: string;
  company: string;
  address: string;
  jobTitle: string;
  date: string;
  greeting: string;
  body: string;
  closing: string;
  signatureName: string;
  contact: string;
  accent: string;
  language: CoverLetterLanguage;
  /** Shared letter engine: custom subject line + filename label (resignation/reference letters). */
  subjectLine?: string;
  fileLabel?: string;
}

export const COVER_LETTER_DRAFT_KEY = "quickcv:cover-letter-draft:v1";
export const CV_DRAFT_KEY = "quickcv:guest-draft:v2";
export const DEFAULT_LETTER_ACCENT = "#1e3a5f";

interface LetterTemplateParts {
  greeting: string;
  body: string;
  closing: string;
}

export const COVER_LETTER_TEMPLATE_TEXT: Record<CoverLetterLanguage, Record<CoverLetterTemplateId, LetterTemplateParts>> = {
  en: {
    general: {
      greeting: "Dear {recipientName},",
      closing: "Sincerely,",
      body:
        "I am writing to apply for the {jobTitle} position at {company}. With my background and skills, I am confident I can contribute to your team from day one.\n\nI have attached my CV with further details of my experience and qualifications. I would welcome the opportunity to discuss how I can support {company}.\n\nThank you for your time and consideration.",
    },
    bank: {
      greeting: "Dear {recipientName},",
      closing: "Yours faithfully,",
      body:
        "I am writing to apply for the {jobTitle} position at {company}. I am keen to build a career in a respected institution where integrity, discipline and public service matter.\n\nI have carefully reviewed the requirements in the circular and believe my education, skills and commitment make me a suitable candidate. I am ready to serve with honesty and dedication.\n\nI would be grateful for the opportunity to attend an interview. Thank you for considering my application.",
    },
    fresher: {
      greeting: "Dear {recipientName},",
      closing: "Sincerely,",
      body:
        "I am writing to apply for the {jobTitle} position at {company}. As a recent graduate, I am eager to begin my career and apply the knowledge and skills I gained during my studies.\n\nI am a fast learner, reliable team player and motivated to grow with {company}. I would welcome the chance to learn from your team and contribute with energy and commitment.\n\nThank you for considering my application. I look forward to hearing from you.",
    },
  },
  bn: {
    general: {
      greeting: "প্রিয় {recipientName},",
      closing: "বিনীত,",
      body:
        "আমি {company}-এ {jobTitle} পদে আবেদন করতে আগ্রহী। আমার অভিজ্ঞতা ও দক্ষতার ভিত্তিতে আমি বিশ্বাস করি আপনার প্রতিষ্ঠানে গুরুত্বপূর্ণ অবদান রাখতে পারব।\n\nআমার সিভি সংযুক্ত করা হয়েছে, যেখানে অভিজ্ঞতা ও যোগ্যতার বিস্তারিত তথ্য রয়েছে। {company}-এ কীভাবে অবদান রাখতে পারি তা আলোচনার সুযোগ পেলে কৃতজ্ঞ থাকব।\n\nসময় ও বিবেচনার জন্য ধন্যবাদ।",
    },
    bank: {
      greeting: "প্রিয় {recipientName},",
      closing: "বিনীত,",
      body:
        "আমি {company}-এর {jobTitle} পদে আবেদন করতে আগ্রহী। সততা, শৃঙ্খলা ও জনসেবার মূল্যবোধের প্রতি শ্রদ্ধা রেখে একটি সুনামধন্য প্রতিষ্ঠানে কর্মজীবন গড়তে চাই।\n\nসার্কুলারে উল্লিখিত শর্তাবলি মনোযোগসহ পড়েছি এবং আমার শিক্ষা, দক্ষতা ও নিষ্ঠার ভিত্তিতে নিজেকে যোগ্য প্রার্থী হিসেবে মনে করি। সততা ও নিষ্ঠার সাথে দায়িত্ব পালনে আমি প্রস্তুত।\n\nসাক্ষাৎকারের সুযোগ পেলে কৃতজ্ঞ থাকব। আমার আবেদন বিবেচনার জন্য ধন্যবাদ।",
    },
    fresher: {
      greeting: "প্রিয় {recipientName},",
      closing: "বিনীত,",
      body:
        "আমি {company}-এর {jobTitle} পদে আবেদন করতে আগ্রহী। সদ্য স্নাতক হিসেবে কর্মজীবন শুরু করে পড়াশোনায় অর্জিত জ্ঞান ও দক্ষতা কাজে লাগাতে চাই।\n\nআমি দ্রুত শেখার আগ্রহী, দলগতভাবে কাজ করতে পছন্দ করি এবং {company}-এর সঙ্গে নিজেকে বিকশিত করতে চাই। আপনার দল থেকে শেখা ও আত্মবিশ্বাসের সাথে অবদান রাখার সুযোগ পেলে কৃতজ্ঞ থাকব।\n\nআমার আবেদন বিবেচনার জন্য ধন্যবাদ। আপনার উত্তরের অপেক্ষায় রইলাম।",
    },
  },

  pt: {
    general: {
      greeting: "Prezado(a) {recipientName},",
      closing: "Atenciosamente,",
      body:
        "Venho candidatar-me ao cargo de {jobTitle} na {company}. Com a minha experiência e competências, estou confiante de que posso contribuir para a sua equipa desde o primeiro dia.\n\nJunto envio o meu currículo com mais detalhes sobre a minha experiência e qualificações. Teria todo o gosto em conversar sobre como posso apoiar a {company}.\n\nAgradeço o seu tempo e a sua atenção.",
    },
    bank: {
      greeting: "Prezado(a) {recipientName},",
      closing: "Com os melhores cumprimentos,",
      body:
        "Venho candidatar-me ao cargo de {jobTitle} na {company}. Pretendo construir uma carreira numa instituição respeitada, onde a integridade, a disciplina e o serviço público são valorizados.\n\nAnalisei cuidadosamente os requisitos do anúncio e acredito que a minha formação, competências e dedicação fazem de mim um candidato adequado. Estou pronto para servir com honestidade e empenho.\n\nFicaria muito grato pela oportunidade de uma entrevista. Agradeço a atenção dispensada à minha candidatura.",
    },
    fresher: {
      greeting: "Prezado(a) {recipientName},",
      closing: "Atenciosamente,",
      body:
        "Venho candidatar-me ao cargo de {jobTitle} na {company}. Como recém-licenciado, estou ansioso por iniciar a minha carreira e aplicar os conhecimentos e competências adquiridos durante os meus estudos.\n\nAprendo rapidamente, trabalho bem em equipa e estou motivado para crescer com a {company}. Teria todo o gosto em aprender com a sua equipa e contribuir com energia e dedicação.\n\nAgradeço a atenção dispensada à minha candidatura e aguardo o seu contacto.",
    },
  },
  es: {
    general: {
      greeting: "Estimado/a {recipientName}:",
      closing: "Atentamente,",
      body:
        "Le escribo para postularme al puesto de {jobTitle} en {company}. Con mi experiencia y habilidades, estoy seguro de que puedo aportar a su equipo desde el primer día.\n\nAdjunto mi currículum con más detalles sobre mi experiencia y cualificaciones. Me encantaría conversar sobre cómo puedo apoyar a {company}.\n\nGracias por su tiempo y consideración.",
    },
    bank: {
      greeting: "Estimado/a {recipientName}:",
      closing: "Reciba un cordial saludo,",
      body:
        "Le escribo para postularme al puesto de {jobTitle} en {company}. Deseo desarrollar mi carrera en una institución respetada donde importan la integridad, la disciplina y el servicio público.\n\nHe revisado cuidadosamente los requisitos de la convocatoria y creo que mi formación, habilidades y compromiso me convierten en un candidato adecuado. Estoy listo para servir con honestidad y dedicación.\n\nLe agradecería la oportunidad de una entrevista. Gracias por considerar mi candidatura.",
    },
    fresher: {
      greeting: "Estimado/a {recipientName}:",
      closing: "Atentamente,",
      body:
        "Le escribo para postularme al puesto de {jobTitle} en {company}. Como recién graduado, deseo comenzar mi carrera y aplicar los conocimientos y habilidades adquiridos durante mis estudios.\n\nAprendo rápido, trabajo bien en equipo y estoy motivado para crecer con {company}. Me encantaría aprender de su equipo y aportar energía y compromiso.\n\nGracias por considerar mi candidatura. Quedo atento a su respuesta.",
    },
  },
  fr: {
    general: {
      greeting: "Madame, Monsieur {recipientName},",
      closing: "Cordialement,",
      body:
        "Je vous écris pour postuler au poste de {jobTitle} chez {company}. Grâce à mon expérience et à mes compétences, je suis convaincu de pouvoir contribuer à votre équipe dès le premier jour.\n\nVous trouverez ci-joint mon CV avec plus de détails sur mon expérience et mes qualifications. Je serais ravi de discuter de la manière dont je peux soutenir {company}.\n\nJe vous remercie pour votre temps et votre attention.",
    },
    bank: {
      greeting: "Madame, Monsieur {recipientName},",
      closing: "Veuillez agréer, Madame, Monsieur, mes salutations distinguées,",
      body:
        "Je vous écris pour postuler au poste de {jobTitle} chez {company}. Je souhaite construire ma carrière au sein d’une institution respectée où l’intégrité, la discipline et le service public comptent.\n\nJ’ai étudié attentivement les exigences de l’annonce et je pense que ma formation, mes compétences et mon engagement font de moi un candidat adapté. Je suis prêt à servir avec honnêteté et dévouement.\n\nJe vous serais reconnaissant de m’accorder un entretien. Merci d’examiner ma candidature.",
    },
    fresher: {
      greeting: "Madame, Monsieur {recipientName},",
      closing: "Cordialement,",
      body:
        "Je vous écris pour postuler au poste de {jobTitle} chez {company}. Jeune diplômé, je souhaite débuter ma carrière et mettre en pratique les connaissances et compétences acquises pendant mes études.\n\nJ’apprends vite, je travaille bien en équipe et je suis motivé à évoluer avec {company}. Je serais ravi d’apprendre auprès de votre équipe et de contribuer avec énergie et engagement.\n\nJe vous remercie d’examiner ma candidature et j’espère avoir de vos nouvelles.",
    },
  },
};

export function todayLetterDate(language: CoverLetterLanguage): string {
  try {
    return new Date().toLocaleDateString({ en: "en-GB", bn: "bn-BD", pt: "pt-PT", es: "es-ES", fr: "fr-FR" }[language], {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

/** Replace template placeholders with the current field values (with sensible fallbacks). */
export function fillLetterPlaceholders(text: string, data: Pick<CoverLetterData, "recipientName" | "company" | "jobTitle" | "signatureName" | "language">): string {
  const fallbacks: Record<CoverLetterLanguage, Record<string, string>> = {
    en: { recipientName: "Hiring Manager", company: "your organization", jobTitle: "advertised", applicantName: "Your Name" },
    bn: { recipientName: "নিয়োগকর্তা", company: "আপনার প্রতিষ্ঠান", jobTitle: "বিজ্ঞাপিত পদ", applicantName: "আপনার নাম" },
    pt: { recipientName: "Responsável de Recrutamento", company: "a sua organização", jobTitle: "anunciado", applicantName: "O seu nome" },
    es: { recipientName: "Responsable de selección", company: "su organización", jobTitle: "anunciado", applicantName: "Tu nombre" },
    fr: { recipientName: "Responsable du recrutement", company: "votre organisation", jobTitle: "annoncé", applicantName: "Votre nom" },
  };
  const fb = fallbacks[data.language];
  const map: Record<string, string> = {
    recipientName: data.recipientName.trim() || fb.recipientName,
    company: data.company.trim() || fb.company,
    jobTitle: data.jobTitle.trim() || fb.jobTitle,
    applicantName: data.signatureName.trim() || fb.applicantName,
  };
  return text.replace(/\{(recipientName|company|jobTitle|applicantName)\}/g, (_, key: string) => map[key] ?? "");
}

/** Render greeting/body/closing from a ready template using current field values. */
export function applyCoverLetterTemplate(
  template: CoverLetterTemplateId,
  data: Pick<CoverLetterData, "recipientName" | "company" | "jobTitle" | "signatureName" | "language">,
): { greeting: string; body: string; closing: string } {
  const parts = COVER_LETTER_TEMPLATE_TEXT[data.language][template];
  return {
    greeting: fillLetterPlaceholders(parts.greeting, data),
    body: fillLetterPlaceholders(parts.body, data),
    closing: fillLetterPlaceholders(parts.closing, data),
  };
}

export function defaultCoverLetter(language: CoverLetterLanguage, date = todayLetterDate(language)): CoverLetterData {
  const base: CoverLetterData = {
    template: "general",
    recipientName: "",
    company: "",
    address: "",
    jobTitle: "",
    date,
    greeting: "",
    body: "",
    closing: "",
    signatureName: "",
    contact: "",
    accent: DEFAULT_LETTER_ACCENT,
    language,
  };
  const tpl = applyCoverLetterTemplate("general", base);
  return { ...base, ...tpl };
}

function safeText(v: unknown, max: number): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

/** Normalize untrusted/stored cover letter data. */
export function sanitizeCoverLetter(value: unknown): CoverLetterData {
  const raw = value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
  const language: CoverLetterLanguage = (COVER_LETTER_LANGUAGES as readonly string[]).includes(String(raw.language)) ? (raw.language as CoverLetterLanguage) : "en";
  const template: CoverLetterTemplateId = (COVER_LETTER_TEMPLATES as readonly string[]).includes(String(raw.template))
    ? (raw.template as CoverLetterTemplateId)
    : "general";
  return {
    template,
    recipientName: safeText(raw.recipientName, 160),
    company: safeText(raw.company, 200),
    address: safeText(raw.address, 400),
    jobTitle: safeText(raw.jobTitle, 180),
    date: safeText(raw.date, 80),
    greeting: safeText(raw.greeting, 200),
    body: safeText(raw.body, 8000),
    closing: safeText(raw.closing, 200),
    signatureName: safeText(raw.signatureName, 160),
    contact: safeText(raw.contact, 400),
    accent: typeof raw.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.accent) ? raw.accent : DEFAULT_LETTER_ACCENT,
    language,
    subjectLine: safeText(raw.subjectLine, 200) || undefined,
    fileLabel: safeText(raw.fileLabel, 60) || undefined,
  };
}

/** True when any cover letter text needs the embedded Bengali font in PDF. */
export function coverLetterNeedsBengali(data: CoverLetterData): boolean {
  if (data.language === "bn") return true;
  return containsBengali(
    [data.recipientName, data.company, data.address, data.jobTitle, data.date, data.greeting, data.body, data.closing, data.signatureName, data.contact].join("\n"),
  );
}

export function coverLetterFilename(data: CoverLetterData): string {
  const label = (data.fileLabel || "Cover-Letter").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "Cover-Letter";
  const base = (data.signatureName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return `${base || "QuickCV"}-${label}.pdf`;
}

/** Subject line for the letter (empty when no job title yet). */
export function coverLetterSubject(data: Pick<CoverLetterData, "jobTitle" | "language" | "subjectLine">): string {
  if (data.subjectLine?.trim()) return data.subjectLine.trim();
  const job = data.jobTitle.trim();
  if (!job) return "";
  return { en: `Subject: Application for ${job}`, bn: `বিষয়: ${job} পদে আবেদন`, pt: `Assunto: Candidatura a ${job}`, es: `Asunto: Postulación a ${job}`, fr: `Objet : Candidature au poste de ${job}` }[data.language];
}

/** Localized "Your Name" placeholder for preview/PDF/Word. */
export function coverLetterYourName(language: CoverLetterLanguage): string {
  return { en: "Your Name", bn: "আপনার নাম", pt: "O seu nome", es: "Tu nombre", fr: "Votre nom" }[language];
}
