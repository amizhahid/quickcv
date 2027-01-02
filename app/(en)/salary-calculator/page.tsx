import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import SalaryCalculator from "@/components/SalaryCalculator";
import { CALC_STRINGS } from "@/lib/calculator";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/salary-calculator`;
const DESCRIPTION = CALC_STRINGS.en.metaDesc;

export const metadata: Metadata = {
  title: "Salary Calculator — Gross to Net Take-Home Pay (US/UK/India/Brazil/Spain/France) | QuickCV",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/salary-calculator") },
  keywords: ["salary calculator", "take home pay calculator", "gross to net", "net salary calculator", "hourly to salary calculator"],
  openGraph: { title: "Salary Calculator — Gross to Net Take-Home Pay", description: DESCRIPTION, url: URL, type: "website" },
};

const faq = [
  { q: "Is this salary calculator free?", a: "Yes — free, no signup, calculated instantly in your browser." },
  { q: "Is the result exact?", a: "No. It is a simplified estimate using standard national rates. Your real take-home pay depends on deductions, benefits, pension and local rules — always verify on the official source linked below the calculator." },
  { q: "Which countries are supported?", a: "United States, United Kingdom and India, plus Brazil (INSS/IRRF), Spain (Seguridad Social/IRPF) and France (cotisations, optional PAS rate). Bangladesh visitors get the govt pay scale calculator." },
  { q: "How does the hourly converter work?", a: "Annual salary = hourly wage × 2080 hours (40 hours a week, 52 weeks). Monthly figures divide the annual amount by 12." },
  { q: "When were the rates last updated?", a: "Rates are simplified and were last reviewed on 2027-01-02. Tax tables change yearly — check the official source for the current year." },
];

export default function SalaryCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Salary Calculator", url: URL, applicationCategory: "FinanceApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SalaryCalculator />
      </main>
    </div>
  );
}
