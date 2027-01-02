import type { CVData } from "@/lib/cv";

export interface AtsSectionScore { label: string; score: number; tip: string }
export interface AtsAnalysis {
  score: number;
  keywordScore: number;
  matched: string[];
  missing: string[];
  sections: AtsSectionScore[];
  tips: string[];
}

const STOPWORDS = new Set(("the and for with you your our are will this that have has can all any job role work team using used use skills experience years year ability strong excellent good great including about from into who what when where their they them then than more most other some such only also been being both each within across looking seeking required requirements responsibilities qualifications opportunity company business support help ensure provide develop working collaborate candidates candidate ideal must should would there here while which these those").split(" "));
const SKILL_DICTIONARY = [
  "javascript","typescript","react","next.js","node.js","python","sql","excel","wordpress","figma","photoshop","illustrator","seo","google analytics","crm","hubspot","salesforce","accounting","payroll","vat","invoicing","reconciliation","customer service","customer support","project management","autocad","communication","leadership","negotiation","scheduling","data entry","inventory","logistics","quality","testing","accessibility","rest api","git","agile","scrum","marketing","copywriting","social media","email marketing","brand","microsoft office","google workspace","customer relations","problem solving","conflict resolution","time management","public speaking","teaching","lesson planning","patient care","triage","bilingual","multilingual","heavy lifting","defensive driving","route planning",
];
const SYNONYMS: Record<string, string[]> = {
  javascript: ["js"],
  "customer service": ["customer support", "client service"],
  "project management": ["project manager", "manage projects"],
  "problem solving": ["problem-solving"],
  "microsoft office": ["ms office", "office 365"],
  "google workspace": ["g suite"],
  "social media": ["social platforms"],
  "data entry": ["data input"],
};
function normalize(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9+#.\s-]/g, " ").replace(/\s+/g, " ").trim();
}
function hasPhrase(text: string, phrase: string): boolean {
  const haystack = " " + normalize(text).replace(/[^a-z0-9+#.]+/g, " ") + " ";
  const base = normalize(phrase);
  if (!base) return false;
  const variants = [base].concat(SYNONYMS[base] || []);
  return variants.some((variant) => {
    const term = normalize(variant).replace(/[.*+?^$|()[\]{}\\]/g, "\\$&");
    const stem = term.replace(/(?:s|es|ed|ing)$/i, "");
    return new RegExp("(^|[^a-z0-9])(?:" + term + "|" + stem + "(?:s|es|ed|ing)?)(?=$|[^a-z0-9])", "i").test(haystack);
  });
}
function tokenize(value: string): string[] {
  return normalize(value).match(/[a-z][a-z0-9+#.-]{1,30}/g) || [];
}
export function extractKeywords(jd: string): string[] {
  const counts = new Map<string, number>();
  for (const token of tokenize(jd)) {
    const clean = token.replace(/^[.-]+|[.-]+$/g, "");
    if (clean.length < 3 || STOPWORDS.has(clean)) continue;
    counts.set(clean, (counts.get(clean) || 0) + 1);
  }
  const frequent = Array.from(counts.entries()).filter((entry) => entry[1] >= 2)
    .sort((a, b) => b[1] - a[1]).slice(0, 24).map((entry) => entry[0]);
  const skills = SKILL_DICTIONARY.filter((skill) => hasPhrase(jd, skill));
  return Array.from(new Set(skills.concat(frequent))).slice(0, 36);
}
function experienceText(text: string): string {
  const lines = text.split(/\r?\n/);
  const output: string[] = [];
  let active = false;
  for (const line of lines) {
    const heading = normalize(line).replace(/:/g, "").trim();
    if (/^(experience|employment history|work history|professional experience)$/.test(heading)) {
      active = true;
      continue;
    }
    if (/^(education|skills|projects|languages|certifications|references)$/.test(heading)) active = false;
    if (active) output.push(line);
  }
  return output.join("\n");
}
function achievementScore(text: string): number {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const bullets = lines.filter((line) => /^[-•*▪]/.test(line));
  const candidates = bullets.length ? bullets : lines.filter((line) => line.length > 35);
  if (!candidates.length) return 0;
  const evidence = candidates.filter((line) => /[\d০-৯]|%|[$€£]|\b(increased|reduced|improved|delivered|managed|led|created|saved|achieved|trained|served|completed|maintained)\b/i.test(line)).length;
  return Math.round(evidence / candidates.length * 100);
}
function sectionScores(cvText: string, keywords: string[], matched: string[]): AtsSectionScore[] {
  const email = /[\w.+-]+@[\w-]+\.[\w.]+/.test(cvText);
  const phone = /(\+\d[\d\s()-]{6,}|\b\d{3}[\s-]\d{3,}\b)/.test(cvText);
  const contact = (email ? 50 : 0) + (phone ? 50 : 0);
  const expText = experienceText(cvText); const experience = achievementScore(expText.trim() ? expText : cvText);
  const skillsPresent = /(^|\n)\s*(skills|technical skills|core competencies)\s*[:\n]/i.test(cvText);
  const skills = keywords.length ? Math.round(matched.length / keywords.length * 100) : (skillsPresent ? 60 : 30);
  const summaryText = cvText.match(/(?:profile|summary|professional summary)\s*\n([\s\S]*?)(?=\n(?:experience|employment|education|skills|projects)\s*\n|$)/i);
  const summaryLength = summaryText && summaryText[1] ? summaryText[1].trim().length : 0;
  const summary = summaryLength >= 80 ? 100 : summaryLength >= 35 ? 65 : /(summary|profile|objective)/i.test(cvText) ? 50 : 20;
  const education = /(education|qualifications|bachelor|master|degree|university|college|hsc|ssc|b\.sc|m\.sc|bba|mba)/i.test(cvText) ? 80 : 25;
  return [
    { label: "Contact information", score: contact, tip: contact === 100 ? "Email and phone are present." : "Add a professional email and phone number." },
    { label: "Experience evidence", score: experience, tip: experience >= 60 ? "Several experience bullets show outcomes or measurable evidence." : "Describe what you did and the result; include truthful numbers where possible." },
    { label: "Relevant keywords", score: skills, tip: "Use terms from the advert only where they accurately describe your experience." },
    { label: "Professional summary", score: summary, tip: summary >= 65 ? "A readable summary is present." : "Add a concise summary tailored to this role." },
    { label: "Education section", score: education, tip: education >= 80 ? "An education section is present." : "Add an education or qualifications section if relevant." },
  ];
}
export function analyzeText(cvText: string, jd: string): AtsAnalysis {
  const keywords = extractKeywords(jd);
  const matched = keywords.filter((keyword) => hasPhrase(cvText, keyword));
  const missing = keywords.filter((keyword) => !hasPhrase(cvText, keyword));
  const keywordScore = keywords.length ? Math.round(matched.length / keywords.length * 100) : 0;
  const sections = sectionScores(cvText, keywords, matched);
  const quality = sections.reduce((sum, section) => sum + section.score, 0) / sections.length;
  const score = Math.round(keywords.length ? keywordScore * 0.65 + quality * 0.35 : quality);
  const tips: string[] = [];
  if (missing.length) tips.push("Consider adding these terms only if accurate: " + missing.slice(0, 8).join(", ") + ".");
  sections.filter((section) => section.score < 60).forEach((section) => tips.push(section.tip));
  if (!tips.length) tips.push("Tailor your examples to the employer's actual requirements.");
  return { score, keywordScore, matched, missing, sections, tips: Array.from(new Set(tips)).slice(0, 5) };
}
export function cvToText(data: CVData): string {
  return [
    data.fullName, data.title, data.email, data.phone, data.location, data.website,
    "Profile", data.summary, "Experience",
    ...data.experience.map((entry) => "• " + entry.role + " " + entry.company + " " + entry.start + " " + entry.end + "\n" + entry.description.split(/\r?\n/).map((line) => "• " + line).join("\n")),
    "Education", ...data.education.map((entry) => entry.school + " " + entry.degree + " " + entry.field + " " + entry.description),
    "Projects", ...data.projects.map((entry) => entry.name + " " + entry.link + " " + entry.description),
    "Skills", data.skills.join(", "), "Languages", data.languages.join(", "),
  ].join("\n");
}
export function analyzeCVData(data: CVData, jd: string): AtsAnalysis {
  return analyzeText(cvToText(data), jd);
}
