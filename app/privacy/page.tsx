import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy | QuickCV.cv",
  description:
    "How QuickCV.cv handles your data: what we collect, where it’s stored, public vs private CVs, analytics, and your rights.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: 28 December 2026</p>

        <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-bold text-slate-900">Who we are</h2>
            <p className="mt-2">
              QuickCV.cv (“QuickCV”, “we”) is a free online CV builder. This policy explains what personal data we
              process when you use the site, why, and the choices you have. Questions: see our{" "}
              <Link href="/contact" className="font-semibold text-indigo-600 hover:text-indigo-500">contact page</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">What we collect</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li><strong>Guest mode:</strong> your CV draft is stored only in your own browser (localStorage). We never receive it unless you share or save it.</li>
              <li><strong>Accounts (email or Google):</strong> your email address and authentication data, handled by Supabase Auth.</li>
              <li><strong>Cloud CVs:</strong> if you Save to cloud, the CV contents (including any uploaded photo) are stored in our Supabase database (EU West, Ireland) so you can reopen them on any device.</li>
              <li><strong>Uploaded photos</strong> are resized and cropped in your browser before saving; the resulting image is stored only inside the CV you save.</li>
              <li><strong>Analytics:</strong> Vercel Analytics collects anonymous, aggregate usage data (pages visited, referrers, device type). It does not build advertising profiles.</li>
              <li><strong>ATS Checker:</strong> analysis runs entirely in your browser. CV text and job descriptions you paste there are never sent to or stored by us.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Public and private CVs</h2>
            <p className="mt-2">
              CVs saved as <strong>Public</strong> can be viewed by anyone who has the short link (e.g. quickcv.cv/c/your-name) —
              treat public links like published documents. CVs saved as <strong>Private</strong> are visible only to you while
              signed in. You can switch a CV between public and private at any time from your Dashboard or the Builder.
              Guest share links encode the CV in the URL itself — anyone you send the link to can open it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">How we use data</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>To provide the builder, cloud saving, sharing and PDF generation you request</li>
              <li>To authenticate your account and keep your CVs secure (row‑level security)</li>
              <li>To understand aggregate usage and improve the service</li>
              <li>We never sell personal data, and we never use your CV contents for advertising.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Sharing and processors</h2>
            <p className="mt-2">
              We share data only with the infrastructure providers needed to run the site: Supabase (database/auth/hosting
              of data) and Vercel (hosting/analytics). We do not share your CVs with employers or third parties unless
              you share a link yourself.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Your rights</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>Delete any cloud CV from your Dashboard at any time — deletion is permanent.</li>
              <li>Clear your guest draft by clearing browser storage for this site.</li>
              <li>Request access, correction or deletion of your account data via the contact page.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Security</h2>
            <p className="mt-2">
              Connections are encrypted (HTTPS). Passwords are handled by Supabase Auth and never stored by us in plain
              text. Access to saved CVs is enforced by database row‑level security policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900">Changes</h2>
            <p className="mt-2">
              If we materially change this policy we’ll update this page and its date. Continued use after changes means
              you accept the updated policy.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 text-sm text-slate-500">
          <Logo markSize={28} />
          <p>Create · Share · Download — made with ♥ for job seekers everywhere.</p>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href="/terms" className="hover:text-indigo-600">Terms</Link>
            <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            <Link href="/builder" className="font-semibold text-indigo-600 hover:text-indigo-500">Start your CV</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
