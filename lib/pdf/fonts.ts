import { Font } from "@react-pdf/renderer";
import fs from "node:fs";
import path from "node:path";
import type { CVData } from "@/lib/cv";
import { containsBengali, splitScriptRuns } from "@/lib/bengali";
import { installLogicalTextExtraction, tagFontGlyphsForExtraction, type LayoutFont } from "@/lib/pdf/actual-text";

/**
 * Bengali PDF fonts (SIL Open Font License 1.1 — see *-OFL.txt next to each font).
 *
 * The standard PDF fonts (Helvetica/Times) are WinAnsi-only and cannot encode
 * Bengali, so any text containing Bengali codepoints must be rendered with an
 * embedded font. @react-pdf/font drives fontkit's OpenType layout engine
 * (Indic shaping: conjuncts, reph/ra-phala, matra reordering) and PDFKit
 * subsets embedded fonts, so PDFs stay small while text remains selectable
 * via the generated ToUnicode CMap.
 *
 * Fonts are loaded from disk by path (fontkit.open) — files are bundled in
 * lib/pdf/fonts and traced into the /api/pdf serverless function via
 * next.config.ts outputFileTracingIncludes.
 */
export const BENGALI_SANS_FAMILY = "NotoSansBengali";
export const BENGALI_SERIF_FAMILY = "NotoSerifBengali";

function fontDirCandidates(): string[] {
  return [
    path.join(process.cwd(), "lib/pdf/fonts"),
    path.join(process.cwd(), ".next/server/lib/pdf/fonts"),
    path.resolve(__dirname, "fonts"),
  ];
}

let ready: Promise<void> | null = null;

const FAMILY_FILES: [string, string, string][] = [
  [BENGALI_SANS_FAMILY, "NotoSansBengali-Regular.ttf", "NotoSansBengali-Bold.ttf"],
  [BENGALI_SERIF_FAMILY, "NotoSerifBengali-Regular.ttf", "NotoSerifBengali-Bold.ttf"],
];

type FontStoreAccess = {
  load: (descriptor: { fontFamily: string; fontWeight: number; fontStyle: string }) => Promise<void>;
  getFont: (descriptor: { fontFamily: string; fontWeight: number; fontStyle: string }) => {
    data?: LayoutFont | null;
  };
};

async function setupPdfFonts(): Promise<void> {
  const dir = fontDirCandidates().find((d) => fs.existsSync(path.join(d, "NotoSansBengali-Regular.ttf")));
  if (!dir) throw new Error("Bengali PDF fonts are missing from lib/pdf/fonts.");
  for (const [family, regular, bold] of FAMILY_FILES) {
    Font.register({
      family,
      fonts: [
        { src: path.join(/*turbopackIgnore: true*/ dir, regular), fontWeight: 400 },
        { src: path.join(/*turbopackIgnore: true*/ dir, bold), fontWeight: 700 },
      ],
    });
  }
  installLogicalTextExtraction();
  const store = Font as unknown as FontStoreAccess;
  for (const [family] of FAMILY_FILES) {
    for (const fontWeight of [400, 700]) {
      const descriptor = { fontFamily: family, fontWeight, fontStyle: "normal" };
      await store.load(descriptor);
      const data = store.getFont(descriptor).data;
      if (data) tagFontGlyphsForExtraction(data);
    }
  }
}

/**
 * Register and load the bundled Bengali fonts once, and install the glyph
 * hook that adds logical-order /ActualText lines for extraction.
 */
export function registerPdfFonts(): Promise<void> {
  if (!ready) {
    ready = setupPdfFonts().catch((error) => {
      ready = null;
      throw error;
    });
  }
  return ready;
}

export { containsBengali, splitScriptRuns };

/** True when any user-entered CV text (or a Bengali CV heading language) needs an embedded Bengali font. */
export function cvNeedsBengaliFont(data: CVData): boolean {
  if (data.language === "bn") return true;
  const allText = [
    data.fullName, data.title, data.email, data.phone, data.location, data.website, data.summary,
    ...data.skills, ...data.languages,
    ...data.experience.flatMap((e) => [e.role, e.company, e.description]),
    ...data.education.flatMap((e) => [e.school, e.degree, e.field, e.description]),
    ...data.projects.flatMap((p) => [p.name, p.link, p.description]),
  ].join("\n");
  return containsBengali(allText);
}
