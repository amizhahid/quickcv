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
        font: opts.font ?? "Arial",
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

function cell(text: string, opts: { bold?: boolean; width?: number; shade?: string; font?: string } = {}): TableCell {
  return new TableCell({
    width: opts.width ? { size: opts.width, type: WidthType.PERCENTAGE } : undefined,
    shading: opts.shade ? { fill: opts.shade } : undefined,
    borders: CELL_BORDERS,
    margins: { top: 60, bottom: 60, left: 80, right: 80 },
    children: [
      new Paragraph({
        spacing: { after: 0 },
        children: [new TextRun({ text, bold: opts.bold, size: 18, color: opts.bold ? INK : BODY, font: opts.font ?? "Arial" })],
      }),
    ],
  });
}

function keyValueTable(rows: [string, string][], font = "Arial"): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: rows.map(
      ([k, v]) =>
        new TableRow({
          children: [cell(k, { bold: true, width: 34, shade: HEAD_BG, font }), cell(v, { width: 66, font })],
        }),
    ),
  });
}

function educationTable(headers: string[], rows: string[][], font = "Arial"): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: TABLE_BORDERS,
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h) => cell(h, { bold: true, shade: HEAD_BG, font })),
      }),
      ...rows.map((r) => new TableRow({ children: r.map((v) => cell(v, { font })) })),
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
      children: [new TextRun({ text: name, bold: true, size: sz(44), color: INK, font })],
    }),
  );
  if (data.title.trim()) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [new TextRun({ text: data.title.trim().toUpperCase(), bold: true, size: sz(22), color: accent, font })],
      }),
    );
  }
  if (contact) {
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 160 },
        children: [new TextRun({ text: contact, size: sz(19), color: GREY, font })],
      }),
    );
  }

  // Summary / objective
  const summary = (data.summary || data.careerObjective || "").trim();
  if (summary) {
    children.push(heading(bd ? labels.careerObjective : labels.profile, accent, font, sz));
    children.push(para(summary, { font }));
  }

  // Personal details table (BD / Asia templates)
  if (bd) {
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
    ].filter(([, v]) => Boolean(v && v.trim())) as [string, string][];
    if (rows.length) {
      children.push(heading(labels.personalDetails, accent, font, sz));
      children.push(keyValueTable(rows, font));
    }
  }

  // Education
  const eduRows = data.education.filter((e) => e.exam || e.school || e.degree || e.board || e.group || e.year || e.result || e.end);
  if (eduRows.length) {
    children.push(heading(labels.education, accent, font, sz));
    if (bd) {
      children.push(
        educationTable(
          [labels.exam, labels.board, labels.group, labels.year, labels.result],
          eduRows.map((e) => [
            e.exam || e.degree || "",
            e.board || e.school || "",
            e.group || e.field || "",
            e.year || e.end || e.start || "",
            e.result || "",
          ]),
          font,
        ),
      );
      children.push(para("", { spacingAfter: 20, font }));
    } else {
      for (const e of eduRows) {
        children.push(
          para(e.school || e.degree || e.board || "", { bold: true, color: INK, size: sz(21), font }),
          para([e.degree, e.field, e.result, dateRange(e.start, e.end)].filter(Boolean).join("  ·  "), { color: GREY, size: sz(18), font }),
        );
        for (const line of bulletLines(e.description)) children.push(bullet(line, font, sz));
      }
    }
  }

  // Experience
  const expItems = data.experience.filter((e) => e.role || e.company);
  if (expItems.length) {
    children.push(heading(labels.experience, accent, font, sz));
    for (const e of expItems) {
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 20 },
          children: [
            new TextRun({ text: e.role || "Role", bold: true, size: sz(21), color: INK, font }),
            ...(e.company ? [new TextRun({ text: ` — ${e.company}`, size: sz(20), color: BODY, font })] : []),
            ...(dateRange(e.start, e.end, e.current, labels.present)
              ? [new TextRun({ text: `   (${dateRange(e.start, e.end, e.current, labels.present)})`, size: sz(18), color: GREY, font })]
              : []),
          ],
        }),
      );
      for (const line of bulletLines(e.description)) children.push(bullet(line, font, sz));
    }
  }

  // Projects
  const projects = data.projects.filter((p) => p.name);
  if (projects.length) {
    children.push(heading(labels.projects, accent, font, sz));
    for (const p of projects) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 20 },
          children: [
            new TextRun({ text: p.name, bold: true, size: sz(21), color: INK, font }),
            ...(p.link ? [new TextRun({ text: `  ${p.link}`, size: sz(18), color: accent, font })] : []),
          ],
        }),
      );
      for (const line of bulletLines(p.description)) children.push(bullet(line, font, sz));
    }
  }

  // Skills & languages
  if (data.skills.length) {
    children.push(heading(labels.skills, accent, font, sz));
    children.push(para(data.skills.join(" • "), { font }));
  }
  if (data.languages.length) {
    children.push(heading(labels.languages, accent, font, sz));
    children.push(para(data.languages.join(" • "), { font }));
  }

  // References
  const refs = (data.references || []).filter((r) => r.name || r.designation || r.organization || r.phone || r.email);
  if (refs.length) {
    children.push(heading(labels.references, accent, font, sz));
    for (const r of refs) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 20 },
          children: [new TextRun({ text: r.name || "", bold: true, size: sz(20), color: INK, font })],
        }),
      );
      const lines = [r.designation, r.organization, r.phone, r.email].filter(Boolean);
      if (lines.length) children.push(para(lines.join("  ·  "), { size: sz(19), font }));
    }
  }

  // Declaration + signature (BD templates, or when the user filled a declaration)
  const declText = (data.declaration || (bd ? (isBn ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.") : "")).trim();
  if (bd || declText) {
    children.push(heading(labels.declaration, accent, font, sz));
    children.push(para(declText, { font }));
    children.push(para("", { spacingAfter: 220, font }));
    children.push(para(`${labels.signature}: ${name}`, { bold: true, color: INK, font }));
    children.push(para(isBn ? "তারিখ: ____/____/________" : "Date: ____/____/________", { color: GREY, size: sz(18), font }));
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
