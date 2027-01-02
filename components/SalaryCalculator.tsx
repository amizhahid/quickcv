"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { BD_GRADES, CALC_STRINGS, COUNTRY_CALCS, COUNTRY_OPTIONS, OFFICIAL_SOURCE, bdGovtSalary } from "@/lib/calculator";
import type { UiLang } from "@/lib/i18n";

const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300";
const TAGS: Record<UiLang, string> = { en: "en-US", bn: "bn-BD", pt: "pt-BR", es: "es-ES", fr: "fr-FR" };
const CODES: Record<string, string> = { US: "USD", UK: "GBP", IN: "INR", BR: "BRL", ES: "EUR", FR: "EUR", BD: "BDT" };
const DEFAULTS: Record<string, number> = { US: 65000, UK: 45000, IN: 900000, BR: 60000, ES: 32000, FR: 42000 };

function fmt(lang: UiLang, code: string, n: number) {
  try { return new Intl.NumberFormat(TAGS[lang], { style: "currency", currency: CODES[code] || "USD", maximumFractionDigits: 0 }).format(n); }
  catch { return `${CODES[code] || ""} ${Math.round(n).toLocaleString()}`; }
}

export default function SalaryCalculator() {
  const { lang } = useLanguage();
  const t = CALC_STRINGS[lang];
  const isBd = lang === "bn";
  const options = COUNTRY_OPTIONS[lang];
  const [country, setCountry] = useState(options[0]);
  const [period, setPeriod] = useState<"annual" | "monthly" | "hourly">("annual");
  const [amount, setAmount] = useState(DEFAULTS[options[0]] || 50000);
  const [pas, setPas] = useState(0);
  const [grade, setGrade] = useState(10);
  const [city, setCity] = useState<"dhaka" | "city" | "other">("dhaka");
  const [officer, setOfficer] = useState(true);

  const bd = useMemo(() => bdGovtSalary(grade, city, officer), [grade, city, officer]);
  const annual = period === "annual" ? amount : period === "monthly" ? amount * 12 : amount * 2080;
  const result = useMemo(() => COUNTRY_CALCS[country]?.calc(annual), [country, annual]);
  const source = OFFICIAL_SOURCE[isBd ? "BD" : country];

  function pickCountry(c: string) { setCountry(c); setAmount(DEFAULTS[c] || 50000); }

  const row = (label: string, value: string, strong = false) => (
    <div className={`flex items-center justify-between gap-3 py-2 ${strong ? "text-base font-bold text-slate-900 dark:text-white" : "text-sm text-slate-600 dark:text-slate-300"}`}>
      <span>{label}</span><span className={strong ? "text-emerald-700 dark:text-emerald-300" : ""}>{value}</span>
    </div>
  );

  return (
    <div>
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{t.eyebrow}</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">{isBd ? t.bdTitle : t.title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{isBd ? t.bdIntro : t.intro}</p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
          {isBd ? (
            <div className="space-y-4">
              <div>
                <label htmlFor="calc-grade" className={labelCls}>{t.grade}</label>
                <select id="calc-grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={inputCls}>
                  {BD_GRADES.map((g) => <option key={g.grade} value={g.grade}>{lang === "bn" ? `গ্রেড ${g.grade}` : `Grade ${g.grade}`} — {fmt(lang, "BD", g.basic)}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="calc-city" className={labelCls}>{t.houseRent}</label>
                <select id="calc-city" value={city} onChange={(e) => setCity(e.target.value as "dhaka" | "city" | "other")} className={inputCls}>
                  <option value="dhaka">{t.cityDhaka} (50%)</option>
                  <option value="city">{t.cityOther} (45%)</option>
                  <option value="other">{t.cityNon} (40%)</option>
                </select>
              </div>
              <div>
                <label htmlFor="calc-officer" className={labelCls}>{t.medical}</label>
                <select id="calc-officer" value={officer ? "officer" : "employee"} onChange={(e) => setOfficer(e.target.value === "officer")} className={inputCls}>
                  <option value="officer">{t.officer}</option>
                  <option value="employee">{t.employee}</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label htmlFor="calc-country" className={labelCls}>{t.country}</label>
                <select id="calc-country" value={country} onChange={(e) => pickCountry(e.target.value)} className={inputCls}>
                  {options.map((c) => <option key={c} value={c}>{COUNTRY_CALCS[c]?.label || c}</option>)}
                </select>
              </div>
              <div>
                <span className={labelCls}>{t.gross}</span>
                <div className="grid grid-cols-3 gap-2" role="group" aria-label={t.gross}>
                  {([["annual", t.grossAnnual], ["monthly", t.grossMonthly], ["hourly", t.hourly]] as const).map(([v, l]) => (
                    <button key={v} type="button" aria-pressed={period === v} onClick={() => setPeriod(v)} className={`min-h-11 rounded-xl border px-2 text-xs font-semibold ${period === v ? "border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40" : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:text-slate-200"}`}>{l}</button>
                  ))}
                </div>
              </div>
              <div>
                <label htmlFor="calc-amount" className={labelCls}>{period === "annual" ? t.grossAnnual : period === "monthly" ? t.grossMonthly : `${t.hourly} ${t.perHour}`}</label>
                <input id="calc-amount" type="number" min={0} inputMode="decimal" value={amount || ""} onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))} className={inputCls} />
                {period === "hourly" && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.hourlyNote}</p>}
              </div>
              {country === "FR" && (
                <div>
                  <label htmlFor="calc-pas" className={labelCls}>{t.pas}</label>
                  <select id="calc-pas" value={pas} onChange={(e) => setPas(Number(e.target.value))} className={inputCls}>
                    {[0, 7.7, 11, 14.4, 18.5].map((r) => <option key={r} value={r}>{r}%</option>)}
                  </select>
                </div>
              )}
            </div>
          )}
          <p className="mt-5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400">{t.disclaimer}</p>
          <p className="mt-1 text-xs text-slate-400">{t.updated}{source && <> · {t.officialSource}: <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-indigo-600 hover:text-indigo-500">{source.label}</a></>}</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)] dark:border-slate-700 dark:bg-slate-900">
          {isBd ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {row(t.basic, fmt(lang, "BD", bd.basic))}
              {row(t.houseRent, fmt(lang, "BD", bd.houseRent))}
              {row(t.medical, fmt(lang, "BD", bd.medical))}
              {row(t.conveyance, fmt(lang, "BD", bd.conveyance))}
              {row(t.totalMonthly, fmt(lang, "BD", bd.totalMonthly), true)}
              <p className="pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.festivalNote}</p>
            </div>
          ) : result ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {row(t.gross, fmt(lang, country, result.gross))}
              {result.contributions > 0 && row(t.contributions, `− ${fmt(lang, country, result.contributions)}`)}
              {result.tax > 0 && row(t.tax, `− ${fmt(lang, country, result.tax)}`)}
              {country === "FR" && pas > 0 && row(t.pas, `− ${fmt(lang, country, result.net * pas / 100)}`)}
              {row(t.netAnnual, fmt(lang, country, country === "FR" ? result.net * (1 - pas / 100) : result.net), true)}
              <div className="flex items-center justify-between py-2 text-sm text-slate-600 dark:text-slate-300">
                <span>{t.netMonthly}</span><span>{fmt(lang, country, (country === "FR" ? result.net * (1 - pas / 100) : result.net) / 12)}</span>
              </div>
              {country === "BR" && t.note13th && <p className="pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.note13th}</p>}
              {country === "FR" && <p className="pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.noteFrPas}</p>}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
