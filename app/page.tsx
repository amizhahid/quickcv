import Link from "next/link";
import {
  ArrowRight, CheckCircle2, Download, Link2, MousePointerClick,
  ShieldCheck, Sparkles, Wallet,
} from "lucide-react";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { TEMPLATES, sampleCV, type TemplateId } from "@/lib/cv";

const steps = [
  {
    icon: MousePointerClick,
    title: "1. Fill in the form",
    text: "Name, experience, education, skills — type on the left and watch your CV appear live on the right. No design skills needed.",
  },
  {
    icon: Sparkles,
    title: "2. Pick a template",
    text: "Six templates — Professional, Modern, Minimal, Executive, Creative and Compact — in ten colours, with an optional photo. Every template is clean and ready to send to employers.",
  },
  {
    icon: Download,
    title: "3. Download or share",
    text: "Download a polished PDF for applications, or copy a share link for LinkedIn, WhatsApp and email. Done in minutes.",
  },
];

const features = [
  { icon: Download, title: "Free PDF download", text: "No watermark, no paywall to see your CV. Download a print-ready A4 PDF." },
  { icon: Link2, title: "One-link sharing", text: "Send recruiters a single QuickCV link instead of attaching files that get lost." },
  { icon: ShieldCheck, title: "No signup needed", text: "Start instantly as a guest. Your draft auto-saves in your browser." },
  { icon: Wallet, title: "Free first", text: "QuickCV.cv is free to launch. Optional Pro features may come later — the basics stay free." },
];

function TemplateMock({ id }: { id: TemplateId }) {
  if (id === "modern") {
    return (
      <div className="flex h-40 overflow-hidden rounded-lg border border-slate-200 bg-white text-left">
        <div className="w-1/3 space-y-2 bg-indigo-900 p-3">
          <div className="h-2.5 w-3/4 rounded bg-white/80" />
          <div className="h-1.5 w-1/2 rounded bg-white/40" />
          <div className="pt-3 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-white/50" />
            <div className="h-1.5 w-5/6 rounded bg-white/50" />
            <div className="h-1.5 w-4/6 rounded bg-white/50" />
          </div>
        </div>
        <div className="flex-1 space-y-2 p-3">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
          <div className="pt-2 h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "executive") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
        <div className="mx-auto h-3 w-1/2 rounded bg-slate-800" />
        <div className="mx-auto mt-2 h-1.5 w-1/3 rounded bg-slate-300" />
        <div className="mt-3 space-y-0.5">
          <div className="h-px w-full bg-indigo-700" />
          <div className="h-px w-full bg-slate-300" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "creative") {
    return (
      <div className="h-40 overflow-hidden rounded-lg border border-slate-200 bg-white text-left">
        <div className="flex items-center gap-3 bg-indigo-700 p-3">
          <div className="h-9 w-9 shrink-0 rounded-full bg-white/70" />
          <div className="space-y-1.5">
            <div className="h-2.5 w-24 rounded bg-white/90" />
            <div className="h-1.5 w-16 rounded bg-white/50" />
          </div>
        </div>
        <div className="space-y-2 p-3">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "compact") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-3 text-left">
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-1/3 rounded bg-slate-800" />
          <div className="h-6 w-6 rounded bg-slate-200" />
        </div>
        <div className="mt-1 h-px w-full bg-slate-300" />
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-4/5 rounded bg-slate-200" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-3/5 rounded bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded bg-slate-200" />
        </div>
      </div>
    );
  }
  if (id === "minimal") {
    return (
      <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
        <div className="h-3 w-1/2 rounded bg-slate-700" />
        <div className="mt-2 h-1.5 w-1/3 rounded bg-slate-300" />
        <div className="mt-5 space-y-2">
          <div className="h-1.5 w-full rounded bg-slate-100 border border-slate-100" />
          <div className="h-1.5 w-full rounded bg-slate-100 border border-slate-100" />
          <div className="h-1.5 w-2/3 rounded bg-slate-100 border border-slate-100" />
        </div>
      </div>
    );
  }
  return (
    <div className="h-40 rounded-lg border border-slate-200 bg-white p-4 text-left">
      <div className="mx-auto h-3 w-1/2 rounded bg-slate-800" />
      <div className="mx-auto mt-2 h-1.5 w-1/3 rounded bg-indigo-300" />
      <div className="mx-auto mt-3 h-px w-full bg-indigo-600" />
      <div className="mt-4 space-y-2">
        <div className="h-1.5 w-full rounded bg-slate-200" />
        <div className="h-1.5 w-full rounded bg-slate-200" />
        <div className="h-1.5 w-2/3 rounded bg-slate-200" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#how" className="hover:text-slate-900">How it works</a>
            <a href="#templates" className="hover:text-slate-900">Templates</a>
            <a href="#faq" className="hover:text-slate-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-4">
            <AuthNav />
            <Link href="/builder" className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
              Create my CV <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <CheckCircle2 size={14} /> Free · No signup · Ready in minutes
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Create a CV that gets you{" "}
            <span className="text-indigo-600">hired</span> — share it with one link.
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            Fill in your details, watch a professional CV build itself live,
            then download the PDF or send a QuickCV share link to any employer.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/builder" className="flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500">
              Build my CV — it&apos;s free <ArrowRight size={18} />
            </Link>
            <a href="#templates" className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              See templates
            </a>
          </div>
          <ul className="mt-6 space-y-1.5 text-sm text-slate-500">
            {["ATS-friendly layouts employers' systems can read", "Works on phone, tablet and computer", "Your draft auto-saves as you type"].map((t) => (
              <li key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="shrink-0 text-emerald-500" /> {t}</li>
            ))}
          </ul>
        </div>

        {/* Live product preview */}
        <div className="relative hidden md:block" aria-hidden>
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-100 via-white to-emerald-50" />
          <div className="relative h-[540px] overflow-hidden">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.5]">
              <CVPreview data={sampleCV} />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-lg">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" /> Live preview — this is a real QuickCV template
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Ready in three steps</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">Most people finish their first CV on QuickCV.cv in under ten minutes.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><s.icon size={22} /></span>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section id="templates" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Pick your style</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">Six professional templates, ten accent colours and an optional photo. Switch anytime; your words stay the same.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {TEMPLATES.map((t) => (
            <div key={t.id} className="rounded-2xl border border-slate-200 p-5 shadow-sm transition hover:shadow-md">
              <TemplateMock id={t.id} />
              <h3 className="mt-4 font-bold">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{t.blurb}</p>
              <Link href={`/builder?template=${t.id}`} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-indigo-600 hover:text-indigo-500">
                Use this template <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-slate-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Why QuickCV.cv?</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"><f.icon size={20} /></span>
                <h3 className="mt-3 font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {[
            ["Is QuickCV.cv really free?", "Yes — creating, downloading PDFs and sharing links are free. We may add optional Pro templates later, but the core builder will stay free."],
            ["Do I need to create an account?", "No. Open the builder and start typing. Your draft auto-saves in your browser. Accounts for cloud saving are planned for a later phase."],
            ["How does the share link work?", "Click Share in the builder and we copy a link to your clipboard. Anyone with the link sees your CV and can download it as a PDF."],
            ["Will my CV work with application systems (ATS)?", "Our templates use standard headings and real, selectable text, so applicant tracking systems can read them. Compact is the densest ATS-safe choice; Professional and Minimal are also excellent."],
          ].map(([q, a]) => (
            <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Your next job starts with a better CV.</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Build it, download it, share it — all before your coffee cools.</p>
          <Link href="/builder" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            Create my free CV <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex items-center gap-4">
            <AuthNav />
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
