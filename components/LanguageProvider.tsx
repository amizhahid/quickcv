"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { detectUiLang, UI_STRINGS, type UiLang } from "@/lib/i18n";

export const LANGUAGE_STORAGE_KEY = "quickcv-lang";

interface LanguageContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  t: (typeof UI_STRINGS)["en"];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: UI_STRINGS.en,
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<UiLang>("en");

  // One-time sync from browser storage after mount (a lazy initializer
  // would cause SSR hydration mismatch).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
    const detected = detectUiLang(stored, navigator.language);
    setLangState(detected);
    document.documentElement.lang = detected;
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const setLang = useCallback((next: UiLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
    document.documentElement.lang = next;
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_STRINGS[lang] }}>{children}</LanguageContext.Provider>
  );
}
