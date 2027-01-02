"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { detectUiLang, UI_STRINGS, type UiLang } from "@/lib/i18n";
import { isLocalizablePath, localizedPath, stripLocale } from "@/lib/locale-path";

export const LANGUAGE_STORAGE_KEY = "quickcv-lang";

interface LanguageContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  pathLocale: UiLang | null;
  localizedHref: (href: string) => string;
  t: (typeof UI_STRINGS)["en"];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  pathLocale: null,
  localizedHref: (href) => href,
  t: UI_STRINGS.en,
});

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ children, initialLang }: { children: ReactNode; initialLang?: UiLang }) {
  const [lang, setLangState] = useState<UiLang>(initialLang ?? "en");
  const pathname = usePathname();
  const pathLocale = stripLocale(pathname).locale;

  // URL is the source of truth on localizable pages: /bn|pt|es|fr = that
  // language, no prefix = English. (Stored/browser preference used to leak
  // into EN pages, so switching back to EN appeared not to work.)
  // Non-localizable routes (admin, share links) keep stored preference.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const { locale, path } = stripLocale(pathname);
    if (locale || isLocalizablePath(path)) {
      const resolved = locale ?? "en";
      setLangState(resolved);
      document.documentElement.lang = resolved;
      try { window.localStorage.setItem(LANGUAGE_STORAGE_KEY, resolved); } catch { /* ignore */ }
      return;
    }
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
    const detected = detectUiLang(stored, navigator.language);
    setLangState(detected);
    document.documentElement.lang = detected;
  }, [initialLang, pathname]);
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

  const localizedHref = useCallback((href: string) => {
    if (!pathLocale || !href.startsWith("/") || href.startsWith("//")) return href;
    const { path } = stripLocale(href);
    return isLocalizablePath(path) ? localizedPath(path, pathLocale) : path;
  }, [pathLocale]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, pathLocale, localizedHref, t: UI_STRINGS[lang] }}>{children}</LanguageContext.Provider>
  );
}
