import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TEMPLATE_IDS, isTemplateId, TEMPLATES } from "@/lib/cv";
import TemplateClient from "./TemplateClient";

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

export default async function TemplatePage({ params }: { params: Promise<{ template: string }> }) {
  const { template } = await params;
  if (!isTemplateId(template)) notFound();
  return <TemplateClient template={template} />;
}
