"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Download, PenLine } from "lucide-react";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { decodeCV } from "@/lib/cv";
import { downloadCVPdf, printCV } from "@/lib/download-pdf";
import { useLanguage } from "@/components/LanguageProvider";
import QrCard from "@/components/QrCard";

function subscribeToShareUrl(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}
function getSharePayload(): string {
  // New links keep CV payloads in the URL fragment, which browsers do not
  // send to the web server in HTTP requests or Referer headers. Support
  // legacy query-string links for backwards compatibility.
  const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const query = new URLSearchParams(window.location.search);
  return fragment.get("d") || query.get("d") || "";
}
function getServerSharePayload(): string { return ""; }

function ShareViewer() {
  const encoded = useSyncExternalStore(subscribeToShareUrl, getSharePayload, getServerSharePayload);
  const data = encoded ? decodeCV(encoded) : null;
  const [pdfBusy, setPdfBusy] = useState(false);
  const { t } = useLanguage();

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

  return (
    <div className="min-h-screen bg-slate-100 py-8 print:min-h-0 print:py-0">
      <div className="hidden print:block">
        {data && <CVPreview data={data} printArea />}
      </div>
      <div className="print:hidden mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4">
        <Link href="/" aria-label="QuickCV.cv home">
          <Logo />
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <AuthNav />
          {data && (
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
        {!data ? (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <h1 className="text-xl font-bold">This link doesn&apos;t look valid</h1>
            <p className="mt-2 text-sm text-slate-600">
              The CV data in this share link may be incomplete or corrupted. Ask the sender to copy a fresh link from QuickCV.cv.
            </p>
            <Link href="/builder" className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
              Create your CV instead
            </Link>
          </div>
        ) : (
          <div className="relative mx-auto h-[404px] w-full max-w-[210mm] overflow-hidden min-[400px]:h-[472px] sm:h-[764px] lg:h-[1033px] xl:h-[1123px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] min-[400px]:scale-[0.42] sm:scale-[0.68] lg:scale-[0.92] xl:scale-100">
              <CVPreview data={data} />
            </div>
          </div>
        )}
      </div>

      {data && (
        <>
          <p className="print:hidden mx-auto mt-6 max-w-md px-4 text-center text-xs text-slate-500">
            Anyone with this link can view this CV. The link payload is encoded, not encrypted; share it only with people you trust.
          </p>
          <p className="print:hidden mx-auto mt-2 max-w-md px-4 text-center text-xs text-slate-400">
            Shared via QuickCV.cv — create your own professional CV free, no signup needed.
          </p>
          <QrCard />
        </>
      )}
    </div>
  );
}

export default function SharePage() {
  return <ShareViewer />;
}
