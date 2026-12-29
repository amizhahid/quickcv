"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLanguage } from "@/components/LanguageProvider";

export default function PrivacyClient() {
  const { tr } = useLanguage();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">{tr("privacy.title")}</h1>
        <p className="mt-2 text-sm text-slate-400">{tr("privacy.lastUpdated")}</p>

        <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.whoWeAre")}</h2>
            <p className="mt-2">
              {tr("privacy.whoWeAreBody")} <Link href="/contact" className="font-semibold text-indigo-600 hover:text-indigo-500">{tr("common.contact")}</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.whatWeCollect")}</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li><strong>{tr("privacy.collectGuest")}</strong></li>
              <li><strong>{tr("privacy.collectAccount")}</strong></li>
              <li><strong>{tr("privacy.collectCloud")}</strong></li>
              <li><strong>{tr("privacy.collectPhoto")}</strong></li>
              <li><strong>{tr("privacy.collectAnalytics")}</strong></li>
              <li><strong>{tr("privacy.collectAts")}</strong></li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.publicPrivate")}</h2>
            <p className="mt-2">{tr("privacy.publicPrivateBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.useData")}</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>{tr("privacy.use1")}</li>
              <li>{tr("privacy.use2")}</li>
              <li>{tr("privacy.use3")}</li>
              <li>{tr("privacy.use4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.sharing")}</h2>
            <p className="mt-2">{tr("privacy.sharingBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.rights")}</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>{tr("privacy.rights1")}</li>
              <li>{tr("privacy.rights2")}</li>
              <li>{tr("privacy.rights3")}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.security")}</h2>
            <p className="mt-2">{tr("privacy.securityBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("privacy.changes")}</h2>
            <p className="mt-2">{tr("privacy.changesBody")}</p>
          </section>
        </div>
      </main>

      <SiteFooter showAuthNav />
    </div>
  );
}
