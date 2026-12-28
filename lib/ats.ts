import type { CVData } from "@/lib/cv";

export interface AtsSectionScore {
  label: string;
  score: number; // 0-100
  tip: string;
}

export interface AtsAnalysis {
  score: number; // 0-100 overall
  keywordScore: number;
  matched: string[];
  missing: string[];
  sections: AtsSectionScore[];
  tips: string[];
}

const STOPWORDS = new Set([
  "the", "and", "for", "with", "you", "your", "our", "are", "will", "this", "that", "have", "has", "can", "all", "any",
  "job", "role", "work", "team", "using", "used", "use", "skills", "experience", "years", "year", "ability", "strong",
  "excellent", "good", "great", "including", "about", "from", "into", "who", "what", "when", "where", "their", "they",
  "them", "then", "than", "more", "most", "other", "some", "such", "only", "also", "been", "being", "both", "each",
  "within", "across", "looking", "seeking", "required", "requirements", "responsibilities", "qualifications",
  "opportunity", "company", "business", "support", "help", "ensure", "provide", "develop", "working", "collaborate",
  "candidates", "candidate", "ideal", "must", "should", "would", "there", "here", "while", "which", "these", "those",
]);

/** Curated skills employers name explicitly — matched as phrases, not fragments. */
const SKILL_DICTIONARY = [
  "javascript", "typescript", "react", "next.js", "node.js", "python", "sql", "excel", "wordpress", "figma",
  "photoshop", "illustrator", "seo", "google analytics", "crm", "hubspot", "salesforce", "accounting", "payroll",
  "vat", "invoicing", "reconciliation", "customer service", "customer support", "project management", "autocad",
  "communication", "leadership", "negotiation", "scheduling", "data entry", "inventory", "logistics", "quality",
  "testing", "accessibility", "rest api", "rest apis", "git", "agile", "scrum", "marketing", "copywriting",
  "social media", "email marketing", "brand", "microsoft office", "google workspace", "customer relations",
  "problem solving", "conflict resolution", "time management", "public speaking", "teaching", "lesson planning",
  "patient care", "triage", "bilingual", "multilingual", "heavy lifting", "defensive driving", "route planning",
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function terms(text: string): string[] {
  return normalize(text).match(/[a-z][a-z0-9+#.-]{1,30}/g) ?? [];
}

/** Top keywords from a job description: repeated terms + named skills. */
export function extractKeywords(jd: string): string[] {
  const norm = normalize(jd);
  const counts = new Map<string, number>();
  for (const t of terms(jd)) {
    const clean = t.replace(/^[.-]+|[.-]+$/g, "");
    if (clean.length < 3 || STOPWORDS.has(clean)) continue;
    counts.set(clean, (counts.get(clean) ?? 0) + 1);
  }
  const frequent = [...counts.entries()]
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([w]) => w)
    .slice(0, 30);
  const skills = SKILL_DICTIONARY.filter((s) => norm.includes(s));
  return [...new Set([...skills, ...frequent])].slice(0, 40);
}

function containsTerm(haystackNorm: string, term: string): boolean {
  const t = normalize(term).trim();
  if (!t) return false;
  // Whole-word-ish match so "java" doesn't match "javascript" exports etc.
  const escaped = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(haystackNorm);
}

function quantifierRatio(text: string): number {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length === 0) return 0;
  const withNumbers = lines.filter((l) => /\d/.test(l)).length;
  return Math.round((withNumbers / lines.length) * 100);
}

export function analyzeText(cvText: string, jd: string): AtsAnalysis {
  const keywords = extractKeywords(jd);
  const normCv = normalize(cvText);
  const matched = keywords.filter((k) => containsTerm(normCv, k));
  const missing = keywords.filter((k) => !containsTerm(normCv, k));
  const keywordScore = keywords.length ? Math.round((matched.length / keywords.length) * 100) : 0;

  const hasEmail = /[\w.+-]+@[\w-]+\.[\w.]+/.test(cvText);
  const hasPhone = /(\+\d[\d\s-]{6,}|\d{3}[\s-]\d{3,})/.test(cvText);
  const contactScore = (hasEmail ? 50 : 0) + (hasPhone ? 50 : 0);

  const bulletsText = cvText;
  const quant = quantifierRatio(bulletsText);
  const experienceScore = Math.round(Math.min(100, quant * 1.6));

  const sections: AtsSectionScore[] = [
    {
      label: "Contact info",
      score: contactScore,
      tip: contactScore === 100 ? "Email and phone both easy to find." : "Add a professional email and phone number under your name.",
    },
    {
      label: "Experience evidence",
      score: experienceScore,
      tip:
        experienceScore >= 60
          ? "Most bullets include numbers — recruiters and ATS both love that."
          : "Add numbers to your bullets (%, €, counts, time saved) — quantified results rank higher.",
    },
    {
      label: "Skills section",
      score: Math.min(100, (cvText.match(/skills/gi)?.length ?? 0) >= 1 ? 70 : 30),
      tip: "Keep a clearly labelled Skills section with the tools from the job advert.",
    },
  ];

  const overall = keywords.length
    ? Math.round(keywordScore * 0.6 + sections.reduce((a, s) => a + s.score, 0) / sections.length * 0.4)
    : Math.round(sections.reduce((a, s) => a + s.score, 0) / sections.length);

  const tips: string[] = [];
  if (missing.length) tips.push(`Add these missing keywords where they’re true: ${missing.slice(0, 8).join(", ")}.`);
  if (experienceScore < 60) tips.push("Quantify at least half your experience bullets (%, counts, time).");
  if (contactScore < 100) tips.push("Make email and phone impossible to miss at the top.");
  if (!tips.length) tips.push("Strong match — just tailor the summary line to each employer before sending.");

  return { score: overall, keywordScore, matched, missing, sections, tips };
}

export function cvToText(data: CVData): string {
  const parts: string[] = [
    data.fullName,
    data.title,
    data.email,
    data.phone,
    data.location,
    data.website,
    "Profile",
    data.summary,
    "Experience",
    ...data.experience.map((e) => `${e.role} ${e.company} ${e.start} ${e.end}\n${e.description}`),
    "Education",
    ...data.education.map((e) => `${e.school} ${e.degree} ${e.field} ${e.description}`),
    "Projects",
    ...data.projects.map((p) => `${p.name} ${p.link} ${p.description}`),
    "Skills",
    data.skills.join(", "),
    "Languages",
    data.languages.join(", "),
  ];
  return parts.join("\n");
}

export function analyzeCVData(data: CVData, jd: string): AtsAnalysis {
  const analysis = analyzeText(cvToText(data), jd);
  const skillHits = data.skills.filter((s) => extractKeywords(jd).some((k) => normalize(s).includes(k) || k.includes(normalize(s))));
  const skillsScore = Math.min(100, data.skills.length >= 6 ? 80 + skillHits.length * 4 : data.skills.length * 12);
  const summaryLen = data.summary.trim().length;
  const overviewScore = summaryLen >= 120 ? 100 : summaryLen >= 40 ? 60 : 20;
  const sections: AtsSectionScore[] = [
    ...analysis.sections.slice(0, 2),
    {
      label: "Skills coverage",
      score: skillsScore,
      tip:
        data.skills.length >= 6
          ? `${data.skills.length} skills listed — keep the ones from the advert first.`
          : "List at least 6 skills, prioritising tools named in the job advert.",
    },
    {
      label: "Summary",
      score: overviewScore,
      tip: overviewScore >= 100 ? "Summary is substantial enough to prove value fast." : "Expand your summary to 2–4 sentences with a measurable achievement.",
    },
    {
      label: "Education",
      score: data.education.some((e) => e.school.trim()) ? 90 : 10,
      tip: data.education.some((e) => e.school.trim()) ? "Education is present and parseable." : "Add your education — ATS screens often require it.",
    },
  ];
  const overall = Math.round(analysis.keywordScore * 0.55 + (sections.reduce((a, s) => a + s.score, 0) / sections.length) * 0.45);
  const tips = [...analysis.tips];
  if (data.skills.length < 6) tips.unshift("Add more skills (aim for 6–10) using the advert’s vocabulary.");
  return { ...analysis, score: overall, sections, tips: [...new Set(tips)].slice(0, 5) };
}
