import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import { notFound } from "next/navigation";
import { JOB_EXAMPLES, getJobExample } from "@/lib/examples";
import ExampleDetail from "@/components/ExampleDetail";
import { metaDescription } from "@/lib/meta-description";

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
    description: metaDescription(ex.description),
    alternates: { canonical: `https://quickcv.cv/examples/${ex.slug}`, languages: hreflangLanguages(`/examples/${ex.slug}`) },
    openGraph: { title, description: ex.description, url: `/examples/${ex.slug}`, type: "website" },
    twitter: { card: "summary_large_image", title, description: ex.description, images: ["/opengraph-image"] },
  };
}

export default async function JobExamplePage({ params }: { params: Promise<{ job: string }> }) {
  const { job } = await params;
  const ex = getJobExample(job);
  if (!ex) notFound();
  const faqs: [string, string][] = [
    [`Is this ${ex.jobLabel} CV example really free?`, "Yes — open it in the builder, edit every word, and download the PDF free. No signup and no watermark."],
    ["Can I change the template and colours?", "Anytime. Switch between all sixteen templates and ten accent colours in the builder — your text stays the same, and the PDF regenerates to match."],
    ["Can I add a photo and share my CV?", "Yes. Upload a photo in the builder (saved cloud CVs keep it), then share a link or QR code, or download the PDF for applications."],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
        { "@type": "ListItem", position: 2, name: "CV Examples", item: "https://quickcv.cv/examples" },
        { "@type": "ListItem", position: 3, name: ex.heading, item: `https://quickcv.cv/examples/${ex.slug}` },
      ]},
      { "@type": "FAQPage", mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return <div className="min-h-screen bg-white text-slate-900"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><ExampleDetail slug={job} /></div>;
}
