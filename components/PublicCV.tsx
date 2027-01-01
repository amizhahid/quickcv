"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Download, Loader2, PenLine } from "lucide-react";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import { getCVBySlug, incrementCVViews, type SavedCVRow } from "@/lib/cloud-cvs";
import dynamic from "next/dynamic";
const QrCard = dynamic(() => import("@/components/QrCard"), { ssr: false });
import { sanitizeCVData, type CVData } from "@/lib/cv";
import { isSupabaseConfigured } from "@/lib/supabase-config";
import { downloadCVPdf, printCV } from "@/lib/download-pdf";
import { useLanguage } from "@/components/LanguageProvider";

/** Public short-link CV viewer content: quickcv.cv/c/<slug> */
export default function PublicCV({ slug }: { slug: string }) {
  const [data, setData] = useState<CVData | null>(null);
  const [row, setRow] = useState<SavedCVRow | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "missing" | "error">(
    isSupabaseConfigured ? "loading" : "error",
  );
  const [pdfBusy, setPdfBusy] = useState(false);
  const { t } = useLanguage();
  const countedRef = useRef(false);

  /** Count this view once per browser session (refreshes don't inflate it). */
  const countView = useCallback(() => {
    if (countedRef.current) return;
    countedRef.current = true;
    try {
      const key = `qv-${slug}`;
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
    } catch {
      /* storage unavailable — count anyway */
    }
    void incrementCVViews(slug);
  }, [slug]);

  async function downloadPdf() {
    if (!data || pdfBusy) return;
    setPdfBusy(true);
    try {
      await downloadCVPdf(data);
    } catch {
      printCV(data);
    } finally {
      setPdfBusy(false);
    }
  }

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    (async () => {
      try {
        const result = await getCVBySlug(slug);
        if (cancelled) return;
        if (!result) {
          setState("missing");
          return;
        }
        setRow(result);
        setData(sanitizeCVData(result.data));
        setState("ok");
        countView();
      } catch {
        if (!cancelled) setState("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug, countView]);

  return (
    <div className="min-h-screen bg-slate-100 py-8 print:min-h-0 print:py-0">
      <div className="hidden print:block">
        {data && <CVPreview data={data} printArea />}
      </div>
      <div className="print:hidden mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4">
        <Link href="/" aria-label="QuickCV.cv home"><Logo /></Link>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <AuthNav />
          {state === "ok" && (
            <button
              onClick={() => void downloadPdf()}
              disabled={pdfBusy}
              className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            >
              <Download size={16} /> {pdfBusy ? t.preparingPdf : t.downloadPdf}
            </button>
          )}
          <Link
            href="/builder"
            className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            <PenLine size={16} /> Create your own CV
          </Link>
        </div>
      </div>

      <div className="px-4 print:hidden">
        {state === "loading" && (
          <p className="flex items-center justify-center gap-2 py-16 text-slate-500">
            <Loader2 size={18} className="animate-spin" /> Loading CV…
          </p>
        )}

        {state === "missing" && (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <h1 className="text-xl font-bold text-slate-900">CV not found</h1>
            <p className="mt-2 text-sm text-slate-600">
              No public CV exists at <span className="font-mono font-semibold">quickcv.cv/c/{slug}</span>.
              Check the link, or create your own CV free below.
            </p>
            <Link href="/builder" className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
              Create your CV instead
            </Link>
          </div>
        )}

        {state === "error" && (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <h1 className="text-xl font-bold text-slate-900">Couldn’t load this CV</h1>
            <p className="mt-2 text-sm text-slate-600">
              Cloud CVs aren’t available right now. Guest links created with the Share button keep working.
            </p>
            <Link href="/builder" className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
              Create your CV instead
            </Link>
          </div>
        )}

        {state === "ok" && data && (
          <div className="relative mx-auto h-[404px] w-full max-w-[210mm] overflow-hidden min-[400px]:h-[472px] sm:h-[764px] lg:h-[1033px] xl:h-[1123px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] min-[400px]:scale-[0.42] sm:scale-[0.68] lg:scale-[0.92] xl:scale-100">
              <CVPreview data={data} />
            </div>
          </div>
        )}
      </div>

      {state === "ok" && row && (
        <>
          <p className="print:hidden mx-auto mt-6 max-w-md px-4 text-center text-xs text-slate-400">
            {row.title} — shared via QuickCV.cv/c/{row.slug}. Create your own professional CV free, no signup needed.
          </p>
          <QrCard path={`/c/${slug}`} title={`quickcv.cv/c/${slug}`} />
        </>
      )}
    </div>
  );
}
