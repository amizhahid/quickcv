export type AiWriteMode = "improve_summary" | "improve_experience" | "write_summary";

export type AiWriteRequest = {
  mode: AiWriteMode;
  language: string;
  text?: string;
  title?: string;
  role?: string;
  company?: string;
  experience?: string[];
  skills?: string[];
};

const DEFAULT_BASE_URL = "https://api.groq.com/openai/v1";
const DEFAULT_MODELS = [
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
  "openai/gpt-oss-20b",
] as const;
const MAX_TEXT = 4000;
const MAX_TITLE = 120;
const MAX_ROLE = 120;
const MAX_COMPANY = 120;
const MAX_LIST_ITEMS = 8;
const MAX_LIST_ITEM = 500;

export function isAiConfigured(): boolean {
  return Boolean(process.env.AI_API_KEY?.trim());
}

export function getAiConfig() {
  const explicitModel = process.env.AI_MODEL?.trim();
  return {
    apiKey: process.env.AI_API_KEY?.trim() || "",
    baseUrl: (process.env.AI_BASE_URL?.trim() || DEFAULT_BASE_URL).replace(/\/$/, ""),
    models: explicitModel ? [explicitModel] : [...DEFAULT_MODELS],
  };
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim().slice(0, MAX_LIST_ITEM))
    .filter(Boolean)
    .slice(0, MAX_LIST_ITEMS);
}

const LANG_NAMES: Record<string, string> = {
  en: "English",
  pt: "Portuguese",
  es: "Spanish",
  fr: "French",
  bn: "Bengali",
};

export function sanitizeAiWriteRequest(raw: unknown): AiWriteRequest | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const mode = r.mode;
  if (mode !== "improve_summary" && mode !== "improve_experience" && mode !== "write_summary") return null;
  const language = clean(r.language, 10).toLowerCase() || "en";
  const req: AiWriteRequest = {
    mode,
    language,
    text: clean(r.text, MAX_TEXT),
    title: clean(r.title, MAX_TITLE),
    role: clean(r.role, MAX_ROLE),
    company: clean(r.company, MAX_COMPANY),
    experience: cleanList(r.experience),
    skills: cleanList(r.skills),
  };
  if ((mode === "improve_summary" || mode === "improve_experience") && !req.text) return null;
  if (mode === "write_summary" && !req.title && !(req.experience && req.experience.length) && !(req.skills && req.skills.length)) return null;
  return req;
}

function buildPrompt(req: AiWriteRequest): { system: string; user: string } {
  const langName = LANG_NAMES[req.language] || "English";
  const system = [
    `You are a careful CV writing assistant.`,
    `Write in ${langName} only.`,
    `Only use facts provided by the user. Never invent employers, dates, numbers, degrees, certifications, or achievements.`,
    `If a metric is missing but would help, use a clear placeholder like [X]% or [X] instead of inventing a number.`,
    `Keep names, employers, dates, and tools exactly as given when present.`,
    `Return only the requested CV text. No markdown fences, no explanations, no preamble.`,
  ].join(" ");

  if (req.mode === "improve_summary") {
    return {
      system,
      user: [
        `Rewrite this CV professional summary/objective to be clearer and stronger.`,
        `Keep it truthful and grounded in the original text.`,
        req.title ? `Target job title: ${req.title}` : "",
        `Original summary:`,
        req.text || "",
      ].filter(Boolean).join("\n"),
    };
  }

  if (req.mode === "improve_experience") {
    return {
      system,
      user: [
        `Rewrite this CV experience description as concise achievement bullets.`,
        `One bullet per line. Start each line with "- ".`,
        `Keep the same role/company context and do not add new facts.`,
        req.role ? `Role: ${req.role}` : "",
        req.company ? `Company: ${req.company}` : "",
        `Original description:`,
        req.text || "",
      ].filter(Boolean).join("\n"),
    };
  }

  // write_summary
  const exp = (req.experience || []).filter(Boolean).slice(0, 6);
  const skills = (req.skills || []).filter(Boolean).slice(0, 12);
  return {
    system,
    user: [
      `Write a professional CV summary (2-4 sentences) based only on the details below.`,
      `Do not invent employers, dates, or numbers.`,
      req.title ? `Job title: ${req.title}` : "",
      skills.length ? `Skills: ${skills.join(", ")}` : "",
      exp.length ? `Experience highlights:\n${exp.map((e) => `- ${e}`).join("\n")}` : "",
      `Return only the summary text.`,
    ].filter(Boolean).join("\n"),
  };
}

export async function generateAiText(req: AiWriteRequest): Promise<string> {
  const { apiKey, baseUrl, models } = getAiConfig();
  if (!apiKey) throw new Error("AI_NOT_CONFIGURED");

  const { system, user } = buildPrompt(req);
  let lastError: (Error & { status?: number; detail?: string }) | null = null;

  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: req.mode === "improve_experience" ? 350 : 220,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });

    if (!response.ok) {
      let detail = "";
      try { detail = (await response.text()).slice(0, 300); } catch { /* ignore */ }
      const err = new Error(`AI_PROVIDER_${response.status}${detail ? `:${detail}` : ""}`) as Error & { status?: number; detail?: string };
      err.status = response.status;
      err.detail = detail;
      lastError = err;
      const canRotate = i < models.length - 1 && (response.status === 429 || response.status === 404);
      console.error("[ai-writer] provider request failed", { status: response.status, model, willTryNext: canRotate });
      if (canRotate) continue;
      throw err;
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>;
    };
    const text = payload?.choices?.[0]?.message?.content?.trim() || "";
    if (!text) throw new Error("AI_EMPTY");
    // Guard against accidental fences/preamble
    return text.replace(/^```[a-z]*\n?/i, "").replace(/\n?```$/i, "").trim().slice(0, MAX_TEXT);
  }

  throw lastError || new Error("AI_PROVIDER_EXHAUSTED");
}
