"use client";

import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { useLanguage } from "@/components/LanguageProvider";

/**
 * Scannable QR card for a CV link. Pass `path` (e.g. /c/ana-silva) for a
 * short link, or nothing to encode the current page URL. Very long guest
 * (/s?d=…) URLs are skipped — the code would be too dense to scan.
 */
export default function QrCard({ path, title }: { path?: string; title?: string }) {
  const { t } = useLanguage();
  const [href, setHref] = useState("");

  // One-time read of the browser URL after mount (SSR-safe).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setHref(path ? `${window.location.origin}${path}` : window.location.href);
  }, [path]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!href || href.length > 900) return null;

  const label = title || href.replace(/^https?:\/\//, "");

  return (
    <div className="print:hidden mx-auto mt-6 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
      <p className="text-sm font-bold text-slate-900">{t.scanToOpen}</p>
      <div className="flex justify-center py-4">
        <QRCode value={href} size={132} bgColor="#ffffff" fgColor="#0f172a" />
      </div>
      <p className="truncate text-xs font-medium text-indigo-600">{label}</p>
      <p className="mt-1 text-xs text-slate-400">{t.qrHint}</p>
    </div>
  );
}
