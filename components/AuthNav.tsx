"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { signOut, useUser } from "@/components/useUser";

/** Header auth links (visible on mobile too): Sign in (guest) or Dashboard + Sign out. */
export default function AuthNav({ className = "" }: { className?: string }) {
  const { user, loading } = useUser();
  const router = useRouter();

  if (loading) {
    return <span className={`text-sm text-slate-400 ${className}`}>…</span>;
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className={`whitespace-nowrap text-sm font-semibold text-slate-700 hover:text-indigo-600 ${className}`}
      >
        Sign in
      </Link>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap ${className}`}>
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
        aria-label={`Sign out (${user.email})`}
      >
        <LogOut size={15} />
        <span className="hidden min-[420px]:inline">Sign out</span>
      </button>
    </span>
  );
}
