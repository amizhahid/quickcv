import { renderToBuffer } from "@react-pdf/renderer";
import CVDocument from "@/lib/pdf/CVDocument";
import { pdfFilename } from "@/lib/download-pdf";
import { ACCENTS, emptyCV, isCvLanguage, isTemplateId, sanitizePhoto, type CVData, type TemplateId } from "@/lib/cv";

function str(value: unknown, max: number): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function strList(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.slice(0, maxLen))
    .filter((v) => v.trim().length > 0)
    .slice(0, maxItems);
}

function idOf(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value.slice(0, 80) : fallback;
}

/** Coerce an untrusted request body into a bounded, well-formed CVData. */
function sanitizeCV(input: unknown): CVData {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const base = emptyCV();
  const template: TemplateId = isTemplateId(raw.template) ? raw.template : "professional";
  const accent =
    typeof raw.accent === "string" && /^#[0-9a-fA-F]{6}$/.test(raw.accent) ? raw.accent : ACCENTS[0].value;

  const listOf = (value: unknown) => (Array.isArray(value) ? value.slice(0, 30) : []);

  return {
    ...base,
    fullName: str(raw.fullName, 120),
    title: str(raw.title, 160),
    email: str(raw.email, 160),
    phone: str(raw.phone, 60),
    location: str(raw.location, 160),
    website: str(raw.website, 240),
    summary: str(raw.summary, 4000),
    skills: strList(raw.skills, 60, 100),
    languages: strList(raw.languages, 30, 100),
    experience: listOf(raw.experience).map((item, i) => {
      const e = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
      return {
        id: idOf(e.id, `exp-${i + 1}`),
        role: str(e.role, 160),
        company: str(e.company, 200),
        start: str(e.start, 40),
        end: str(e.end, 40),
        current: e.current === true,
        description: str(e.description, 6000),
      };
    }),
    education: listOf(raw.education).map((item, i) => {
      const e = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
      return {
        id: idOf(e.id, `edu-${i + 1}`),
        school: str(e.school, 200),
        field: str(e.field, 200),
        degree: str(e.degree, 160),
        start: str(e.start, 40),
        end: str(e.end, 40),
        description: str(e.description, 3000),
      };
    }),
    projects: listOf(raw.projects).map((item, i) => {
      const p = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
      return {
        id: idOf(p.id, `proj-${i + 1}`),
        name: str(p.name, 200),
        link: str(p.link, 300),
        description: str(p.description, 4000),
      };
    }),
    template,
    accent,
    photo: sanitizePhoto(raw.photo),
    language: isCvLanguage(raw.language) ? raw.language : "en",
  };
}

export async function POST(request: Request) {
  let data: CVData;
  try {
    data = sanitizeCV(await request.json());
  } catch {
    return Response.json({ error: "Invalid CV data." }, { status: 400 });
  }

  try {
    // @react-pdf requires the <Document> element itself; CVDocument is a
    // pure function (no hooks) returning that element.
    const buffer = await renderToBuffer(CVDocument({ data }));
    const filename = pdfFilename(data);
    return new Response(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Content-Length": String(buffer.length),
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("[api/pdf] generation failed", error);
    return Response.json({ error: "Could not generate the PDF." }, { status: 500 });
  }
}
