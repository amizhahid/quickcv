"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Download, PenLine } from "lucide-react";
import CVPreview from "@/components/CVPreview";
import Logo from "@/components/Logo";
import AuthNav from "@/components/AuthNav";
import ThemeToggle from "@/components/ThemeToggle";
import { decodeCV, sanitizeCVData, type CVData } from "@/lib/cv";
import { downloadCVPdf, printCV } from "@/lib/download-pdf";
import { useLanguage } from "@/components/LanguageProvider";
import QrCard from "@/components/QrCard";

const COPY = {
  en: {
    invalidTitle: "This link doesn't look valid",
    invalidBody: "The CV data in this share link may be incomplete or corrupted. Ask the sender to copy a fresh link from QuickCV.cv.",
    expiredTitle: "This share link has expired",
    expiredBody: "The person who shared this CV set an expiry date, and this link is no longer active. Ask them for a fresh link.",
    revokedTitle: "This share link was revoked",
    revokedBody: "The person who shared this CV has turned this link off. Ask them for a fresh link if you still need it.",
    unavailableTitle: "This link is temporarily unavailable",
    unavailableBody: "We couldn't load this shared CV right now. Please try again in a moment.",
    loading: "Loading shared CV…",
    cta: "Create your CV instead",
    create: "Create your own CV",
    note: "Anyone with this link can view this CV. Share it only with people you trust.",
    footer: "Shared via QuickCV.cv — create your own professional CV free, no signup needed.",
  },
  pt: {
    invalidTitle: "Este link não parece válido",
    invalidBody: "Os dados do CV neste link podem estar incompletos ou corrompidos. Peça ao remetente para copiar um novo link no QuickCV.cv.",
    expiredTitle: "Este link de partilha expirou",
    expiredBody: "Quem partilhou este CV definiu uma data de validade e este link já não está ativo. Peça um novo link.",
    revokedTitle: "Este link de partilha foi revogado",
    revokedBody: "Quem partilhou este CV desativou este link. Peça um novo link se ainda precisar.",
    unavailableTitle: "Este link está temporariamente indisponível",
    unavailableBody: "Não foi possível carregar este CV agora. Tente novamente dentro de momentos.",
    loading: "A carregar CV partilhado…",
    cta: "Crie o seu CV",
    create: "Crie o seu próprio CV",
    note: "Qualquer pessoa com este link pode ver este CV. Partilhe apenas com pessoas de confiança.",
    footer: "Partilhado via QuickCV.cv — crie o seu CV profissional grátis, sem registo.",
  },
  es: {
    invalidTitle: "Este enlace no parece válido",
    invalidBody: "Los datos del CV en este enlace pueden estar incompletos o dañados. Pide a quien lo envió que copie un enlace nuevo desde QuickCV.cv.",
    expiredTitle: "Este enlace para compartir ha caducado",
    expiredBody: "La persona que compartió este CV estableció una fecha de caducidad y este enlace ya no está activo. Pídele un enlace nuevo.",
    revokedTitle: "Este enlace para compartir fue revocado",
    revokedBody: "La persona que compartió este CV desactivó este enlace. Pídele un enlace nuevo si todavía lo necesitas.",
    unavailableTitle: "Este enlace no está disponible temporalmente",
    unavailableBody: "No pudimos cargar este CV ahora. Inténtalo de nuevo en un momento.",
    loading: "Cargando CV compartido…",
    cta: "Crea tu CV",
    create: "Crea tu propio CV",
    note: "Cualquier persona con este enlace puede ver este CV. Compártelo solo con personas de confianza.",
    footer: "Compartido con QuickCV.cv — crea tu CV profesional gratis, sin registro.",
  },
  fr: {
    invalidTitle: "Ce lien ne semble pas valide",
    invalidBody: "Les données du CV dans ce lien peuvent être incomplètes ou corrompues. Demandez à l’expéditeur de copier un nouveau lien depuis QuickCV.cv.",
    expiredTitle: "Ce lien de partage a expiré",
    expiredBody: "La personne qui a partagé ce CV a défini une date d’expiration, et ce lien n’est plus actif. Demandez un nouveau lien.",
    revokedTitle: "Ce lien de partage a été révoqué",
    revokedBody: "La personne qui a partagé ce CV a désactivé ce lien. Demandez un nouveau lien si nécessaire.",
    unavailableTitle: "Ce lien est temporairement indisponible",
    unavailableBody: "Impossible de charger ce CV pour le moment. Veuillez réessayer dans un instant.",
    loading: "Chargement du CV partagé…",
    cta: "Créer votre CV",
    create: "Créez votre propre CV",
    note: "Toute personne disposant de ce lien peut consulter ce CV. Partagez-le uniquement avec des personnes de confiance.",
    footer: "Partagé via QuickCV.cv — créez votre CV professionnel gratuitement, sans inscription.",
  },
  bn: {
    invalidTitle: "এই লিংকটি সঠিক মনে হচ্ছে না",
    invalidBody: "এই শেয়ার লিংকের CV তথ্য অসম্পূর্ণ বা নষ্ট হতে পারে। প্রেরককে QuickCV.cv থেকে একটি নতুন লিংক কপি করতে বলুন।",
    expiredTitle: "এই শেয়ার লিংকের মেয়াদ শেষ হয়েছে",
    expiredBody: "যিনি এই CV শেয়ার করেছেন তিনি একটি মেয়াদ নির্ধারণ করেছিলেন, এবং এই লিংকটি আর সক্রিয় নেই। নতুন লিংক চাইুন।",
    revokedTitle: "এই শেয়ার লিংকটি বাতিল করা হয়েছে",
    revokedBody: "যিনি এই CV শেয়ার করেছেন তিনি এই লিংকটি বন্ধ করেছেন। প্রয়োজন হলে নতুন লিংক চাইুন।",
    unavailableTitle: "এই লিংকটি সাময়িকভাবে পাওয়া যাচ্ছে না",
    unavailableBody: "এই শেয়ার করা CV এখন লোড করা যায়নি। একটু পরে আবার চেষ্টা করুন।",
    loading: "শেয়ার করা CV লোড হচ্ছে…",
    cta: "আপনার CV তৈরি করুন",
    create: "আপনার নিজের CV তৈরি করুন",
    note: "এই লিংক যার কাছে থাকবে, সে এই CV দেখতে পারবে। শুধু বিশ্বস্ত মানুষের সাথে শেয়ার করুন।",
    footer: "QuickCV.cv দিয়ে শেয়ার করা — বিনামূল্যে নিজের পেশাদার CV তৈরি করুন, সাইনআপ ছাড়াই।",
  },
} as const;

function subscribeToShareUrl(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}
function getSharePayload(): string {
  const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const query = new URLSearchParams(window.location.search);
  // Old hash/query payload links keep working.
  return fragment.get("d") || query.get("d") || "";
}
function getServerSharePayload(): string { return ""; }
function getGuestId(): string {
  const query = new URLSearchParams(window.location.search);
  return query.get("g")?.trim() || "";
}
function getServerGuestId(): string { return ""; }

type GuestState = { kind: "loading" | "ok" | "expired" | "revoked" | "not_found" | "error"; data?: CVData };

function ShareViewer() {
  const encoded = useSyncExternalStore(subscribeToShareUrl, getSharePayload, getServerSharePayload);
  const guestId = useSyncExternalStore(subscribeToShareUrl, getGuestId, getServerGuestId);
  const hashData = !guestId && encoded ? decodeCV(encoded) : null;
  const [guest, setGuest] = useState<GuestState>({ kind: guestId ? "loading" : "not_found" });
  const [pdfBusy, setPdfBusy] = useState(false);
  const { t, lang } = useLanguage();
  const c = COPY[lang] ?? COPY.en;

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!guestId) return;
    let cancelled = false;
    setGuest({ kind: "loading" });
    fetch(`/api/share?id=${encodeURIComponent(guestId)}`, { cache: "no-store" })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (res.ok && body?.status === "ok" && body?.payload) {
          setGuest({ kind: "ok", data: sanitizeCVData(body.payload) });
        } else if (body?.status === "expired") setGuest({ kind: "expired" });
        else if (body?.status === "revoked") setGuest({ kind: "revoked" });
        else if (body?.status === "error") setGuest({ kind: "error" });
        else setGuest({ kind: "not_found" });
      })
      .catch(() => { if (!cancelled) setGuest({ kind: "error" }); });
    return () => { cancelled = true; };
  }, [guestId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const data: CVData | null = guestId ? (guest.kind === "ok" ? guest.data ?? null : null) : hashData;
  const loading = guestId && guest.kind === "loading";
  const problem = guestId ? (guest.kind !== "ok" && guest.kind !== "loading" ? guest.kind : null) : (!hashData ? "not_found" : null);

  async function downloadPdf() {
    if (!data || pdfBusy) return;
    setPdfBusy(true);
    try { await downloadCVPdf(data); } catch { printCV(data); } finally { setPdfBusy(false); }
  }

  const title = problem === "expired" ? c.expiredTitle : problem === "revoked" ? c.revokedTitle : problem === "error" ? c.unavailableTitle : c.invalidTitle;
  const body = problem === "expired" ? c.expiredBody : problem === "revoked" ? c.revokedBody : problem === "error" ? c.unavailableBody : c.invalidBody;

  return (
    <div className="min-h-screen bg-slate-100 py-8 print:min-h-0 print:py-0">
      <div className="hidden print:block">
        {data && <CVPreview data={data} printArea />}
      </div>
      <div className="print:hidden mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4">
        <Link href="/" aria-label="QuickCV.cv home"><Logo /></Link>
        <div className="flex items-center gap-3">
          <ThemeToggle compact />
          <AuthNav />
          {data && (
            <button onClick={() => void downloadPdf()} disabled={pdfBusy} className="flex items-center gap-1.5 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
              <Download size={16} /> {pdfBusy ? t.preparingPdf : t.downloadPdf}
            </button>
          )}
          <Link href="/builder" className="flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500">
            <PenLine size={16} /> {c.create}
          </Link>
        </div>
      </div>

      <div className="px-4 print:hidden">
        {loading ? (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <p className="text-sm font-medium text-slate-600">{c.loading}</p>
          </div>
        ) : !data ? (
          <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow">
            <h1 className="text-xl font-bold text-slate-900">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            <Link href="/builder" className="mt-5 inline-block rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-500">
              {c.cta}
            </Link>
          </div>
        ) : (
          <div className="relative mx-auto h-[404px] w-full max-w-[210mm] overflow-hidden min-[400px]:h-[472px] sm:h-[764px] lg:h-[1033px] xl:h-[1123px]">
            <div className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] min-[400px]:scale-[0.42] sm:scale-[0.68] lg:scale-[0.92] xl:scale-100">
              <CVPreview data={data} />
            </div>
          </div>
        )}
      </div>

      {data && (
        <>
          <p className="print:hidden mx-auto mt-6 max-w-md px-4 text-center text-xs text-slate-500">{c.note}</p>
          <p className="print:hidden mx-auto mt-2 max-w-md px-4 text-center text-xs text-slate-400">{c.footer}</p>
          <QrCard />
        </>
      )}
    </div>
  );
}

export default function SharePage() {
  return <ShareViewer />;
}
