"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Globe, LogOut } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_LANGUAGES, type UiLang } from "@/lib/i18n";

/**
 * Header auth controls (visible at every screen size):
 * - language switcher (English / Português / Español / Français / বাংলা)
 * - guest: "Sign in"
 * - signed in: Dashboard + avatar initial + "Log out" (never "Sign in")
 */
export default function AuthNav({ className = "" }: { className?: string }) {
  const { user, loading } = useUser();
  const { lang, setLang, t, tr } = useLanguage();
  const router = useRouter();

  const switcher = (
    <label className="flex items-center gap-1 text-slate-500" title={t.language}>
      <Globe size={15} aria-hidden />
      <select
        aria-label={t.language}
        value={lang}
        onChange={(e) => setLang(e.target.value as UiLang)}
        className="max-w-[122px] cursor-pointer rounded-md bg-transparent py-1 text-xs font-semibold outline-none hover:text-indigo-600 sm:text-sm"
      >
        {UI_LANGUAGES.map((l) => (
          <option key={l.id} value={l.id} title={l.label}>
            {l.label}
          </option>
        ))}
      </select>
    </label>
  );

  if (loading) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
        {switcher}
        <span className="text-sm text-slate-400">…</span>
      </span>
    );
  }

  if (!user) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
        {switcher}
        <Link
          href="/login"
          className="text-sm font-semibold text-slate-700 hover:text-indigo-600"
        >
          {t.signIn}
        </Link>
      </span>
    );
  }

  const initial = (user.email || "?").trim().charAt(0).toUpperCase();
  const logoutLabel = tr("auth.logOutEmail", { email: user.email || "" });

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
      {switcher}
      <Link href="/dashboard" className="text-sm font-semibold text-slate-700 hover:text-indigo-600">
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
          router.push("/");
          router.refresh();
        }}
        className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-rose-600"
        title={logoutLabel}
        aria-label={logoutLabel}
      >
        <LogOut size={15} />
        <span>{t.logOut}</span>
      </button>
    </span>
  );
}
