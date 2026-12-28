"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent("QuickCV Pro waitlist");
    const body = encodeURIComponent(`Please add ${email} to the QuickCV Pro waitlist.`);
    window.location.href = `mailto:hello@quickcv.cv?subject=${subject}&body=${body}`;
    setSent(true);
  }

  if (sent) {
    return (
      <p className="flex items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm font-medium text-emerald-700">
        <CheckCircle2 size={17} className="shrink-0" />
        Almost done — your email app should have opened with your waitlist request. Just hit send!
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-md flex-col gap-2 sm:flex-row">
      <label htmlFor="waitlistEmail" className="sr-only">Email address</label>
      <input
        id="waitlistEmail"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="min-h-[44px] flex-1 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm"
      />
      <button
        type="submit"
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500"
      >
        <Mail size={16} /> Join the waitlist
      </button>
    </form>
  );
}
