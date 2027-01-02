import { AlignmentType, BorderStyle, Document, Packer, Paragraph, TextRun } from "docx";
import type { CoverLetterData } from "./cover-letter.ts";
import { coverLetterSubject, coverLetterYourName } from "./cover-letter.ts";

const BODY = "334155";
const INK = "0F172A";
const MUTED = "64748B";

function safeAccent(accent: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(accent) ? accent.slice(1).toUpperCase() : "1E3A5F";
}

/** Build a Word (.docx) document for the cover letter (EN/BN/PT/ES/FR). */
export function buildCoverLetterDocx(data: CoverLetterData): Document {
  const accent = safeAccent(data.accent);
  const name = data.signatureName.trim() || coverLetterYourName(data.language);
  const subject = coverLetterSubject(data);
  const contactLines = data.contact.split("\n").map((l) => l.trim()).filter(Boolean);
  const recipientLines = [data.recipientName, data.company, data.address].map((l) => l.trim()).filter(Boolean);
  const paragraphs = data.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const children: Paragraph[] = [];

  children.push(new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: name, bold: true, size: 40, color: INK })] }));
  if (contactLines.length) {
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: accent, space: 8 } },
        children: [new TextRun({ text: contactLines.join("  ·  "), size: 19, color: MUTED })],
      }),
    );
  } else {
    children.push(new Paragraph({ spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: accent, space: 4 } }, children: [] }));
  }
  if (data.date.trim()) {
    children.push(new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { before: 160, after: 100 }, children: [new TextRun({ text: data.date.trim(), size: 20, color: MUTED })] }));
  }
  recipientLines.forEach((line, i) => {
    children.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: line, bold: i === 0, size: 21, color: i === 0 ? INK : BODY })] }));
  });
  if (subject) {
    children.push(new Paragraph({ spacing: { before: 180, after: 100 }, children: [new TextRun({ text: subject, bold: true, size: 22, color: accent })] }));
  }
  if (data.greeting.trim()) {
    children.push(new Paragraph({ spacing: { before: 120, after: 80 }, children: [new TextRun({ text: data.greeting.trim(), size: 21, color: INK })] }));
  }
  for (const p of paragraphs) {
    children.push(new Paragraph({ spacing: { after: 160, line: 330 }, children: [new TextRun({ text: p, size: 21, color: BODY })] }));
  }
  if (data.closing.trim()) {
    children.push(new Paragraph({ spacing: { before: 180, after: 60 }, children: [new TextRun({ text: data.closing.trim(), size: 21, color: BODY })] }));
  }
  children.push(new Paragraph({ spacing: { before: 240, after: 0 }, children: [new TextRun({ text: data.signatureName.trim() || name, bold: true, size: 23, color: INK })] }));

  return new Document({
    creator: "QuickCV.cv",
    title: `${name} — ${data.fileLabel?.trim() || "Cover Letter"}`,
    description: "Created with QuickCV.cv",
    sections: [{ properties: { page: { margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } } }, children }],
  });
}

export function coverLetterDocxFilename(data: CoverLetterData): string {
  const base = (data.signatureName || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  const label = (data.fileLabel || "Cover-Letter").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "Cover-Letter";
  return `${base || "QuickCV"}-${label}.docx`;
}

/** Generate the .docx in the browser and trigger a download. */
export async function downloadCoverLetterDocx(data: CoverLetterData): Promise<void> {
  const blob = await Packer.toBlob(buildCoverLetterDocx(data));
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = coverLetterDocxFilename(data);
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
