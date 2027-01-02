import type { Metadata } from "next";
import Link from "next/link";
import CoverExampleActions from "@/components/CoverExampleActions";

const URL = "https://quickcv.cv/cover-letter-examples";
const DESCRIPTION = "Cover letter examples for Bangladesh: bank job, government job, primary teacher and fresher application letters in English and Bangla, with format tips. Copy, adapt and download free.";
export const metadata: Metadata = {
  title: "Cover Letter Examples Bangladesh — Bank, Govt, Teacher (EN/BN) | QuickCV.cv",
  description: DESCRIPTION,
  alternates: { canonical: URL },
  keywords: ["cover letter example bangladesh","bank job cover letter","govt job application letter","primary teacher cover letter","bangla cover letter example","fresher cover letter"],
  openGraph: { title: "Cover Letter Examples Bangladesh | QuickCV.cv", description: DESCRIPTION, url: URL, type: "website" },
  twitter: { card: "summary_large_image", title: "Cover Letter Examples Bangladesh | QuickCV.cv", description: DESCRIPTION, images: ["/opengraph-image"] },
};
const examples = [
  { title: "Bank job cover letter (English)", template: "bank" as const, jobTitle: "Management Trainee Officer", body: "Dear Sir/Madam,\nI am applying for the post of Management Trainee Officer advertised by your bank. I completed my BBA in Finance from the University of Dhaka with CGPA 3.70 and have one year of customer-service experience handling cash and account queries accurately. I value integrity, compliance and clear communication with customers.\nI would welcome the opportunity to discuss how I can contribute to your branch operations. My CV is attached for your consideration.\nYours faithfully,\n[Your Name] · [Phone] · [Email]" },
  { title: "Government job application letter (English)", template: "general" as const, jobTitle: "[Post Name]", body: "To\nThe [Designation], [Office/Ministry]\nSubject: Application for the post of [Post Name].\nSir/Madam,\nWith due respect, I beg to state that I am a candidate for the above post as per your circular dated [date]. I have completed my [degree] from [university] and have [experience/training]. I am proficient in MS Office and Bangla/English drafting.\nI therefore pray and hope that you would be kind enough to consider my application.\nYours obediently,\n[Your Name] · [Address] · [Phone]" },
  { title: "প্রাথমিক শিক্ষক কভার লেটার (বাংলা)", template: "general" as const, jobTitle: "সহকারী শিক্ষক", body: "বরাবর\nজেলা প্রাথমিক শিক্ষা কর্মকর্তা, [জেলা]\nবিষয়: সহকারী শিক্ষক পদে আবেদন।\nজনাব/জনাবা,\nবিনীত নিবেদন এই যে, আপনার দপ্তরের বিজ্ঞপ্তি অনুযায়ী সহকারী শিক্ষক পদের জন্য আমি একজন প্রার্থী। আমি [বিশ্ববিদ্যালয়] থেকে স্নাতক সম্পন্ন করেছি এবং শিশুদের পাঠদানে আমার অভিজ্ঞতা রয়েছে। ধৈর্য, শৃঙ্খলা ও অভিভাবকদের সঙ্গে যোগাযোগে আমি যত্নবান।\nঅতএব, আমার আবেদনটি বিবেচনা করার জন্য বিনীত অনুরোধ জানাচ্ছি।\nবিনীত,\n[আপনার নাম] · [মোবাইল] · [ইমেইল]" },
  { title: "Fresher cover letter (English)", template: "fresher" as const, jobTitle: "[Post]", body: "Dear Hiring Manager,\nI am a recent graduate in [subject] from [university] applying for the [post] position. Through internships, volunteering and university projects I built skills in [skill 1], [skill 2] and [skill 3], including [one measurable result].\nI am eager to learn quickly and contribute from day one. My CV is attached; I would be grateful for an interview opportunity.\nSincerely,\n[Your Name] · [Phone] · [Email]" },
];
const faq = [
  { q: "How long should a cover letter be in Bangladesh?", a: "One page. Three to four short paragraphs: the post, your fit with proof, and a polite closing with contact details." },
  { q: "Should the cover letter be in Bangla or English?", a: "Follow the circular. Government and primary-teacher posts often accept Bangla; banks and private companies usually prefer English." },
  { q: "Can I download these as PDF or Word?", a: "Yes — open the free Cover Letter Maker, paste and edit the text, then download PDF or Word in English or Bangla." },
];
export default function CoverLetterExamplesPage() {
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", name: "Cover Letter Examples Bangladesh", url: URL, description: DESCRIPTION, inLanguage: ["en", "bn"] },
    { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ]};
  return (
    <div className="qc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="mx-auto max-w-4xl px-4 py-12">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Examples · English / বাংলা</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">Cover Letter Examples for Bangladesh Jobs</h1>
        <p className="mt-3 text-slate-600">Ready application-letter examples for bank, government, primary-teacher and fresher posts. Replace the bracketed parts with your details, keep it to one page, and match the language of the circular.</p>
        {examples.map((e) => (
          <section key={e.title} className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold">{e.title}</h2>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">{e.body}</pre>
            <CoverExampleActions body={e.body} bn={/[\u0980-\u09FF]/.test(e.title)} template={e.template} jobTitle={e.jobTitle} />
          </section>
        ))}
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          {faq.map((f) => (<div key={f.q} className="mt-4"><h3 className="font-bold">{f.q}</h3><p className="mt-1 text-slate-600">{f.a}</p></div>))}
        </section>
        <div className="mt-12 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">Make your cover letter free</h2>
          <Link href="/cover-letter" className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">Open Cover Letter Maker</Link>
          <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold"><Link href="/govt-job-cv" className="underline">Government Job CV</Link><Link href="/cv-score-checker" className="underline">CV Score Checker</Link><Link href="/examples" className="underline">CV Examples</Link><Link href="/guides" className="underline">CV Guides</Link></p>
        </div>
      </main>
    </div>
  );
}
