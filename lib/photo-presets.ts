import type { UiLang } from "./i18n";

export type LocalePresetId = "foto34" | "carnet" | "identite" | "linkedin";

export interface LocalePreset { id: LocalePresetId; w: number; h: number; maxKb: number; label: string; hint: string }

/** Locale-only photo presets. Shown only when the matching language is selected (dimensions kept in sync with PhotoResizer PRESETS). */
export const LOCALE_PRESETS: Record<UiLang, LocalePreset[]> = {
  en: [{ id: "linkedin", w: 400, h: 400, maxKb: 0, label: "LinkedIn photo", hint: "400×400 px" }],
  bn: [],
  pt: [{ id: "foto34", w: 354, h: 472, maxKb: 100, label: "Foto 3×4", hint: "354×472 px · ≤100 KB" }],
  es: [{ id: "carnet", w: 413, h: 531, maxKb: 0, label: "Foto carnet", hint: "413×531 px" }],
  fr: [{ id: "identite", w: 413, h: 531, maxKb: 0, label: "Photo d'identité", hint: "413×531 px · 35×45 mm" }],
};
