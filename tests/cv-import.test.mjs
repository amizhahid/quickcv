import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createElement as h } from "react";
import { Document, Font, Page, Text, renderToBuffer } from "@react-pdf/renderer";
import { Packer } from "docx";
import { buildCvDocx } from "../lib/docx.ts";
import { emptyCV, sampleBDBN, sampleCV } from "../lib/cv.ts";
import { extractFieldsFromText, mergeImportedCv, parseCvBackup, serializeCvBackup, CvImportError } from "../lib/cv-import.ts";
import { extractPdfText } from "../lib/cv-import/pdf.ts";
import { extractDocxText } from "../lib/cv-import/docx.ts";
import {
  installLogicalTextExtraction,
  renderWithLogicalText,
  tagFontGlyphsForExtraction,
} from "../lib/pdf/actual-text.ts";

const toArrayBuffer = (buf) => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const pdfDoc = (lines, style = {}) =>
  h(
    Document,
    null,
    h(
      Page,
      { size: "A4", style: { padding: 40 } },
      ...lines.map((line, i) => h(Text, { key: i, style: { ...style, fontSize: i === 0 ? 20 : 10, marginBottom: 4 } }, line)),
    ),
  );

test("EN PDF and DOCX round-trip recovers CV fields", async () => {
  const lines = [
    "Alex Morgan", "PRODUCT DESIGNER",
    "alex@example.com · +1 555 0100 · Berlin, Germany · alex.design",
    "PROFESSIONAL SUMMARY", "Product designer with 6 years building accessible web apps.",
    "EXPERIENCE", "Senior Designer — Acme Labs (2022 — Present)",
    "Led redesign of checkout flow", "Improved conversion by 18%",
    "EDUCATION", "Technical University", "BSc · Design · First class · 2014 — 2018",
    "SKILLS", "Figma · Design Systems · Prototyping",
    "LANGUAGES", "English (Native) · German (B2)",
  ];
  const pdf = await renderToBuffer(pdfDoc(lines));
  const text = await extractPdfText(toArrayBuffer(pdf));
  const f = extractFieldsFromText(text);
  assert.equal(f.fullName, "Alex Morgan");
  assert.equal(f.title, "Product Designer");
  assert.equal(f.email, "alex@example.com");
  assert.equal(f.phone, "+1 555 0100");
  assert.equal(f.location, "Berlin, Germany");
  assert.match(f.summary, /Product designer/);
  assert.equal(f.experience?.[0].role, "Senior Designer");
  assert.equal(f.experience?.[0].company, "Acme Labs");
  assert.equal(f.experience?.[0].current, true);
  assert.match(f.experience?.[0].description ?? "", /conversion by 18%/);
  assert.equal(f.education?.[0].school, "Technical University");
  assert.equal(f.education?.[0].degree, "BSc");
  assert.equal(f.education?.[0].field, "Design");
  assert.deepEqual(f.skills, ["Figma", "Design Systems", "Prototyping"]);
  assert.deepEqual(f.languages, ["English (Native)", "German (B2)"]);

  const docx = await Packer.toBuffer(buildCvDocx({ ...sampleCV, template: "professional" }));
  const docxF = extractFieldsFromText(await extractDocxText(toArrayBuffer(docx)));
  assert.equal(docxF.fullName, sampleCV.fullName);
  assert.equal(docxF.email, sampleCV.email);
  assert.equal(docxF.phone, sampleCV.phone);
  assert.equal(docxF.location, sampleCV.location);
  assert.equal(docxF.experience?.[0].role, sampleCV.experience[0].role);
  assert.equal(docxF.experience?.[0].company, sampleCV.experience[0].company);
  assert.equal(docxF.education?.[0].school, sampleCV.education[0].school);
  assert.deepEqual(docxF.skills, sampleCV.skills);
  assert.deepEqual(docxF.languages, sampleCV.languages);
});

test("BN PDF and DOCX round-trip recovers Bengali CV fields", async () => {
  const family = "QuickCvImportRoundtrip";
  Font.register({ family, fonts: [{ src: path.join(process.cwd(), "lib/pdf/fonts/NotoSansBengali-Regular.ttf"), fontWeight: 400 }] });
  const descriptor = { fontFamily: family, fontWeight: 400, fontStyle: "normal" };
  await Font.load(descriptor);
  tagFontGlyphsForExtraction(Font.getFont(descriptor).data);
  installLogicalTextExtraction();
  const lines = [
    "রহিম উদ্দিন", "ডেভেলপার",
    "rahim@example.com · ০১৭১১১১১১১১ · ঢাকা, বাংলাদেশ",
    "পেশাগত সারসংক্ষেপ", "অভিজ্ঞতা ও দক্ষতার ভিত্তিতে ভালো কাজ করতে চাই।",
    "অভিজ্ঞতা", "সফটওয়্যার ডেভেলপার — এবিসি লিমিটেড (২০২২ — বর্তমান)", "ওয়েব অ্যাপ তৈরি করেছি",
    "শিক্ষা", "ঢাকা বিশ্ববিদ্যালয়", "বিএসসি · কম্পিউটার বিজ্ঞান · প্রথম শ্রেণি · ২০১৪ — ২০১৮",
    "দক্ষতা", "JavaScript · React",
    "ভাষা", "বাংলা (মাতৃভাষা) · English (Fluent)",
  ];
  const pdf = await renderWithLogicalText(() => renderToBuffer(pdfDoc(lines, { fontFamily: family, fontWeight: 400 })));
  const f = extractFieldsFromText(await extractPdfText(toArrayBuffer(pdf)));
  assert.equal(f.fullName, "রহিম উদ্দিন");
  assert.equal(f.title, "ডেভেলপার");
  assert.equal(f.phone, "০১৭১১১১১১১১");
  assert.equal(f.location, "ঢাকা, বাংলাদেশ");
  assert.match(f.summary ?? "", /অভিজ্ঞতা/);
  assert.equal(f.experience?.[0].role, "সফটওয়্যার ডেভেলপার");
  assert.equal(f.experience?.[0].company, "এবিসি লিমিটেড");
  assert.equal(f.education?.[0].school, "ঢাকা বিশ্ববিদ্যালয়");
  assert.equal(f.education?.[0].degree, "বিএসসি");
  assert.deepEqual(f.skills, ["JavaScript", "React"]);
  assert.deepEqual(f.languages, ["বাংলা (মাতৃভাষা)", "English (Fluent)"]);

  const docx = await Packer.toBuffer(buildCvDocx({ ...sampleBDBN, template: "bd-classic" }));
  const docxF = extractFieldsFromText(await extractDocxText(toArrayBuffer(docx)));
  assert.equal(docxF.fullName, sampleBDBN.fullName);
  assert.equal(docxF.title, sampleBDBN.title);
  assert.equal(docxF.email, sampleBDBN.email);
  assert.equal(docxF.location, sampleBDBN.location);
  assert.ok((docxF.experience?.[0].role ?? "").length > 0);
  assert.ok((docxF.education?.length ?? 0) >= 3);
  assert.deepEqual(docxF.skills, sampleBDBN.skills);
  assert.deepEqual(docxF.languages, sampleBDBN.languages);
});

test("JSON backup export/restore and selective merge keep unselected draft data", () => {
  const original = { ...sampleCV, template: "modern", accent: "#b45309", declaration: "True and correct." };
  const parsed = parseCvBackup(serializeCvBackup(original));
  assert.equal(parsed.format, "json");
  const restored = mergeImportedCv(emptyCV(), parsed.imported, parsed.fields);
  assert.equal(restored.fullName, original.fullName);
  assert.equal(restored.template, "modern");
  assert.equal(restored.accent, "#b45309");
  assert.equal(restored.declaration, "True and correct.");
  assert.deepEqual(restored.skills, original.skills);
  assert.equal(restored.experience[0].role, original.experience[0].role);

  const current = { ...emptyCV(), fullName: "Keep Me", email: "keep@example.com", skills: ["Excel"] };
  const partial = mergeImportedCv(current, parsed.imported, ["email", "skills"]);
  assert.equal(partial.fullName, "Keep Me");
  assert.equal(partial.email, original.email);
  assert.ok(partial.skills.includes("Excel"));
  assert.ok(partial.skills.includes("SEO"));
  assert.equal(partial.title, "");
  assert.equal(partial.experience[0].role, "");
});

test("bad files raise clear import errors", async () => {
  await assert.rejects(() => extractPdfText(new TextEncoder().encode("not a pdf").buffer), (e) => e instanceof CvImportError && e.code === "bad_pdf");
  await assert.rejects(() => extractPdfText(new TextEncoder().encode("%PDF-1.4\n%%EOF").buffer), (e) => e instanceof CvImportError && e.code === "pdf_scanned");
  await assert.rejects(() => extractDocxText(new TextEncoder().encode("not a docx").buffer), (e) => e instanceof CvImportError && e.code === "bad_docx");
  assert.throws(() => parseCvBackup("not json"), (e) => e instanceof CvImportError && e.code === "bad_json");
  assert.throws(() => parseCvBackup("{}"), (e) => e instanceof CvImportError && e.code === "bad_backup");
  assert.throws(() => extractFieldsFromText("   "), (e) => e instanceof CvImportError && e.code === "empty");
  assert.throws(() => extractFieldsFromText("just some random words without sections"), (e) => e instanceof CvImportError && e.code === "no_fields");
});
