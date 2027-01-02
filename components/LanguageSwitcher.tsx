"use client";

import { usePathname, useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_LANGUAGES, type UiLang } from "@/lib/i18n";
import { isLocalizablePath, localizedPath, stripLocale } from "@/lib/locale-path";

/** Single header language switcher: all 5 languages, every screen size. */
export default function LanguageSwitcher() {
  const { lang, setLang, t, pathLocale } = useLanguage();
  const router = useRouter();
  const pathname = usePathname() || "/";

  function changeLanguage(next: UiLang) {
    setLang(next);
    const base = stripLocale(pathname).path;
    // Non-localized routes (admin, share links) keep their URL; only the
    // language preference changes.
    const target = isLocalizablePath(base) ? localizedPath(base, next) : base;
    const search = typeof window === "undefined" ? "" : window.location.search;
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    if (target !== pathname) router.push(`${target}${search}${hash}`);
  }

  return (
    <label className="flex shrink-0 items-center gap-1 text-slate-500" title={t.language}>
      <Globe size={15} aria-hidden />
      <select
        aria-label={t.language}
        value={pathLocale ?? lang}
        onChange={(e) => changeLanguage(e.target.value as UiLang)}
        className="min-h-[44px] cursor-pointer rounded-md bg-transparent py-1 text-xs font-bold outline-none hover:text-emerald-700 sm:text-sm"
      >
        {UI_LANGUAGES.map((l) => (
          <option key={l.id} value={l.id} title={l.label}>
            {l.short}
          </option>
        ))}
      </select>
    </label>
  );
}
