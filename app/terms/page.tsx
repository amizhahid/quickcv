import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Terms of Service | QuickCV.cv",
  description:
    "The terms for using QuickCV.cv: your content and ownership, public links, acceptable use, and service availability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">Terms of Service</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: 28 December 2026</p>

        <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">1. The service</h2>
            <p className="mt-2">
              QuickCV.cv is a free online CV builder. You can create, edit, share and download CVs as PDF without an
              account. Optional accounts let you save CVs to the cloud. Features may change over time; the core builder,
              PDF download and sharing are intended to remain free.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">2. Your content and ownership</h2>
            <p className="mt-2">
              You retain full ownership of everything you write and upload. We claim no rights to your CV content and
              never sell it. By saving a CV as public or sharing a link, you grant the people you share it with permission
              to view and download that CV.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">3. Public links</h2>
            <p className="mt-2">
              Anyone with a public short link (or a guest share link) can view that CV — treat links like published
              documents and don’t share them more widely than intended. Don’t put sensitive personal data (such as
              national ID numbers) in a CV you share publicly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">4. Acceptable use</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Don’t misuse the service (attempting to access other users’ data, disrupting availability, etc.).</li>
              <li>Don’t upload unlawful, infringing or harmful content.</li>
              <li>Don’t impersonate other people or misrepresent qualifications.</li>
              <li>We may remove content or accounts that violate these terms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">5. No guarantees</h2>
            <p className="mt-2">
              Templates are designed to be readable by applicant tracking systems, and the ATS checker gives indicative
              scores — but no tool can guarantee interviews, job offers, or that any particular employer’s system will
              accept a CV. Always review your CV before sending it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">6. Availability</h2>
            <p className="mt-2">
              The service is provided “as is”. We may change, suspend or discontinue features, and we’re not liable for
              loss caused by unavailable service or deleted cloud data beyond what is required by law. Download your PDF
              before relying on a saved copy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">7. Privacy</h2>
            <p className="mt-2">
              How we handle personal data is described in our{" "}
              <Link href="/privacy" className="font-semibold text-indigo-600 hover:text-indigo-500">Privacy Policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">8. Contact</h2>
            <p className="mt-2">
              Questions about these terms: use the{" "}
              <Link href="/contact" className="font-semibold text-indigo-600 hover:text-indigo-500">contact page</Link>.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-indigo-600">Privacy</Link>
            <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
