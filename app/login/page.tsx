"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { useUser } from "@/components/useUser";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm";

export default function LoginPage() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [loading, user, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setError("");
    setNotice("");
    setBusy(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/login` },
        });
        if (error) throw error;
        if (!data.session) {
          setNotice("Account created — check your email to confirm your address, then sign in.");
        } else {
          router.push("/dashboard");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    if (!supabase) return;
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
    if (error) {
      setError(
        error.message.includes("not enabled")
          ? "Google sign-in is not enabled yet in Supabase (Authentication → Providers → Google). Email sign-in works now."
          : error.message,
      );
    }
  }

  // Never flash the sign-in form to a signed-in user — send them to their dashboard.
  if (loading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f3f5fb] px-4">
        <p className="flex items-center gap-2 text-slate-600">
          <Loader2 size={18} className="animate-spin" /> Loading…
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f3f5fb] px-4 py-10">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex justify-center" aria-label="QuickCV.cv home">
          <Logo markSize={40} textClassName="text-xl" />
        </Link>
        <ThemeToggle compact />
        </div>

        <div className="rounded-[24px] border border-slate-200/80 bg-white p-6 shadow-[0_18px_55px_rgba(25,39,75,.09)] sm:p-9">
          {!isSupabaseConfigured ? (
            <>
              <h1 className="text-xl font-bold text-slate-900">Accounts are being set up</h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Cloud accounts (save CVs online, short share links) are coming in Phase 3 — the
                project database is being created now. You can still build, download and share CVs
                for free without an account.
              </p>
              <Link
                href="/builder"
                className="mt-5 block rounded-xl bg-[#3157d5] px-4 py-3 text-center font-semibold text-white transition hover:bg-[#2446b7]"
              >
                Create a CV (guest mode)
              </Link>
            </>
          ) : (
            <>
              <h1 className="text-xl font-bold text-slate-900">
                {mode === "signin" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Optional — guests can always create, download and share without signing in.
              </p>

              <button
                onClick={google}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a2.54 2.54 0 0 1-1.08 1.66v2.76h8.63c.5-2.3.56-4.66.09-6.43z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.2 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
                </svg>
                Continue with Google
              </button>

              <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <span className="h-px flex-1 bg-slate-200" /> or with email <span className="h-px flex-1 bg-slate-200" />
              </div>

              <form onSubmit={submit} className="space-y-3">
                <div>
                  <label htmlFor="email" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
                  <input id="email" type="email" required className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" />
                </div>
                <div>
                  <label htmlFor="password" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
                  <input id="password" type="password" required minLength={6} className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </div>
                {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">{error}</p>}
                {notice && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">{notice}</p>}
                <button
                  type="submit"
                  disabled={busy}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
                >
                  {busy && <Loader2 size={17} className="animate-spin" />}
                  {mode === "signin" ? "Sign in" : "Create account"}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-slate-600">
                {mode === "signin" ? (
                  <>
                    New to QuickCV?{" "}
                    <button onClick={() => { setMode("signup"); setError(""); setNotice(""); }} className="font-semibold text-indigo-600 hover:text-indigo-500">
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button onClick={() => { setMode("signin"); setError(""); setNotice(""); }} className="font-semibold text-indigo-600 hover:text-indigo-500">
                      Sign in
                    </button>
                  </>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
