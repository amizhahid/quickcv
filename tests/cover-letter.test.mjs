import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { Packer } from "docx";
import { buildCoverLetterDocx } from "../lib/cover-letter-docx.ts";
import {
  applyCoverLetterTemplate,
  coverLetterFilename,
  coverLetterNeedsBengali,
  coverLetterSubject,
  defaultCoverLetter,
  sanitizeCoverLetter,
  COVER_LETTER_TEMPLATES,
} from "../lib/cover-letter.ts";

function extractDocumentXml(buffer) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quickcv-cl-"));
  const file = path.join(dir, "cl.docx");
  fs.writeFileSync(file, buffer);
  const out = spawnSync("unzip", ["-p", file, "word/document.xml"], { encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  assert.equal(out.status, 0, out.stderr);
  return out.stdout;
}

test("cover letter templates fill placeholders in EN and BN for all 3 templates", () => {
  for (const lang of ["en", "bn"]) {
    for (const template of COVER_LETTER_TEMPLATES) {
      const parts = applyCoverLetterTemplate(template, {
        language: lang,
        recipientName: lang === "bn" ? "জনাব রহমান" : "Mr. Rahman",
        company: lang === "bn" ? "সোনালী ব্যাংক" : "Sonali Bank",
        jobTitle: lang === "bn" ? "সহকারী কর্মকর্তা" : "Assistant Officer",
        signatureName: lang === "bn" ? "মোঃ রহিম" : "Md. Rahim",
      });
      for (const text of [parts.greeting, parts.body, parts.closing]) {
        assert.ok(!text.includes("{"), `unfilled placeholder in ${lang}/${template}`);
        assert.ok(text.trim().length > 0);
      }
      assert.ok(parts.body.includes(lang === "bn" ? "সোনালী ব্যাংক" : "Sonali Bank"));
      assert.ok(parts.body.includes(lang === "bn" ? "সহকারী কর্মকর্তা" : "Assistant Officer"));
      assert.ok(parts.greeting.includes(lang === "bn" ? "জনাব রহমান" : "Mr. Rahman"));
    }
  }
});

test("cover letter sanitize + filename + Bengali detection + subject", () => {
  const clean = sanitizeCoverLetter({ template: "bank", language: "bn", signatureName: "মোঃ রহিম", accent: "bad", body: "x".repeat(9000) });
  assert.equal(clean.template, "bank");
  assert.equal(clean.language, "bn");
  assert.equal(clean.accent, "#1e3a5f");
  assert.equal(clean.body.length, 8000);
  assert.equal(coverLetterNeedsBengali(clean), true);
  assert.equal(coverLetterNeedsBengali(defaultCoverLetter("en", "1 January 2027")), false);
  assert.match(coverLetterFilename({ signatureName: "Md Rahim", language: "en" }), /^Md-Rahim-Cover-Letter\.pdf$/);
  assert.equal(coverLetterSubject({ jobTitle: "Officer", language: "bn" }), "বিষয়: Officer পদে আবেদন");
});

test("BN cover letter DOCX keeps Bengali text, recipient, subject, body and signature", async () => {
  const base = defaultCoverLetter("bn", "১ জানুয়ারি ২০২৭");
  const data = sanitizeCoverLetter({
    ...base,
    template: "bank",
    recipientName: "জনাব আনিসুর রহমান",
    company: "সোনালী ব্যাংক পিএলসি",
    address: "ঢাকা, বাংলাদেশ",
    jobTitle: "সহকারী কর্মকর্তা",
    signatureName: "মোঃ রহিম উদ্দিন",
    contact: "rahim@example.com\n+৮৮০ ১৭১২-৩৪৫৬৭৮",
    body: applyCoverLetterTemplate("bank", { ...base, recipientName: "জনাব আনিসুর রহমান", company: "সোনালী ব্যাংক পিএলসি", jobTitle: "সহকারী কর্মকর্তা", signatureName: "মোঃ রহিম উদ্দিন" }).body,
  });
  const buffer = await Packer.toBuffer(buildCoverLetterDocx(data));
  assert.ok(buffer.length > 4000);
  const xml = extractDocumentXml(buffer);
  for (const needle of ["মোঃ রহিম উদ্দিন", "জনাব আনিসুর রহমান", "সোনালী ব্যাংক পিএলসি", "সহকারী কর্মকর্তা", "বিষয়:", "বিনীত", "১ জানুয়ারি ২০২৭"]) {
    assert.ok(xml.includes(needle), `missing ${needle} in BN docx`);
  }
});
