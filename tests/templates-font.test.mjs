import test from "node:test";
import assert from "node:assert/strict";
import { TEMPLATE_IDS, TEMPLATES, isTemplateId, emptyCV, sanitizeCVData, templateCategory } from "../lib/cv.ts";

test("has 16 templates and new ids are valid", () => {
  assert.equal(TEMPLATE_IDS.length, 16);
  for (const id of ["bd-govt-2","bank-modern","creative-dark","minimal-serif"]) {
    assert.ok(TEMPLATE_IDS.includes(id));
    assert.equal(isTemplateId(id), true);
  }
});

test("template categories are correct", () => {
  assert.equal(templateCategory("bd-govt-2"), "bd-asia");
  assert.equal(templateCategory("bank-modern"), "bd-asia");
  assert.equal(templateCategory("creative-dark"), "international");
  assert.equal(templateCategory("minimal-serif"), "international");
});

test("font settings default and sanitize", () => {
  const fresh = emptyCV();
  assert.equal(fresh.fontFamily, "sans");
  assert.equal(fresh.fontSize, "m");
  const s = sanitizeCVData({ fontFamily: "serif", fontSize: "l" });
  assert.equal(s.fontFamily, "serif");
  assert.equal(s.fontSize, "l");
  const bad = sanitizeCVData({ fontFamily: "comic", fontSize: "xl" });
  assert.equal(bad.fontFamily, "sans");
  assert.equal(bad.fontSize, "m");
});
