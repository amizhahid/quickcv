import {
  emptyEducation,
  emptyExperience,
  sanitizeCVData,
  uid,
  type BDPersonal,
  type CVData,
  type CvLanguage,
  type Education,
  type Experience,
  type Project,
  type Reference,
  type TemplateId,
} from "./cv.ts";

export type CvImportErrorCode =
  | "bad_pdf"
  | "pdf_scanned"
  | "bad_docx"
  | "bad_json"
  | "bad_backup"
  | "empty"
  | "no_fields"
  | "unsupported"
  | "too_large"
  | "generic";

export class CvImportError extends Error {
  code: CvImportErrorCode;
  constructor(code: CvImportErrorCode, message?: string) {
    super(message ?? code);
    this.name = "CvImportError";
    this.code = code;
  }
}

export type ImportFieldKey =
  | "fullName"
  | "title"
  | "email"
  | "phone"
  | "location"
  | "website"
  | "summary"
  | "declaration"
  | "experience"
  | "education"
  | "skills"
  | "languages"
  | "projects"
  | "references"
  | "bd"
  | "design";

export type ImportFormat = "pdf" | "docx" | "json" | "txt";

export interface ImportedCvData {
  fullName?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;
  summary?: string;
  careerObjective?: string;
  declaration?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  languages?: string[];
  projects?: Project[];
  references?: Reference[];
  bd?: Partial<BDPersonal>;
  template?: TemplateId;
  accent?: string;
  photo?: string;
  language?: CvLanguage;
}

export interface ParsedImport {
  format: ImportFormat;
  imported: ImportedCvData;
  fields: ImportFieldKey[];
}

type SectionKey = "summary" | "experience" | "education" | "skills" | "languages" | "projects" | "references" | "personal" | "declaration";

const HEADING_ALIASES: Record<SectionKey, string[]> = {
  summary: [
    "profile", "professional summary", "summary", "career objective", "objective", "about", "about me",
    "resumo profissional", "objetivo profissional", "perfil",
    "resumen profesional", "objetivo profesional", "perfil profesional",
    "résumé professionnel", "objectif professionnel", "profil",
    "পেশাগত সারসংক্ষেপ", "ক্যারিয়ার উদ্দেশ্য", "সারসংক্ষেপ", "উদ্দেশ্য", "প্রোফাইল",
  ],
  experience: [
    "experience", "work experience", "professional experience", "employment", "employment history",
    "experiência", "experiência profissional", "experiencia", "experiencia profesional",
    "expérience", "expérience professionnelle",
    "অভিজ্ঞতা", "কাজের অভিজ্ঞতা", "পেশাগত অভিজ্ঞতা",
  ],
  education: [
    "education", "qualifications", "academic background", "academic qualifications",
    "educação", "formação", "educación", "formación", "éducation", "formation",
    "শিক্ষা", "শিক্ষাগত যোগ্যতা",
  ],
  skills: [
    "skills", "core skills", "technical skills", "key skills", "skills & languages",
    "competências", "habilidades", "compétences", "দক্ষতা", "মূল দক্ষতা", "দক্ষতা ও ভাষা",
  ],
  languages: ["languages", "idiomas", "langues", "ভাষা", "ভাষাসমূহ"],
  projects: ["projects", "projetos", "proyectos", "projets", "প্রকল্প"],
  references: ["references", "referees", "referências", "referencias", "références", "রেফারেন্স"],
  personal: [
    "personal details", "personal information", "personal data",
    "dados pessoais", "datos personales", "informations personnelles", "ব্যক্তিগত তথ্য",
  ],
  declaration: ["declaration", "declaração", "declaración", "déclaration", "ঘোষণা"],
};

function normalizeHeading(line: string): string {
  return line
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[:\-–—]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const HEADING_LOOKUP: Record<string, SectionKey> = {};
for (const [key, aliases] of Object.entries(HEADING_ALIASES) as [SectionKey, string[]][]) {
  for (const alias of aliases) {
    HEADING_LOOKUP[normalizeHeading(alias)] = key;
    // Keep raw Bengali entries too (normalizeHeading leaves them unchanged).
    HEADING_LOOKUP[alias.trim().toLowerCase()] = key;
  }
}

function headingOf(line: string): SectionKey | null {
  return HEADING_LOOKUP[normalizeHeading(line)] ?? null;
}

const BULLET_RE = /^\s*(?:[•·▪◦●○*-]|\u2013|\u2014)\s*/;
const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const URL_RE = /(?:https?:\/\/|www\.)[^\s·|•]+|(?:linkedin\.com|github\.com)\/[^\s·|•]+|[a-z0-9-]+\.(?:com|net|org|io|dev|design|me|co|cv|info|bd)(?:\/[^\s·|•]*)?/i;
const PHONE_RE = /(?:\+?[\d০-৯][\d০-৯\s().-]{6,}[\d০-৯])/;
const MONTH = "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";

function isContactLine(line: string): boolean {
  return EMAIL_RE.test(line) || PHONE_RE.test(line) || /https?:\/\/|linkedin\.com\//i.test(line) || line.split("·").length >= 3;
}

function splitTokens(text: string): string[] {
  return text
    .replace(/^[•·]\s*/g, "")
    .split(/[•·|;\n\t]+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function splitList(text: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of text.split(/[•·|;\n,\t]+/)) {
    const item = raw.replace(/\s+/g, " ").trim();
    if (!item || /^[-–—]+$/.test(item)) continue;
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(item);
    }
  }
  return out;
}

function parseDateRange(raw: string): { start: string; end: string; current: boolean; present: boolean } {
  const text = raw.replace(/[()]/g, "").replace(/\s+/g, " ").trim();
  const m = text.match(new RegExp(`((?:${MONTH}\\s+)?(?:19|20)\\d{2}|[০-৯]{4})\\s*(?:—|–|-|to|থেকে)\\s*((?:${MONTH}\\s+)?(?:19|20)\\d{2}|[০-৯]{4}|Present|Current|Now|বর্তমান)`, "i"));
  if (!m) {
    const single = text.match(/(?:19|20)\d{2}|[০-৯]{4}/);
    return single ? { start: single[0], end: "", current: false, present: false } : { start: "", end: "", current: false, present: false };
  }
  const start = m[1].trim();
  const endRaw = m[2].trim();
  const current = /^(present|current|now|বর্তমান)$/i.test(endRaw);
  return { start, end: current ? "" : endRaw, current, present: true };
}

function findDateRange(line: string): { range: ReturnType<typeof parseDateRange>; rest: string; found: boolean } {
  // Prefer a parenthesised range at the end: "Role — Company (2022 — Present)".
  const paren = line.match(/\(([^()]*(?:(?:19|20)\d{2}|[০-৯]{4})[^()]*|[^()]*(?:present|current|বর্তমান)[^()]*)\)\s*$/i);
  if (paren) {
    const range = parseDateRange(paren[1]);
    if (range.present || range.start) {
      return { range, rest: line.slice(0, paren.index).trim(), found: true };
    }
  }
  const trailing = line.match(new RegExp(`((?:${MONTH}\\s+)?(?:19|20)\\d{2}|[০-৯]{4})\\s*(?:—|–|-|to|থেকে)\\s*((?:${MONTH}\\s+)?(?:19|20)\\d{2}|[০-৯]{4}|Present|Current|Now|বর্তমান)\\s*$`, "i"));
  if (trailing) {
    return { range: parseDateRange(trailing[0]), rest: line.slice(0, trailing.index).trim(), found: true };
  }
  return { range: parseDateRange(""), rest: line, found: false };
}

function parseExperienceLines(lines: string[]): Experience[] {
  const entries: Experience[] = [];
  let current: Experience | null = null;
  const desc: string[] = [];

  function flush() {
    if (!current) return;
    current.description = desc.join("\n").trim();
    entries.push(current);
    current = null;
    desc.length = 0;
  }

  for (const rawLine of lines) {
    const line = rawLine.replace(/\s+/g, " ").trim();
    if (!line) continue;
    const hadBullet = BULLET_RE.test(line);
    const clean = line.replace(BULLET_RE, "").trim();
    const date = findDateRange(clean);
    const onlyDate = date.found && !date.rest.replace(/[|·•\s-]+/g, " ").trim();
    if (current && onlyDate && !current.start && !current.end) {
      current.start = date.range.start;
      current.end = date.range.end;
      current.current = date.range.current;
      continue;
    }
    const hasRoleCompanySep = /\s+[—–]\s+|\s+-\s+/.test(date.rest) || /\s+at\s+/i.test(date.rest) || /\s+@\s+/.test(date.rest);
    const looksLikeEntry = (date.found && !onlyDate) || (hasRoleCompanySep && clean.length <= 140);
    if (looksLikeEntry) {
      flush();
      let role = date.rest;
      let company = "";
      const sepMatch = date.rest.match(/^(.+?)\s+[—–]\s+(.+)$/);
      if (sepMatch) {
        role = sepMatch[1].trim();
        company = sepMatch[2].trim();
      } else {
        const at = date.rest.match(/^(.+?)\s+(?:at|@)\s+(.+)$/i);
        if (at) {
          role = at[1].trim();
          company = at[2].trim();
        }
      }
      role = role.replace(/^[-–—•·|]\s*/, "").replace(/\s*\|\s*$/, "").trim();
      company = company.replace(/^[-–—•·|]\s*/, "").trim();
      current = {
        id: uid(),
        role,
        company,
        start: date.range.start,
        end: date.range.end,
        current: date.range.current,
        description: "",
      };
      continue;
    }
    if (!current) {
      if (!hadBullet && clean.length <= 120) {
        current = { id: uid(), role: clean, company: "", start: "", end: "", current: false, description: "" };
      }
      continue;
    }
    if (!current.company && desc.length === 0 && !hadBullet && clean.length <= 90) {
      current.company = clean;
      continue;
    }
    desc.push(clean);
  }
  flush();
  return entries.filter((e) => e.role || e.company || e.description);
}

function parseEducationLines(lines: string[]): Education[] {
  const entries: Education[] = [];
  const tableHeader = lines.find((l) => /\t/.test(l) && /(exam|board|result|year|পরীক্ষা|বোর্ড|ফলাফল|সাল)/i.test(l));
  if (tableHeader) {
    const headers = tableHeader.split(/\t+/).map((h) => h.trim().toLowerCase());
    const findCol = (words: string[]) => headers.findIndex((h) => words.some((w) => h.includes(w)));
    const cExam = findCol(["exam", "পরীক্ষা"]);
    const cBoard = findCol(["board", "university", "বোর্ড", "বিশ্ববিদ্যালয়"]);
    const cGroup = findCol(["group", "subject", "বিভাগ", "বিষয়"]);
    const cYear = findCol(["year", "সাল"]);
    const cResult = findCol(["result", "ফলাফল"]);
    for (const line of lines) {
      if (line === tableHeader || !/\t/.test(line)) continue;
      const cells = line.split(/\t+/).map((c) => c.replace(/\s+/g, " ").trim());
      const exam = cExam >= 0 ? cells[cExam] ?? "" : cells[0] ?? "";
      const board = cBoard >= 0 ? cells[cBoard] ?? "" : cells[1] ?? "";
      const group = cGroup >= 0 ? cells[cGroup] ?? "" : cells[2] ?? "";
      const year = cYear >= 0 ? cells[cYear] ?? "" : "";
      const result = cResult >= 0 ? cells[cResult] ?? "" : "";
      if (!exam && !board && !group) continue;
      entries.push({ id: uid(), school: board, degree: exam, field: group, start: "", end: year, description: result, exam, board, group, year, result });
    }
    if (entries.length) return entries;
  }

  let cur: Education | null = null;
  function flush() {
    if (!cur) return;
    if (cur.school || cur.degree || cur.field || cur.description || cur.result) entries.push(cur);
    cur = null;
  }
  function fresh(): Education {
    return { id: uid(), school: "", degree: "", field: "", start: "", end: "", description: "" };
  }

  for (const raw of lines) {
    const line = raw.replace(/\s+/g, " ").trim();
    if (!line) continue;
    if (/^(exam|পরীক্ষা)\b/i.test(line) && /(board|result|ফলাফল)/i.test(line)) continue;
    const hadBullet = BULLET_RE.test(line);
    const clean = line.replace(BULLET_RE, "").trim();
    const date = findDateRange(clean);
    const onlyDate = date.found && !date.rest.replace(/[|·•\s-]+/g, " ").trim();

    if (onlyDate) {
      if (!cur) cur = fresh();
      cur.start = date.range.start;
      cur.end = date.range.end;
      continue;
    }
    const tokens = splitTokens(clean);
    const multiToken = /[·•|\t]/.test(line) && tokens.length >= 2;
    if (multiToken) {
      if (!cur) cur = fresh();
      let range = date.range;
      const filtered: string[] = [];
      for (const token of tokens) {
        const r = findDateRange(token).range;
        if (r.start || r.present) {
          if (!range.start && !range.present) range = r;
        } else {
          filtered.push(token);
        }
      }
      if (filtered.length === 1 && !cur.school && !cur.degree) {
        cur.school = filtered[0];
      } else {
        if (filtered[0] && !cur.degree) cur.degree = filtered[0];
        if (filtered[1] && !cur.field) cur.field = filtered[1];
        const result = filtered.slice(2).join(" · ");
        if (result) {
          cur.result = result;
          if (!cur.description.split("\n").includes(result)) cur.description = cur.description ? `${cur.description}\n${result}` : result;
        }
      }
      if (range.start) { cur.start = range.start; cur.end = range.end; }
      continue;
    }
    if (date.found && date.rest) {
      const rest = date.rest.replace(/\s*\|\s*$/, "").trim();
      if (cur && (hadBullet || /\d/.test(clean))) {
        if (!cur.start) { cur.start = date.range.start; cur.end = date.range.end; }
        if (rest && !cur.school) cur.school = rest;
        continue;
      }
      flush();
      cur = fresh();
      cur.school = rest;
      cur.start = date.range.start;
      cur.end = date.range.end;
      continue;
    }
    if (hadBullet) {
      if (!cur) cur = fresh();
      const result = clean;
      if (!cur.result) cur.result = result;
      if (!cur.description.split("\n").includes(result)) cur.description = cur.description ? `${cur.description}\n${result}` : result;
      continue;
    }
    if (/,/.test(clean) && cur && (cur.school || cur.start) && !cur.degree) {
      const parts = clean.split(",").map((p) => p.trim()).filter(Boolean);
      cur.degree = parts[0] ?? "";
      cur.field = parts.slice(1).join(", ");
      continue;
    }
    // Plain line: if we already have a school, this is likely degree details or a new school.
    if (cur && cur.school && !cur.degree) {
      if (/,/.test(clean)) {
        const parts = clean.split(",").map((p) => p.trim()).filter(Boolean);
        cur.degree = parts[0] ?? "";
        cur.field = parts.slice(1).join(", ");
      } else {
        cur.degree = clean;
      }
      continue;
    }
    const looksLikeSchool = /(university|universidade|universidad|université|college|school|institute|academy|polytechnic|board|বিশ্ববিদ্যালয়|কলেজ|স্কুল|মহাবিদ্যালয়|বোর্ড)/i.test(clean);
    if (cur && cur.degree && !looksLikeSchool) {
      if (!cur.result) cur.result = clean;
      if (!cur.description.split("\n").includes(clean)) cur.description = cur.description ? `${cur.description}\n${clean}` : clean;
      continue;
    }
    flush();
    cur = fresh();
    cur.school = clean;
  }
  flush();
  return entries;
}

export function extractFieldsFromText(rawText: string): ImportedCvData {
  const normalized = rawText.replace(/\r\n?/g, "\n").replace(/\u00a0/g, " ");
  const lines = normalized
    .split("\n")
    .map((l) => l.replace(/[ \t]+/g, (m) => (m.includes("\t") ? "\t" : " ")).trim())
    .filter((l) => l.length > 0);
  if (!lines.length) throw new CvImportError("empty");

  const firstHeadingIdx = lines.findIndex((l) => headingOf(l) !== null);
  const headerLines = firstHeadingIdx >= 0 ? lines.slice(0, firstHeadingIdx) : lines.slice(0, 3);
  const sections: Partial<Record<SectionKey, string[]>> = {};
  let current: SectionKey | null = null;
  const start = firstHeadingIdx >= 0 ? firstHeadingIdx : headerLines.length;
  for (let i = start; i < lines.length; i += 1) {
    const line = lines[i];
    const heading = headingOf(line);
    if (heading) {
      current = heading;
      if (!sections[current]) sections[current] = [];
      continue;
    }
    if (!current) continue;
    sections[current]!.push(line);
  }

  const imported: ImportedCvData = {};
  const header = headerLines.filter((l) => l.trim());
  const contactLines = header.filter((l) => EMAIL_RE.test(l) || PHONE_RE.test(l) || URL_RE.test(l) || /https?:\/\//i.test(l));
  const contactText = contactLines.join("\n");
  const emailMatch = contactText.match(EMAIL_RE);
  if (emailMatch) imported.email = emailMatch[0].trim();
  let restContact = emailMatch ? contactText.replace(emailMatch[0], " ") : contactText;
  const phoneMatch = restContact.match(PHONE_RE);
  if (phoneMatch) {
    const digits = (phoneMatch[0].match(/[\d০-৯]/g) ?? [])
      .map((ch) => (/[০-৯]/.test(ch) ? String("০১২৩৪৫৬৭৮৯".indexOf(ch)) : ch))
      .join("");
    if (digits.length >= 7) {
      imported.phone = phoneMatch[0].trim();
      restContact = restContact.replace(phoneMatch[0], " ");
    }
  }
  const urlMatch = restContact.match(URL_RE);
  if (urlMatch) {
    imported.website = urlMatch[0].trim();
    restContact = restContact.replace(urlMatch[0], " ");
  }
  const nameCandidate = header.find((l) => !isContactLine(l) && !/^(curriculum vitae|resume|cv)$/i.test(l.trim()));
  if (nameCandidate) {
    const idx = header.indexOf(nameCandidate);
    imported.fullName = nameCandidate.trim().slice(0, 120);
    const titleCandidate = header.slice(idx + 1).find((l) => !isContactLine(l) && l.trim().length > 1);
    if (titleCandidate) {
      let title = titleCandidate.trim().slice(0, 140);
      if (/^[A-Z][A-Z0-9 &()./-]+$/.test(title) && title.includes(" ")) {
        title = title.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
      }
      imported.title = title;
    }
  }
  // Location: leftover tokens from the contact line only (not the name/title).
  const locTokens = splitTokens(restContact.replace(/\n/g, " · "))
    .map((t) => t.replace(/^[,\s]+|[,\s]+$/g, "").trim())
    .filter((t) => t && !EMAIL_RE.test(t) && !/^https?:/i.test(t) && !/^\+?[\d\s().-]{5,}$/.test(t) && !/^[\d০-৯\s().+-]+$/.test(t));
  const locationToken = locTokens.find((t) => !/^[·•|]+$/.test(t));
  if (locationToken) imported.location = locationToken.slice(0, 140);
  if (imported.email && !imported.location && contactLines.length) {
    const fallback = contactLines
      .join(" · ")
      .split(/[·•|]/)
      .map((s) => s.trim())
      .find((s) => s && !EMAIL_RE.test(s) && !PHONE_RE.test(s) && !URL_RE.test(s));
    if (fallback) imported.location = fallback.slice(0, 140);
  }

  if (sections.summary?.length) {
    imported.summary = sections.summary.join(" ").replace(/\s+/g, " ").trim();
  }
  if (sections.experience?.length) {
    const exp = parseExperienceLines(sections.experience);
    if (exp.length) imported.experience = exp;
  }
  if (sections.education?.length) {
    const edu = parseEducationLines(sections.education);
    if (edu.length) imported.education = edu;
  }
  if (sections.skills?.length) {
    const rawSkills = sections.skills.join("\n");
    let skills = splitList(rawSkills);
    // PDF chip rows may lose separators (e.g. "JavaScript React"); split simple space-only rows.
    if (skills.length === 1 && /\s/.test(skills[0]) && !/[•·|;,\t]/.test(rawSkills) && skills[0].length <= 80) {
      const words = skills[0].split(/\s+/).filter(Boolean);
      if (words.length >= 2 && words.every((w) => /^[A-Z0-9+#.]/.test(w))) skills = words;
    }
    if (skills.length) imported.skills = skills;
  }
  if (sections.languages?.length) {
    const langs = splitList(sections.languages.join("\n"));
    if (langs.length) imported.languages = langs;
  }
  if (sections.projects?.length) {
    const projects = sections.projects
      .map((line) => line.replace(BULLET_RE, "").trim())
      .filter(Boolean)
      .map((name) => ({ id: uid(), name: name.slice(0, 140), link: "", description: "" }));
    if (projects.length) imported.projects = projects;
  }
  if (sections.declaration?.length) {
    imported.declaration = sections.declaration.join(" ").replace(/\s+/g, " ").trim();
  }
  if (sections.personal?.length) {
    const bd: Partial<BDPersonal> = {};
    const map: Record<string, keyof BDPersonal> = {
      "father's name": "fatherName", "পিতার নাম": "fatherName",
      "mother's name": "motherName", "মাতার নাম": "motherName",
      "date of birth": "dateOfBirth", "জন্ম তারিখ": "dateOfBirth",
      nationality: "nationality", "জাতীয়তা": "nationality",
      religion: "religion", "ধর্ম": "religion",
      "marital status": "maritalStatus", "বৈবাহিক অবস্থা": "maritalStatus",
      "present address": "presentAddress", "বর্তমান ঠিকানা": "presentAddress",
      "permanent address": "permanentAddress", "স্থায়ী ঠিকানা": "permanentAddress",
      nid: "nid", "national id": "nid", "জাতীয় পরিচয়পত্র": "nid",
      "blood group": "bloodGroup", "রক্তের গ্রুপ": "bloodGroup",
    };
    for (const line of sections.personal) {
      const parts = line.split(/\t+|\s{2,}/).map((p) => p.trim());
      if (parts.length >= 2) {
        const key = map[parts[0].toLowerCase()];
        if (key && parts[1]) bd[key] = parts.slice(1).join(" ").trim();
      }
    }
    if (Object.keys(bd).length) imported.bd = bd;
  }

  const detected = importedFieldKeys(imported);
  const meaningful = detected.filter((key) => key !== "fullName" && key !== "title" && key !== "location");
  if (!detected.length || !meaningful.length) throw new CvImportError("no_fields");
  return imported;
}

export function importedFieldKeys(imported: ImportedCvData): ImportFieldKey[] {
  const keys: ImportFieldKey[] = [];
  const scalar: (keyof ImportedCvData)[] = ["fullName", "title", "email", "phone", "location", "website", "summary", "declaration"];
  for (const key of scalar) {
    const value = imported[key];
    if (typeof value === "string" && value.trim()) keys.push(key as ImportFieldKey);
  }
  if (imported.experience?.length) keys.push("experience");
  if (imported.education?.length) keys.push("education");
  if (imported.skills?.length) keys.push("skills");
  if (imported.languages?.length) keys.push("languages");
  if (imported.projects?.length) keys.push("projects");
  if (imported.references?.length) keys.push("references");
  if (imported.bd && Object.values(imported.bd).some((v) => typeof v === "string" && v.trim())) keys.push("bd");
  if (imported.template || imported.accent || imported.photo || imported.language) keys.push("design");
  return keys;
}

export function hasAnyImportedField(imported: ImportedCvData): boolean {
  return importedFieldKeys(imported).length > 0;
}

function isBlankExperience(e: Experience): boolean {
  return !e.role.trim() && !e.company.trim() && !e.description.trim() && !e.start.trim() && !e.end.trim();
}

function isBlankEducation(e: Education): boolean {
  return !e.school.trim() && !e.degree.trim() && !e.field.trim() && !e.description.trim() && !(e.exam ?? "").trim() && !(e.board ?? "").trim();
}

function isBlankProject(p: Project): boolean {
  return !p.name.trim() && !p.link.trim() && !p.description.trim();
}

function isBlankReference(r: Reference): boolean {
  return !r.name.trim() && !r.designation.trim() && !r.organization.trim() && !r.phone.trim() && !r.email.trim();
}

function uniqueList(parts: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of parts) {
    const v = item.trim();
    if (!v) continue;
    const key = v.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      out.push(v);
    }
  }
  return out;
}

function mergeEntries<T extends { id: string }>(existing: T[], incoming: T[], blank: (item: T) => boolean): T[] {
  const cleanedExisting = existing.filter((item) => !blank(item));
  const keys = new Set(cleanedExisting.map((item) => JSON.stringify({ ...item, id: "x" })));
  const out = [...cleanedExisting];
  for (const raw of incoming) {
    if (blank(raw)) continue;
    const key = JSON.stringify({ ...raw, id: "x" });
    if (keys.has(key)) continue;
    keys.add(key);
    out.push({ ...raw, id: uid() });
  }
  return out;
}

/** Merge selected imported fields into the current draft; unselected fields and existing entries are preserved. */
export function mergeImportedCv(current: CVData, imported: ImportedCvData, selected: ImportFieldKey[]): CVData {
  const picked = new Set(selected);
  const next: CVData = {
    ...current,
    bd: { ...current.bd },
    experience: [...current.experience],
    education: [...current.education],
    projects: [...current.projects],
    references: [...current.references],
    skills: [...current.skills],
    languages: [...current.languages],
  };

  const scalarKeys = ["fullName", "title", "email", "phone", "location", "website", "summary", "declaration"] as const;
  for (const key of scalarKeys) {
    if (!picked.has(key)) continue;
    const value = imported[key];
    if (typeof value === "string" && value.trim()) next[key] = value.trim();
  }
  if (picked.has("summary") && typeof imported.careerObjective === "string" && imported.careerObjective.trim()) {
    next.careerObjective = imported.careerObjective.trim();
  }
  if (picked.has("experience") && imported.experience?.length) {
    next.experience = mergeEntries(next.experience, imported.experience, isBlankExperience);
  }
  if (picked.has("education") && imported.education?.length) {
    next.education = mergeEntries(next.education, imported.education, isBlankEducation);
    if (!next.education.length) next.education = [emptyEducation()];
  }
  if (picked.has("skills") && imported.skills?.length) {
    next.skills = uniqueList([...next.skills, ...imported.skills]);
  }
  if (picked.has("languages") && imported.languages?.length) {
    next.languages = uniqueList([...next.languages, ...imported.languages]);
  }
  if (picked.has("projects") && imported.projects?.length) {
    next.projects = mergeEntries(next.projects, imported.projects, isBlankProject);
  }
  if (picked.has("references") && imported.references?.length) {
    next.references = mergeEntries(next.references, imported.references, isBlankReference);
  }
  if (picked.has("bd") && imported.bd) {
    for (const [key, value] of Object.entries(imported.bd) as [keyof BDPersonal, string | undefined][]) {
      if (typeof value === "string" && value.trim()) next.bd[key] = value.trim();
    }
  }
  if (picked.has("design")) {
    if (imported.template) next.template = imported.template;
    if (imported.accent) next.accent = imported.accent;
    if (imported.photo !== undefined) next.photo = imported.photo;
    if (imported.language) next.language = imported.language;
  }
  if (!next.experience.length) next.experience = [emptyExperience()];
  return next;
}

export interface CvBackupFile {
  app: "QuickCV.cv";
  kind: "quickcv-cv-backup";
  version: 1;
  exportedAt: string;
  data: CVData;
}

export function serializeCvBackup(data: CVData): string {
  const payload: CvBackupFile = {
    app: "QuickCV.cv",
    kind: "quickcv-cv-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
  return JSON.stringify(payload, null, 2);
}

export function backupFilename(data: CVData): string {
  const base = (data.fullName || "QuickCV")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
  return `${base || "QuickCV"}-backup.json`;
}

export function parseCvBackup(text: string): ParsedImport {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new CvImportError("bad_json");
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new CvImportError("bad_backup");
  const wrapper = raw as Record<string, unknown>;
  const candidate = wrapper.kind === "quickcv-cv-backup" && wrapper.data && typeof wrapper.data === "object"
    ? wrapper.data
    : raw;
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) throw new CvImportError("bad_backup");
  const obj = candidate as Record<string, unknown>;
  const recognized = ["fullName", "title", "email", "phone", "location", "website", "summary", "skills", "languages", "experience", "education", "projects", "references", "careerObjective", "template", "accent", "bd"];
  if (!recognized.some((k) => k in obj)) throw new CvImportError("bad_backup");
  const data = sanitizeCVData(obj);
  const imported: ImportedCvData = {
    fullName: data.fullName,
    title: data.title,
    email: data.email,
    phone: data.phone,
    location: data.location,
    website: data.website,
    summary: data.summary,
    careerObjective: data.careerObjective,
    declaration: data.declaration,
    experience: data.experience.filter((e) => !isBlankExperience(e)),
    education: data.education.filter((e) => !isBlankEducation(e)),
    skills: data.skills,
    languages: data.languages,
    projects: data.projects.filter((p) => !isBlankProject(p)),
    references: data.references.filter((r) => !isBlankReference(r)),
    bd: data.bd,
    template: data.template,
    accent: data.accent,
    photo: data.photo,
    language: data.language,
  };
  // Drop empty scalar values so the preview only shows what is present.
  for (const key of ["fullName", "title", "email", "phone", "location", "website", "summary", "careerObjective", "declaration"] as const) {
    if (typeof imported[key] === "string" && !imported[key]!.trim()) delete imported[key];
  }
  if (!imported.experience?.length) delete imported.experience;
  if (!imported.education?.length) delete imported.education;
  if (!imported.skills?.length) delete imported.skills;
  if (!imported.languages?.length) delete imported.languages;
  if (!imported.projects?.length) delete imported.projects;
  if (!imported.references?.length) delete imported.references;
  if (!imported.bd || !Object.values(imported.bd).some((v) => typeof v === "string" && v.trim())) delete imported.bd;
  const fields = importedFieldKeys(imported);
  if (!fields.length) throw new CvImportError("no_fields");
  return { format: "json", imported, fields };
}
