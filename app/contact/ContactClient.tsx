"use client";

import Link from "next/link";
import { Clock, Mail, MessageSquare } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactClient() {
  const { tr } = useLanguage();
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-center text-3xl font-bold">{tr("contact.title")}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          {tr("contact.subtitle")}
        </p>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <MessageSquare className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">{tr("contact.box1Title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{tr("contact.box1Text")}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <Clock className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">{tr("contact.box2Title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{tr("contact.box2Text")}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <Mail className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">{tr("contact.box3Title")}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              <a href="mailto:hello@quickcv.cv" className="font-medium text-indigo-600 hover:text-indigo-500">
                hello@quickcv.cv
              </a>
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
