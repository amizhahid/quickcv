"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { detectUiLang, formatString, UI_STRINGS, type UiLang } from "@/lib/i18n";
import { pageStrings, type PageKey } from "@/lib/i18n-pages";

export const LANGUAGE_STORAGE_KEY = "quickcv-lang";
export const I18N_PENDING_CLASS = "qc-i18n-pending";

export type PageTranslate = (key: PageKey, vars?: Record<string, string | number>) => string;

interface LanguageContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  t: (typeof UI_STRINGS)["en"];
  tr: PageTranslate;
}

const DEFAULT_TR: PageTranslate = (key, vars) => formatString(pageStrings("en")[key], vars);

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: UI_STRINGS.en,
  tr: DEFAULT_TR,
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  // Server and first client render use English (no hydration mismatch). The
  // inline script in app/layout.tsx hides the page briefly if a saved
  // non-English preference exists, so there is no English flash; this effect
  // restores the saved language and reveals the page in the right language.
  const [lang, setLangState] = useState<UiLang>("en");
  const [ready, setReady] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
    const detected = detectUiLang(stored);
    setLangState(detected);
    document.documentElement.lang = detected;
    setReady(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.remove(I18N_PENDING_CLASS);
  }, [ready, lang]);

  const setLang = useCallback((next: UiLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = next;
  }, []);

  const tr = useCallback<PageTranslate>(
    (key, vars) => formatString(pageStrings(lang)[key], vars),
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_STRINGS[lang], tr }}>
      {children}
    </LanguageContext.Provider>
  );
}
