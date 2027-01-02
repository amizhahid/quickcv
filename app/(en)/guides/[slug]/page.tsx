import type { Metadata } from "next";
import { hreflangLanguages } from "@/lib/locale-path";
import { notFound } from "next/navigation";
import GuideArticle from "@/components/GuideArticle";
import { GUIDES, getGuide } from "@/lib/guides";
import { metaDescription } from "@/lib/meta-description";

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: `${g.title} | QuickCV.cv`,
    description: metaDescription(g.description),
    alternates: { canonical: `https://quickcv.cv/guides/${g.slug}`, languages: hreflangLanguages(`/guides/${g.slug}`) },
    openGraph: { title: g.title, description: g.description, url: `/guides/${g.slug}`, type: "article" },
    twitter: { card: "summary_large_image", title: `${g.title} | QuickCV.cv`, description: g.description, images: ["/opengraph-image"] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getGuide(slug)) notFound();
  const article = getGuide(slug)!;
  const jsonLd = { "@context": "https://schema.org", "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://quickcv.cv/" },
      { "@type": "ListItem", position: 2, name: "CV Guides", item: "https://quickcv.cv/guides" },
      { "@type": "ListItem", position: 3, name: article.title, item: "https://quickcv.cv/guides/" + article.slug },
    ] },
    { "@type": "Article", headline: article.title, description: article.description, author: { "@type": "Organization", name: "QuickCV.cv" }, publisher: { "@type": "Organization", name: "QuickCV.cv" }, image: "https://quickcv.cv/og-image.png", inLanguage: "en", mainEntityOfPage: "https://quickcv.cv/guides/" + article.slug },
  ] };
  return <div className="min-h-screen bg-white text-slate-900"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /><GuideArticle slug={slug} /></div>;
}
