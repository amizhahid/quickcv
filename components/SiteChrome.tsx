"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { stripLocale } from "@/lib/locale-path";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = stripLocale(usePathname()).path;
  if (pathname === "/builder" || pathname.startsWith("/builder/")) return <>{children}</>;
  const active = pathname === "/" ? "home" : pathname.startsWith("/templates") ? "templates" : pathname.startsWith("/examples") ? "examples" : pathname.startsWith("/guides") ? "guides" : pathname === "/ats" ? "ats" : pathname === "/pricing" ? "pricing" : undefined;
  return <><SiteHeader key={pathname} active={active} /><div className="flex-1">{children}</div><SiteFooter /></>;
}
