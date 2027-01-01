import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_SECTION_ORDER, emptyCV, sanitizeCVData } from "../lib/cv.ts";

test("sanitizeCVData adds default sectionOrder/hidden/custom for old drafts", () => {
  const old = { fullName: "Ana", template: "professional", accent: "#1e3a5f", language: "en" };
  const cv = sanitizeCVData(old);
  assert.deepEqual(cv.sectionOrder, [...DEFAULT_SECTION_ORDER]);
  assert.deepEqual(cv.hiddenSections, []);
  assert.deepEqual(cv.customSections, []);
});

test("sanitizeCVData preserves custom order and appends missing built-ins", () => {
  const cv = sanitizeCVData({ sectionOrder: ["skills", "summary"], hiddenSections: ["bd"], customSections: [] });
  assert.equal(cv.sectionOrder[0], "skills");
  assert.equal(cv.sectionOrder[1], "summary");
  for (const id of DEFAULT_SECTION_ORDER) assert.ok(cv.sectionOrder.includes(id));
  assert.deepEqual(cv.hiddenSections, ["bd"]);
});

test("sanitizeCVData keeps valid custom sections and drops unknown ids", () => {
  const cv = sanitizeCVData({
    sectionOrder: ["summary", "custom:abc", "nope"],
    customSections: [{ id: "abc", title: "Certs", entries: [{ id: "e1", title: "AWS", subtitle: "", date: "2026", description: "Cloud" }] }],
  });
  assert.ok(cv.sectionOrder.includes("custom:abc"));
  assert.ok(!cv.sectionOrder.includes("nope"));
  assert.equal(cv.customSections[0].title, "Certs");
  assert.equal(cv.customSections[0].entries[0].title, "AWS");
});
