"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useLanguage } from "@/components/LanguageProvider";

export default function TermsClient() {
  const { tr } = useLanguage();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">{tr("terms.title")}</h1>
        <p className="mt-2 text-sm text-slate-400">{tr("terms.lastUpdated")}</p>

        <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.service")}</h2>
            <p className="mt-2">{tr("terms.serviceBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.ownership")}</h2>
            <p className="mt-2">{tr("terms.ownershipBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.publicLinks")}</h2>
            <p className="mt-2">{tr("terms.publicLinksBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.acceptableUse")}</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>{tr("terms.acceptable1")}</li>
              <li>{tr("terms.acceptable2")}</li>
              <li>{tr("terms.acceptable3")}</li>
              <li>{tr("terms.acceptable4")}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.noGuarantees")}</h2>
            <p className="mt-2">{tr("terms.noGuaranteesBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.availability")}</h2>
            <p className="mt-2">{tr("terms.availabilityBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.privacy")}</h2>
            <p className="mt-2">
              {tr("terms.privacyBody")}{" "}
              <Link href="/privacy" className="font-semibold text-indigo-600 hover:text-indigo-500">
                {tr("privacy.title")}
              </Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">{tr("terms.contact")}</h2>
            <p className="mt-2">
              {tr("terms.contactBody")}{" "}
              <Link href="/contact" className="font-semibold text-indigo-600 hover:text-indigo-500">
                {tr("common.contact")}
              </Link>.
            </p>
          </section>
        </div>
      </main>

      <SiteFooter showAuthNav />
    </div>
  );
}
