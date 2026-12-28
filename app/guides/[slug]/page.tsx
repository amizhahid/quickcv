import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight, Clock } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import { GUIDES, getGuide } from "@/lib/guides";

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: `${g.title} | QuickCV.cv`,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { title: g.title, description: g.description, url: `/guides/${g.slug}`, type: "article" },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Guides", item: "https://quickcv.cv/guides" },
          { "@type": "ListItem", position: 3, name: guide.title, item: `https://quickcv.cv/guides/${guide.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        author: { "@type": "Organization", name: "QuickCV.cv", url: "https://quickcv.cv" },
        publisher: { "@type": "Organization", name: "QuickCV.cv", url: "https://quickcv.cv" },
        mainEntityOfPage: `https://quickcv.cv/guides/${guide.slug}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map(([q, a]) => ({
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
            <Link href="/templates" className="hover:text-slate-900">Templates</Link>
            <Link href="/examples" className="hover:text-slate-900">Examples</Link>
            <Link href="/guides" className="text-slate-900">Guides</Link>
          </nav>
          <div className="flex items-center gap-3">
            <AuthNav />
            <Link
              href="/builder"
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
            >
              Create my CV <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight size={14} />
          <Link href="/guides" className="hover:text-slate-900">CV Guides</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{guide.title}</span>
        </nav>

        <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">{guide.title}</h1>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-slate-400">
          <Clock size={14} /> {guide.minutes} · QuickCV.cv guides
        </p>

        <article className="mt-8 space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 leading-relaxed text-slate-700">{p}</p>
              ))}
              {section.bullets && (
                <ul className="mt-3 space-y-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {guide.faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Put this into practice — free</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Open the builder, apply the guide, download your PDF.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/builder" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
              Build my CV <ArrowRight size={18} />
            </Link>
            <Link href="/examples" className="inline-flex min-h-[44px] items-center rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
              See examples
            </Link>
          </div>
        </div>

        <section className="mt-14">
          <h2 className="text-center text-2xl font-bold">More guides</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {others.map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} className="rounded-2xl border border-slate-200 p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-md">
                <span className="font-bold">{g.title}</span>
                <span className="mt-1 block text-sm text-slate-500">{g.minutes}</span>
              </Link>
            ))}
          </div>
        </section>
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
