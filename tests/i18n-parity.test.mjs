import test from "node:test";
import { GUIDES } from "../lib/guides.ts";
import { EXAMPLE_TRANSLATIONS, localizedExampleData } from "../lib/example-translations.ts";
import assert from "node:assert/strict";
import { UI_LANGUAGES, UI_STRINGS, SITE_CHROME_STRINGS, TEMPLATE_PAGE_STRINGS, EXAMPLES_INDEX_STRINGS, GUIDES_INDEX_STRINGS, EXAMPLE_CARD_STRINGS, GUIDE_CARD_STRINGS, PRICING_STRINGS, ATS_PAGE_STRINGS, ATS_TOOL_STRINGS, CONTACT_PAGE_STRINGS, LOGIN_STRINGS, WAITLIST_STRINGS, DASHBOARD_STRINGS, LEGAL_STRINGS, BUILDER_STRINGS, COMMON_LANGUAGE_CHIPS, PHOTO_RESIZER_STRINGS, COVER_LETTER_STRINGS, JOB_PACK_STRINGS, CV_IMPORT_STRINGS, AI_WRITER_STRINGS } from "../lib/i18n.ts";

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
  DASHBOARD_STRINGS, LEGAL_STRINGS, PHOTO_RESIZER_STRINGS, COVER_LETTER_STRINGS, JOB_PACK_STRINGS, CV_IMPORT_STRINGS, AI_WRITER_STRINGS,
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
  for (const lang of languages) assert.equal(Object.keys(GUIDE_CARD_STRINGS[lang]).length, 10);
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


test("localized example previews use translated CV headings/date labels and employment types", () => {
  const base = {
    experience: [
      { id: "current", role: "Frontend Developer", company: "Island Tech Labs", start: "2023", end: "", current: true, description: "Built products" },
      { id: "freelance", role: "Web Developer (Freelance)", company: "Self-employed", start: "2021", end: "2023", current: false, description: "Delivered websites" },
    ],
    education: [],
    projects: [],
  };
  const expectedEmployment = { pt: "Trabalhador independente", es: "Por cuenta propia", fr: "Indépendant", bn: "স্বনিয়োজিত" };
  for (const lang of ["pt", "es", "fr", "bn"]) {
    const data = localizedExampleData("developer", lang, base);
    assert.equal(data.language, lang, `CV preview labels are not localized in ${lang}`);
    assert.equal(data.experience[1].company, expectedEmployment[lang], `employment type is not localized in ${lang}`);
  }
});

test("all 20 example CVs have complete localized content in all five languages", () => {
  const expectedSlugs = ["marketing","teacher","developer","administrator","designer","sales","nurse","accountant","engineer","customer-service","student","receptionist","manager","driver","chef","electrician","cashier","security-guard","hairdresser","project-manager"];
  const expectedProjectCounts = { marketing:1, developer:2, designer:1, student:1, "project-manager":1 };
  const expectedSkillCounts = { marketing:8, teacher:6, developer:9, administrator:7, designer:7, sales:6, nurse:7, accountant:7, engineer:7, "customer-service":6, student:7, receptionist:6, manager:6, driver:6, chef:7, electrician:7, cashier:6, "security-guard":6, hairdresser:6, "project-manager":6 };
  const expectedLanguageCounts = { marketing:3, teacher:4, developer:2, administrator:2, designer:3, sales:3, nurse:3, accountant:2, engineer:3, "customer-service":4, student:2, receptionist:4, manager:2, driver:2, chef:3, electrician:2, cashier:2, "security-guard":3, hairdresser:3, "project-manager":3 };
  for (const lang of ["pt","es","fr","bn"]) {
    const translations = EXAMPLE_TRANSLATIONS[lang];
    assert.deepEqual(Object.keys(translations).sort(), [...expectedSlugs].sort(), `example coverage differs in ${lang}`);
    for (const slug of expectedSlugs) {
      const item = translations[slug];
      assert.ok(item.job.trim() && item.summary.trim(), `${slug} has empty title/summary in ${lang}`);
      assert.ok(item.skills.length > 0 && item.skills.every((x) => x.trim()), `${slug} has empty skills in ${lang}`);
      assert.ok(item.languages.length > 0 && item.languages.every((x) => x.trim()), `${slug} has empty language labels in ${lang}`);
      assert.equal(item.skills.length, expectedSkillCounts[slug], `${slug} skill count differs in ${lang}`);
      assert.equal(item.languages.length, expectedLanguageCounts[slug], `${slug} language count differs in ${lang}`);
      assert.equal(item.roles.length, 2, `${slug} experience count differs in ${lang}`);
      assert.ok(item.roles.every((x) => x.trim()), `${slug} has empty experience content in ${lang}`);
      assert.ok(item.degree.trim() && item.field.trim() && item.education.trim(), `${slug} has empty education content in ${lang}`);
      const projects = expectedProjectCounts[slug] ?? 0;
      assert.equal(item.projects?.length ?? 0, projects, `${slug} project count differs in ${lang}`);
      if (projects) {
        assert.equal(item.projectNames?.length, projects, `${slug} project names missing in ${lang}`);
        assert.ok(item.projects.every((x) => x.trim()), `${slug} has empty project description in ${lang}`);
        assert.ok(item.projectNames.every((x) => x.trim()), `${slug} has empty project name in ${lang}`);
      }
    }
  }
});
