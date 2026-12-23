"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";

/** Header auth links: Sign in (guest) or Dashboard + Sign out (signed in). */
export default function AuthNav({ className = "" }: { className?: string }) {
  const { user, loading } = useUser();
  const router = useRouter();

  if (loading) {
    return <span className={`hidden text-sm text-slate-400 sm:inline ${className}`}>…</span>;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className={`hidden text-sm font-semibold text-slate-700 hover:text-indigo-600 sm:inline ${className}`}
      >
        Sign in
      </Link>
    );
  }

  return (
    <span className={`hidden items-center gap-3 sm:inline-flex ${className}`}>
      <Link href="/dashboard" className="text-sm font-semibold text-slate-700 hover:text-indigo-600">
        Dashboard
      </Link>
      <button
        onClick={async () => {
          await signOut();
          router.push("/");
        }}
        className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-rose-600"
        title={`Signed in as ${user.email}`}
      >
        <LogOut size={15} /> Sign out
      </button>
    </span>
  );
}
