import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ScaledPreview from "@/components/ScaledPreview";
import { ACCENTS, TEMPLATES, TEMPLATE_IDS, isTemplateId, sampleCV, type TemplateId } from "@/lib/cv";

export async function generateStaticParams() {
  return TEMPLATE_IDS.map((template) => ({ template }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ template: string }>;
}): Promise<Metadata> {
  const { template } = await params;
  if (!isTemplateId(template)) return {};
  const tpl = TEMPLATES.find((t) => t.id === template)!;
  const title = `${tpl.name} CV Template — Free Download | QuickCV.cv`;
  return {
    title,
    description: tpl.seoDescription,
    alternates: { canonical: `/templates/${tpl.id}` },
    openGraph: {
      title,
      description: tpl.seoDescription,
      url: `/templates/${tpl.id}`,
      type: "website",
    },
  };
}

const INCLUDED = [
  "Free one‑page A4 PDF with selectable text (ATS‑readable)",
  "Optional photo upload — shown in preview and PDF",
  "10 accent colours, switchable anytime",
  "Headings in English, Português, Español or Français",
  "Share link + QR code for recruiters",
  "No signup, no watermark",
];

export default async function TemplatePage({ params }: { params: Promise<{ template: string }> }) {
  const { template } = await params;
  if (!isTemplateId(template)) notFound();
  const id = template as TemplateId;
  const tpl = TEMPLATES.find((t) => t.id === id)!;
  const others = TEMPLATES.filter((t) => t.id !== id);

  const faqs: [string, string][] = [
    [
      `Is the ${tpl.name} CV template really free?`,
      "Yes — building, downloading the PDF and sharing links are free on QuickCV.cv, with no watermark and no signup required.",
    ],
    [
      `Can I add a photo to the ${tpl.name} template?`,
      "Yes. Upload a photo in the builder and it appears in the live preview and in the downloaded PDF. Cloud short links keep the photo; long guest links omit it to stay short.",
    ],
    [
      `Is the ${tpl.name} template ATS‑friendly?`,
      "Yes. The PDF uses real, selectable text and standard section headings (Profile, Experience, Education, Skills…), so applicant tracking systems can read it. For the densest ATS layout, see the Compact template.",
    ],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
          { "@type": "ListItem", position: 2, name: "CV Templates", item: "https://quickcv.cv/templates" },
          { "@type": "ListItem", position: 3, name: `${tpl.name} CV Template`, item: `https://quickcv.cv/templates/${tpl.id}` },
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
            <Link href="/templates" className="text-slate-900">Templates</Link>
          </nav>
          <div className="flex items-center gap-3">
            <AuthNav />
            <Link
              href={`/builder?template=${tpl.id}`}
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 sm:flex"
            >
              Use template <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight size={14} />
          <Link href="/templates" className="hover:text-slate-900">CV Templates</Link>
          <ChevronRight size={14} />
          <span className="font-medium text-slate-900">{tpl.name}</span>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{tpl.name} CV template</h1>
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{tpl.blurb}</p>
            <p className="mt-3 leading-relaxed text-slate-600">{tpl.seoDescription}</p>

            <h2 className="mt-7 font-bold">Best for</h2>
            <ul className="mt-2 space-y-1.5">
              {tpl.bestFor.map((b) => (
                <li key={b} className="flex items-center gap-2 text-slate-700">
                  <Check size={16} className="shrink-0 text-emerald-500" /> {b}
                </li>
              ))}
            </ul>

            <h2 className="mt-7 font-bold">What’s included</h2>
            <ul className="mt-2 space-y-1.5">
              {INCLUDED.map((b) => (
                <li key={b} className="flex items-center gap-2 text-slate-700">
                  <Check size={16} className="shrink-0 text-emerald-500" /> {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/builder?template=${tpl.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500"
              >
                Use the {tpl.name} template <ArrowRight size={18} />
              </Link>
              <Link
                href="/templates"
                className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                All templates
              </Link>
            </div>

            <h2 className="mt-8 text-sm font-bold uppercase tracking-wide text-slate-500">Accent colours</h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {ACCENTS.map((a) => (
                <Link
                  key={a.id}
                  href={`/builder?template=${tpl.id}`}
                  title={a.label}
                  aria-label={`${tpl.name} template in ${a.label}`}
                  className="h-9 w-9 rounded-full border-2 border-transparent transition hover:scale-110 hover:border-slate-900"
                  style={{ backgroundColor: a.value }}
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-500">10 colours — tap one to start with that style.</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
            <p className="mb-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
              Live preview — {tpl.name} template with sample content
            </p>
            <ScaledPreview
              data={{ ...sampleCV, template: tpl.id }}
              heightClass="h-[337px] min-[400px]:h-[404px] sm:h-[640px] lg:h-[696px]"
              innerClassName="scale-[0.30] min-[400px]:scale-[0.36] sm:scale-[0.57] lg:scale-[0.62]"
            />
            <p className="mt-3 text-center text-sm text-slate-500">
              Your text replaces the sample — the layout stays exactly like this, on one A4 page.
            </p>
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
          <h2 className="text-center text-2xl font-bold">More CV templates</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/templates/${o.id}`}
                className="rounded-2xl border border-slate-200 p-4 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"
              >
                <span className="font-bold">{o.name}</span>
                <span className="mt-1 block text-sm text-slate-500">{o.bestFor[0]}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-16 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold sm:text-3xl">Build your CV in minutes</h2>
          <p className="mx-auto mt-2 max-w-md text-indigo-100">Free PDF, share link and QR code — no signup needed.</p>
          <Link
            href={`/builder?template=${tpl.id}`}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            Start with {tpl.name} <ArrowRight size={18} />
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
