import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import JobAlertForm from "@/components/JobAlertForm";

export const metadata: Metadata = {
  title: "Admit Card Download & Result Check BD — BCS, Bank, Primary | QuickCV",
  description: "Official links to download admit cards and check results for BCS, Bangladesh Bank, primary teacher and govt jobs in Bangladesh.",
  alternates: { canonical: "https://quickcv.cv/result-admit-card", languages: hreflangLanguages("/result-admit-card") },
  keywords: ["admit card download", "bcs admit card", "bank job result", "primary teacher admit card", "govt job result bangladesh"],
};

const SECTIONS = [
  { title: "BCS (BPSC)", items: [
    { label: "BPSC admit card & result", href: "https://bpsc.teletalk.com.bd", note: "Login with user ID + password from your applicant copy" },
    { label: "BPSC official notices", href: "https://www.bpsc.gov.bd", note: "Written/viva results and exam notices" },
  ]},
  { title: "Bank jobs", items: [
    { label: "Bangladesh Bank recruitment", href: "https://erecruitment.bb.org.bd", note: "Admit card, tracking ID and result" },
    { label: "Bankers' Selection Committee (BSCS)", href: "https://www.bb.org.bd", note: "Combined bank exam notices via Bangladesh Bank" },
  ]},
  { title: "Primary teacher & govt jobs", items: [
    { label: "Teletalk job portals (all govt)", href: "https://alljobs.teletalk.com.bd", note: "Find your organisation's portal for admit card/result" },
    { label: "Directorate of Primary Education", href: "https://dpe.gov.bd", note: "Primary teacher circular, admit card and result notices" },
  ]},
  { title: "Education board results", items: [
    { label: "SSC / HSC result", href: "https://www.educationboardresults.gov.bd", note: "Official board result checker" },
    { label: "National University result", href: "https://www.nu.ac.bd/results", note: "Honours / degree results" },
  ]},
];

const faq = [
  { q: "I lost my user ID / password. How do I get the admit card?", a: "On the Teletalk portal for your organisation, use the 'Recover User ID' / 'Recover Password' option with your mobile number and SSC roll/board/year. The ID is sent by SMS." },
  { q: "When is the admit card published?", a: "Usually 7–15 days before the exam. You will get an SMS on the number used in the application; also check the official portal." },
  { q: "Where is the result published first?", a: "On the official organisation website and the Teletalk portal. Avoid unofficial sites asking for money — official admit cards and results are always free." },
];

export default function ResultAdmitCardPage({ locale = "en" }: { locale?: string }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="qc-page"><main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="qc-eyebrow">Result &amp; admit card</p>
      <h1 className="qc-heading mt-1.5 text-[26px] leading-tight sm:text-4xl">Job result &amp; admit card — official links</h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
        Download your admit card and check results only from official portals below — they are always free.{" "}
        {(locale === "en" || locale === "bn") && <span lang="bn">অ্যাডমিট কার্ড ও রেজাল্ট শুধু অফিসিয়াল ওয়েবসাইট থেকে নিন — সম্পূর্ণ ফ্রি। </span>}Applying for a new circular? <Link href="/circulars" className="font-semibold text-indigo-600">See running circulars</Link> and <Link href="/govt-job-cv" className="font-semibold text-indigo-600">make your CV free</Link>.
      </p>
      {SECTIONS.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">{s.title}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {s.items.map((i) => (
              <a key={i.href + i.label} href={i.href} target="_blank" rel="noopener noreferrer" className="qc-card block px-5 py-4 hover:border-indigo-300">
                <span className="font-semibold text-indigo-700">{i.label} ↗</span>
                <span className="mt-1 block text-sm text-slate-600">{i.note}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
      <JobAlertForm />
      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-slate-900">Frequently asked questions</h2>
        {faq.map((f) => <div key={f.q} className="mt-4"><h3 className="font-semibold text-slate-800">{f.q}</h3><p className="mt-1 text-sm text-slate-600">{f.a}</p></div>)}
      </section>
    </main></div>
  );
}
