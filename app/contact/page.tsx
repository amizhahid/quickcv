import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MessageSquare } from "lucide-react";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | QuickCV.cv",
  description:
    "Get help with your CV, account or a bug report. We typically reply within 24–48 hours, Monday to Friday.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-center text-3xl font-bold">We’d love to hear from you</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
          A question about your CV or account, a bug, or a suggestion? Send us a message and we’ll get back to you.
        </p>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <MessageSquare className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">How we can help</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">CV/account questions, bugs, feedback, partnerships</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <Clock className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">Response time</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">Typically 24–48 hours, Monday to Friday</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
            <Mail className="mx-auto text-indigo-600" size={20} />
            <p className="mt-2 text-sm font-semibold">Direct email</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              <a href="mailto:hello@quickcv.cv" className="font-medium text-indigo-600 hover:text-indigo-500">hello@quickcv.cv</a>
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <ContactForm />
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-indigo-600">Privacy</Link>
            <Link href="/terms" className="hover:text-indigo-600">Terms</Link>
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
