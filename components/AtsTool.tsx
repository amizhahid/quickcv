"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ScanSearch } from "lucide-react";
import { analyzeText } from "@/lib/ats";
import AtsResults from "@/components/AtsResults";

const areaCls =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm";

export default function AtsTool() {
  const [cvText, setCvText] = useState("");
  const [jdText, setJdText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const analysis = useMemo(
    () => (submitted && cvText.trim().length > 30 && jdText.trim().length > 30 ? analyzeText(cvText, jdText) : null),
    [submitted, cvText, jdText],
  );

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <label htmlFor="cvText" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Your CV text
          </label>
          <textarea
            id="cvText"
            rows={10}
            value={cvText}
            onChange={(e) => { setCvText(e.target.value); setSubmitted(false); }}
            placeholder="Paste your CV text here (or build one free in the Builder and copy its text)…"
            className={areaCls}
          />
          <p className="mt-1.5 text-xs text-slate-500">Tip: in the Builder, the ATS Match panel analyses your CV directly — no pasting needed.</p>
        </div>
        <div>
          <label htmlFor="jdText" className="mb-1.5 block text-sm font-semibold text-slate-800">
            Job description
          </label>
          <textarea
            id="jdText"
            rows={10}
            value={jdText}
            onChange={(e) => { setJdText(e.target.value); setSubmitted(false); }}
            placeholder="Paste the full job advert here — the more detail, the more useful the comparison…"
            className={areaCls}
          />
        </div>
      </div>

      <button
        onClick={() => setSubmitted(true)}
        disabled={cvText.trim().length <= 30 || jdText.trim().length <= 30}
        className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ScanSearch size={18} /> Check job match
      </button>
      <p className="mt-2 text-xs text-slate-400">Free · Runs in your browser · Nothing is stored or uploaded.</p>

      {analysis && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold">Your ATS report</h2>
          <AtsResults analysis={analysis} />
          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <Link
              href="/builder"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500"
            >
              Fix it in the Builder <ArrowRight size={16} />
            </Link>
            <Link
              href="/guides/ats-keywords"
              className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
            >
              How ATS keywords work
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
