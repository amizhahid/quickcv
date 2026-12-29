import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOB_EXAMPLES, getJobExample } from "@/lib/examples";
import JobExampleClient from "./JobExampleClient";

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
  return <JobExampleClient job={job} />;
}
