"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";

const KEY = "quickcv:theme";
const EVENT = "quickcv:theme-change";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [dark, setDark] = useState(false);
  const { lang } = useLanguage();
  const t = SITE_CHROME_STRINGS[lang];
  useEffect(() => {
    let enabled = document.documentElement.classList.contains("dark");
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "dark") enabled = true;
      else if (saved === "light") enabled = false;
      else if (!enabled && window.matchMedia("(prefers-color-scheme: dark)").matches) enabled = true;
    } catch {}
    applyTheme(enabled);
    setDark(enabled);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY) return;
      const next = e.newValue === "dark";
      applyTheme(next);
      setDark(next);
    };
    const onEvent = (e: Event) => setDark(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener("storage", onStorage);
    window.addEventListener(EVENT, onEvent);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(EVENT, onEvent);
    };
  }, []);
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    setDark(next);
    applyTheme(next);
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch {}
    window.dispatchEvent(new CustomEvent<boolean>(EVENT, { detail: next }));
  }
  return (
    <button type="button" onClick={toggle} aria-label={dark ? t.themeLight : t.themeDark} title={dark ? t.themeLight : t.themeDark}
      className={`qc-theme-toggle inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${compact ? "w-10 px-0" : ""}`}>
      <Moon size={17} className="dark:hidden" />
      <Sun size={17} className="hidden dark:block" />
      {!compact && <span className="dark:hidden">Dark</span>}
      {!compact && <span className="hidden dark:inline">Light</span>}
    </button>
  );
}
