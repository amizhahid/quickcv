import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/govt-cv-format-bangladesh`;

export const metadata: Metadata = {
  title: "Bangladesh Govt CV Format (PDF) — Free BD Job CV Maker | QuickCV",
  description:
    "Free Bangladesh government and bank CV format. Fill personal details, education table, declaration and references, then download a clean A4 PDF in English or Bangla.",
  alternates: { canonical: URL, languages: hreflangLanguages("/govt-cv-format-bangladesh") },
  openGraph: {
    title: "Bangladesh Govt CV Format (PDF) — Free BD Job CV Maker",
    description:
      "Make a Bangladesh government/bank CV in English or Bangla. Education table, personal details, declaration, references — download as A4 PDF.",
    url: URL,
    type: "website",
  },
};

const faq = [
  { q: "What is the Bangladesh government CV format?", a: "A formal CV format commonly used for government, bank and NGO applications in Bangladesh. It usually includes personal details, a career objective, education in a table (SSC/HSC/Honours/Masters), experience, skills, references, and a declaration with signature/date." },
  { q: "Can I make a BD govt CV in Bangla?", a: "Yes. QuickCV supports Bangla CV headings and text. The PDF embeds Bengali fonts so Bangla text renders and stays selectable." },
  { q: "Is this free?", a: "Yes. You can build and download the PDF for free. No signup is required to download." },
  { q: "Should I include my NID in a CV?", a: "Only if the job circular asks for it. QuickCV keeps the NID field optional and you can leave it blank." },
  { q: "Can I download as PDF?", a: "Yes. The builder downloads a clean A4 PDF. The text stays selectable." },
];

export default function GovtCvFormatBangladeshPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Bangladesh Govt CV Format (PDF)",
        url: URL,
        description: metadata.description,
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <div className="qc-page">
      <main className="mx-auto max-w-4xl px-4 py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Bangladesh CV format</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Bangladesh Government CV Format (PDF)</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Make a formal BD government or bank CV in English or Bangla. Fill the right fields, keep the format clean, and download an A4 PDF.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/builder?template=bd-govt" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3157d5] px-5 py-3 font-semibold text-white hover:bg-[#2446b7]">
            Make BD Govt CV <ArrowRight size={18} />
          </Link>
          <Link href="/templates/bd-govt" className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
            View template
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          More Bangladeshi / Asian formats:{" "}
          <Link href="/templates/bd-classic" className="font-semibold text-indigo-600 hover:text-indigo-500">BD Classic</Link> ·{" "}
          <Link href="/templates/bd-modern" className="font-semibold text-indigo-600 hover:text-indigo-500">BD Modern</Link> ·{" "}
          <Link href="/templates/asia-biodata" className="font-semibold text-indigo-600 hover:text-indigo-500">Asia Biodata</Link>
        </p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">What to include</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Career objective",
              "Personal details (father/mother name, DOB, address)",
              "Education table: Exam, Board/University, Group/Subject, Year, Result",
              "Work experience (if any)",
              "Skills and languages",
              "References (2 persons)",
              "Declaration and signature/date",
              "Photo (optional) and NID only if the circular asks",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" /> <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold">BD Govt CV sample structure</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <p><strong>Career Objective:</strong> A short, formal statement about the role you are applying for.</p>
            <p><strong>Personal Details:</strong> Name, father&apos;s/mother&apos;s name, date of birth, nationality, religion, marital status, address.</p>
            <p><strong>Education:</strong> SSC, HSC, Honours/Degree, Masters — with board/university, year and result.</p>
            <p><strong>Declaration:</strong> “I hereby declare that all the information stated above is true and correct…” (editable).</p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">FAQ</h2>
          <div className="mt-4 space-y-4">
            {faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-[24px] bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">Ready to make your BD CV?</h2>
          <p className="mt-2 text-indigo-100">Choose the BD Govt template, fill your details, download the PDF.</p>
          <Link href="/builder?template=bd-govt" className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700">
            Start BD Govt CV <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    </div>
  );
}
