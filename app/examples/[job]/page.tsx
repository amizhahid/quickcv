import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ScaledPreview from "@/components/ScaledPreview";
import { JOB_EXAMPLES, getJobExample } from "@/lib/examples";

export async function generateStaticParams() {
  return JOB_EXAMPLES.map((e) => ({ job: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ job: string }> }): Promise<Metadata> {
  const { job } = await params;
  const ex = getJobExample(job);
  if (!ex) return {};
  const title = `${ex.heading} — Free, Editable | QuickCV.cv`;
  return {
    title,
    description: ex.description,
    alternates: { canonical: `/examples/${ex.slug}` },
    openGraph: { title, description: ex.description, url: `/examples/${ex.slug}`, type: "website" },
  };
}

export default async function JobExamplePage({ params }: { params: Promise<{ job: string }> }) {
  const { job } = await params;
  const ex = getJobExample(job);
  if (!ex) notFound();
  const others = JOB_EXAMPLES.filter((e) => e.slug !== ex.slug);

  const faqs: [string, string][] = [
    [
      `Is this ${ex.jobLabel} CV example really free?`,
      "Yes — open it in the builder, edit every word, and download the PDF free. No signup and no watermark.",
    ],
    [
      "Can I change the template and colours?",
      "Anytime. Switch between all six templates and ten accent colours in the builder — your text stays the same, and the PDF regenerates to match.",
    ],
    [
      "Can I add a photo and share my CV?",
      "Yes. Upload a photo in the builder (saved cloud CVs keep it), then share a link or QR code, or download the PDF for applications.",
    ],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Examples", item: "https://quickcv.cv/examples" },
          { "@type": "ListItem", position: 3, name: ex.heading, item: `https://quickcv.cv/examples/${ex.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" aria-label="QuickCV.cv home">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/#how" className="hover:text-slate-900">How it works</Link>
            <Link href="/templates" className="hover:text-slate-900">Templates</Link>
            <Link href="/examples" className="text-slate-900">Examples</Link>
          </nav>
          <div className="flex items-center gap-3">
            <AuthNav />
            <Link
              href={`/builder?example=${ex.slug}`}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
            >
              Edit this CV <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight size={14} />
          <Link href="/examples" className="hover:text-slate-900">CV Examples</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{ex.jobLabel}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{ex.heading}</h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{ex.description}</p>

            <h2 className="mt-7 font-bold">Why this example works</h2>
            <ul className="mt-2 space-y-1.5">
              {ex.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-slate-700">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {h}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/builder?example=${ex.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500"
              >
                Edit this example <ArrowRight size={18} />
              </Link>
              <Link
                href="/examples"
                className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                All examples
              </Link>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Opens in the builder with sample text you can replace — then download your one‑page PDF free.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
              Live preview — editable sample CV
            </p>
            <ScaledPreview
              data={ex.data}
              heightClass="h-[337px] min-[400px]:h-[404px] sm:h-[640px] lg:h-[696px]"
              innerClassName="scale-[0.30] min-[400px]:scale-[0.36] sm:scale-[0.57] lg:scale-[0.62]"
            />
            <p className="mt-3 text-center text-sm text-slate-500">Swap in your name, experience and skills — keep the structure.</p>
          </div>
        </div>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold">More CV examples</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/examples/${o.slug}`}
                className="rounded-2xl border border-slate-200 p-4 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="font-bold">{o.jobLabel}</span>
                <span className="mt-1 block text-sm text-slate-500">CV example</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Make it yours in minutes</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Edit the example, download the PDF, share the link — all free.</p>
          <Link
            href={`/builder?example=${ex.slug}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Start with this example <ArrowRight size={18} />
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
        </div>
      </footer>
    </div>
  );
}
