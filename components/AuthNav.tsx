"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";
import { useLanguage } from "@/components/LanguageProvider";

/** Header auth controls. Language switcher lives in LanguageSwitcher. */
export default function AuthNav({ className = "" }: { className?: string }) {
  const { user, loading } = useUser();
  const { t, localizedHref } = useLanguage();
  const router = useRouter();

  if (loading) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
        <span aria-hidden="true" className="inline-block h-5 w-14 animate-pulse rounded-md bg-slate-200/80 dark:bg-slate-700/60" />
      </span>
    );
  }

  if (!user) {
    return (
      <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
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
