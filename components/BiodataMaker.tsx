"use client";
import { useEffect, useMemo, useState } from "react";
import { Download, Heart } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

type Lang = "bn" | "en";
type Style = "classic" | "modern";

const FIELDS: { key: string; bn: string; en: string; ph?: string }[] = [
  { key: "name", bn: "নাম", en: "Name" },
  { key: "dob", bn: "জন্ম তারিখ", en: "Date of birth", ph: "01-01-2000" },
  { key: "height", bn: "উচ্চতা", en: "Height", ph: "5'6\"" },
  { key: "religion", bn: "ধর্ম", en: "Religion", ph: "Islam" },
  { key: "education", bn: "শিক্ষাগত যোগ্যতা", en: "Education" },
  { key: "profession", bn: "পেশা", en: "Profession" },
  { key: "father", bn: "পিতার নাম ও পেশা", en: "Father's name & profession" },
  { key: "mother", bn: "মাতার নাম ও পেশা", en: "Mother's name & profession" },
  { key: "siblings", bn: "ভাই-বোন", en: "Siblings" },
  { key: "present", bn: "বর্তমান ঠিকানা", en: "Present address" },
  { key: "permanent", bn: "স্থায়ী ঠিকানা", en: "Permanent address" },
  { key: "blood", bn: "রক্তের গ্রুপ", en: "Blood group", ph: "B+" },
  { key: "hobby", bn: "শখ", en: "Hobbies" },
  { key: "partner", bn: "প্রত্যাশিত জীবনসঙ্গী", en: "Expected life partner" },
  { key: "marital", bn: "বৈবাহিক অবস্থা", en: "Marital status", ph: "Unmarried" },
  { key: "income", bn: "মাসিক আয়", en: "Monthly income" },
  { key: "phone", bn: "যোগাযোগ (মোবাইল)", en: "Contact (mobile)" },
];

export default function BiodataMaker() {
  const { lang: siteLang } = useLanguage();
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => { setLang(siteLang === "bn" ? "bn" : "en"); }, [siteLang]);
  const [style, setStyle] = useState<Style>("classic");
  const [photo, setPhoto] = useState("");
  const [v, setV] = useState<Record<string, string>>({});
  useEffect(()=>{try{const d=localStorage.getItem("qc-biodata");if(d)setV(JSON.parse(d))}catch{}},[]);
  useEffect(()=>{try{localStorage.setItem("qc-biodata",JSON.stringify(v))}catch{}},[v]);
  const filled = useMemo(() => FIELDS.filter((f) => v[f.key]?.trim()), [v]);
  const title = lang === "bn" ? "বায়োডাটা" : "Biodata";

  function download() {
    const esc=(x:string)=>x.replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
    const rows=(filled.length?filled:FIELDS.slice(0,6)).map((f)=>`<tr><td>${esc(lang==="bn"?f.bn:f.en)}</td><td>${esc(v[f.key]||"—")}</td></tr>`).join("");
    const w=window.open("","_blank"); if(!w) return;
    w.document.write(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title><style>@page{size:A4;margin:18mm}body{font-family:Georgia,'Noto Serif Bengali',serif;color:#1e293b}h1{text-align:center;color:${style==="classic"?"#9a3412":"#047857"}}.wrap{display:flex;gap:24px}table{flex:1;border-collapse:collapse}td{padding:9px 10px;border-bottom:1px solid #e2e8f0;vertical-align:top}td:first-child{font-weight:700;width:38%}img{width:130px;height:160px;object-fit:cover;border:1px solid #cbd5e1}p{text-align:center;color:#94a3b8;font-size:12px}</style></head><body><h1>${title}</h1><div class="wrap"><table>${rows}</table>${photo?`<img src="${photo}" alt="">`:""}</div><p>Made free with QuickCV.cv</p><script>window.onload=()=>window.print()<\/script></body></html>`);
    w.document.close();
  }
  const accent = style === "classic" ? "#9a3412" : "#047857";
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="qc-card px-5 py-5">
        <div className="grid gap-4">
          <fieldset className="min-w-0">
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{lang === "bn" ? "ভাষা" : "Language"}</legend>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 p-1 dark:border-slate-700" role="group" aria-label={lang === "bn" ? "ভাষা" : "Language"}>
              {([["bn", "বাংলা"], ["en", "English"]] as const).map(([id, label]) => (
                <button key={id} type="button" onClick={() => setLang(id)} aria-pressed={lang === id}
                  className={`min-h-[44px] whitespace-nowrap rounded-lg px-2 text-sm font-semibold transition-colors ${lang === id ? "bg-emerald-700 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{label}</button>
              ))}
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{lang === "bn" ? "টেমপ্লেট" : "Template"}</legend>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 p-1 dark:border-slate-700" role="group" aria-label={lang === "bn" ? "টেমপ্লেট" : "Template"}>
              {([["classic", lang === "bn" ? "ক্লাসিক বাংলা" : "Classic Bangla"], ["modern", lang === "bn" ? "মডার্ন" : "Modern"]] as const).map(([id, label]) => (
                <button key={id} type="button" onClick={() => setStyle(id)} aria-pressed={style === id}
                  className={`min-h-[44px] whitespace-nowrap rounded-lg px-2 text-sm font-semibold transition-colors ${style === id ? "bg-emerald-700 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{label}</button>
              ))}
            </div>
          </fieldset>
        </div>
        <label className="mt-4 block text-xs font-semibold uppercase tracking-wide text-slate-500">{lang === "bn" ? "ছবি (ঐচ্ছিক)" : "Photo (optional)"}
          <input type="file" accept="image/*" className="mt-1.5 block w-full text-sm"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) {const r=new FileReader();r.onload=()=>setPhoto(String(r.result));r.readAsDataURL(f)}; }} />
        </label>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <label key={f.key} className="block text-xs font-semibold uppercase tracking-wide text-slate-500">{lang === "bn" ? f.bn : f.en}
              <input value={v[f.key] ?? ""} placeholder={f.ph ?? ""} onChange={(e) => setV({ ...v, [f.key]: e.target.value })}
                className="mt-1.5 min-h-[44px] text-base sm:text-sm w-full rounded-xl border border-slate-200 px-3 text-sm normal-case tracking-normal text-slate-800 outline-none focus:border-indigo-400" />
            </label>
          ))}
        </div>
        <button onClick={download} className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-indigo-600 px-6 font-semibold text-white hover:bg-indigo-500">
          <Download size={17} /> {lang === "bn" ? "PDF ডাউনলোড / প্রিন্ট" : "Download PDF / Print"}
        </button> <button onClick={()=>{setV({});setPhoto("")}} className="mt-5 inline-flex min-h-[46px] items-center rounded-xl border border-slate-200 px-5 font-semibold text-slate-600">{lang==="bn"?"মুছে ফেলুন":"Clear"}</button>
        <p className="mt-2 text-xs text-slate-500">{lang === "bn" ? "সব তথ্য আপনার ব্রাউজারেই থাকে, কোথাও আপলোড হয় না।" : "Everything stays in your browser — nothing is uploaded."}</p>
      </div>

      <div className="qc-card qc-cv-paper flex min-h-[560px] flex-col bg-white text-slate-800 px-6 py-6" style={style === "classic" ? { borderTop: `6px double ${accent}` } : { borderTop: `6px solid ${accent}` }}>
        <h2 className="flex items-center justify-center gap-2 text-center text-2xl font-extrabold" style={{ color: accent }}>
          <Heart size={20} /> {title}
        </h2>
        <div className="mt-5 flex gap-5">
          <table className="flex-1 border-collapse text-sm">
            <tbody>
              {(filled.length ? filled : FIELDS.slice(0, 6)).map((f) => (
                <tr key={f.key} className="border-b border-slate-100">
                  <td className="w-[38%] py-2.5 pr-3 font-bold text-slate-700">{lang === "bn" ? f.bn : f.en}</td>
                  <td className="py-2.5 text-slate-800">{v[f.key] || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {photo && /* eslint-disable-next-line @next/next/no-img-element */ <img src={photo} alt="" className="h-40 w-[130px] shrink-0 rounded-lg border border-slate-200 object-cover" />}
        </div>
        <p className="mt-auto pt-6 text-center text-xs text-slate-400">Made free with QuickCV.cv</p>
      </div>
    </div>
  );
}
