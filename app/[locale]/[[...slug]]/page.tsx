import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "@/app/(en)/page";
import TemplatesPage from "@/app/(en)/templates/page";
import TemplatePage from "@/app/(en)/templates/[template]/page";
import ExamplesPage from "@/app/(en)/examples/page";
import JobExamplePage from "@/app/(en)/examples/[job]/page";
import GuidesPage from "@/app/(en)/guides/page";
import GuidePage from "@/app/(en)/guides/[slug]/page";
import BuilderPage from "@/app/(en)/builder/page";
import CoverLetterPage from "@/app/(en)/cover-letter/page";
import SalaryCalculatorPage from "@/app/(en)/salary-calculator/page";
import LinkedinSummaryGeneratorPage from "@/app/(en)/linkedin-summary-generator/page";
import EmailTemplatesPage from "@/app/(en)/email-templates/page";
import ResignationLetterPage from "@/app/(en)/resignation-letter/page";
import ReferenceLetterPage from "@/app/(en)/reference-letter/page";
import PhotoResizerPage from "@/app/(en)/photo-resizer/page";
import AtsPage from "@/app/(en)/ats/page";
import CvScoreCheckerPage from "@/app/(en)/cv-score-checker/page";
import CoverLetterExamplesPage from "@/app/(en)/cover-letter-examples/page";
import PricingPage from "@/app/(en)/pricing/page";
import ContactPage from "@/app/(en)/contact/page";
import PrivacyPage from "@/app/(en)/privacy/page";
import TermsPage from "@/app/(en)/terms/page";
import GovtCvPage from "@/app/(en)/govt-cv-format-bangladesh/page";
import LoginPage from "@/app/(en)/login/page";
import DashboardPage from "@/app/(en)/dashboard/page";
import BiodataPage from "@/app/(en)/biodata/page";
import CircularsPage from "@/app/(en)/circulars/page";
import LocalHub from "@/components/LocalHub";
import ResultAdmitCardPage from "@/app/(en)/result-admit-card/page";
import JobPackPage from "@/components/JobPackPage";
import { buildLocaleMetadata, getLocaleStaticParams, resolveLocaleRoute } from "@/lib/locale-routes";
import { isUrlLocale } from "@/lib/locale-path";

export function generateStaticParams() {
  return getLocaleStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isUrlLocale(locale)) return {};
  return buildLocaleMetadata(locale, slug);
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isUrlLocale(locale)) notFound();
  const route = resolveLocaleRoute(slug);
  if (!route) notFound();

  switch (route.kind) {
    case "home":
      return <HomePage />;
    case "templates":
      return <TemplatesPage />;
    case "template":
      return <TemplatePage params={Promise.resolve({ template: route.template })} />;
    case "examples":
      return <ExamplesPage />;
    case "example":
      return <JobExamplePage params={Promise.resolve({ job: route.job })} />;
    case "guides":
      return <GuidesPage />;
    case "guide":
      return <GuidePage params={Promise.resolve({ slug: route.slug })} />;
    case "job":
      return <JobPackPage slug={route.slug} />;
    case "builder":
      return <BuilderPage />;
    case "cover-letter":
      return <CoverLetterPage />;
    case "salary-calculator":
      return <SalaryCalculatorPage />;
    case "linkedin":
      return <LinkedinSummaryGeneratorPage />;
    case "email-templates":
      return <EmailTemplatesPage />;
    case "resignation-letter":
      return <ResignationLetterPage />;
    case "reference-letter":
      return <ReferenceLetterPage />;
    case "photo-resizer":
      return <PhotoResizerPage />;
    case "ats":
      return <AtsPage />;
    case "cv-score-checker":
      return <CvScoreCheckerPage locale={locale} />;
    case "cover-letter-examples":
      return <CoverLetterExamplesPage />;
    case "pricing":
      return <PricingPage />;
    case "contact":
      return <ContactPage />;
    case "privacy":
      return <PrivacyPage />;
    case "terms":
      return <TermsPage />;
    case "govt":
      return <GovtCvPage locale={locale} />;
    case "login":
      return <LoginPage />;
    case "dashboard":
      return <DashboardPage />;
    case "biodata":
      return <BiodataPage locale={locale} />;
    case "circulars":
      return <CircularsPage locale={locale} />;
    case "result-admit-card":
      return <ResultAdmitCardPage locale={locale} />;
    case "concurso":
      if (locale !== "pt") notFound();
      return <div className="qc-page"><main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6"><LocalHub kind="concurso" /></main></div>;
    case "oposiciones":
      if (locale !== "es") notFound();
      return <div className="qc-page"><main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6"><LocalHub kind="oposiciones" /></main></div>;
    case "concours":
      if (locale !== "fr") notFound();
      return <div className="qc-page"><main className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-6"><LocalHub kind="concours" /></main></div>;
  }
}
