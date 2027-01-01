import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractKeywords, analyzeCVData } from "../lib/ats.ts";
import { sampleBDEN, sampleBDBN, sanitizeCVData, sanitizePhoto } from "../lib/cv.ts";

const JD =
  "Marketing Specialist required. SEO and Google Analytics experience essential. Copywriting and social media skills required. We are looking for a strong communicator to join our team.";

test("extractKeywords finds repeated terms and named skills, drops stopwords", () => {
  const kw = extractKeywords(JD);
  assert.ok(kw.includes("seo"), kw.join(","));
  assert.ok(kw.includes("google analytics"), kw.join(","));
  assert.ok(kw.includes("copywriting"), kw.join(","));
  assert.ok(!kw.includes("the"));
});

test("analyzeCVData scores a matching CV higher than an unrelated one", () => {
  const good = {
    fullName: "Ana Silva", title: "Marketing Specialist", email: "ana@test.com", phone: "+238 991 00 00",
    location: "Praia", website: "", photo: "", language: "en",
    summary: "Marketing specialist with 4 years of experience growing local brands through SEO, Google Analytics and copywriting campaigns that lifted engagement 80%.",
    skills: ["SEO", "Google Analytics", "Copywriting", "Social Media", "Email Marketing", "Content"],
    languages: ["English"],
    experience: [{ id: "e1", role: "Marketing Specialist", company: "Agency", start: "2022", end: "", current: true, description: "Grew engagement 80%\nRan campaigns with 3x ROAS" }],
    education: [{ id: "d1", school: "UniCV", degree: "Bachelor", field: "Marketing", start: "2018", end: "2022", description: "" }],
    projects: [], template: "professional", accent: "#1e3a5f",
  };
  const weak = { ...good, summary: "Hardworking team player looking for a job.", skills: ["Cooking"], experience: [{ id: "e1", role: "Helper", company: "Shop", start: "2022", end: "", current: true, description: "Helped out" }] };
  const a = analyzeCVData(good, JD);
  const b = analyzeCVData(weak, JD);
  assert.ok(a.score > b.score, `${a.score} vs ${b.score}`);
  assert.ok(a.matched.includes("seo") || a.matched.includes("google analytics"));
  assert.ok(a.tips.length >= 1);
});

test("analyzeCVData tolerates empty job description", () => {
  const result = analyzeCVData(
    { fullName: "X", title: "", email: "", phone: "", location: "", website: "", photo: "", language: "en", summary: "", skills: [], languages: [], experience: [], education: [], projects: [], template: "professional", accent: "#000000" },
    "",
  );
  assert.ok(result.score >= 0 && result.score <= 100);
});

test("sanitizePhoto rejects remote URLs and oversized data", () => {
  // Remote URLs are rejected outright so the PDF renderer can never be
  // tricked into fetching attacker-controlled images (SSRF).
  assert.equal(sanitizePhoto("https://example.com/photo.jpg"), "");
  assert.equal(sanitizePhoto("javascript:alert(1)"), "");
  assert.equal(sanitizePhoto("data:text/html;base64,PHNjcmlwdD4="), "");
  assert.equal(sanitizePhoto("data:image/png;base64," + "A".repeat(500000)), "");
  assert.ok(sanitizePhoto("data:image/jpeg;base64,/9j/abc=") !== "");
});

test("sanitizeCVData bounds untrusted input", () => {
  const dirty = sanitizeCVData({
    fullName: "x".repeat(500),
    template: "not-a-template",
    language: "xx",
    accent: "red",
    photo: "https://example.com/a.jpg",
    skills: ["ok", 42, ""],
    experience: [{ role: "Dev", company: "Co", start: "2020", end: "", current: "yes", description: "Did things" }],
  });
  assert.equal(dirty.fullName.length, 120);
  assert.equal(dirty.template, "professional");
  assert.equal(dirty.language, "en");
  assert.deepEqual(dirty.skills, ["ok"]);
  assert.equal(dirty.experience[0].current, false);
  // Remote photo URLs are stripped during sanitization (SSRF-safe).
  assert.equal(dirty.photo, "");
});

test("Bengali digits count as quantified achievement evidence", () => {
  const base = {
    fullName: "রহিম", title: "বিক্রয় কর্মকর্তা", email: "r@test.com", phone: "+880 1712 345678",
    location: "ঢাকা", website: "", photo: "", language: "bn",
    summary: "বিক্রয় কর্মকর্তা হিসেবে চার বছরের অভিজ্ঞতা রয়েছে এবং স্থানীয় বাজারে দ্রুত প্রবৃদ্ধি অর্জন করেছি।",
    skills: ["বিক্রয়"], languages: ["বাংলা"],
    experience: [{
      id: "e1", role: "বিক্রয় কর্মকর্তা", company: "ঢাকা ট্রেডার্স", start: "২০২১", end: "", current: true,
      description: "বিক্রয় ৮০% বাড়িয়েছি এই সময়ে ধারাবাহিকভাবে কাজ করে\n২০০০+ গ্রাহককে সেবা দিয়েছি প্রতিদিন নিষ্ঠার সাথে",
    }],
    education: [{ id: "d1", school: "ঢাকা বিশ্ববিদ্যালয়", degree: "স্নাতক", field: "ব্যবসায়", start: "২০১৭", end: "২০২১", description: "" }],
    projects: [], template: "bd-govt", accent: "#1e3a5f",
  };
  const result = analyzeCVData(base, "");
  const exp = result.sections.find((s) => s.label === "Experience evidence");
  assert.equal(exp.score, 100);
});

test("BD samples are complete: long summary, 6+ skills, quantified bullets", () => {
  for (const sample of [sampleBDEN, sampleBDBN]) {
    assert.ok(sample.summary.trim().length >= 80, `summary too short: ${sample.summary.length}`);
    assert.ok(sample.skills.length >= 6, `skills: ${sample.skills.length}`);
    const exp = analyzeCVData(sample, "").sections.find((s) => s.label === "Experience evidence");
    assert.equal(exp.score, 100, `experience evidence for ${sample.language}`);
  }
});

test("BD samples keep every reference field through sanitization", () => {
  for (const sample of [sampleBDEN, sampleBDBN]) {
    const clean = sanitizeCVData(sample);
    assert.equal(clean.references.length, 2, `references for ${sample.language}`);
    for (const ref of clean.references) {
      assert.ok(ref.name.trim(), "reference name");
      assert.ok(ref.designation.trim(), "reference designation");
      assert.ok(ref.organization.trim(), `reference organization for ${ref.name}`);
      assert.ok(ref.phone.trim(), "reference phone");
      assert.ok(ref.email.trim(), "reference email");
    }
    assert.equal(clean.references[0].organization, sample.references[0].organization);
    assert.equal(clean.references[1].organization, sample.references[1].organization);
  }
});

// Regression guard for the reported "organization missing in preview" bug.
// The node test harness cannot import .tsx components, so this asserts the
// field-name contract at the source seam: every preview/PDF references
// renderer must read `organization` (not org/company), and every template
// branch must render references. Browser/PDF output checks are done per-PR.
test("all preview/PDF references renderers read the organization field", () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const preview = fs.readFileSync(path.join(root, "components/CVPreview.tsx"), "utf8");
  const pdf = fs.readFileSync(path.join(root, "lib/pdf/CVDocument.tsx"), "utf8");
  // Preview: shared helper + BD Govt inline + BD Modern sidebar manual = 3 sites.
  assert.ok(preview.split("r.organization").length - 1 >= 3, "CVPreview must render r.organization in helper + BD Govt + BD Modern");
  // PDF: ReferencesBlock component + BD Govt inline + BD Modern sidebar manual = 3 sites.
  assert.ok(pdf.split("r.organization").length - 1 >= 3, "CVDocument must render r.organization in component + BD Govt + BD Modern");
  // Every template branch renders references: shared block used across branches.
  assert.ok(preview.split("{referencesBlock()}").length - 1 >= 8, "CVPreview referencesBlock() used by all non-BD-Govt/Modern branches");
  assert.ok(pdf.split("<ReferencesBlock").length - 1 >= 8, "CVDocument <ReferencesBlock> used across template branches");
  // No stale field names in references rendering.
  assert.ok(!/r\.(org|company)\b/.test(preview), "CVPreview references must not read r.org/r.company");
  assert.ok(!/r\.(org|company)\b/.test(pdf), "CVDocument references must not read r.org/r.company");
});

test("sanitizeCVData migrates careerObjective into summary when summary is empty", () => {
  const migrated = sanitizeCVData({ fullName: "Rahim", careerObjective: "Objective text", summary: "" });
  assert.equal(migrated.summary, "Objective text");
  const kept = sanitizeCVData({ summary: "Summary text", careerObjective: "Objective text" });
  assert.equal(kept.summary, "Summary text");
});
