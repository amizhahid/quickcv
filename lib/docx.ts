import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";
import type { CVData } from "./cv.ts";
import { isBDTemplate } from "./cv.ts";
import { cvLabels } from "./i18n.ts";

const GREY = "64748B";
const BODY = "334155";
const INK = "0F172A";
const BORDER = "CBD5E1";
const HEAD_BG = "F8FAFC";

function safeAccent(accent: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(accent) ? accent.slice(1).toUpperCase() : "1E3A5F";
}

function heading(text: string, accent: string, font = "Arial", sz = (n:number)=>n): Paragraph {
  return new Paragraph({
    spacing: { before: 240, after: 100 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: accent, space: 3 } },
    children: [new TextRun({ text, bold: true, size: sz(22), color: accent, font })],
  });
}

function para(text: string, opts: { bold?: boolean; color?: string; size?: number; italics?: boolean; spacingAfter?: number; alignment?: (typeof AlignmentType)[keyof typeof AlignmentType]; font?: string } = {}): Paragraph {
  return new Paragraph({
    spacing: { after: opts.spacingAfter ?? 80 },
    alignment: opts.alignment,
    children: [
      new TextRun({
        text,
        bold: opts.bold,
        italics: opts.italics,
        color: opts.color ?? BODY,
        size: opts.size ?? 20,
      }),
    ],
  });
}

function bullet(text: string, font = "Arial", sz = (n:number)=>n): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 40 },
    children: [new TextRun({ text, size: sz(20), color: BODY, font })],
  });
}

const CELL_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
};
const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
  insideVertical: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
};

function cell(text: string, opts: { bold?: boolean; width?: number; shade?: string } = {}): TableCell {
  return new TableCell({
    width: opts.width ? { size: opts.width, type: WidthType.PERCENTAGE } : undefined,
    shading: opts.shade ? { fill: opts.shade } : undefined,
    borders: CELL_BORDERS,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: [
      new Paragraph({
        spacing: { after: 0 },
        children: [new TextRun({ text, bold: opts.bold, size: 18, color: opts.bold ? INK : BODY })],
      }),
    ],
  });
}

function keyValueTable(rows: [string, string][]): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: rows.map(
      ([k, v]) =>
        new TableRow({
          children: [cell(k, { bold: true, width: 34, shade: HEAD_BG }), cell(v, { width: 66 })],
        }),
    ),
  });
}

function educationTable(headers: string[], rows: string[][]): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h) => cell(h, { bold: true, shade: HEAD_BG })),
      }),
      ...rows.map((r) => new TableRow({ children: r.map((v) => cell(v)) })),
    ],
  });
}

function dateRange(start: string, end: string, current?: boolean, present = "Present"): string {
  if (!start && !end && !current) return "";
  if (current) return `${start || "…"} — ${present}`;
  if (start && end) return `${start} — ${end}`;
  return start || end || "";
}

function bulletLines(text: string): string[] {
  return text.split("\n").map((l) => l.trim().replace(/^[-•]\s*/, "")).filter(Boolean);
}

/** Build a Word (.docx) document for any of the 10 templates, EN or BN. */
export function buildCvDocx(data: CVData): Document {
  const accent = safeAccent(data.accent);
  const labels = cvLabels(data.language);
  const name = data.fullName.trim() || "Your Name";
  const bd = isBDTemplate(data.template);
  const isBn = data.language === "bn";
  const font = data.fontFamily === "serif" ? "Times New Roman" : "Arial";
  const sizeScale = data.fontSize === "s" ? 0.92 : data.fontSize === "l" ? 1.08 : 1;
  const sz = (n: number) => Math.round(n * sizeScale);
  const contact = [data.email, data.phone, data.location, data.website].filter(Boolean).join("  ·  ");
  const children: (Paragraph | Table)[] = [];

  // Header
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
      children: [new TextRun({ text: name, bold: true, size: 44, color: INK })],
    }),
  );
  if (data.title.trim()) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [new TextRun({ text: data.title.trim().toUpperCase(), bold: true, size: 22, color: accent })],
      }),
    );
  }
  if (contact) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [new TextRun({ text: contact, size: 19, color: GREY })],
      }),
    );
  }

  const summary = (data.summary || data.careerObjective || "").trim();
  const order = (data.sectionOrder && data.sectionOrder.length ? data.sectionOrder : ["summary", "experience", "education", "projects", "skills", "languages", "references", "bd"]) as string[];
  const hidden = new Set<string>((data.hiddenSections || []) as string[]);
  const customById = new Map((data.customSections || []).map((s) => [s.id, s]));

  const pushSummary = () => {
    if (!summary) return;
    children.push(heading(bd ? labels.careerObjective : labels.profile, accent, font, sz));
    children.push(para(summary));
  };
  const pushBd = () => {
    if (!bd) return;
    const b = data.bd;
    const rows: [string, string][] = [
      [labels.fatherName, b.fatherName],
      [labels.motherName, b.motherName],
      [labels.dateOfBirth, b.dateOfBirth],
      [labels.nationality, b.nationality],
      [labels.religion, b.religion],
      [labels.maritalStatus, b.maritalStatus],
      [labels.presentAddress, b.presentAddress],
      [labels.permanentAddress, b.permanentAddress],
      [labels.nid, b.nid],
      [labels.bloodGroup, b.bloodGroup],
    ].filter(([, v]) => Boolean(v && String(v).trim())) as [string, string][];
    if (rows.length) {
      children.push(heading(labels.personalDetails, accent, font, sz));
      children.push(keyValueTable(rows));
    }
  };
  const pushEducation = () => {
    const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
    if (!eduRows.length) return;
    children.push(heading(labels.education, accent, font, sz));
    if (bd) {
      children.push(educationTable([labels.exam, labels.board, labels.group, labels.year, labels.result], eduRows.map((e) => [e.exam || e.degree || "", e.board || e.school || "", e.group || e.field || "", e.year || e.end || e.start || "", e.result || ""])));
      children.push(para("", { spacingAfter: 20 }));
    } else {
      for (const e of eduRows) {
        children.push(para(e.school || e.degree || e.board || "", { bold: true, color: INK, size: 21 }));
        children.push(para([e.degree, e.field, e.result, dateRange(e.start, e.end)].filter(Boolean).join("  ·  "), { color: GREY, size: 18 }));
        for (const line of bulletLines(e.description)) children.push(bullet(line, font, sz));
      }
    }
  };
  const pushExperience = () => {
    const expItems = data.experience.filter((e) => e.role || e.company);
    if (!expItems.length) return;
    children.push(heading(labels.experience, accent, font, sz));
    for (const e of expItems) {
      children.push(new Paragraph({ spacing: { before: 100, after: 20 }, children: [new TextRun({ text: e.role || "Role", bold: true, size: 21, color: INK }), ...(e.company ? [new TextRun({ text: ` — ${e.company}`, size: 20, color: BODY })] : []), ...(dateRange(e.start, e.end, e.current, labels.present) ? [new TextRun({ text: `   (${dateRange(e.start, e.end, e.current, labels.present)})`, size: 18, color: GREY })] : [])] }));
      for (const line of bulletLines(e.description)) children.push(bullet(line, font, sz));
    }
  };
  const pushProjects = () => {
    const projects = data.projects.filter((p) => p.name);
    if (!projects.length) return;
    children.push(heading(labels.projects, accent, font, sz));
    for (const p of projects) {
      children.push(new Paragraph({ spacing: { before: 80, after: 20 }, children: [new TextRun({ text: p.name, bold: true, size: 21, color: INK }), ...(p.link ? [new TextRun({ text: `  ${p.link}`, size: 18, color: accent })] : [])] }));
      for (const line of bulletLines(p.description)) children.push(bullet(line, font, sz));
    }
  };
  const pushSkills = () => { if (!data.skills.length) return; children.push(heading(labels.skills, accent, font, sz)); children.push(para(data.skills.join(" • "))); };
  const pushLanguages = () => { if (!data.languages.length) return; children.push(heading(labels.languages, accent, font, sz)); children.push(para(data.languages.join(" • "))); };
  const pushReferences = () => {
    const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
    if (!refs.length) return;
    children.push(heading(labels.references, accent, font, sz));
    for (const r of refs) {
      children.push(new Paragraph({ spacing: { before: 80, after: 20 }, children: [new TextRun({ text: r.name || "", bold: true, size: 20, color: INK })] }));
      const lines = [r.designation, r.organization, r.phone, r.email].filter(Boolean);
      if (lines.length) children.push(para(lines.join("  ·  "), { size: 19 }));
    }
  };
  const pushCustom = (id: string) => {
    const section = customById.get(id);
    if (!section) return;
    const entries = (section.entries || []).filter((e) => e.title || e.subtitle || e.date || e.description);
    if (!entries.length && !section.title.trim()) return;
    children.push(heading(section.title.trim() || "Custom Section", accent));
    for (const e of entries) {
      children.push(new Paragraph({ spacing: { before: 80, after: 20 }, children: [new TextRun({ text: e.title || "", bold: true, size: 21, color: INK }), ...(e.subtitle ? [new TextRun({ text: ` — ${e.subtitle}`, size: 20, color: BODY })] : []), ...(e.date ? [new TextRun({ text: `   (${e.date})`, size: 18, color: GREY })] : [])] }));
      for (const line of bulletLines(e.description || "")) children.push(bullet(line, font, sz));
    }
  };

  for (const id of order) {
    if (hidden.has(id)) continue;
    if (id === "summary") pushSummary();
    else if (id === "bd") pushBd();
    else if (id === "education") pushEducation();
    else if (id === "experience") pushExperience();
    else if (id === "projects") pushProjects();
    else if (id === "skills") pushSkills();
    else if (id === "languages") pushLanguages();
    else if (id === "references") pushReferences();
    else if (id.startsWith("custom:")) pushCustom(id.slice("custom:".length));
  }

  // Declaration + signature (BD templates, or when the user filled a declaration)
  const declText = (data.declaration || (bd ? (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.") : "")).trim();
  if ((bd || declText) && !hidden.has("bd")) {
    children.push(heading(labels.declaration, accent, font, sz));
    children.push(para(declText));
    children.push(para("", { spacingAfter: 220 }));
    children.push(para(`${labels.signature}: ${name}`, { bold: true, color: INK }));
    children.push(para(isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________", { color: GREY, size: 18 }));
  }

  return new Document({
    creator: "QuickCV.cv",
    title: `${name} — CV`,
    description: "Created with QuickCV.cv",
    sections: [
      {
        properties: {
          page: { margin: { top: 900, bottom: 900, left: 900, right: 900 } },
        },
        children,
      },
    ],
  });
}

/** Document filename, e.g. "Ana-Silva-CV.docx". */
export function docxFilename(data: CVData): string {
  const base = (data.fullName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return `${base || "QuickCV"}-CV.docx`;
}

/** Generate the .docx in the browser and trigger a download (no server round-trip). */
export async function downloadCVDocx(data: CVData): Promise<void> {
  const doc = buildCvDocx(data);
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = docxFilename(data);
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
