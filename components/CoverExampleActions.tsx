"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, PenLine } from "lucide-react";
import { COVER_LETTER_DRAFT_KEY, defaultCoverLetter, type CoverLetterTemplateId } from "@/lib/cover-letter";

export default function CoverExampleActions({ body, bn, template, jobTitle }: { body: string; bn?: boolean; template?: CoverLetterTemplateId; jobTitle?: string }) {
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      const area = document.createElement("textarea");
      area.value = body;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function useInMaker() {
    try {
      const draft = { ...defaultCoverLetter(bn ? "bn" : "en"), greeting: "", body, closing: "", ...(template ? { template } : {}), ...(jobTitle ? { jobTitle } : {}) };
      localStorage.setItem(COVER_LETTER_DRAFT_KEY, JSON.stringify(draft));
    } catch {}
    router.push("/cover-letter");
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-600 dark:text-slate-200">
        {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
        {copied ? (bn ? "কপি হয়েছে" : "Copied") : (bn ? "কপি করুন" : "Copy")}
      </button>
      <button type="button" onClick={useInMaker} className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500">
        <PenLine size={15} /> {bn ? "মেকারে ব্যবহার করুন" : "Use in Maker"}
      </button>
      <span className="text-xs text-slate-500">{bn ? "[বন্ধনীর] অংশগুলো নিজের তথ্য দিয়ে বদলান" : "Replace the [bracketed] parts with your details"}</span>
    </div>
  );
}
