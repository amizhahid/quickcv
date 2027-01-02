"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import { stripLocale } from "@/lib/locale-path";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = stripLocale(usePathname()).path;
  if (pathname === "/builder" || pathname.startsWith("/builder/")) return <>{children}</>;
  const showBanner = pathname !== "/admin" && !pathname.startsWith("/admin/");
  const map: Record<string,string> = {"/":"home","/templates":"templates","/examples":"examples","/guides":"guides","/pricing":"pricing","/ats":"ats","/biodata":"biodata","/result-admit-card":"resultAdmit","/circulars":"circulars","/govt-job-cv":"govtJobCv","/cv-score-checker":"cvScore","/cover-letter-examples":"coverExamples","/photo-resizer":"photoResizer","/cover-letter":"coverLetter","/builder":"builder"};
  const active = map[pathname] ?? (pathname.startsWith("/templates/")?"templates":pathname.startsWith("/examples/")?"examples":pathname.startsWith("/guides/")?"guides":pathname.endsWith("-cv")||pathname==="/govt-cv-format-bangladesh"?"govtJobCv":undefined);
  return <>{showBanner && <AnnouncementBanner />}<SiteHeader key={pathname} active={active} /><div className="flex-1">{children}</div><SiteFooter /></>;
}
