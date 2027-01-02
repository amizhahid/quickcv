import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoverJobPage from "@/components/CoverJobPage";
import { getCoverJob } from "@/lib/cover-letter-jobs";

const job = getCoverJob("cover-letter-for-bank-job")!;
const c = job.en;
export const metadata: Metadata = {
  title: c.seoTitle,
  description: c.seoDescription,
  alternates: { canonical: "https://quickcv.cv/cover-letter-for-bank-job" },
  openGraph: { title: c.title, description: c.seoDescription, url: "https://quickcv.cv/cover-letter-for-bank-job", type: "website" },
};
export default function Page() {
  if (!job) notFound();
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"WebPage",name:c.title,url:"https://quickcv.cv/cover-letter-for-bank-job",description:c.seoDescription},
    {"@type":"FAQPage",mainEntity: job.en.tips.map((t,i)=>({"@type":"Question",name: ["What should I include?","How long should it be?","Can I edit this example?"][i]||"Tip","acceptedAnswer":{"@type":"Answer","text":t}}))}
  ]};
  return <div className="qc-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/><main><CoverJobPage job={job} lang="en" /></main></div>;
}
