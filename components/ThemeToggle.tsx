"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SITE_CHROME_STRINGS } from "@/lib/i18n";

const KEY = "quickcv:theme";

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
    document.documentElement.classList.toggle("dark", enabled);
    const frame = window.requestAnimationFrame(() => setDark(enabled));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label={dark ? t.themeLight : t.themeDark} title={dark ? t.themeLight : t.themeDark}
      className={`qc-theme-toggle inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${compact ? "w-10 px-0" : ""}`}>
      {dark ? <Sun size={17} /> : <Moon size={17} />}
      {!compact && <span>{dark ? "Light" : "Dark"}</span>}
    </button>
  );
}
