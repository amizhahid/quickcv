import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "../globals.css";
import RootShell from "@/components/RootShell";
import { URL_LOCALES, isUrlLocale } from "@/lib/locale-path";

export const metadata: Metadata = {
  metadataBase: new URL("https://quickcv.cv"),
};

export function generateStaticParams() {
  return URL_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isUrlLocale(locale)) notFound();
  return (
    <RootShell lang={locale} initialLang={locale}>
      {children}
    </RootShell>
  );
}
