"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { TOOL_HEADING_STRINGS } from "@/lib/i18n";

/** Eyebrow + H1 that follow the site language (server pages stay static). */
export default function ToolPageHeading({ page }: { page: "circulars" | "resultAdmit" }) {
  const { lang } = useLanguage();
  const t = TOOL_HEADING_STRINGS[lang][page];
  return (
    <>
      <p className="qc-eyebrow">{t.eyebrow}</p>
      <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">{t.title}</h1>
    </>
  );
}
