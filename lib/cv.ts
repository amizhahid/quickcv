export const TEMPLATE_IDS = ["professional", "modern", "minimal", "executive", "creative", "compact"] as const;
export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const CV_LANGUAGES = ["en", "pt", "es", "fr"] as const;
export type CvLanguage = (typeof CV_LANGUAGES)[number];

export function isTemplateId(value: unknown): value is TemplateId {
  return typeof value === "string" && (TEMPLATE_IDS as readonly string[]).includes(value);
}

export function isCvLanguage(value: unknown): value is CvLanguage {
  return typeof value === "string" && (CV_LANGUAGES as readonly string[]).includes(value);
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  start: string;
  end: string;
  current: boolean;
  description: string; // one bullet per line
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
}

export interface CVData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  skills: string[];
  languages: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  template: TemplateId;
  accent: string; // hex colour
  photo: string; // data URL (JPEG/PNG) or https URL — "" when none
  language: CvLanguage; // UI/CV heading language: en | pt | es | fr
}

/** Keep only safe photo values (bounded data URLs or https URLs). */
export function sanitizePhoto(value: unknown): string {
  if (typeof value !== "string") return "";
  if (/^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/=\s]+$/.test(value) && value.length <= 400_000) {
    return value.replace(/\s/g, "");
  }
  if (/^https:\/\/\S+$/.test(value) && value.length <= 600) return value;
  return "";
}

/** Most-used languages offered as quick-add chips in the builder. */
export const COMMON_LANGUAGES = [
  "Portuguese (Native)",
  "English (Fluent)",
  "French",
  "Spanish",
  "German",
  "Italian",
  "Dutch",
  "Arabic",
  "Russian",
  "Mandarin Chinese",
  "Japanese",
  "Hindi",
] as const;

export const ACCENTS = [
  { id: "navy", label: "Navy", value: "#1e3a5f" },
  { id: "emerald", label: "Emerald", value: "#047857" },
  { id: "violet", label: "Violet", value: "#6d28d9" },
  { id: "rose", label: "Rose", value: "#be123c" },
  { id: "teal", label: "Teal", value: "#0f766e" },
  { id: "slate", label: "Slate", value: "#334155" },
  { id: "royal", label: "Royal blue", value: "#1d4ed8" },
  { id: "burgundy", label: "Burgundy", value: "#7f1d1d" },
  { id: "forest", label: "Forest", value: "#166534" },
  { id: "bronze", label: "Bronze", value: "#b45309" },
] as const;

export const TEMPLATES: {
  id: TemplateId;
  name: string;
  blurb: string;
  bestFor: string[];
  seoDescription: string;
}[] = [
  {
    id: "professional",
    name: "Professional",
    blurb: "Classic, centered header. Safe for any industry and ATS-friendly.",
    bestFor: ["Corporate roles", "Finance & administration", "First CVs"],
    seoDescription:
      "A free, ATS-friendly professional CV template with a classic centred header. Download a clean one‑page A4 PDF in minutes — no signup, no watermark.",
  },
  {
    id: "modern",
    name: "Modern",
    blurb: "Coloured sidebar layout. Bold, contemporary, great for tech & marketing.",
    bestFor: ["Tech & startups", "Marketing", "Designers"],
    seoDescription:
      "A free modern CV template with a coloured sidebar, skills chips and space for your photo. Generates a polished one‑page PDF instantly.",
  },
  {
    id: "minimal",
    name: "Minimal",
    blurb: "Lots of whitespace, clean typography. Understated and elegant.",
    bestFor: ["Experienced professionals", "Academia", "Consultants"],
    seoDescription:
      "A free minimal CV template with generous whitespace and elegant serif typography. Understated, ATS‑safe and ready to download as PDF.",
  },
  {
    id: "executive",
    name: "Executive",
    blurb: "Serif elegance with fine rules and generous spacing. Boardroom-ready.",
    bestFor: ["Managers & senior roles", "Finance & law", "Senior leadership"],
    seoDescription:
      "A free executive CV template with serif elegance, fine rules and generous spacing. Boardroom‑ready and downloadable as a one‑page PDF.",
  },
  {
    id: "creative",
    name: "Creative",
    blurb: "Bold coloured header band. Great for design, marketing and portfolios.",
    bestFor: ["Design & portfolios", "Marketing & social media", "Media & content"],
    seoDescription:
      "A free creative CV template with a bold coloured header band and optional photo. Perfect for designers and marketers — download the PDF free.",
  },
  {
    id: "compact",
    name: "Compact",
    blurb: "Dense single-column layout that fits more on one page. Fully ATS-safe text.",
    bestFor: ["ATS applications", "Long work histories", "One‑page constraints"],
    seoDescription:
      "A free compact CV template that fits more experience on one page while staying fully ATS‑readable. Download a dense, clean A4 PDF free.",
  },
];

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

// Default ids are fixed strings so the first render is deterministic
// (Next.js prerenders client components). "Add" buttons pass uid() explicitly.
export function emptyExperience(id = "exp-1"): Experience {
  return { id, role: "", company: "", start: "", end: "", current: false, description: "" };
}

export function emptyEducation(id = "edu-1"): Education {
  return { id, school: "", degree: "", field: "", start: "", end: "", description: "" };
}

export function emptyProject(id = "proj-1"): Project {
  return { id, name: "", link: "", description: "" };
}

export function emptyCV(): CVData {
  return {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
    skills: [],
    languages: [],
    experience: [emptyExperience()],
    education: [emptyEducation()],
    projects: [],
    template: "professional",
    accent: ACCENTS[0].value,
    photo: "",
    language: "en",
  };
}

export const sampleCV: CVData = {
  fullName: "Ana Silva",
  title: "Marketing Specialist",
  email: "ana.silva@email.com",
  phone: "+238 991 00 00",
  location: "Praia, Cabo Verde",
  website: "linkedin.com/in/anasilva",
  summary:
    "Marketing specialist with 4+ years of experience growing local brands through social media, content and email campaigns. Results-driven, creative and comfortable working in fast-paced teams.",
  skills: ["Social Media", "Content Marketing", "SEO", "Canva", "Google Analytics", "Copywriting"],
  languages: ["Portuguese (Native)", "English (Fluent)", "French (Basic)"],
  experience: [
    {
      id: "sample-exp-1",
      role: "Marketing Specialist",
      company: "CV Digital Agency",
      start: "2022",
      end: "",
      current: true,
      description:
        "Grew Instagram engagement by 80% in 6 months\nPlanned and ran paid campaigns with 3x ROAS\nWrote weekly blog content improving organic traffic",
    },
    {
      id: "sample-exp-2",
      role: "Marketing Assistant",
      company: "Praia Shopping Centre",
      start: "2020",
      end: "2022",
      current: false,
      description:
        "Supported promotional events and in-store campaigns\nManaged the mailing list (2,000+ subscribers)",
    },
  ],
  education: [
    {
      id: "sample-edu-1",
      school: "Universidade de Cabo Verde",
      degree: "Bachelor",
      field: "Marketing & Communication",
      start: "2017",
      end: "2020",
      description: "Thesis on social media marketing for local SMEs.",
    },
  ],
  projects: [
    {
      id: "sample-proj-1",
      name: "Local Business Bootcamp",
      link: "",
      description: "Volunteer trainer helping 30+ small businesses with Instagram basics.",
    },
  ],
  template: "professional",
  accent: ACCENTS[0].value,
  photo: "",
  language: "en",
};

/**
 * Encode a CV into a URL-safe string for guest share links (/s?d=…).
 * The photo is stripped: a data-URL photo would make the link unusably
 * long. Photos survive in cloud saves (short links) and downloaded PDFs.
 */
export function encodeCV(data: CVData): string {
  const json = JSON.stringify({ ...data, photo: "" });
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** Decode a share payload. Returns null on any invalid/corrupt input. */
export function decodeCV(encoded: string): CVData | null {
  try {
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64.padEnd(b64.length + ((4 - (b64.length % 4)) % 4), "=");
    const json = decodeURIComponent(escape(atob(padded)));
    const parsed = JSON.parse(json) as Partial<CVData>;
    const base = emptyCV();
    return {
      ...base,
      ...parsed,
      skills: Array.isArray(parsed.skills) ? parsed.skills : [],
      languages: Array.isArray(parsed.languages) ? parsed.languages : [],
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      education: Array.isArray(parsed.education) ? parsed.education : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      template: isTemplateId(parsed.template) ? parsed.template : "professional",
      accent: typeof parsed.accent === "string" && parsed.accent ? parsed.accent : ACCENTS[0].value,
      photo: sanitizePhoto(parsed.photo),
      language: isCvLanguage(parsed.language) ? parsed.language : "en",
    };
  } catch {
    return null;
  }
}

/** CV completeness 0–100, used for the progress meter in the builder. */
export function completeness(data: CVData): number {
  const checks: boolean[] = [
    data.fullName.trim().length > 1,
    data.title.trim().length > 1,
    /\S+@\S+\.\S+/.test(data.email),
    data.phone.trim().length > 3,
    data.location.trim().length > 1,
    data.summary.trim().length >= 40,
    data.experience.some((e) => e.role.trim() && e.company.trim()),
    data.education.some((e) => e.school.trim()),
    data.skills.length >= 3,
    data.languages.length >= 1,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
