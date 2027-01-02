import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AtsJobPage from "@/components/AtsJobPage";
import { getAtsJob } from "@/lib/ats-jobs";

const job = getAtsJob("ats-teacher-cv")!;
const c = job.en;
export const metadata: Metadata = {
  title: c.seoTitle,
  description: c.seoDescription,
  alternates: { canonical: "https://quickcv.cv/ats-teacher-cv" },
  openGraph: { title: c.title, description: c.seoDescription, url: "https://quickcv.cv/ats-teacher-cv", type: "website" },
};
export default function Page() {
  if (!job) notFound();
  const jsonLd = {"@context":"https://schema.org","@graph":[
    {"@type":"WebApplication",name:c.title,url:"https://quickcv.cv/ats-teacher-cv",applicationCategory:"BusinessApplication",description:c.seoDescription,offers:{"@type":"Offer",price:"0",priceCurrency:"USD"}},
    {"@type":"FAQPage",mainEntity: job.en.tips.map((t,i)=>({"@type":"Question",name:["Which keywords matter?","Do I need the job circular?","Is this free?"][i]||"Tip","acceptedAnswer":{"@type":"Answer","text":t}}))}
  ]};
  return <div className="qc-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/><main><AtsJobPage job={job} lang="en" /></main></div>;
}
