import { Font } from "@react-pdf/renderer";
import path from "path";

const FONT_DIR = path.join(process.cwd(), "lib/pdf/fonts");

/** Register Noto Sans Bengali (regular + bold) with @react-pdf/renderer. Safe to call multiple times. */
export function registerBengaliFonts(): void {
  try {
    Font.register({
      family: "Noto Sans Bengali",
      fonts: [
        {
          src: path.join(FONT_DIR, "NotoSansBengali-Regular.ttf"),
          fontWeight: 400,
          fontStyle: "normal",
        },
        {
          src: path.join(FONT_DIR, "NotoSansBengali-Bold.ttf"),
          fontWeight: 700,
          fontStyle: "normal",
        },
      ],
    });
  } catch {
    // Font registration failure is non-fatal; CVDocument falls back to Helvetica.
  }
}

/** Detect whether any string in the CV data contains Bengali script (U+0980–U+09FF). */
export function containsBengali(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

/** Return the font family to use for PDF rendering: Bengali if script detected, else Helvetica. */
export function pdfFontFamily(text: string): string {
  return containsBengali(text) ? "Noto Sans Bengali" : "Helvetica";
}

/** Bold variant of the font family for a given text. */
export function pdfFontFamilyBold(text: string): string {
  return containsBengali(text) ? "Noto Sans Bengali" : "Helvetica-Bold";
}
