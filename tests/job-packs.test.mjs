import test from "node:test";
import assert from "node:assert/strict";
import { JOB_PACKS, getJobPack, getJobPackCopy, getJobPackSample, jobPackMetadata, jobPackJsonLd } from "../lib/job-packs.ts";
import { isBDTemplate } from "../lib/cv.ts";
import { JOB_EXAMPLES } from "../lib/examples.ts";
import { GUIDES } from "../lib/guides.ts";
import { JOB_PACK_STRINGS, UI_LANGUAGES } from "../lib/i18n.ts";

const expectedSlugs = ["bank-job-cv", "bcs-cv", "primary-teacher-cv", "nurse-cv", "garments-cv", "sales-cv", "accounts-cv", "engineer-cv", "fresher-cv", "student-cv"];
const bdSlugs = new Set(["bank-job-cv", "bcs-cv", "primary-teacher-cv"]);

test("job packs cover the 10 requested slugs with unique SEO metadata", () => {
  assert.deepEqual(JOB_PACKS.map((p) => p.slug).sort(), [...expectedSlugs].sort());
  assert.equal(new Set(JOB_PACKS.map((p) => p.en.seoTitle)).size, 10);
  assert.equal(new Set(JOB_PACKS.map((p) => p.en.seoDescription)).size, 10);
  assert.equal(new Set(JOB_PACKS.map((p) => jobPackMetadata(p.slug)?.canonical)).size, 10);
  for (const slug of expectedSlugs) {
    const meta = jobPackMetadata(slug);
    assert.ok(meta?.title && meta.description && meta.canonical === `https://quickcv.cv/${slug}`);
  }
});

test("job packs have complete EN+BN content and WebPage+FAQ JSON-LD", () => {
  for (const pack of JOB_PACKS) {
    for (const [lang, copy] of [["en", pack.en], ["bn", pack.bn]]) {
      assert.ok(copy.title.trim() && copy.eyebrow.trim() && copy.intro.trim(), `${pack.slug} ${lang} heading/intro`);
      assert.ok(copy.seoTitle.trim() && copy.seoDescription.trim(), `${pack.slug} ${lang} SEO`);
      assert.ok(copy.include.length >= 6 && copy.include.every((x) => x.trim()), `${pack.slug} ${lang} include`);
      assert.ok(copy.objective.trim(), `${pack.slug} ${lang} objective`);
      assert.ok(copy.duties.length >= 4 && copy.duties.every((x) => x.trim()), `${pack.slug} ${lang} duties`);
      assert.ok(copy.structure.length >= 4 && copy.structure.every((s) => s.label.trim() && s.detail.trim()), `${pack.slug} ${lang} structure`);
      assert.ok(copy.faqs.length >= 3 && copy.faqs.every(([q, a]) => q.trim() && a.trim()), `${pack.slug} ${lang} faqs`);
      assert.ok(getJobPackCopy(pack, lang) === copy);
    }
    const ld = jobPackJsonLd(pack.slug);
    assert.ok(ld["@graph"].some((x) => x["@type"] === "WebPage"));
    assert.ok(ld["@graph"].some((x) => x["@type"] === "FAQPage"));
  }
});

test("job packs use BD templates only for bank/BCS/teacher and link valid examples/guides", () => {
  for (const pack of JOB_PACKS) {
    assert.equal(isBDTemplate(pack.template), bdSlugs.has(pack.slug), `${pack.slug} template category`);
    assert.ok(JOB_EXAMPLES.some((e) => e.slug === pack.exampleSlug), `${pack.slug} example link`);
    assert.ok(GUIDES.some((g) => g.slug === pack.guideSlug), `${pack.slug} guide link`);
  }
});

test("every job pack preloads sample data with the right template and language", () => {
  for (const pack of JOB_PACKS) {
    for (const lang of ["en", "bn"]) {
      const sample = getJobPackSample(pack.slug, lang);
      assert.ok(sample, `${pack.slug} ${lang} sample`);
      assert.equal(sample.template, pack.template);
      assert.equal(sample.language, lang);
      assert.ok(sample.fullName.trim() && sample.title.trim() && sample.summary.trim(), `${pack.slug} ${lang} sample fields`);
      assert.ok(sample.experience.length > 0 && sample.experience[0].description.trim(), `${pack.slug} ${lang} sample experience`);
      assert.ok(sample.skills.length > 0, `${pack.slug} ${lang} sample skills`);
      if (bdSlugs.has(pack.slug)) assert.ok(sample.bd.fatherName.trim(), `${pack.slug} ${lang} BD personal details`);
    }
  }
  assert.equal(getJobPackSample("missing", "en"), undefined);
  assert.equal(getJobPack("missing"), undefined);
});

test("job pack UI labels cover all 10 jobs in all 5 languages", () => {
  for (const { id } of UI_LANGUAGES) {
    const dict = JOB_PACK_STRINGS[id];
    assert.deepEqual(Object.keys(dict.jobs).sort(), [...expectedSlugs].sort());
    assert.ok(dict.copy.trim() && dict.copied.trim() && dict.whatToInclude.trim() && dict.structure.trim() && dict.faq.trim());
  }
});
