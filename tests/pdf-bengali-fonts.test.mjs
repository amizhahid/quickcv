import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { containsBengali, splitScriptRuns } from "../lib/bengali.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fontDir = path.join(root, "lib/pdf/fonts");

const FONT_FILES = [
  "NotoSansBengali-Regular.ttf",
  "NotoSansBengali-Bold.ttf",
  "NotoSerifBengali-Regular.ttf",
  "NotoSerifBengali-Bold.ttf",
  "NotoSansBengali-OFL.txt",
  "NotoSerifBengali-OFL.txt",
];

test("Bengali PDF fonts and OFL licenses are bundled", () => {
  for (const file of FONT_FILES) {
    const full = path.join(fontDir, file);
    assert.ok(fs.existsSync(full), `missing ${file}`);
    assert.ok(fs.statSync(full).size > 1000, `${file} looks empty`);
  }
  for (const license of ["NotoSansBengali-OFL.txt", "NotoSerifBengali-OFL.txt"]) {
    const text = fs.readFileSync(path.join(fontDir, license), "utf-8");
    assert.match(text, /SIL Open Font License, Version 1\.1/);
  }
});

test("Bengali detection includes danda, conjuncts, matras and digits", () => {
  const sample = "ক্ষুদ্র স্ত্রী জ্যেষ্ঠ বিশ্ববিদ্যালয় শিক্ষাপ্রতিষ্ঠান অভিজ্ঞতাসম্পন্ন স্বয়ংক্রিয় প্রজ্ঞা। ২০২৬";
  assert.equal(containsBengali(sample), true);
  assert.equal(containsBengali("Alex Morgan — São Paulo, 2026"), false);
  assert.equal(containsBengali("।"), true);
});

test("mixed Bengali/Latin lines split into script runs and preserve order", () => {
  const runs = splitScriptRuns("ঢাকা React/TypeScript ২০২৬ alex@example.com");
  assert.deepEqual(
    runs.map((r) => [r.kind, r.text]),
    [
      ["bengali", "ঢাকা"],
      ["latin", " React/TypeScript "],
      ["bengali", "২০২৬"],
      ["latin", " alex@example.com"],
    ],
  );
});

test("bundled Bengali fonts carry OpenType shaping tables (conjuncts + matras)", async () => {
  const fontkit = await import("fontkit");
  const font = fontkit.openSync(path.join(fontDir, "NotoSansBengali-Regular.ttf"));
  // Conjuncts must collapse to fewer glyphs than code points (e.g. ক্ষ, ষ্ঠ, ন্ন).
  for (const word of ["ক্ষুদ্র", "স্ত্রী", "জ্যেষ্ঠ", "শিক্ষাপ্রতিষ্ঠান", "অভিজ্ঞতাসম্পন্ন", "স্বয়ংক্রিয়"]) {
    const run = font.layout(word);
    assert.ok(run.glyphs.length < [...word].length, `${word} was not shaped (${run.glyphs.length} glyphs)`);
    assert.ok(run.glyphs.some((g) => g.codePoints.length > 1), `${word} has no conjunct/ligature glyph`);
  }
  // Fonts must not be subset at the source: full Bengali block is present.
  for (const cp of [0x0995, 0x09CD, 0x09BF, 0x09C7, 0x09E6, 0x0964]) {
    assert.ok(font.hasGlyphForCodePoint(cp), `missing glyph for U+${cp.toString(16)}`);
  }
});

const STRESS_WORDS = [
  "ক্ষুদ্র",
  "স্ত্রী",
  "জ্যেষ্ঠ",
  "বিশ্ববিদ্যালয়",
  "শিক্ষাপ্রতিষ্ঠান",
  "অভিজ্ঞতাসম্পন্ন",
  "স্বয়ংক্রিয়",
  "প্রজ্ঞা",
];

const inflatePdfStreams = (buffer) => {
  let text = "";
  let cursor = 0;
  while (true) {
    const start = buffer.indexOf("stream\n", cursor);
    if (start < 0) break;
    const end = buffer.indexOf("endstream", start);
    if (end < 0) break;
    const data = buffer.subarray(start + 7, end);
    try {
      text += zlib.inflateSync(data).toString("latin1");
    } catch {
      // Image/font streams or uncompressed objects are not needed here.
    }
    cursor = end + 9;
  }
  return text;
};

const decodePdfLiteral = (literal) => {
  const bytes = [];
  for (let i = 0; i < literal.length; i += 1) {
    const ch = literal[i];
    if (ch !== "\\") {
      bytes.push(ch.charCodeAt(0) & 0xff);
      continue;
    }
    const next = literal[i + 1];
    i += 1;
    if (next === "n") bytes.push(10);
    else if (next === "r") bytes.push(13);
    else if (next === "t") bytes.push(9);
    else if (next === "b") bytes.push(8);
    else if (next === "f") bytes.push(12);
    else if (next === "(" || next === ")" || next === "\\") bytes.push(next.charCodeAt(0));
    else if (/[0-7]/.test(next)) {
      let octal = next;
      while (octal.length < 3 && /[0-7]/.test(literal[i + 1] || "")) octal += literal[++i];
      bytes.push(parseInt(octal, 8));
    } else if (next === "\n") {
      // line continuation
    } else {
      bytes.push(next.charCodeAt(0));
    }
  }
  const buffer = Buffer.from(bytes);
  if (buffer[0] === 0xfe && buffer[1] === 0xff) {
    return Buffer.from(buffer.subarray(2)).swap16().toString("utf16le");
  }
  return buffer.toString("latin1");
};

const extractActualTexts = (content) => {
  const texts = [];
  let cursor = 0;
  while (true) {
    const marker = content.indexOf("/ActualText (", cursor);
    if (marker < 0) break;
    let i = marker + "/ActualText (".length;
    let depth = 1;
    let raw = "";
    while (i < content.length && depth > 0) {
      const ch = content[i];
      i += 1;
      if (ch === "\\") {
        raw += ch + (content[i] ?? "");
        i += 1;
      } else if (ch === "(") {
        depth += 1;
        raw += ch;
      } else if (ch === ")") {
        depth -= 1;
        if (depth > 0) raw += ch;
      } else {
        raw += ch;
      }
    }
    texts.push(decodePdfLiteral(raw));
    cursor = i;
  }
  return texts;
};

test("rendered Bengali PDF embeds the font and extracts logical Unicode lines", async () => {
  const { createElement: h } = await import("react");
  const { Document, Font, Page, Text, renderToBuffer } = await import("@react-pdf/renderer");
  const {
    installLogicalTextExtraction,
    renderWithLogicalText,
    tagFontGlyphsForExtraction,
  } = await import("../lib/pdf/actual-text.ts");

  const family = "QuickCvBengaliTest";
  Font.register({
    family,
    fonts: [{ src: path.join(fontDir, "NotoSansBengali-Regular.ttf"), fontWeight: 400 }],
  });
  const descriptor = { fontFamily: family, fontWeight: 400, fontStyle: "normal" };
  await Font.load(descriptor);
  const source = Font.getFont(descriptor);
  assert.ok(source?.data, "font did not load");
  tagFontGlyphsForExtraction(source.data);
  installLogicalTextExtraction();

  const summary = `অভিজ্ঞতাসম্পন্ন সফটওয়্যার প্রকৌশলী; ${STRESS_WORDS.join(" ")} নিয়ে কাজ করি। React/TypeScript ২০২৬।`;
  const pdf = await renderWithLogicalText(() =>
    renderToBuffer(
      h(
        Document,
        null,
        h(
          Page,
          { size: "A4", style: { padding: 40 } },
          h(Text, { style: { fontFamily: family, fontSize: 20 } }, "রাহিম চৌধুরী"),
          h(Text, { style: { fontFamily: family, fontSize: 11 } }, "জ্যেষ্ঠ সফটওয়্যার প্রকৌশলী"),
          h(Text, { style: { fontFamily: family, fontSize: 10 } }, summary),
          h(Text, { style: { fontSize: 10 } }, "Latin — Élodie São Paulo"),
        ),
      ),
    ),
  );

  assert.ok(pdf.length > 10_000, `PDF too small (${pdf.length} bytes)`);
  assert.ok(pdf.includes(Buffer.from("NotoSansBengali")), "Bengali font was not embedded");
  assert.ok(pdf.includes(Buffer.from("/FontFile2")), "Bengali font program was not embedded");

  const content = inflatePdfStreams(pdf);
  const actualTexts = extractActualTexts(content);
  assert.ok(actualTexts.length > 0, "PDF has no logical /ActualText spans");
  const actualJoined = actualTexts.join("\n");
  assert.ok(actualJoined.includes("রাহিম চৌধুরী"), "name is missing/wrong in ActualText");
  for (const word of STRESS_WORDS) {
    assert.ok(actualJoined.includes(word), `${word} missing from ActualText`);
  }
  assert.ok(!actualJoined.includes("রািহম"), "visual glyph order leaked into ActualText");
  assert.ok(!actualJoined.includes("চৌধুরী"), "decomposed vowel signs leaked into ActualText");
  assert.ok(actualJoined.includes("Latin — Élodie São Paulo"));
  assert.ok(actualJoined.indexOf("রাহিম চৌধুরী") < actualJoined.indexOf("জ্যেষ্ঠ সফটওয়্যার প্রকৌশলী"));
  assert.ok(actualJoined.indexOf("জ্যেষ্ঠ সফটওয়্যার প্রকৌশলী") < actualJoined.indexOf("অভিজ্ঞতাসম্পন্ন"));

  const probe = spawnSync("pdftotext", ["-v"], { encoding: "utf8" });
  if (!probe.error && probe.status === 0) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "quickcv-bn-"));
    const file = path.join(dir, "cv.pdf");
    fs.writeFileSync(file, pdf);
    const out = spawnSync("pdftotext", [file, "-"], { encoding: "utf8" });
    fs.rmSync(dir, { recursive: true, force: true });
    assert.equal(out.status, 0, out.stderr);
    const text = out.stdout;
    const lines = text.split("\n").filter((line) => line.trim());
    assert.equal(lines[0], "রাহিম চৌধুরী");
    assert.ok(text.includes("জ্যেষ্ঠ সফটওয়্যার প্রকৌশলী"));
    assert.ok(text.includes("Latin — Élodie São Paulo"));
    assert.ok(text.includes("React/TypeScript ২০২৬।"));
    for (const word of STRESS_WORDS) assert.ok(text.includes(word), `${word} missing from pdftotext output`);
    assert.ok(!text.includes("রািহম"), "pdftotext returned visual order");
    assert.ok(!text.includes("চৌধুরী"), "pdftotext returned decomposed vowel signs");
    assert.ok(!/[\u0080-\u009f]/.test(text), "pdftotext returned WinAnsi control characters");
  }
});
