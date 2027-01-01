export const TEMPLATE_IDS = ["professional", "modern", "minimal", "executive", "creative", "compact", "timeline", "bold", "bd-govt", "bd-classic", "bd-modern", "asia-biodata", "bd-govt-2", "bank-modern", "creative-dark", "minimal-serif"] as const;
export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const CV_LANGUAGES = ["en", "pt", "es", "fr", "bn"] as const;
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
  // BD govt table fields (optional; used by bd-govt template)
  exam?: string;
  board?: string;
  group?: string;
  year?: string;
  result?: string;
}

export interface Reference {
  id: string;
  name: string;
  designation: string;
  organization: string;
  phone: string;
  email: string;
}

export interface BDPersonal {
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  nationality: string;
  religion: string;
  maritalStatus: string;
  presentAddress: string;
  permanentAddress: string;
  nid: string;
  bloodGroup: string;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
}

export type CvFontFamily = "sans" | "serif";
export type CvFontSize = "s" | "m" | "l";
export type BuiltInSectionId = "summary" | "experience" | "education" | "projects" | "skills" | "languages" | "references" | "bd";
export type SectionId = BuiltInSectionId | `custom:${string}`;

export interface CustomSectionEntry {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
}

export interface CustomSection {
  id: string;
  title: string;
  entries: CustomSectionEntry[];
}

export const DEFAULT_SECTION_ORDER: BuiltInSectionId[] = [
  "summary", "experience", "education", "projects", "skills", "languages", "references", "bd",
];

export function emptyCustomSection(id = uid()): CustomSection {
  return { id, title: "", entries: [emptyCustomSectionEntry()] };
}

export function emptyCustomSectionEntry(id = uid()): CustomSectionEntry {
  return { id, title: "", subtitle: "", date: "", description: "" };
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
  language: CvLanguage; // UI/CV heading language
  // BD Govt / bank format (all optional)
  careerObjective: string;
  declaration: string;
  references: Reference[];
  bd: BDPersonal;
  fontFamily: CvFontFamily;
  fontSize: CvFontSize;
  // Section layout (optional in old drafts; normalized by sanitizeCVData)
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
  customSections: CustomSection[];
}

/** Only bounded inline JPEG/PNG data is accepted. Remote image URLs are rejected
 * so PDF generation never fetches attacker-controlled server-side URLs.
 */
export function sanitizePhoto(value: unknown): string {
  if (typeof value !== "string" || value.length > 400_000) return "";
  const match = value.match(/^data:image\/(jpeg|png);base64,([a-zA-Z0-9+/]*={0,2})$/);
  if (!match || match[2].length % 4 !== 0) return "";
  return value;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function safeText(value: unknown, max: number): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}
function safeTextList(value: unknown, count: number, max: number): string[] {
  return Array.isArray(value)
    ? value
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.slice(0, max).trim())
        .filter((item) => item.length > 0)
        .slice(0, count)
    : [];
}

function isBuiltInSectionId(id: string): id is BuiltInSectionId {
  return (DEFAULT_SECTION_ORDER as readonly string[]).includes(id);
}

function sanitizeCustomSections(value: unknown): CustomSection[] {
  return Array.isArray(value)
    ? value.slice(0, 12).map((item, i) => {
        const r = asRecord(item);
        const id = safeText(r.id, 80) || `custom-${i + 1}`;
        const entries = Array.isArray(r.entries)
          ? r.entries.slice(0, 20).map((e, j) => {
              const er = asRecord(e);
              return {
                id: safeText(er.id, 80) || `${id}-e-${j + 1}`,
                title: safeText(er.title, 160),
                subtitle: safeText(er.subtitle, 200),
                date: safeText(er.date, 80),
                description: safeText(er.description, 4000),
              } satisfies CustomSectionEntry;
            })
          : [emptyCustomSectionEntry(`${id}-e-1`)];
        return { id, title: safeText(r.title, 120), entries: entries.length ? entries : [emptyCustomSectionEntry(`${id}-e-1`)] } satisfies CustomSection;
      })
    : [];
}

function sanitizeSectionOrder(value: unknown, customSections: CustomSection[]): SectionId[] {
  const customIds = new Set(customSections.map((s) => `custom:${s.id}` as const));
  const raw = Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  const out: SectionId[] = [];
  const seen = new Set<string>();
  for (const id of raw) {
    const ok = isBuiltInSectionId(id) || customIds.has(id as `custom:${string}`);
    if (!ok || seen.has(id)) continue;
    seen.add(id);
    out.push(id as SectionId);
  }
  // Backward compat: append any missing built-in sections in default order.
  for (const id of DEFAULT_SECTION_ORDER) {
    if (!seen.has(id)) { seen.add(id); out.push(id); }
  }
  // Append any custom sections not referenced.
  for (const s of customSections) {
    const id = `custom:${s.id}` as SectionId;
    if (!seen.has(id)) { seen.add(id); out.push(id); }
  }
  return out;
}

function sanitizeHiddenSections(value: unknown, order: SectionId[]): SectionId[] {
  const allowed = new Set(order);
  return Array.isArray(value)
    ? value.filter((v): v is string => typeof v === "string" && allowed.has(v as SectionId)).map((v) => v as SectionId)
    : [];
}

export function effectiveSectionOrder(data: CVData): SectionId[] {
  const customSections = data.customSections || [];
  const order = sanitizeSectionOrder(data.sectionOrder, customSections);
  const hidden = new Set(data.hiddenSections || []);
  return order.filter((id) => !hidden.has(id));
}

/** Normalize untrusted shared, imported, or cloud CV data before rendering. */
export function sanitizeCVData(value: unknown): CVData {
  const raw = asRecord(value);
  const base = emptyCV();
  const items = (v: unknown) => Array.isArray(v) ? v.slice(0, 30).map(asRecord) : [];
  const customSections = sanitizeCustomSections(raw.customSections);
  const sectionOrder = sanitizeSectionOrder(raw.sectionOrder, customSections);
  const hiddenSections = sanitizeHiddenSections(raw.hiddenSections, sectionOrder);
  return {
    ...base,
    fullName: safeText(raw.fullName, 120), title: safeText(raw.title, 160),
    email: safeText(raw.email, 160), phone: safeText(raw.phone, 60),
    location: safeText(raw.location, 160), website: safeText(raw.website, 240),
    summary: safeText(raw.summary, 4000) || safeText(raw.careerObjective, 2000), // BD migration: objective may live only in careerObjective
    skills: safeTextList(raw.skills, 60, 100), languages: safeTextList(raw.languages, 30, 100),
    experience: items(raw.experience).map((e, i) => ({
      id: safeText(e.id, 80) || `exp-${i + 1}`, role: safeText(e.role, 160),
      company: safeText(e.company, 200), start: safeText(e.start, 40),
      end: safeText(e.end, 40), current: e.current === true, description: safeText(e.description, 6000),
    })),
    education: items(raw.education).map((e, i) => ({
      id: safeText(e.id, 80) || `edu-${i + 1}`, school: safeText(e.school, 200),
      degree: safeText(e.degree, 160), field: safeText(e.field, 200),
      start: safeText(e.start, 40), end: safeText(e.end, 40), description: safeText(e.description, 3000),
      exam: safeText(e.exam, 160), board: safeText(e.board, 200), group: safeText(e.group, 160), year: safeText(e.year, 40), result: safeText(e.result, 80),
    })),
    projects: items(raw.projects).map((p, i) => ({
      id: safeText(p.id, 80) || `proj-${i + 1}`, name: safeText(p.name, 200),
      link: safeText(p.link, 300), description: safeText(p.description, 4000),
    })),
    template: isTemplateId(raw.template) ? raw.template : "professional",
    accent: typeof raw.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.accent) ? raw.accent : ACCENTS[0].value,
    photo: sanitizePhoto(raw.photo),
    language: isCvLanguage(raw.language) ? raw.language : "en",
    careerObjective: safeText(raw.careerObjective, 2000),
    declaration: safeText(raw.declaration, 2000),
    references: items(raw.references).map((r, i) => ({
      id: safeText(r.id, 80) || `ref-${i + 1}`, name: safeText(r.name, 160), designation: safeText(r.designation, 160),
      organization: safeText(r.organization, 200), phone: safeText(r.phone, 60), email: safeText(r.email, 160),
    })),
    bd: {
      fatherName: safeText(asRecord(raw.bd).fatherName, 160),
      motherName: safeText(asRecord(raw.bd).motherName, 160),
      dateOfBirth: safeText(asRecord(raw.bd).dateOfBirth, 60),
      nationality: safeText(asRecord(raw.bd).nationality, 80),
      religion: safeText(asRecord(raw.bd).religion, 80),
      maritalStatus: safeText(asRecord(raw.bd).maritalStatus, 60),
      presentAddress: safeText(asRecord(raw.bd).presentAddress, 300),
      permanentAddress: safeText(asRecord(raw.bd).permanentAddress, 300),
      nid: safeText(asRecord(raw.bd).nid, 60),
      bloodGroup: safeText(asRecord(raw.bd).bloodGroup, 20),
    },
    fontFamily: raw.fontFamily === "serif" ? "serif" : "sans",
    fontSize: raw.fontSize === "s" || raw.fontSize === "l" ? raw.fontSize : "m",
    sectionOrder,
    hiddenSections,
    customSections,
  };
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
  "Bengali (Fluent)",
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
  category: "international" | "bd-asia";
  name: string;
  blurb: string;
  bestFor: string[];
  seoDescription: string;
}[] = [
  {
    id: "professional",
    category: "international",
    name: "Professional",
    blurb: "Classic, centered header. Safe for any industry and ATS-friendly.",
    bestFor: ["Corporate roles", "Finance & administration", "First CVs"],
    seoDescription:
      "A free, ATS-friendly professional CV template with a classic centred header. Download a clean one‑page A4 PDF in minutes — no signup, no watermark.",
  },
  {
    id: "modern",
    category: "international",
    name: "Modern",
    blurb: "Coloured sidebar layout. Bold, contemporary, great for tech & marketing.",
    bestFor: ["Tech & startups", "Marketing", "Designers"],
    seoDescription:
      "A free modern CV template with a coloured sidebar, skills chips and space for your photo. Generates a polished one‑page PDF instantly.",
  },
  {
    id: "minimal",
    category: "international",
    name: "Minimal",
    blurb: "Lots of whitespace, clean typography. Understated and elegant.",
    bestFor: ["Experienced professionals", "Academia", "Consultants"],
    seoDescription:
      "A free minimal CV template with generous whitespace and elegant serif typography. Understated, ATS‑safe and ready to download as PDF.",
  },
  {
    id: "executive",
    category: "international",
    name: "Executive",
    blurb: "Serif elegance with fine rules and generous spacing. Boardroom-ready.",
    bestFor: ["Managers & senior roles", "Finance & law", "Senior leadership"],
    seoDescription:
      "A free executive CV template with serif elegance, fine rules and generous spacing. Boardroom‑ready and downloadable as a one‑page PDF.",
  },
  {
    id: "creative",
    category: "international",
    name: "Creative",
    blurb: "Bold coloured header band. Great for design, marketing and portfolios.",
    bestFor: ["Design & portfolios", "Marketing & social media", "Media & content"],
    seoDescription:
      "A free creative CV template with a bold coloured header band and optional photo. Perfect for designers and marketers — download the PDF free.",
  },
  {
    id: "compact",
    category: "international",
    name: "Compact",
    blurb: "Dense single-column layout that fits more on one page. Fully ATS-safe text.",
    bestFor: ["ATS applications", "Long work histories", "One‑page constraints"],
    seoDescription:
      "A free compact CV template that fits more experience on one page while staying fully ATS‑readable. Download a dense, clean A4 PDF free.",
  },
  {
    id: "timeline",
    category: "international",
    name: "Timeline",
    blurb: "Dates in a left column with a fine guide line, so your career reads at a glance. Single reading flow, ATS-safe.",
    bestFor: ["Career progression", "Project-based work", "Mid-level professionals"],
    seoDescription:
      "A free timeline CV template with dates in a left column and a fine guide line, so your career history reads at a glance. ATS‑safe text, one‑page A4 PDF, no signup.",
  },
  {
    id: "bold",
    category: "international",
    name: "Bold",
    blurb: "Large left-aligned name under a thick accent bar, with plain-text skills in clean columns. Confident and ATS-safe.",
    bestFor: ["Sales & business roles", "Leadership applications", "Standing out on one page"],
    seoDescription:
      "A free bold CV template with a thick accent bar, a large left‑aligned name and plain‑text skill columns. Confident, ATS‑safe and ready to download as a one‑page PDF.",
  },
  {
    id: "bd-govt",
    category: "bd-asia",
    name: "BD Govt / Bank",
    blurb: "Bangladesh government and bank CV format with personal details, education table, declaration and signature.",
    bestFor: ["Bangladesh government jobs", "Bank applications", "NGO / formal CVs"],
    seoDescription:
      "A free Bangladesh government CV format template with personal details, education table, declaration and references. Download a clean A4 PDF in English or Bangla.",
  },
  {
    id: "bd-classic",
    category: "bd-asia",
    name: "BD Classic",
    blurb: "Traditional Bangladeshi biodata style with serif headings, photo top-right, personal details and education tables, declaration and signature.",
    bestFor: ["Bangladesh government jobs", "Bank applications", "Formal biodata CVs"],
    seoDescription:
      "A free traditional Bangladesh biodata CV template with serif headings, personal details and education tables, declaration and signature. Download a clean A4 PDF in English or Bangla.",
  },
  {
    id: "bd-modern",
    category: "bd-asia",
    name: "BD Modern",
    blurb: "Bangladeshi CV format with an accent photo header band, sidebar personal details and a clean education table.",
    bestFor: ["Bank and corporate jobs in Bangladesh", "Modern BD applications", "NGO / formal CVs"],
    seoDescription:
      "A free modern Bangladesh CV template with photo header band, sidebar details and education table. Download a clean A4 PDF in English or Bangla.",
  },
  {
    id: "asia-biodata",
    category: "bd-asia",
    name: "Asia Biodata",
    blurb: "Table-heavy biodata format used across Bangladesh, India and Pakistan for government and private applications.",
    bestFor: ["South Asian government applications", "Biodata requests", "Formal table formats"],
    seoDescription:
      "A free Asia biodata CV template with table-heavy personal details and education sections for Bangladesh, India and Pakistan applications. Download an A4 PDF in English or Bangla.",
  },
  {
    id: "bd-govt-2",
    category: "bd-asia",
    name: "BD Govt Classic 2",
    blurb: "A second Bangladesh government classic with structured personal details, education table and formal declaration.",
    bestFor: ["Bangladesh government jobs", "Bank applications", "Formal biodata CVs"],
    seoDescription:
      "A free Bangladesh government CV template (Classic 2) with structured personal details, education table and declaration. Download a clean A4 PDF in English or Bangla.",
  },
  {
    id: "bank-modern",
    category: "bd-asia",
    name: "Bank Modern",
    blurb: "Modern Bangladesh bank CV with a clean header, sharp sections and formal details for banking roles.",
    bestFor: ["Bank jobs in Bangladesh", "Corporate BD roles", "Professional applications"],
    seoDescription:
      "A free modern Bangladesh bank CV template with clean header, structured sections and formal details. Download a clean A4 PDF in English or Bangla.",
  },
  {
    id: "creative-dark",
    category: "international",
    name: "Creative Dark",
    blurb: "Dark accent header with crisp white content blocks — bold, modern and still readable.",
    bestFor: ["Design & creative roles", "Marketing portfolios", "Modern tech roles"],
    seoDescription:
      "A free creative dark CV template with a bold dark header and clean white content blocks. Download a polished one-page A4 PDF free.",
  },
  {
    id: "minimal-serif",
    category: "international",
    name: "Minimal Serif",
    blurb: "Elegant serif typography with airy spacing and fine rules for a calm, premium feel.",
    bestFor: ["Senior professionals", "Academia & research", "Consulting roles"],
    seoDescription:
      "A free minimal serif CV template with elegant typography, airy spacing and fine rules. Download a clean one-page A4 PDF free.",
  },
];

export type TemplateCategory = "international" | "bd-asia";

export function templateCategory(id: TemplateId): TemplateCategory {
  return id === "bd-govt" || id === "bd-classic" || id === "bd-modern" || id === "asia-biodata" || id === "bd-govt-2" || id === "bank-modern" ? "bd-asia" : "international";
}

/** Bangladeshi/Asian formats share the BD fields, education table and declaration. */
export function isBDTemplate(id: TemplateId): boolean {
  return templateCategory(id) === "bd-asia";
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

// Default ids are fixed strings so the first render is deterministic
// (Next.js prerenders client components). "Add" buttons pass uid() explicitly.
export function emptyExperience(id = "exp-1"): Experience {
  return { id, role: "", company: "", start: "", end: "", current: false, description: "" };
}

export function emptyEducation(id = "edu-1"): Education {
  return { id, school: "", degree: "", field: "", start: "", end: "", description: "", exam: "", board: "", group: "", year: "", result: "" };
}

export function emptyProject(id = "proj-1"): Project {
  return { id, name: "", link: "", description: "" };
}

export function emptyReference(id = "ref-1"): Reference {
  return { id, name: "", designation: "", organization: "", phone: "", email: "" };
}

export function emptyBDPersonal(): BDPersonal {
  return { fatherName: "", motherName: "", dateOfBirth: "", nationality: "", religion: "", maritalStatus: "", presentAddress: "", permanentAddress: "", nid: "", bloodGroup: "" };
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
    careerObjective: "",
    declaration: "",
    references: [],
    bd: emptyBDPersonal(),
    fontFamily: "sans",
    fontSize: "m",
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
    customSections: [],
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
  careerObjective: "",
  declaration: "",
  references: [],
  bd: { fatherName: "", motherName: "", dateOfBirth: "", nationality: "", religion: "", maritalStatus: "", presentAddress: "", permanentAddress: "", nid: "", bloodGroup: "" },
  fontFamily: "sans",
  fontSize: "m",
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
  customSections: [],
};

/** Bangladeshi sample person (BD Govt format) — used when the UI is Bangla or a BD template is selected. */
export const sampleBDEN: CVData = {
  "fullName": "Md. Rahim Uddin",
  "title": "Assistant Officer (General)",
  "email": "rahim.uddin@email.com",
  "phone": "+880 1712-345678",
  "location": "Dhaka, Bangladesh",
  "website": "",
  "summary": "To build a career in a reputed government/bank organization where I can apply my finance knowledge, integrity, and dedication to public service.",
  "skills": [
    "MS Office",
    "Banking Operations",
    "Customer Service",
    "Report Writing",
    "Cash Handling",
    "Computer Literacy"
  ],
  "languages": [
    "Bengali (Native)",
    "English (Fluent)"
  ],
  "experience": [
    {
      "id": "e1",
      "role": "Junior Officer",
      "company": "Sonali Bank PLC",
      "start": "2021",
      "end": "",
      "current": true,
      "description": "Handled 2000+ customer transactions and account opening\nPrepared daily branch reports with 98% accuracy"
    }
  ],
  "education": [
    {
      "id": "ed1",
      "exam": "MBA",
      "board": "University of Dhaka",
      "group": "Finance",
      "year": "2020",
      "result": "CGPA 3.65/4.00",
      "school": "University of Dhaka",
      "degree": "MBA",
      "field": "Finance",
      "start": "2018",
      "end": "2020",
      "description": "CGPA 3.65/4.00"
    },
    {
      "id": "ed2",
      "exam": "BBA",
      "board": "University of Dhaka",
      "group": "Finance",
      "year": "2018",
      "result": "CGPA 3.50/4.00",
      "school": "University of Dhaka",
      "degree": "BBA",
      "field": "Finance",
      "start": "2014",
      "end": "2018",
      "description": "CGPA 3.50/4.00"
    },
    {
      "id": "ed3",
      "exam": "HSC",
      "board": "Dhaka Board",
      "group": "Business Studies",
      "year": "2014",
      "result": "GPA 5.00/5.00",
      "school": "Dhaka College",
      "degree": "HSC",
      "field": "Business Studies",
      "start": "2012",
      "end": "2014",
      "description": "GPA 5.00/5.00"
    },
    {
      "id": "ed4",
      "exam": "SSC",
      "board": "Dhaka Board",
      "group": "Business Studies",
      "year": "2012",
      "result": "GPA 5.00/5.00",
      "school": "Motijheel Govt. Boys' High School",
      "degree": "SSC",
      "field": "Business Studies",
      "start": "2010",
      "end": "2012",
      "description": "GPA 5.00/5.00"
    }
  ],
  "projects": [],
  "template": "bd-govt",
  "accent": "#1e3a5f",
  "photo": "",
  "language": "en",
  "careerObjective": "To build a career in a reputed government/bank organization where I can apply my finance knowledge, integrity, and dedication to public service.",
  "declaration": "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.",
  "references": [
    {
      "id": "r1",
      "name": "Dr. Kamal Hossain",
      "designation": "Professor",
      "organization": "University of Dhaka",
      "phone": "+880 1811-000000",
      "email": "kamal@example.com"
    },
    {
      "id": "r2",
      "name": "Mr. Anisur Rahman",
      "designation": "Branch Manager",
      "organization": "Sonali Bank PLC",
      "phone": "+880 1911-000000",
      "email": "anisur@example.com"
    }
  ],
  "bd": {
    "fatherName": "Md. Abdul Karim",
    "motherName": "Mrs. Ayesha Begum",
    "dateOfBirth": "01 Jan 1997",
    "nationality": "Bangladeshi",
    "religion": "Islam",
    "maritalStatus": "Unmarried",
    "presentAddress": "House 12, Road 5, Mirpur, Dhaka-1216",
    "permanentAddress": "Vill: Shibpur, P.O: Shibpur, Dist: Narsingdi",
    "nid": "",
    "bloodGroup": "B+"
  },
  fontFamily: "sans",
  fontSize: "m",
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
  customSections: [],
};

export const sampleBDBN: CVData = {
  "fullName": "মোঃ রহিম উদ্দিন",
  "title": "সহকারী কর্মকর্তা (সাধারণ)",
  "email": "rahim.uddin@email.com",
  "phone": "+880 1712-345678",
  "location": "ঢাকা, বাংলাদেশ",
  "website": "",
  "summary": "একটি সুনামধন্য সরকারি/ব্যাংক প্রতিষ্ঠানে আর্থিক জ্ঞান, সততা ও নিষ্ঠার সাথে জনসেবায় নিয়োজিত হয়ে ক্যারিয়ার গড়তে চাই।",
  "skills": [
    "এমএস অফিস",
    "ব্যাংকিং কার্যক্রম",
    "গ্রাহক সেবা",
    "প্রতিবেদন লেখা",
    "ক্যাশ হ্যান্ডলিং",
    "কম্পিউটার দক্ষতা"
  ],
  "languages": [
    "বাংলা (মাতৃভাষা)",
    "ইংরেজি (সাবলীল)"
  ],
  "experience": [
    {
      "id": "e1",
      "role": "জুনিয়র কর্মকর্তা",
      "company": "সোনালী ব্যাংক পিএলসি",
      "start": "২০২১",
      "end": "",
      "current": true,
      "description": "২০০০+ গ্রাহকের লেনদেন ও হিসাব খোলা পরিচালনা করেছি\n৯৮% নির্ভুলতায় দৈনিক শাখা প্রতিবেদন প্রস্তুত করেছি"
    }
  ],
  "education": [
    {
      "id": "ed1",
      "exam": "এমবিএ",
      "board": "ঢাকা বিশ্ববিদ্যালয়",
      "group": "ফিন্যান্স",
      "year": "২০২০",
      "result": "সিজিপিএ ৩.৬৫/৪.০০",
      "school": "ঢাকা বিশ্ববিদ্যালয়",
      "degree": "এমবিএ",
      "field": "ফিন্যান্স",
      "start": "২০১৮",
      "end": "২০২০",
      "description": "সিজিপিএ ৩.৬৫/৪.০০"
    },
    {
      "id": "ed2",
      "exam": "বিবিএ",
      "board": "ঢাকা বিশ্ববিদ্যালয়",
      "group": "ফিন্যান্স",
      "year": "২০১৮",
      "result": "সিজিপিএ ৩.৫০/৪.০০",
      "school": "ঢাকা বিশ্ববিদ্যালয়",
      "degree": "বিবিএ",
      "field": "ফিন্যান্স",
      "start": "২০১৪",
      "end": "২০১৮",
      "description": "সিজিপিএ ৩.৫০/৪.০০"
    },
    {
      "id": "ed3",
      "exam": "এইচএসসি",
      "board": "ঢাকা বোর্ড",
      "group": "ব্যবসায় শিক্ষা",
      "year": "২০১৪",
      "result": "জিপিএ ৫.০০/৫.০০",
      "school": "ঢাকা কলেজ",
      "degree": "এইচএসসি",
      "field": "ব্যবসায় শিক্ষা",
      "start": "২০১২",
      "end": "২০১৪",
      "description": "জিপিএ ৫.০০/৫.০০"
    },
    {
      "id": "ed4",
      "exam": "এসএসসি",
      "board": "ঢাকা বোর্ড",
      "group": "ব্যবসায় শিক্ষা",
      "year": "২০১২",
      "result": "জিপিএ ৫.০০/৫.০০",
      "school": "মতিঝিল সরকারি বালক উচ্চ বিদ্যালয়",
      "degree": "এসএসসি",
      "field": "ব্যবসায় শিক্ষা",
      "start": "২০১০",
      "end": "২০১২",
      "description": "জিপিএ ৫.০০/৫.০০"
    }
  ],
  "projects": [],
  "template": "bd-govt",
  "accent": "#1e3a5f",
  "photo": "",
  "language": "bn",
  "careerObjective": "একটি সুনামধন্য সরকারি/ব্যাংক প্রতিষ্ঠানে আর্থিক জ্ঞান, সততা ও নিষ্ঠার সাথে জনসেবায় নিয়োজিত হয়ে ক্যারিয়ার গড়তে চাই।",
  "declaration": "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।",
  "references": [
    {
      "id": "r1",
      "name": "ড. কামাল হোসেন",
      "designation": "অধ্যাপক",
      "organization": "ঢাকা বিশ্ববিদ্যালয়",
      "phone": "+৮৮০ ১৮১১-০০০০০০",
      "email": "kamal@example.com"
    },
    {
      "id": "r2",
      "name": "জনাব আনিসুর রহমান",
      "designation": "শাখা ব্যবস্থাপক",
      "organization": "সোনালী ব্যাংক পিএলসি",
      "phone": "+৮৮০ ১৯১১-০০০০০০",
      "email": "anisur@example.com"
    }
  ],
  "bd": {
    "fatherName": "মোঃ আব্দুল করিম",
    "motherName": "মোসাঃ আয়েশা বেগম",
    "dateOfBirth": "০১ জানুয়ারি ১৯৯৭",
    "nationality": "বাংলাদেশী",
    "religion": "ইসলাম",
    "maritalStatus": "অবিবাহিত",
    "presentAddress": "বাড়ি ১২, রোড ৫, মিরপুর, ঢাকা-১২১৬",
    "permanentAddress": "গ্রাম: শিবপুর, ডাকঘর: শিবপুর, জেলা: নরসিংদী",
    "nid": "",
    "bloodGroup": "বি+"
  },
  fontFamily: "sans",
  fontSize: "m",
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  hiddenSections: [],
  customSections: [],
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
    if (typeof encoded !== "string" || encoded.length === 0 || encoded.length > 120_000 || !/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
    const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64.padEnd(b64.length + ((4 - (b64.length % 4)) % 4), "=");
    const json = decodeURIComponent(escape(atob(padded)));
    if (json.length > 90_000) return null;
    return sanitizeCVData(JSON.parse(json));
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
