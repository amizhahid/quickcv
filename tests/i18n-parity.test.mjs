import test from "node:test";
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
