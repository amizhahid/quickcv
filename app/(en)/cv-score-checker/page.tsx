import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import Link from "next/link";
import AtsTool from "@/components/AtsTool";

const URL = "https://quickcv.cv/cv-score-checker";
const DESCRIPTION = "Free CV score checker: compare your CV with a job description, see your match score and missing keywords, and fix gaps before applying.";
export const metadata: Metadata = {
  title: "Free CV Score Checker — Check Your CV Score Online | QuickCV.cv",
  description: DESCRIPTION,
  alternates: { canonical: URL, languages: hreflangLanguages("/cv-score-checker") },
  keywords: ["cv score checker","resume score checker","cv checker bangladesh","ats score checker","cv score","check cv online free"],
  openGraph: { title: "Free CV Score Checker | QuickCV.cv", description: DESCRIPTION, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: "Free CV Score Checker | QuickCV.cv", description: DESCRIPTION, images: ["/opengraph-image"] },
};
const faq = [
  { q: "Is the CV score checker free?", a: "Yes. Paste your CV text and the job circular, and get a score with keyword and section feedback free, with no signup." },
  { q: "Is my CV uploaded anywhere?", a: "No. Scoring runs entirely in your browser; your CV text never leaves your device." },
  { q: "What is a good CV score?", a: "Aim for 70 or above against the specific circular. Add only keywords that truthfully describe your skills and experience." },
  { q: "Does it work for Bangladesh govt and bank circulars?", a: "Yes. Paste the circular text (English works best for keyword matching) and your CV, then fix the missing sections and keywords it flags." },
];
export default function CvScoreCheckerPage({ locale = "en" }: { locale?: string }) {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebApplication", name: "QuickCV CV Score Checker", url: URL, applicationCategory: "BusinessApplication", operatingSystem: "Any (browser)", description: DESCRIPTION, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ]};
  return (
    <div className="qc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-6xl px-4 py-12">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-indigo-600">Free tool · browser only</p>
        <h1 className="mx-auto mt-2 max-w-2xl text-center text-3xl font-bold leading-tight sm:text-4xl">Free CV Score Checker</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">Paste your CV and the job circular to see your score, matched and missing keywords, and section-by-section fixes — instantly, free, and private.</p>
        {(locale === "en" || locale === "bn") && <p className="mx-auto mt-2 max-w-xl text-center text-slate-600" lang="bn">আপনার CV ও চাকরির সার্কুলার পেস্ট করে স্কোর, মিলে যাওয়া ও বাদ পড়া কীওয়ার্ড এবং সংশোধনের পরামর্শ দেখুন — সম্পূর্ণ ফ্রি ও ব্যক্তিগত।</p>}
        <div className="mt-10 rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-[0_10px_34px_rgba(25,39,75,.06)] sm:p-8"><AtsTool /></div>
        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-bold">How to improve your CV score</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            <li>Mirror the exact job title and skills from the circular — only where they are true for you.</li>
            <li>Add numbers to achievements (students taught, transactions handled, sales grown).</li>
            <li>Keep standard headings: Summary, Experience, Education, Skills.</li>
            <li>For BD govt/bank posts, include the education table and declaration from the <Link className="font-semibold text-indigo-600" href="/govt-job-cv">Government Job CV format</Link>.</li>
          </ul>
          <h2 className="mt-10 text-2xl font-bold">Frequently asked questions</h2>
          {faq.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-bold">{f.q}</h3><p className="mt-1 text-slate-600">{f.a}</p></div>))}
        </section>
        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Fix your CV and download free</h2>
          <Link href="/builder" className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">Open CV Builder</Link>
          <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold"><Link href="/cover-letter-examples" className="underline">Cover Letter Examples</Link><Link href="/examples" className="underline">CV Examples</Link><Link href="/guides" className="underline">CV Guides</Link><Link href="/templates" className="underline">CV Templates</Link></p>
        </div>
      </main>
    </div>
  );
}
