"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { LEGAL_STRINGS } from "@/lib/i18n";
export default function PrivacyPage(){const {lang}=useLanguage();const t=LEGAL_STRINGS[lang];return <div className="min-h-screen bg-white text-slate-900"><main className="mx-auto max-w-3xl px-4 py-12"><h1 className="text-3xl font-bold">{t.privacyTitle}</h1><p className="mt-2 text-sm text-slate-400">{t.updated}</p><div className="mt-8 space-y-8 leading-relaxed text-slate-700">{t.privacyHeadings.map((h,i)=><section key={h}><h2 className="text-xl font-bold text-slate-900">{h}</h2><div className="mt-2 whitespace-pre-line">{t.privacyParas[i]}</div></section>)}</div></main></div>;}