"use client";
import { useState } from "react";
import { BellRing, CheckCircle2 } from "lucide-react";

const CATS = [
  { id: "all", label: "All jobs" },
  { id: "bcs", label: "BCS" },
  { id: "bank", label: "Bank" },
  { id: "govt", label: "Govt" },
  { id: "teacher", label: "Teacher" },
];

export default function JobAlertForm() {
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("all");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState("error"); return; }
    setState("busy");
    try {
      const { supabase } = await import("@/lib/supabase");
      if (!supabase) throw new Error("not configured");
      const { error } = await supabase.from("job_alerts").insert({ email: email.trim().toLowerCase(), category });
      if (error && !/duplicate|unique/i.test(error.message)) throw error;
      setState("done");
    } catch { setState("error"); }
  }

  if (state === "done") return (
    <div className="qc-card mt-8 flex items-center gap-3 px-5 py-4">
      <CheckCircle2 className="shrink-0 text-emerald-500" size={22} />
      <p className="text-sm font-semibold text-slate-800">Subscribed! New {category === "all" ? "" : category + " "}circulars will be emailed to {email}.</p>
    </div>
  );

  return (
    <form onSubmit={submit} className="qc-card mt-8 px-5 py-5 sm:px-6">
      <h2 className="flex items-center gap-2 text-base font-bold text-slate-900"><BellRing size={18} className="text-indigo-500" /> Job circular email alert</h2>
      <p className="mt-1 text-sm text-slate-600">Get new BCS, bank and govt circulars by email. Free, no spam. Your email is only used for job alerts.</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
          className="min-h-[44px] flex-1 bg-white text-slate-800 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-indigo-400" aria-label="Email address" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Job category"
          className="min-h-[44px] rounded-xl border bg-white text-slate-800 border-slate-200 px-3 text-sm outline-none focus:border-indigo-400">
          {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <button disabled={state === "busy"} className="min-h-[44px] rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60">
          {state === "busy" ? "Saving…" : "Subscribe"}
        </button>
      </div>
      {state === "error" && <p role="alert" className="mt-2 text-sm text-red-600">Could not subscribe — check the email and try again.</p>}
    </form>
  );
}
