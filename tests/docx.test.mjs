import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { Packer } from "docx";
import { buildCvDocx } from "../lib/docx.ts";
import { sampleBDEN, sampleBDBN } from "../lib/cv.ts";

function extractDocumentXml(buffer) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quickcv-docx-"));
  const file = path.join(dir, "cv.docx");
  fs.writeFileSync(file, buffer);
  const out = spawnSync("unzip", ["-p", file, "word/document.xml"], { encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  assert.equal(out.status, 0, out.stderr);
  return out.stdout;
}

test("DOCX generation includes all sections, tables, references and declaration in EN", async () => {
  for (const template of ["professional", "bd-govt", "asia-biodata"]) {
    const data = { ...sampleBDEN, template };
    const buffer = await Packer.toBuffer(buildCvDocx(data));
    assert.ok(buffer.length > 5000, `docx too small for ${template}`);
    const xml = extractDocumentXml(buffer);
    const lower = xml.toLowerCase();
    assert.ok(xml.includes("Md. Rahim Uddin"), "name missing");
    assert.ok(lower.includes("career objective") || lower.includes("professional summary"), "summary heading missing");
    assert.ok(xml.includes("Experience"), "experience heading missing");
    assert.ok(xml.includes("Education"), "education heading missing");
    assert.ok(xml.includes("References"), "references heading missing");
    assert.ok(xml.includes("University of Dhaka"), "reference organization missing");
    assert.ok(xml.includes("Sonali Bank PLC"), "second reference organization missing");
    assert.ok(xml.includes("1E3A5F"), "accent colour missing from headings");
    assert.ok(!lower.includes("watermark"), "unexpected watermark");
    if (template !== "professional") {
      assert.ok(xml.includes("<w:tbl>"), "BD education/personal table missing");
      assert.ok(xml.includes("Declaration"), "declaration heading missing");
      assert.ok(xml.includes("Father"), "personal details missing");
      assert.ok(xml.includes("Exam") && xml.includes("Board/University") && xml.includes("Result"), "education table headers missing");
    }
  }
});

test("DOCX generation keeps Bengali text as Unicode (BN headings + content)", async () => {
  const buffer = await Packer.toBuffer(buildCvDocx({ ...sampleBDBN, template: "bd-classic" }));
  const xml = extractDocumentXml(buffer);
  assert.ok(xml.includes("মোঃ রহিম উদ্দিন"), "Bengali name missing");
  assert.ok(xml.includes("ক্যারিয়ার উদ্দেশ্য"), "Bengali summary heading missing");
  assert.ok(xml.includes("শিক্ষা") && xml.includes("পরীক্ষা") && xml.includes("ফলাফল"), "Bengali education table missing");
  assert.ok(xml.includes("রেফারেন্স") && xml.includes("ঢাকা বিশ্ববিদ্যালয়"), "Bengali references missing");
  assert.ok(xml.includes("ঘোষণা") && xml.includes("স্বাক্ষর"), "Bengali declaration/signature missing");
  assert.ok(xml.includes("তথ্য"), "Bengali declaration body missing");
});
