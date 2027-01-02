"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Globe, LogOut } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_LANGUAGES, type UiLang } from "@/lib/i18n";
import { isLocalizablePath, localizedPath, stripLocale } from "@/lib/locale-path";

/**
 * Header auth controls (visible at every screen size):
 * - language switcher (EN/PT/ES/FR)
 * - guest: "Sign in"
 * - signed in: Dashboard + avatar initial + "Log out" (never "Sign in")
 */
export default function AuthNav({ className = "" }: { className?: string }) {
  const { user, loading } = useUser();
  const { lang, setLang, t, localizedHref } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();

  function changeLanguage(next: UiLang) {
    setLang(next);
    const base = stripLocale(pathname).path;
    // Non-localized routes (admin, share links) keep their URL; only the
    // language preference changes.
    const target = isLocalizablePath(base) ? localizedPath(base, next) : base;
    const search = typeof window === "undefined" ? "" : window.location.search;
    if (target !== pathname) router.push(`${target}${search}`);
  }

  const switcher = (
    <label className="flex items-center gap-1 text-slate-500" title={t.language}>
      <Globe size={15} aria-hidden />
      <select
        aria-label={t.language}
        value={lang}
        onChange={(e) => changeLanguage(e.target.value as UiLang)}
        className="cursor-pointer rounded-md bg-transparent py-1 text-xs font-semibold outline-none hover:text-indigo-600 sm:text-sm"
      >
        {UI_LANGUAGES.map((l) => (
          <option key={l.id} value={l.id} title={l.label}>
            {l.short}
          </option>
        ))}
      </select>
    </label>
  );

  if (loading) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
        {switcher}
        <span aria-hidden="true" className="inline-block h-5 w-14 animate-pulse rounded-md bg-slate-200/80 dark:bg-slate-700/60" />
      </span>
    );
  }

  if (!user) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
        {switcher}
        <Link
          href={localizedHref("/login")}
          className="text-sm font-semibold text-slate-700 hover:text-indigo-600"
        >
          {t.signIn}
        </Link>
      </span>
    );
  }

  const initial = (user.email || "?").trim().charAt(0).toUpperCase();

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
      {switcher}
      <Link href={localizedHref("/dashboard")} className="text-sm font-semibold text-slate-700 hover:text-indigo-600">
        {t.dashboard}
      </Link>
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white"
        title={user.email}
        aria-hidden
      >
        {initial}
      </span>
      <button
        onClick={async () => {
          await signOut();
          router.push(localizedHref("/"));
          router.refresh();
        }}
        className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-rose-600"
        title={`Log out (${user.email})`}
        aria-label={`Log out (${user.email})`}
      >
        <LogOut size={15} />
        <span>{t.logOut}</span>
      </button>
    </span>
  );
}
