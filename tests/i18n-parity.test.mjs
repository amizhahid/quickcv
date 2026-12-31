import test from "node:test";
import { GUIDES } from "../lib/guides.ts";
import { JOB_EXAMPLES, getJobExample } from "../lib/examples.ts";
import assert from "node:assert/strict";
import { UI_LANGUAGES, UI_STRINGS, SITE_CHROME_STRINGS, TEMPLATE_PAGE_STRINGS, EXAMPLES_INDEX_STRINGS, GUIDES_INDEX_STRINGS, EXAMPLE_CARD_STRINGS, GUIDE_CARD_STRINGS, PRICING_STRINGS, ATS_PAGE_STRINGS, ATS_TOOL_STRINGS, CONTACT_PAGE_STRINGS, LOGIN_STRINGS, WAITLIST_STRINGS, DASHBOARD_STRINGS, LEGAL_STRINGS, BUILDER_STRINGS, COMMON_LANGUAGE_CHIPS } from "../lib/i18n.ts";

const languages = UI_LANGUAGES.map(({ id }) => id);

function assertDictionaryParity(name, dictionary) {
  const expectedKeys = Object.keys(dictionary.en);
  assert.ok(expectedKeys.length > 0, `${name} English dictionary must not be empty`);

  for (const lang of languages) {
    assert.ok(dictionary[lang], `${name} is missing language ${lang}`);
    assert.deepEqual(
      Object.keys(dictionary[lang]).sort(),
      [...expectedKeys].sort(),
      `${name} keys differ for ${lang}`,
    );

    for (const key of expectedKeys) {
      const value = dictionary[lang][key];
      assert.notEqual(value, undefined, `${name}.${key} is missing in ${lang}`);
      assert.notEqual(value, null, `${name}.${key} is null in ${lang}`);
      assert.notEqual(
        typeof value === "string" ? value.trim() : value,
        "",
        `${name}.${key} is empty in ${lang}`,
      );
    }
  }
}

test("main UI dictionary has complete, non-empty translations in all supported languages", () => {
  assertDictionaryParity("UI_STRINGS", UI_STRINGS);
});

test("shared site chrome has complete, non-empty translations in all supported languages", () => {
  assertDictionaryParity("SITE_CHROME_STRINGS", SITE_CHROME_STRINGS);
});

test("templates page has complete, non-empty translations in all supported languages", () => {
  assertDictionaryParity("TEMPLATE_PAGE_STRINGS", TEMPLATE_PAGE_STRINGS);
});

test("examples index has complete translations", () => assertDictionaryParity("EXAMPLES_INDEX_STRINGS", EXAMPLES_INDEX_STRINGS));
test("guides index has complete translations", () => assertDictionaryParity("GUIDES_INDEX_STRINGS", GUIDES_INDEX_STRINGS));

for (const [name, dictionary] of Object.entries({
  EXAMPLES_INDEX_STRINGS, GUIDES_INDEX_STRINGS, PRICING_STRINGS, ATS_PAGE_STRINGS,
  ATS_TOOL_STRINGS, CONTACT_PAGE_STRINGS, LOGIN_STRINGS, WAITLIST_STRINGS,
  DASHBOARD_STRINGS, LEGAL_STRINGS,
})) {
  test(`${name} has complete, non-empty translations in all supported languages`, () => {
    assertDictionaryParity(name, dictionary);
  });
}

test("example card translations cover all 20 slugs in all supported languages", () => {
  assertDictionaryParity("EXAMPLE_CARD_STRINGS", EXAMPLE_CARD_STRINGS);
  for (const lang of languages) assert.equal(Object.keys(EXAMPLE_CARD_STRINGS[lang]).length, 20);
});
test("guide card translations cover every guide and include localized read-time labels", () => {
  assertDictionaryParity("GUIDE_CARD_STRINGS", GUIDE_CARD_STRINGS);
  for (const lang of languages) assert.equal(Object.keys(GUIDE_CARD_STRINGS[lang]).length, 7);
});

test("builder strings have complete translations in all supported languages", () => assertDictionaryParity("BUILDER_STRINGS", BUILDER_STRINGS));

test("common language quick-add chips have localized labels and CV values in all supported languages", () => assertDictionaryParity("COMMON_LANGUAGE_CHIPS", COMMON_LANGUAGE_CHIPS));

test("shared template display names are unique and used consistently across all interface languages", () => {
  for (const lang of ["en", "pt", "es", "fr", "bn"]) {
    const names = Object.values(TEMPLATE_PAGE_STRINGS[lang].templates).map((template) => template.name);
    assert.equal(new Set(names).size, names.length, `duplicate template display names in ${lang}`);
  }
  assert.equal(TEMPLATE_PAGE_STRINGS.bn.templates.executive.name, "এক্সিকিউটিভ");
});


test("translated guide bodies are complete and preserve section counts", () => {
  const translatedLanguages = ["pt", "es", "fr", "bn"];
  for (const guide of GUIDES) {
    for (const lang of translatedLanguages) {
      const body = guide.bodyTranslations?.[lang];
      if (!body) continue; // Allows incremental rollout; every translated body is checked.
      assert.equal(body.sections.length, guide.sections.length, `${guide.slug} has a different section count in ${lang}`);
      assert.ok(body.sections.length > 0, `${guide.slug} has no sections in ${lang}`);
      for (const [index, section] of body.sections.entries()) {
        assert.ok(section.heading.trim(), `${guide.slug} section ${index + 1} has an empty heading in ${lang}`);
        assert.ok(section.paragraphs.length > 0 && section.paragraphs.every((p) => p.trim()), `${guide.slug} section ${index + 1} has empty paragraphs in ${lang}`);
        if (guide.sections[index].bullets?.length) {
          assert.equal(section.bullets?.length, guide.sections[index].bullets.length, `${guide.slug} section ${index + 1} bullet count differs in ${lang}`);
          assert.ok(section.bullets.every((bullet) => bullet.trim()), `${guide.slug} section ${index + 1} has an empty bullet in ${lang}`);
        }
      }
      assert.equal(body.faqs.length, guide.faqs.length, `${guide.slug} FAQ count differs in ${lang}`);
      assert.ok(body.faqs.every(([q, a]) => q.trim() && a.trim()), `${guide.slug} has an empty FAQ in ${lang}`);
    }
  }
  const summary = GUIDES.find((guide) => guide.slug === "cv-summary");
  for (const lang of translatedLanguages) assert.ok(summary.bodyTranslations?.[lang], `cv-summary is missing ${lang}`);
});


test("all 20 example CVs have complete localized content in all five languages", () => {
  assert.equal(JOB_EXAMPLES.length, 20, "expected exactly 20 example CVs");
  for (const base of JOB_EXAMPLES) {
    for (const lang of languages) {
      const localized = getJobExample(base.slug, lang);
      assert.ok(localized, `${base.slug} is missing in ${lang}`);
      assert.ok(localized.jobLabel.trim() && localized.heading.trim() && localized.description.trim(), `${base.slug} has empty page copy in ${lang}`);
      const data = localized.data;
      assert.ok(data.title.trim() && data.summary.trim(), `${base.slug} has empty CV title/summary in ${lang}`);
      assert.ok(data.skills.length && data.skills.every((x) => x.trim()), `${base.slug} has empty skills in ${lang}`);
      assert.ok(data.languages.length && data.languages.every((x) => x.trim()), `${base.slug} has empty language labels in ${lang}`);
      assert.equal(data.skills.length, base.data.skills.length, `${base.slug} skill count differs in ${lang}`);
      assert.equal(data.languages.length, base.data.languages.length, `${base.slug} language count differs in ${lang}`);
      assert.equal(data.experience.length, base.data.experience.length, `${base.slug} experience count differs in ${lang}`);
      assert.equal(data.education.length, base.data.education.length, `${base.slug} education count differs in ${lang}`);
      assert.equal(data.projects.length, base.data.projects.length, `${base.slug} project count differs in ${lang}`);
      data.experience.forEach((entry, i) => {
        assert.ok(entry.role.trim() && entry.description.trim(), `${base.slug} experience ${i + 1} is incomplete in ${lang}`);
        if (lang !== "en") {
          assert.notEqual(entry.role, base.data.experience[i].role, `${base.slug} experience role ${i + 1} is still English in ${lang}`);
          assert.notEqual(entry.description, base.data.experience[i].description, `${base.slug} experience description ${i + 1} is still English in ${lang}`);
        }
      });
      data.education.forEach((entry, i) => {
        assert.ok(entry.school.trim() && entry.degree.trim() && entry.field.trim() && entry.description.trim(), `${base.slug} education ${i + 1} is incomplete in ${lang}`);
        if (lang !== "en") {
          assert.notEqual(entry.degree, base.data.education[i].degree, `${base.slug} education degree ${i + 1} is still English in ${lang}`);
          assert.notEqual(entry.field, base.data.education[i].field, `${base.slug} education field ${i + 1} is still English in ${lang}`);
          assert.notEqual(entry.description, base.data.education[i].description, `${base.slug} education description ${i + 1} is still English in ${lang}`);
        }
      });
      data.projects.forEach((entry, i) => {
        assert.ok(entry.name.trim() && entry.description.trim(), `${base.slug} project ${i + 1} is incomplete in ${lang}`);
        if (lang !== "en") assert.notEqual(entry.description, base.data.projects[i].description, `${base.slug} project description ${i + 1} is still English in ${lang}`);
      });
      if (lang !== "en") assert.notEqual(data.summary, base.data.summary, `${base.slug} summary is still English in ${lang}`);
    }
  }
});
