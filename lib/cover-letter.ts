import { containsBengali } from "./bengali.ts";

export const COVER_LETTER_TEMPLATES = ["general", "bank", "fresher"] as const;
export type CoverLetterTemplateId = (typeof COVER_LETTER_TEMPLATES)[number];
export const COVER_LETTER_LANGUAGES = ["en", "bn"] as const;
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
};

export function todayLetterDate(language: CoverLetterLanguage): string {
  try {
    return new Date().toLocaleDateString(language === "bn" ? "bn-BD" : "en-GB", {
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
  const bn = data.language === "bn";
  const map: Record<string, string> = {
    recipientName: data.recipientName.trim() || (bn ? "নিয়োগকর্তা" : "Hiring Manager"),
    company: data.company.trim() || (bn ? "আপনার প্রতিষ্ঠান" : "your organization"),
    jobTitle: data.jobTitle.trim() || (bn ? "বিজ্ঞাপিত পদ" : "advertised"),
    applicantName: data.signatureName.trim() || (bn ? "আপনার নাম" : "Your Name"),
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
  const language: CoverLetterLanguage = raw.language === "bn" ? "bn" : "en";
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
  return data.language === "bn" ? `বিষয়: ${job} পদে আবেদন` : `Subject: Application for ${job}`;
}
