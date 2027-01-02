import type { UiLang } from "./i18n";

export interface TaxResult { gross: number; tax: number; contributions: number; net: number; noteKey?: string }

function progressive(amount: number, brackets: [number, number][]): number {
  let tax = 0, prev = 0;
  for (const [limit, rate] of brackets) {
    if (amount <= prev) break;
    tax += (Math.min(amount, limit) - prev) * rate;
    prev = limit;
  }
  return tax;
}
const r0 = (n: number) => Math.round(n);

/** Approximate take-home calculators. Estimate only — see disclaimer + official source links in UI. */
export const COUNTRY_CALCS: Record<string, { label: string; currency: string; calc: (annual: number) => TaxResult }> = {
  US: {
    label: "United States (USD)", currency: "$",
    calc: (g) => { const taxable = Math.max(0, g - 14600); const tax = progressive(taxable, [[11600, .1], [47150, .12], [100525, .22], [191950, .24], [243725, .32], [609350, .35], [Infinity, .37]]); const fica = Math.min(g, 168600) * .062 + g * .0145; return { gross: g, tax: r0(tax), contributions: r0(fica), net: r0(g - tax - fica) }; },
  },
  UK: {
    label: "United Kingdom (GBP)", currency: "£",
    calc: (g) => { const tax = progressive(Math.max(0, g - 12570), [[37700, .2], [Infinity, .4]]); const ni = progressive(Math.max(0, g - 12570), [[37700, .08], [Infinity, .02]]); return { gross: g, tax: r0(tax), contributions: r0(ni), net: r0(g - tax - ni) }; },
  },
  IN: {
    label: "India (INR)", currency: "₹",
    calc: (g) => { const taxable = Math.max(0, g - 75000); let tax = progressive(taxable, [[300000, 0], [600000, .05], [900000, .1], [1200000, .15], [1500000, .2], [Infinity, .3]]); if (tax <= 25000) tax = 0; const cess = tax * .04; return { gross: g, tax: r0(tax + cess), contributions: 0, net: r0(g - tax - cess) }; },
  },
  BR: {
    label: "Brasil (BRL)", currency: "R$",
    calc: (g) => {
      const m = g / 12;
      const inss = progressive(m, [[1412.02, .075], [2666.68, .09], [4188.39, .12], [7818.02, .14]]);
      const base = m - inss;
      const irrf = base <= 2112 ? 0 : base <= 2668.15 ? base * .075 - 158.4 : base <= 3753.05 ? base * .135 - 413.43 : base * .275 - 1158.27;
      const mTax = Math.max(0, irrf), mNet = m - inss - mTax;
      return { gross: r0(g), tax: r0(mTax * 12), contributions: r0(inss * 12), net: r0(mNet * 12) };
    },
  },
  ES: {
    label: "España (EUR)", currency: "€",
    calc: (g) => { const ss = g * .0637; const taxable = Math.max(0, g - ss); const tax = Math.max(0, progressive(taxable, [[12450, .19], [20200, .24], [27960, .3], [35200, .37], [Infinity, .45]]) - 5550 * .19); return { gross: g, tax: r0(tax), contributions: r0(ss), net: r0(g - tax - ss) }; },
  },
  FR: {
    label: "France (EUR)", currency: "€",
    calc: (g) => { const charges = g * .23; const net = g - charges; return { gross: g, tax: 0, contributions: r0(charges), net: r0(net) }; },
  },
};

export const DEFAULT_COUNTRY: Record<UiLang, string> = { en: "US", bn: "BD", pt: "BR", es: "ES", fr: "FR" };
export const COUNTRY_OPTIONS: Record<UiLang, string[]> = {
  en: ["US", "UK", "IN"], bn: ["BD"], pt: ["BR", "ES", "FR", "US"], es: ["ES", "FR", "BR", "US"], fr: ["FR", "ES", "US", "UK"],
};
export const OFFICIAL_SOURCE: Record<string, { label: string; url: string }> = {
  US: { label: "IRS (irs.gov)", url: "https://www.irs.gov" },
  UK: { label: "GOV.UK", url: "https://www.gov.uk" },
  IN: { label: "Income Tax India", url: "https://www.incometax.gov.in" },
  BR: { label: "Receita Federal", url: "https://www.gov.br/receitafederal" },
  ES: { label: "Agencia Tributaria", url: "https://www.agenciatributaria.es" },
  FR: { label: "URSSAF", url: "https://www.urssaf.fr" },
  BD: { label: "Finance Division, Bangladesh", url: "https://mof.gov.bd" },
};

/** Bangladesh national pay scale (2015) basic pay by grade — estimate breakup with allowances. */
export const BD_GRADES: { grade: number; basic: number }[] = [
  { grade: 1, basic: 78000 }, { grade: 2, basic: 66000 }, { grade: 3, basic: 56500 }, { grade: 4, basic: 50000 },
  { grade: 5, basic: 43000 }, { grade: 6, basic: 35500 }, { grade: 7, basic: 31500 }, { grade: 8, basic: 28500 },
  { grade: 9, basic: 22000 }, { grade: 10, basic: 16000 }, { grade: 11, basic: 12500 }, { grade: 12, basic: 11300 },
  { grade: 13, basic: 11000 }, { grade: 14, basic: 10200 }, { grade: 15, basic: 9700 }, { grade: 16, basic: 9300 },
  { grade: 17, basic: 9000 }, { grade: 18, basic: 8800 }, { grade: 19, basic: 8500 }, { grade: 20, basic: 8250 },
];

export interface BdSalary { basic: number; houseRent: number; medical: number; conveyance: number; totalMonthly: number }
export function bdGovtSalary(grade: number, city: "dhaka" | "city" | "other", officer: boolean): BdSalary {
  const basic = BD_GRADES.find((g) => g.grade === grade)?.basic ?? 16000;
  const houseRent = Math.round(basic * (city === "dhaka" ? .5 : city === "city" ? .45 : .4));
  const medical = officer ? 1500 : 500;
  const conveyance = basic >= 16000 ? 1500 : 750;
  return { basic, houseRent, medical, conveyance, totalMonthly: basic + houseRent + medical + conveyance };
}

export interface CalcStrings {
  eyebrow: string; title: string; intro: string; metaDesc: string;
  country: string; grossAnnual: string; grossMonthly: string; hourly: string; perHour: string;
  gross: string; tax: string; contributions: string; netAnnual: string; netMonthly: string;
  disclaimer: string; updated: string; officialSource: string; note13th: string; noteFrPas: string; pas: string;
  bdTitle: string; bdIntro: string; grade: string; cityDhaka: string; cityOther: string; cityNon: string;
  officer: string; employee: string; basic: string; houseRent: string; medical: string; conveyance: string; totalMonthly: string; festivalNote: string;
  hourlyNote: string;
}
export const CALC_STRINGS: Record<UiLang, CalcStrings> = {
  en: {
    eyebrow: "Free tool · Estimate only", title: "Salary / Take-Home Pay Calculator", intro: "Estimate your net salary from gross pay for the US, UK, India, Brazil, Spain or France. Includes an hourly-to-salary check.",
    metaDesc: "Free salary calculator: gross to net take-home pay for US, UK, India, Brazil, Spain and France, plus hourly-to-annual converter. Estimate only, no signup.",
    country: "Country", grossAnnual: "Gross annual salary", grossMonthly: "Gross monthly salary", hourly: "Hourly wage", perHour: "/hour",
    gross: "Gross", tax: "Income tax", contributions: "Social contributions / payroll taxes", netAnnual: "Net (take-home) per year", netMonthly: "Net per month",
    disclaimer: "Estimate only — your real take-home depends on deductions, benefits and local rules. Always verify on the official source below.", updated: "Rates simplified · Last updated 2027-01-02", officialSource: "Official source",
    note13th: "In Brazil this shows 12 monthly salaries; the statutory 13th salary is extra.", noteFrPas: "Before income tax withheld at source (PAS).", pas: "PAS withholding rate",
    bdTitle: "Bangladesh Govt Pay Scale Calculator", bdIntro: "", grade: "Grade", cityDhaka: "Dhaka city", cityOther: "Other city", cityNon: "Non-city area", officer: "Officer", employee: "Employee (staff)", basic: "Basic pay", houseRent: "House rent", medical: "Medical", conveyance: "Conveyance", totalMonthly: "Estimated monthly total", festivalNote: "Festival bonus equals one month basic, paid twice a year, is not included above.",
    hourlyNote: "Annual = hourly × 2080 hours (40 h/week).",
  },
  bn: {
    eyebrow: "ফ্রি টুল · শুধু অনুমান", title: "বাংলাদেশ সরকারি বেতন ক্যালকুলেটর", intro: "গ্রেড ও এলাকা অনুযায়ী সরকারি বেতনের মাসিক মোট অনুমান করুন — মূল বেতন, বাড়ি ভাড়া, মেডিকেল ও যাতায়াতসহ।",
    metaDesc: "ফ্রি বাংলাদেশ সরকারি বেতন ক্যালকুলেটর: জাতীয় বেতন স্কেলের গ্রেড অনুযায়ী মূল বেতন, বাড়ি ভাড়া, মেডিকেল ভাতাসহ মাসিক মোটের অনুমান।",
    country: "দেশ", grossAnnual: "বার্ষিক মোট বেতন", grossMonthly: "মাসিক মোট বেতন", hourly: "ঘণ্টা প্রতি মজুরি", perHour: "/ঘণ্টা",
    gross: "মোট", tax: "আয়কর", contributions: "সামাজিক অবদান / পে-রোল কর", netAnnual: "বার্ষিক নিট বেতন", netMonthly: "মাসিক নিট বেতন",
    disclaimer: "শুধু অনুমান — প্রকৃত বেতন কর্তন, সুবিধা ও স্থানীয় নিয়মের ওপর নির্ভর করে। অফিসিয়াল সোর্সে যাচাই করুন।", updated: "হার সরলীকৃত · সর্বশেষ হালনাগাদ ২০২৭-০১-০২", officialSource: "অফিসিয়াল সোর্স",
    note13th: "", noteFrPas: "", pas: "PAS কর হার",
    bdTitle: "বাংলাদেশ সরকারি বেতন স্কেল ক্যালকুলেটর", bdIntro: "গ্রেড বেছে নিন — মূল বেতন, বাড়ি ভাড়া, মেডিকেল ও যাতায়াত ভাতাসহ মাসিক মোট দেখবে।", grade: "গ্রেড", cityDhaka: "ঢাকা শহর", cityOther: "অন্য শহর", cityNon: "শহরের বাইরে", officer: "অফিসার", employee: "কর্মচারী", basic: "মূল বেতন", houseRent: "বাড়ি ভাড়া", medical: "মেডিকেল", conveyance: "যাতায়াত", totalMonthly: "আনুমানিক মাসিক মোট", festivalNote: "বার্ষিক দুই উৎসব বোনাস (এক মাসের মূল বেতনের সমান) ওপরে অন্তর্ভুক্ত নয়।",
    hourlyNote: "বার্ষিক = ঘণ্টা প্রতি মজুরি × ২০৮০ ঘণ্টা।",
  },
  pt: {
    eyebrow: "Ferramenta grátis · Apenas estimativa", title: "Calculadora de Salário Líquido", intro: "Estime o seu salário líquido a partir do bruto no Brasil, Espanha, França ou EUA — com INSS/IRRF no Brasil.",
    metaDesc: "Calculadora grátis de salário líquido: bruto para líquido no Brasil (INSS/IRRF), Espanha, França e EUA, mais conversão hora para salário. Estimativa.",
    country: "País", grossAnnual: "Salário bruto anual", grossMonthly: "Salário bruto mensal", hourly: "Salário por hora", perHour: "/hora",
    gross: "Bruto", tax: "Imposto de renda", contributions: "Contribuições sociais", netAnnual: "Líquido por ano", netMonthly: "Líquido por mês",
    disclaimer: "Apenas estimativa — o valor real depende de descontos, benefícios e regras locais. Verifique na fonte oficial.", updated: "Taxas simplificadas · Atualizado em 2027-01-02", officialSource: "Fonte oficial",
    note13th: "No Brasil são 12 salários mensais; o 13.º salário é extra.", noteFrPas: "Antes do imposto retido na fonte (PAS).", pas: "Taxa PAS",
    bdTitle: "", bdIntro: "", grade: "Escala", cityDhaka: "", cityOther: "", cityNon: "", officer: "", employee: "", basic: "", houseRent: "", medical: "", conveyance: "", totalMonthly: "", festivalNote: "", hourlyNote: "Anual = valor/hora × 2080 horas (40 h/semana).",
  },
  es: {
    eyebrow: "Herramienta gratuita · Solo estimación", title: "Calculadora de Sueldo Neto", intro: "Estima tu sueldo neto desde el bruto en España, Francia, Brasil o EE. UU., con Seguridad Social e IRPF en España.",
    metaDesc: "Calculadora gratuita de sueldo neto: de bruto a neto en España (IRPF), Francia, Brasil y EE. UU., más conversor hora-salario. Estimación.",
    country: "País", grossAnnual: "Sueldo bruto anual", grossMonthly: "Sueldo bruto mensual", hourly: "Salario por hora", perHour: "/hora",
    gross: "Bruto", tax: "Impuesto sobre la renta", contributions: "Cotizaciones sociales", netAnnual: "Neto por año", netMonthly: "Neto por mes",
    disclaimer: "Solo estimación — el importe real depende de deducciones, beneficios y normas locales. Verifica en la fuente oficial.", updated: "Tipos simplificados · Actualizado el 2027-01-02", officialSource: "Fuente oficial",
    note13th: "", noteFrPas: "Antes de la retención en la fuente (PAS).", pas: "Tipo PAS",
    bdTitle: "", bdIntro: "", grade: "Escala", cityDhaka: "", cityOther: "", cityNon: "", officer: "", employee: "", basic: "", houseRent: "", medical: "", conveyance: "", totalMonthly: "", festivalNote: "", hourlyNote: "Anual = salario/hora × 2080 horas (40 h/semana).",
  },
  fr: {
    eyebrow: "Outil gratuit · Estimation uniquement", title: "Calculateur de Salaire Net", intro: "Estimez votre salaire net à partir du brut en France, Espagne, Brésil ou aux États-Unis, avec les cotisations françaises.",
    metaDesc: "Calculateur gratuit de salaire net : du brut au net en France, Espagne, Brésil et aux États-Unis, plus convertisseur horaire-annuel. Estimation.",
    country: "Pays", grossAnnual: "Salaire brut annuel", grossMonthly: "Salaire brut mensuel", hourly: "Taux horaire", perHour: "/heure",
    gross: "Brut", tax: "Impôt sur le revenu", contributions: "Cotisations sociales", netAnnual: "Net par an", netMonthly: "Net par mois",
    disclaimer: "Estimation uniquement — le montant réel dépend des retenues, avantages et règles locales. Vérifiez sur la source officielle.", updated: "Taux simplifiés · Mis à jour le 2027-01-02", officialSource: "Source officielle",
    note13th: "", noteFrPas: "Avant l'impôt prélevé à la source (PAS).", pas: "Taux PAS",
    bdTitle: "", bdIntro: "", grade: "Échelle", cityDhaka: "", cityOther: "", cityNon: "", officer: "", employee: "", basic: "", houseRent: "", medical: "", conveyance: "", totalMonthly: "", festivalNote: "", hourlyNote: "Annuel = taux horaire × 2080 heures (40 h/semaine).",
  },
};
