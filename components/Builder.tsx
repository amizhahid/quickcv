"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Camera, Check, ChevronDown, ChevronUp, Download, Eraser, Eye, EyeOff, FileText, GripVertical, Link2, Plus, Save, Sparkles, Trash2, Upload, X,
} from "lucide-react";
import CVPreview from "@/components/CVPreview";
import SiteHeader from "@/components/SiteHeader";
import { useUser } from "@/components/useUser";
import { getCVBySlug, saveCVToCloud, slugify, updateCVInCloud } from "@/lib/cloud-cvs";
import { isSupabaseConfigured } from "@/lib/supabase-config";
import { downloadCVPdf, printCV } from "@/lib/download-pdf";
import { JOB_EXAMPLES, getJobExample } from "@/lib/examples";
import { getJobPackSample } from "@/lib/job-packs";
import { stripLocale } from "@/lib/locale-path";
import { analyzeCVData } from "@/lib/ats";
import AtsResults from "@/components/AtsResults";
import { LANGUAGE_STORAGE_KEY, useLanguage } from "@/components/LanguageProvider";
import { UI_LANGUAGES, BUILDER_STRINGS, TEMPLATE_PAGE_STRINGS, EXAMPLE_CARD_STRINGS, COMMON_LANGUAGE_CHIPS, CV_IMPORT_STRINGS, AI_WRITER_STRINGS, cvLabels, detectUiLang, type UiLang } from "@/lib/i18n";
import type { ImportedCvData, ImportFieldKey } from "@/lib/cv-import";
import type { AiWriteMode } from "@/lib/ai-writer";
import {
  ACCENTS, DEFAULT_SECTION_ORDER, TEMPLATES, emptyCV, emptyCustomSection, emptyCustomSectionEntry, emptyEducation, emptyExperience,
  emptyProject, emptyReference, encodeCV, isBDTemplate, isTemplateId, sampleBDEN, sampleBDBN, sampleCV, sanitizeCVData, templateCategory, uid,
  type CVData, type CustomSection, type SectionId, type TemplateCategory, type TemplateId,
} from "@/lib/cv";

const CvImportDialog = dynamic(() => import("@/components/CvImportDialog"), { ssr: false });
// QR only appears after saving/sharing — keep react-qr-code out of initial bundle.
const QRCode = dynamic(() => import("react-qr-code"), { ssr: false });
const QrCard = dynamic(() => import("@/components/QrCard"), { ssr: false });

const GUEST_STORAGE_KEY = "quickcv:guest-draft:v2";
const LEGACY_STORAGE_KEY = "quickcv-draft-v1";
const CLOUD_STORAGE_PREFIX = "quickcv:cloud-draft:";
const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-base text-slate-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 placeholder:text-slate-400 sm:text-sm";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500";
const repeatableCardCls = "qc-repeatable-card rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/70";
const repeatableGridCls = "grid gap-2 sm:grid-cols-2";
const CROP_BOX = 176; // px, on-screen crop square
const CROP_OUTPUT = 640; // px, stored square JPEG size (print-sharp)


const FONT_UI: Record<UiLang,{title:string;font:string;size:string;sans:string;serif:string;s:string;m:string;l:string}> = {
  en:{title:"Font",font:"Style",size:"Size",sans:"Sans",serif:"Serif",s:"S",m:"M",l:"L"},
  pt:{title:"Fonte",font:"Estilo",size:"Tamanho",sans:"Sem serifa",serif:"Serif",s:"P",m:"M",l:"G"},
  es:{title:"Fuente",font:"Estilo",size:"Tamaño",sans:"Sans",serif:"Serif",s:"S",m:"M",l:"L"},
  fr:{title:"Police",font:"Style",size:"Taille",sans:"Sans",serif:"Serif",s:"S",m:"M",l:"L"},
  bn:{title:"ফন্ট",font:"স্টাইল",size:"আকার",sans:"স্যান্স",serif:"সেরিফ",s:"S",m:"M",l:"L"},
};
const SHARE_UI: Record<UiLang, {
  expiryLabel: string; never: string; days7: string; days30: string; days90: string;
  create: string; creating: string; revoke: string; revoking: string; revoked: string;
  downloadQr: string; qrLabel: string; expiresOn: string; noExpiry: string;
  active: string; createHint: string; revokedHint: string; legacyHint: string;
  copied: string; copy: string;
}> = {
  en: { expiryLabel: "Link expiry", never: "Never", days7: "7 days", days30: "30 days", days90: "90 days", create: "Create share link", creating: "Creating…", revoke: "Revoke link", revoking: "Revoking…", revoked: "Link revoked", downloadQr: "Download QR (PNG)", qrLabel: "QR code for this link", expiresOn: "Expires:", noExpiry: "No expiry", active: "Active link", createHint: "Pick an expiry, then create a secure share link. You can revoke it later from this browser.", revokedHint: "This link no longer works. Create a new one if you need to share again.", legacyHint: "Cloud sharing is not configured, so this is a legacy link encoded in the URL. It cannot expire or be revoked.", copied: "Link copied", copy: "Copy link" },
  pt: { expiryLabel: "Validade do link", never: "Nunca", days7: "7 dias", days30: "30 dias", days90: "90 dias", create: "Criar link de partilha", creating: "A criar…", revoke: "Revogar link", revoking: "A revogar…", revoked: "Link revogado", downloadQr: "Descarregar QR (PNG)", qrLabel: "Código QR deste link", expiresOn: "Expira em:", noExpiry: "Sem validade", active: "Link ativo", createHint: "Escolha a validade e crie um link de partilha seguro. Pode revogá-lo depois neste navegador.", revokedHint: "Este link já não funciona. Crie um novo se precisar de partilhar novamente.", legacyHint: "A partilha na nuvem não está configurada, por isso este é um link antigo codificado no URL. Não pode expirar nem ser revogado.", copied: "Link copiado", copy: "Copiar link" },
  es: { expiryLabel: "Caducidad del enlace", never: "Nunca", days7: "7 días", days30: "30 días", days90: "90 días", create: "Crear enlace para compartir", creating: "Creando…", revoke: "Revocar enlace", revoking: "Revocando…", revoked: "Enlace revocado", downloadQr: "Descargar QR (PNG)", qrLabel: "Código QR de este enlace", expiresOn: "Caduca:", noExpiry: "Sin caducidad", active: "Enlace activo", createHint: "Elige una caducidad y crea un enlace seguro. Podrás revocarlo después desde este navegador.", revokedHint: "Este enlace ya no funciona. Crea uno nuevo si necesitas compartir de nuevo.", legacyHint: "La compartición en la nube no está configurada, así que este es un enlace antiguo codificado en la URL. No puede caducar ni revocarse.", copied: "Enlace copiado", copy: "Copiar enlace" },
  fr: { expiryLabel: "Expiration du lien", never: "Jamais", days7: "7 jours", days30: "30 jours", days90: "90 jours", create: "Créer le lien de partage", creating: "Création…", revoke: "Révoquer le lien", revoking: "Révocation…", revoked: "Lien révoqué", downloadQr: "Télécharger le QR (PNG)", qrLabel: "Code QR de ce lien", expiresOn: "Expire le :", noExpiry: "Sans expiration", active: "Lien actif", createHint: "Choisissez une durée, puis créez un lien de partage sécurisé. Vous pourrez le révoquer plus tard depuis ce navigateur.", revokedHint: "Ce lien ne fonctionne plus. Créez-en un nouveau si besoin.", legacyHint: "Le partage cloud n’est pas configuré ; il s’agit donc d’un ancien lien encodé dans l’URL. Il ne peut pas expirer ni être révoqué.", copied: "Lien copié", copy: "Copier le lien" },
  bn: { expiryLabel: "লিংকের মেয়াদ", never: "কখনও না", days7: "৭ দিন", days30: "৩০ দিন", days90: "৯০ দিন", create: "শেয়ার লিংক তৈরি করুন", creating: "তৈরি হচ্ছে…", revoke: "লিংক বাতিল করুন", revoking: "বাতিল হচ্ছে…", revoked: "লিংক বাতিল হয়েছে", downloadQr: "QR ডাউনলোড (PNG)", qrLabel: "এই লিংকের QR কোড", expiresOn: "মেয়াদ শেষ:", noExpiry: "মেয়াদ নেই", active: "সক্রিয় লিংক", createHint: "মেয়াদ বেছে নিয়ে একটি নিরাপদ শেয়ার লিংক তৈরি করুন। পরে এই ব্রাউজার থেকে বাতিল করতে পারবেন।", revokedHint: "এই লিংকটি আর কাজ করবে না। আবার শেয়ার করতে নতুন লিংক তৈরি করুন।", legacyHint: "ক্লাউড শেয়ারিং কনফিগার করা নেই, তাই এটি URL-এ এনকোড করা পুরোনো লিংক। এর মেয়াদ শেষ বা বাতিল করা যাবে না।", copied: "লিংক কপি হয়েছে", copy: "লিংক কপি করুন" },
};


const SECTIONS_UI: Record<UiLang, { title: string; hint: string; show: string; hide: string; up: string; down: string; addCustom: string; customTitle: string; customTitlePh: string; remove: string; entryTitle: string; entrySubtitle: string; entryDate: string; entryDesc: string; addEntry: string; names: Record<string,string> }> = {
  en: { title:"Sections", hint:"Reorder, hide, or add your own section. BD Govt/Bank templates use a fixed official order.", show:"Show", hide:"Hide", up:"Move up", down:"Move down", addCustom:"Add custom section", customTitle:"Section title", customTitlePh:"e.g. Certifications", remove:"Remove", entryTitle:"Title", entrySubtitle:"Subtitle / organization", entryDate:"Date / period", entryDesc:"Description (one bullet per line)", addEntry:"Add entry", names:{summary:"Summary",experience:"Experience",education:"Education",projects:"Projects",skills:"Skills",languages:"Languages",references:"References",bd:"Personal details (BD)"} },
  pt: { title:"Secções", hint:"Reordene, oculte ou adicione a sua própria secção.", show:"Mostrar", hide:"Ocultar", up:"Subir", down:"Descer", addCustom:"Adicionar secção personalizada", customTitle:"Título da secção", customTitlePh:"ex.: Certificações", remove:"Remover", entryTitle:"Título", entrySubtitle:"Subtítulo / organização", entryDate:"Data / período", entryDesc:"Descrição (um ponto por linha)", addEntry:"Adicionar item", names:{summary:"Resumo",experience:"Experiência",education:"Formação",projects:"Projetos",skills:"Competências",languages:"Idiomas",references:"Referências",bd:"Dados pessoais (BD)"} },
  es: { title:"Secciones", hint:"Reordena, oculta o añade tu propia sección.", show:"Mostrar", hide:"Ocultar", up:"Subir", down:"Bajar", addCustom:"Añadir sección personalizada", customTitle:"Título de la sección", customTitlePh:"ej.: Certificaciones", remove:"Eliminar", entryTitle:"Título", entrySubtitle:"Subtítulo / organización", entryDate:"Fecha / período", entryDesc:"Descripción (un punto por línea)", addEntry:"Añadir elemento", names:{summary:"Resumen",experience:"Experiencia",education:"Educación",projects:"Proyectos",skills:"Habilidades",languages:"Idiomas",references:"Referencias",bd:"Datos personales (BD)"} },
  fr: { title:"Sections", hint:"Réorganisez, masquez ou ajoutez votre propre section.", show:"Afficher", hide:"Masquer", up:"Monter", down:"Descendre", addCustom:"Ajouter une section personnalisée", customTitle:"Titre de la section", customTitlePh:"ex. : Certifications", remove:"Supprimer", entryTitle:"Titre", entrySubtitle:"Sous-titre / organisation", entryDate:"Date / période", entryDesc:"Description (une puce par ligne)", addEntry:"Ajouter une entrée", names:{summary:"Résumé",experience:"Expérience",education:"Formation",projects:"Projets",skills:"Compétences",languages:"Langues",references:"Références",bd:"Détails personnels (BD)"} },
  bn: { title:"সেকশন", hint:"সেকশন সাজান, লুকান বা নিজের সেকশন যোগ করুন। BD সরকারি/ব্যাংক টেমপ্লেটে নির্দিষ্ট অফিসিয়াল ক্রম থাকে।", show:"দেখান", hide:"লুকান", up:"উপরে", down:"নিচে", addCustom:"কাস্টম সেকশন যোগ করুন", customTitle:"সেকশনের শিরোনাম", customTitlePh:"যেমন: সার্টিফিকেট", remove:"মুছুন", entryTitle:"শিরোনাম", entrySubtitle:"উপশিরোনাম / প্রতিষ্ঠান", entryDate:"তারিখ / সময়কাল", entryDesc:"বিবরণ (প্রতি লাইনে একটি বুলেট)", addEntry:"এন্ট্রি যোগ করুন", names:{summary:"সারসংক্ষেপ",experience:"কাজের অভিজ্ঞতা",education:"শিক্ষা",projects:"প্রজেক্ট",skills:"দক্ষতা",languages:"ভাষা",references:"রেফারেন্স",bd:"ব্যক্তিগত তথ্য (BD)"} },
};
function parseList(text: string): string[] {
  return text.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
}

export default function Builder() {
  const [data, setData] = useState<CVData>(emptyCV);
  const [skillsInput, setSkillsInput] = useState("");
  const [undoData, setUndoData] = useState<CVData | null>(null);
  const [undoMessage, setUndoMessage] = useState("");
  const [confirmAction, setConfirmAction] = useState<"sample" | "clear" | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [aiEnabled, setAiEnabled] = useState<boolean | null>(true);
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [aiModal, setAiModal] = useState<{ title: string; original: string; suggestion: string; apply: () => void } | null>(null);
  const [aiError, setAiError] = useState("");
  useEffect(() => {
    fetch("/api/ai/write", { cache: "no-store" })
      .then((r) => r.json())
      .then((json) => { setAiEnabled(Boolean((json as { enabled?: unknown })?.enabled)); })
      .catch(() => { setAiEnabled(false); });
  }, []);
  useEffect(() => {
    if (!aiModal) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") { setAiModal(null); setAiError(""); } }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aiModal]);
  useEffect(() => {
    if (!confirmAction) return;
    function onKey(e: KeyboardEvent) { if (e.key === "Escape") setConfirmAction(null); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [confirmAction]);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [shareRecordId, setShareRecordId] = useState<string | null>(null);
  const [shareRevokeToken, setShareRevokeToken] = useState<string | null>(null);
  const [shareExpiresAt, setShareExpiresAt] = useState<string | null>(null);
  const [shareExpiryDays, setShareExpiryDays] = useState<number | null>(30);
  const [shareBusy, setShareBusy] = useState(false);
  const [shareError, setShareError] = useState("");
  const [shareRevoked, setShareRevoked] = useState(false);
  const shareButtonRef = useRef<HTMLButtonElement | null>(null);
  const shareDialogRef = useRef<HTMLElement | null>(null);
  const shareCloseRef = useRef<HTMLButtonElement | null>(null);
  const shareQrRef = useRef<HTMLDivElement | null>(null);
  const [undoCloud, setUndoCloud] = useState<{ savedSlug: string; slugInput: string; isPublic: boolean } | null>(null);
  const { user } = useUser();
  const { lang, setLang, t } = useLanguage();
  const b = BUILDER_STRINGS[lang];
  useEffect(() => { document.title = `${b.builderTitle} — QuickCV.cv`; }, [b.builderTitle]);
  const templateStrings = TEMPLATE_PAGE_STRINGS[lang].templates;
  const exampleCards = EXAMPLE_CARD_STRINGS[lang];
  const [slugInput, setSlugInput] = useState("");
  const [savedSlug, setSavedSlug] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [cloudMsg, setCloudMsg] = useState("");
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudCopied, setCloudCopied] = useState(false);
  const [showBd, setShowBd] = useState(false);
  const [mobileView, setMobileView] = useState<"edit"|"preview">("edit"); const [activeStep, setActiveStep] = useState(0);
  const [tplCatManual, setTplCatManual] = useState<TemplateCategory | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [docxBusy, setDocxBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");
  const [photoMsg, setPhotoMsg] = useState("");
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [jdText, setJdText] = useState("");
  const [presetSlug, setPresetSlug] = useState("");
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [cropUrl, setCropUrl] = useState("");
  const [cropOffset, setCropOffset] = useState({ x: 0, y: 0 });
  const [cropDisp, setCropDisp] = useState({ w: 0, h: 0 });
  const cropImgRef = useRef<HTMLImageElement | null>(null);
  const cropDragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const previewMeasureRef = useRef<HTMLDivElement | null>(null);
  const [previewH, setPreviewH] = useState(1123);
  const [previewBreaks, setPreviewBreaks] = useState<number[]>([]);
  const [vpW, setVpW] = useState(1400);
  const [vpH, setVpH] = useState(900);
  useEffect(() => {
    const el = previewMeasureRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setPreviewH(el.offsetHeight || 1123));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Section-aware preview breaks: snap each A4 boundary to a nearby section end
  // (within -260/+140px) so the line does not cross a section the PDF keeps together.
  useEffect(() => {
    const wrap = previewMeasureRef.current;
    if (!wrap) return;
    const measure = () => {
      const bottomOf = (el: Element) => {
        let y = 0;
        let n: HTMLElement | null = el as HTMLElement;
        while (n && n !== wrap) { y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
        return y + (el as HTMLElement).offsetHeight;
      };
      const bounds = [...wrap.querySelectorAll("section")]
        .filter((el) => (el as HTMLElement).offsetWidth >= 300)
        .map(bottomOf)
        .filter((h) => h > 0);
      const sorted = [...new Set(bounds)].sort((a, b) => a - b);
      const total = wrap.offsetHeight || 1123;
      const out: number[] = [];
      let pageEnd = 1123;
      while (pageEnd < total - 40) {
        const prev = out.length ? out[out.length - 1] : 0;
        const cands = sorted.filter((b) => b <= pageEnd + 140 && b >= Math.max(pageEnd - 260, prev + 200));
        const pick = cands.length ? Math.max(...cands) : pageEnd;
        out.push(pick);
        pageEnd = pick + 1123;
      }
      setPreviewBreaks(out);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [data, lang]);
  useEffect(() => {
    const onResize = () => { setVpW(window.innerWidth); setVpH(window.innerHeight); };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Load draft + initial template (?template=modern) once on mount.
  // One-time sync from localStorage (external browser store) after mount;
  // a lazy useState initializer would cause SSR hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tpl = params.get("template");
    const validTpl: TemplateId | null = isTemplateId(tpl) ? tpl : null;
    const accentParam = params.get("accent");
    const validAccent =
      accentParam && /^#[0-9a-fA-F]{6}$/.test(accentParam) ? accentParam : null;
    const accentPatch = validAccent ? { accent: validAccent } : {};
    const urlLocale = stripLocale(window.location.pathname).locale;
    let storedLang: UiLang = urlLocale ?? "en";
    if (!urlLocale) {
      try {
        const rawLang = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
        storedLang = detectUiLang(rawLang, navigator.language);
      } catch {
        /* storage unavailable */
      }
    }
    const withLang = (d: CVData): CVData => (storedLang ? { ...d, language: storedLang } : d);

    // Editing a cloud CV from the dashboard: /builder?load=<slug>
    const loadSlug = params.get("load");
    if (loadSlug && isSupabaseConfigured) {
      getCVBySlug(loadSlug)
        .then((row) => {
          if (row) {
            const loadedData = withLang({ ...sanitizeCVData(row.data), ...accentPatch });
            setData(loadedData);
            setSkillsInput(loadedData.skills.join(", "));
            setSlugInput(row.slug);
            setSavedSlug(row.slug);
            setIsPublic(row.is_public === true);
          } else {
            setData(withLang(validTpl ? { ...emptyCV(), template: validTpl, ...accentPatch } : { ...emptyCV(), ...accentPatch }));
          }
        })
        .catch(() => setData(withLang({ ...emptyCV(), ...accentPatch })))
        .finally(() => setLoaded(true));
      return;
    }

    // Job pack deep link: /builder?job=bank-job-cv (from job SEO pages)
    const jobSample = params.get("job") ? getJobPackSample(params.get("job")!, storedLang ?? lang) : undefined;
    if (jobSample) {
      const loaded = { ...jobSample, ...accentPatch };
      setData(loaded);
      setSkillsInput(loaded.skills.join(", "));
      setLoaded(true);
      return;
    }

    // Job example deep link: /builder?example=marketing (from /examples pages)
    const example = params.get("example") ? getJobExample(params.get("example")!, storedLang ?? lang) : undefined;
    if (example) {
      setData(withLang(validTpl ? { ...example.data, template: validTpl, ...accentPatch } : { ...example.data, ...accentPatch }));
      setLoaded(true);
      return;
    }

    try {
      const raw = localStorage.getItem(GUEST_STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const saved = sanitizeCVData(JSON.parse(raw));
        const savedData = withLang({ ...saved, ...accentPatch, ...(validTpl ? { template: validTpl } : {}) });
        setData(savedData);
        setSkillsInput(savedData.skills.join(", "));
        setLoaded(true);
        return;
      }
    } catch {
      /* corrupted draft -> start fresh */
    }
    // First visit starts with a genuinely blank CV; examples are opt-in.
    setData(withLang(validTpl ? { ...emptyCV(), template: validTpl, ...accentPatch } : { ...emptyCV(), ...accentPatch }));
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  // Keep the raw comma-separated input while the normalized array drives previews/PDF.
  useEffect(() => {
    if (!shareOpen) return;
    const returnFocusTo = shareButtonRef.current;
    const dialog = shareDialogRef.current;
    const focusable = () => dialog?.querySelectorAll<HTMLElement>('button, textarea, input, a[href], [tabindex]:not([tabindex="-1"])') ?? [];
    shareCloseRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); setShareOpen(false); return; }
      if (event.key !== "Tab") return;
      const items = Array.from(focusable()).filter((el) => !el.hasAttribute("disabled"));
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.setTimeout(() => {
        const btnVisible = returnFocusTo && returnFocusTo.getClientRects().length > 0 && returnFocusTo.checkVisibility();
        if (btnVisible) returnFocusTo.focus();
        else returnFocusTo?.focus();
      }, 0);
    };
  }, [shareOpen]);

  // Autosave (with a debounced "saved" timestamp for the indicator)
  useEffect(() => {
    if (!loaded) return;
    try {
      // Keep cloud working copies separate from the guest draft.
      const key = savedSlug ? `${CLOUD_STORAGE_PREFIX}${savedSlug}` : GUEST_STORAGE_KEY;
      localStorage.setItem(key, JSON.stringify(data));
      if (!savedSlug) localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      /* storage full/unavailable */
    }
    const timer = window.setTimeout(() => setSavedAt(Date.now()), 350);
    return () => window.clearTimeout(timer);
  }, [data, loaded, savedSlug]);

  const set = (patch: Partial<CVData>) => setData((d) => ({ ...d, ...patch }));

  function replaceDraft(next: CVData, message: string) {
    setUndoData(data);
    setUndoCloud({ savedSlug, slugInput, isPublic });
    setUndoMessage(message);
    setSavedSlug("");
    setSlugInput("");
    setIsPublic(false);
    setData(next);
    setSkillsInput(next.skills.join(", "));
  }

  function undoReplace() {
    if (!undoData) return;
    setData(undoData);
    if (undoCloud) { setSavedSlug(undoCloud.savedSlug); setSlugInput(undoCloud.slugInput); setIsPublic(undoCloud.isPublic); }
    setSkillsInput(undoData.skills.join(", "));
    setUndoData(null);
    setUndoCloud(null);
    setUndoMessage("");
  }

  function executeClearDraft() {
    replaceDraft({ ...emptyCV(), language: lang }, t.clearSuccess);
  }
  function executeLoadSample() {
    const useBD = lang === "bn" || isBDTemplate(data.template);
    const base = useBD ? (lang === "bn" ? sampleBDBN : sampleBDEN) : sampleCV;
    // Keep the currently selected template — Sample only replaces the data.
    setTplCatManual(templateCategory(data.template));
    replaceDraft({ ...base, template: data.template, language: lang }, t.sampleLoaded);
  }

  async function handleImportApply(imported: ImportedCvData, fields: ImportFieldKey[]) {
    const { mergeImportedCv } = await import("@/lib/cv-import");
    const merged = mergeImportedCv(data, imported, fields);
    replaceDraft(merged, CV_IMPORT_STRINGS[lang].appliedMessage);
    setImportOpen(false);
  }

  async function exportBackup() {
    const { serializeCvBackup, backupFilename } = await import("@/lib/cv-import");
    const payload = { ...data, language: lang };
    const blob = new Blob([serializeCvBackup(payload)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = backupFilename(payload);
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function runAi(actionKey: string, mode: AiWriteMode, payload: Record<string, unknown>, original: string, apply: (text: string) => void, title: string) {
    const tAi = AI_WRITER_STRINGS[lang];
    setAiError("");
    setAiBusy(actionKey);
    try {
      const res = await fetch("/api/ai/write", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, language: lang, ...payload }),
      });
      const json = (await res.json().catch(() => ({}))) as { text?: string; code?: string; error?: string };
      if (!res.ok) {
        const msg =
          json.code === "rate_limited" ? tAi.limitReached
          : json.code === "not_configured" ? tAi.notConfigured
          : json.code === "unavailable" ? tAi.unavailable
          : tAi.error;
        setAiError(msg);
        return;
      }
      const suggestion = (json.text || "").trim();
      if (!suggestion) { setAiError(tAi.error); return; }
      setAiModal({ title, original, suggestion, apply: () => { apply(suggestion); setAiModal(null); setAiError(""); } });
    } catch {
      setAiError(AI_WRITER_STRINGS[lang].error);
    } finally {
      setAiBusy(null);
    }
  }

  function updateItem<K extends "experience" | "education" | "projects">(key: K, id: string, patch: Partial<CVData[K][number]>) {
    setData((d) => ({ ...d, [key]: d[key].map((item) => (item.id === id ? { ...item, ...patch } : item)) }));
  }
  function removeItem<K extends "experience" | "education" | "projects">(key: K, id: string) {
    setData((d) => ({ ...d, [key]: d[key].filter((item) => item.id !== id) }));
  }

  /**
   * Photo flow: pick a file → draggable square cropper → Apply stores a
   * 640×640 JPEG data URL (print-sharp, small enough to save in drafts/cloud).
   */
  async function onPhotoFile(file: File | undefined) {
    if (!file) return;
    setPhotoMsg("");
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setPhotoMsg(b.photoType);
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setPhotoMsg(b.photoSize);
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("load failed"));
        el.src = url;
      });
      const cover = Math.max(CROP_BOX / img.naturalWidth, CROP_BOX / img.naturalHeight);
      const disp = { w: img.naturalWidth * cover, h: img.naturalHeight * cover };
      cropImgRef.current = img;
      setCropDisp(disp);
      setCropOffset({ x: (CROP_BOX - disp.w) / 2, y: (CROP_BOX - disp.h) / 2 });
      setCropUrl(url);
    } catch {
      URL.revokeObjectURL(url);
      setPhotoMsg(b.photoRead);
    }
  }

  function endCrop() {
    if (cropUrl) URL.revokeObjectURL(cropUrl);
    setCropUrl("");
    cropImgRef.current = null;
    cropDragRef.current = null;
  }

  function applyCrop() {
    const img = cropImgRef.current;
    if (!img) return;
    const cover = cropDisp.w / img.naturalWidth || 1;
    const sw = CROP_BOX / cover;
    const canvas = document.createElement("canvas");
    canvas.width = CROP_OUTPUT;
    canvas.height = CROP_OUTPUT;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, CROP_OUTPUT, CROP_OUTPUT);
    ctx.drawImage(
      img,
      -cropOffset.x / cover,
      -cropOffset.y / cover,
      sw,
      sw,
      0,
      0,
      CROP_OUTPUT,
      CROP_OUTPUT,
    );
    set({ photo: canvas.toDataURL("image/jpeg", 0.9) });
    endCrop();
  }


  const sectionOrder = (data.sectionOrder && data.sectionOrder.length ? data.sectionOrder : DEFAULT_SECTION_ORDER) as SectionId[];
  const hiddenSections = new Set(data.hiddenSections || []);
  function moveSection(id: SectionId, dir: -1 | 1) {
    const idx = sectionOrder.indexOf(id);
    if (idx < 0) return;
    const next = idx + dir;
    if (next < 0 || next >= sectionOrder.length) return;
    const arr = [...sectionOrder];
    const [item] = arr.splice(idx, 1);
    arr.splice(next, 0, item);
    set({ sectionOrder: arr });
  }
  function toggleSectionHidden(id: SectionId) {
    const next = new Set(hiddenSections);
    if (next.has(id)) next.delete(id); else next.add(id);
    set({ hiddenSections: Array.from(next) });
  }
  function onSectionDragStart(e: React.DragEvent, id: SectionId) { e.dataTransfer.setData("text/plain", id); e.dataTransfer.effectAllowed = "move"; }
  function onSectionDrop(e: React.DragEvent, target: SectionId) {
    e.preventDefault();
    const source = e.dataTransfer.getData("text/plain") as SectionId;
    if (!source || source === target) return;
    const arr = [...sectionOrder];
    const from = arr.indexOf(source); const to = arr.indexOf(target);
    if (from < 0 || to < 0) return;
    arr.splice(from, 1); arr.splice(to, 0, source);
    set({ sectionOrder: arr });
  }
  function addCustomSection() {
    const cs = emptyCustomSection();
    set({ customSections: [...(data.customSections || []), cs], sectionOrder: [...sectionOrder, `custom:${cs.id}` as SectionId] });
  }
  function updateCustomSection(id: string, patch: Partial<CustomSection>) {
    set({ customSections: (data.customSections || []).map((s) => s.id === id ? { ...s, ...patch } : s) });
  }
  function removeCustomSection(id: string) {
    const key = `custom:${id}` as SectionId;
    set({ customSections: (data.customSections || []).filter((s) => s.id !== id), sectionOrder: sectionOrder.filter((x) => x !== key), hiddenSections: (data.hiddenSections || []).filter((x) => x !== key) });
  }
  function updateCustomEntry(sectionId: string, entryId: string, patch: Partial<CustomSection["entries"][number]>) {
    set({ customSections: (data.customSections || []).map((s) => s.id === sectionId ? { ...s, entries: s.entries.map((en) => en.id === entryId ? { ...en, ...patch } : en) } : s) });
  }
  function addCustomEntry(sectionId: string) {
    set({ customSections: (data.customSections || []).map((s) => s.id === sectionId ? { ...s, entries: [...s.entries, emptyCustomSectionEntry()] } : s) });
  }
  function removeCustomEntry(sectionId: string, entryId: string) {
    set({ customSections: (data.customSections || []).map((s) => s.id === sectionId ? { ...s, entries: s.entries.filter((en) => en.id !== entryId) } : s) });
  }
  function sectionLabel(id: SectionId): string {
    if (id.startsWith("custom:")) {
      const cs = (data.customSections || []).find((s) => `custom:${s.id}` === id);
      return cs?.title?.trim() || SECTIONS_UI[lang].customTitle;
    }
    return SECTIONS_UI[lang].names[id] || id;
  }
  function loadPreset() {
    const ex = getJobExample(presetSlug, lang);
    if (!ex) return;
    const hasContent = Boolean(data.fullName.trim() || data.title.trim() || data.email.trim() || data.phone.trim() || data.location.trim() || data.website.trim() || data.summary.trim() || data.skills.length || data.languages.length || data.experience.some((e) => Object.values(e).some((v) => typeof v === "string" && v.trim())) || data.education.some((e) => Object.values(e).some((v) => typeof v === "string" && v.trim())) || data.projects.some((p) => Object.values(p).some((v) => typeof v === "string" && v.trim())) || data.photo);
    if (hasContent && !window.confirm(t.confirmExample.replace("{job}", exampleCards[ex.slug as keyof typeof exampleCards].title))) return;
    replaceDraft({ ...ex.data, language: lang }, t.exampleLoaded.replace("{job}", exampleCards[ex.slug as keyof typeof exampleCards].title));
    setPhotoMsg("");
  }

  function addLanguage(langName: string) {
    const base = langName.split(" (")[0].trim().toLowerCase();
    if (data.languages.some((l) => l.toLowerCase().startsWith(base))) return;
    set({ languages: [...data.languages, langName] });
  }

  function validateBeforeExport() {
    setValidationAttempted(true);
    const invalidEmail = Boolean(data.email.trim() && !/^\S+@\S+\.\S+$/.test(data.email));
    const incompleteExperience = data.experience.some((e) => {
      const touched = Boolean(e.role.trim() || e.company.trim() || e.start.trim() || e.end.trim() || e.description.trim());
      return touched && (!e.role.trim() || !e.company.trim() || !e.description.trim() || (!e.current && e.start.trim() && e.end.trim() && Number(e.end) < Number(e.start)));
    });
    if (invalidEmail || incompleteExperience) {
      window.alert([invalidEmail ? t.validationEmail : "", incompleteExperience ? t.validationExperience : ""].filter(Boolean).join("\n"));
      document.getElementById(invalidEmail ? "email" : "experience-section")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function share() {
    if (!validateBeforeExport()) return;
    setShareError("");
    setShareRevoked(false);
    // If Supabase isn't configured, fall back to the legacy stateless hash link.
    if (!isSupabaseConfigured) {
      const url = `${window.location.origin}/s#d=${encodeCV({ ...data, language: lang })}`;
      setShareRecordId(null);
      setShareRevokeToken(null);
      setShareExpiresAt(null);
      setShareUrl(url);
      setShareOpen(true);
      return;
    }
    // Reset to create a fresh server-backed link.
    setShareUrl("");
    setShareRecordId(null);
    setShareRevokeToken(null);
    setShareExpiresAt(null);
    setShareOpen(true);
  }

  async function createShareLink() {
    if (shareBusy) return;
    setShareBusy(true);
    setShareError("");
    try {
      const res = await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: { ...data, language: lang }, expiresInDays: shareExpiryDays }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body?.id || !body?.revokeToken) {
        throw new Error(typeof body?.error === "string" ? body.error : "Could not create share link.");
      }
      const url = `${window.location.origin}/s?g=${encodeURIComponent(body.id)}`;
      setShareRecordId(body.id);
      setShareRevokeToken(body.revokeToken);
      setShareExpiresAt(body.expiresAt ?? null);
      setShareUrl(url);
      setShareRevoked(false);
      try {
        localStorage.setItem(`quickcv.share.${body.id}`, JSON.stringify({ revokeToken: body.revokeToken, createdAt: new Date().toISOString() }));
      } catch { /* ignore */ }
    } catch (err) {
      setShareError(err instanceof Error ? err.message : "Could not create share link.");
    } finally {
      setShareBusy(false);
    }
  }

  async function revokeShareLink() {
    if (!shareRecordId || !shareRevokeToken || shareBusy) return;
    setShareBusy(true);
    setShareError("");
    try {
      const res = await fetch("/api/share/revoke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: shareRecordId, revokeToken: shareRevokeToken }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof body?.error === "string" ? body.error : "Could not revoke link.");
      setShareRevoked(true);
      try { localStorage.removeItem(`quickcv.share.${shareRecordId}`); } catch { /* ignore */ }
    } catch (err) {
      setShareError(err instanceof Error ? err.message : "Could not revoke link.");
    } finally {
      setShareBusy(false);
    }
  }

  function downloadQrPng() {
    const svg = shareQrRef.current?.querySelector("svg");
    if (!svg || !shareUrl) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const size = 512;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) { URL.revokeObjectURL(url); return; }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "quickcv-share-qr.png";
      a.click();
    };
    img.src = url;
  }

  async function copyShareLink() {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(b.copySharePrompt, shareUrl);
    }
  }

  const effectiveSlug = slugify(slugInput || data.fullName) || "your-name";

  async function saveCloud() {
    setCloudMsg("");
    setCloudCopied(false);
    if (!isSupabaseConfigured) {
      setCloudMsg(b.cloudSetup);
      return;
    }
    if (!user) {
      setCloudMsg(b.signInFirst);
      return;
    }
    const slug = slugify(slugInput || data.fullName) || "my-cv";
    const title = [data.fullName, data.title].filter(Boolean).join(" — ") || (lang === "pt" ? "O meu CV" : lang === "es" ? "Mi CV" : lang === "fr" ? "Mon CV" : lang === "bn" ? "আমার CV" : "My CV");
    const payload: CVData = { ...data, language: lang };
    setCloudBusy(true);
    try {
      const existing = await getCVBySlug(slug).catch(() => null);
      if (existing && existing.user_id !== user.id) {
        throw new Error(b.alreadyTaken);
      }
      if (existing) {
        await updateCVInCloud({ id: existing.id, title, data: payload, isPublic });
        setCloudMsg(`${lang === "en" ? "Updated" : lang === "pt" ? "Atualizado" : lang === "es" ? "Actualizado" : lang === "fr" ? "Mis à jour" : "হালনাগাদ"}! ${lang === "en" ? "Short link" : lang === "pt" ? "Link curto" : lang === "es" ? "Enlace corto" : lang === "fr" ? "Lien court" : "শর্ট লিংক"}: quickcv.cv/c/${slug}`);
      } else {
        await saveCVToCloud({ userId: user.id, slug, title, data: payload, isPublic });
        setCloudMsg(`${lang === "en" ? "Saved" : lang === "pt" ? "Guardado" : lang === "es" ? "Guardado" : lang === "fr" ? "Enregistré" : "সংরক্ষিত"}! ${lang === "en" ? "Short link" : lang === "pt" ? "Link curto" : lang === "es" ? "Enlace corto" : lang === "fr" ? "Lien court" : "শর্ট লিংক"}: quickcv.cv/c/${slug}`);
      }
      setSlugInput(slug);
      setSavedSlug(slug);
    } catch (e) {
      setCloudMsg(b.saveError);
    } finally {
      setCloudBusy(false);
    }
  }

  async function copyCloudLink() {
    if (!savedSlug) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/c/${savedSlug}`);
      setCloudCopied(true);
      setTimeout(() => setCloudCopied(false), 2500);
    } catch {
      window.prompt(b.copyShortPrompt, `${window.location.origin}/c/${savedSlug}`);
    }
  }

  async function downloadPdf() {
    if (pdfBusy || !validateBeforeExport()) return;
    setPdfBusy(true);
    setPdfMsg("");
    const payload: CVData = { ...data, language: lang };
    try {
      await downloadCVPdf(payload);
    } catch {
      // Server PDF unavailable (offline etc.) — fall back to the print sheet,
      // which is tuned to print the same clean one-page A4.
      setPdfMsg(b.printFallback);
      printCV(payload);
    } finally {
      setPdfBusy(false);
    }
  }

  async function downloadWord() {
    if (docxBusy) return;
    setDocxBusy(true);
    try {
      const { downloadCVDocx } = await import("@/lib/docx");
      await downloadCVDocx({ ...data, language: lang });
    } catch {
      window.alert(b.saveError);
    } finally {
      setDocxBusy(false);
    }
  }

  const bulletLines = data.experience.flatMap((e) => e.description.split("\n").map((line) => line.trim()).filter(Boolean));
  const quantified = bulletLines.filter((line) => /[\d০-৯]/.test(line)).length;
  const scoreChecks = [
    { label: b.nameJob, ok: Boolean(data.fullName.trim() && data.title.trim()), href: "#fullName" },
    { label: b.emailPhone, ok: /^\S+@\S+\.\S+$/.test(data.email) && data.phone.trim().length > 3, href: "#email" },
    { label: b.summary80, ok: data.summary.trim().length >= 80, href: "#summary" },
    { label: b.experienceEntry, ok: data.experience.some((e) => e.role.trim() && e.company.trim() && e.description.trim() && (!e.start.trim() || e.current || !e.end.trim() || Number(e.end) >= Number(e.start))), href: "#experience-section" },
    { label: b.quantified, ok: bulletLines.length > 0 && quantified / bulletLines.length >= 0.4, href: "#experience-section" },
    { label: b.sixSkills, ok: data.skills.length >= 6, href: "#skills" },
    { label: b.educationAdded, ok: data.education.some((e) => e.school.trim() || (e.board || "").trim() || e.degree.trim() || (e.exam || "").trim()), href: "#education-section" },
  ];
  const score = Math.round(scoreChecks.filter((item) => item.ok).length / scoreChecks.length * 100);

  const atsAnalysis = useMemo(
    () => (jdText.trim().length > 30 ? analyzeCVData(data, jdText) : null),
    [data, jdText],
  );

  const savedLabel = savedAt ? new Date(savedAt).toLocaleTimeString(b.timeLocale, { hour: "2-digit", minute: "2-digit" }) : null;
  const cvl = cvLabels(lang);
  const bdTpl = isBDTemplate(data.template);
  const tplCat = tplCatManual ?? templateCategory(data.template);
  const isSampleData = data.email === "ana.silva@email.com" || data.email === "rahim.uddin@email.com" || data.experience.some((e) => e.id.startsWith("sample-"));
  const pScale = vpW < 400 ? 0.36 : vpW < 640 ? 0.42 : vpW < 1024 ? 0.68 : vpW < 1280 ? 0.75 : vpW < 1536 ? 0.92 : 1;
  const PAGE_H = 1123; // 297mm at 96dpi
  const previewPages = previewBreaks.length > 0 ? previewBreaks.length + 1 : Math.max(1, Math.ceil((previewH - 1) / PAGE_H));
  const previewPaneH = Math.min(Math.max(PAGE_H, previewH) * pScale, Math.max(320, vpH - 190));
  const defaultDecl = lang === "bn" ? "আমি এতদ্বারা ঘোষণা করছি যে, উপরে প্রদত্ত সকল তথ্য আমার জ্ঞান ও বিশ্বাসমতে সত্য ও সঠিক।" : "I hereby declare that all the information stated above is true and correct to the best of my knowledge and belief.";

  return (
    <div className="qc-page qc-builder print:min-h-0">
      {/* Dedicated print copy (unscaled — see globals.css print rules) */}
      <div className="hidden print:block">
        <CVPreview data={data} printArea language={lang} />
      </div>
      {/* Shared site header — identical to every other page (owner requirement). */}
      <SiteHeader />
      <div className="qc-builder-toolbar print:hidden">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-2 px-3 py-2 sm:flex-nowrap sm:px-4">
          <span className="hidden min-h-12 shrink-0 items-center rounded-xl bg-emerald-50 px-3 text-sm font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200 md:inline-flex" aria-label={`${BUILDER_STRINGS[lang].resumeScore} ${score}%`}>{score}%</span>
          <button onClick={() => void downloadPdf()} disabled={pdfBusy} className="flex min-h-11 min-w-0 flex-1 basis-[calc(50%-4px)] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60 sm:basis-auto">
            <Download size={16} className="shrink-0" /> <span>{pdfBusy ? t.preparingPdf : t.downloadPdf}</span>
          </button>
          <button onClick={() => void downloadWord()} disabled={docxBusy} className="inline-flex min-h-11 min-w-0 flex-1 basis-[calc(50%-4px)] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
            <FileText size={16} className="shrink-0" /> <span>{docxBusy ? t.preparingWord : t.downloadWord}</span>
          </button>
          <button onClick={(e) => { shareButtonRef.current = e.currentTarget; share(); }} title={copied ? t.copiedShare : t.copyShareLink} className={`inline-flex min-h-11 min-w-0 flex-1 basis-[calc(50%-4px)] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 sm:basis-auto text-sm font-semibold text-white ${copied ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"}`}>
            {copied ? <Check size={16} className="shrink-0" /> : <Link2 size={16} className="shrink-0" />} <span>{copied ? t.linkCopied : t.share}</span>
          </button>
          <button onClick={() => void saveCloud()} disabled={cloudBusy} title={cloudBusy ? b.savingCloud : savedSlug ? b.updateCloud : b.saveCloud} className="inline-flex min-h-11 min-w-0 flex-1 basis-[calc(50%-4px)] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-200 sm:flex-none sm:basis-auto bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700 disabled:opacity-60 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
            <Save size={16} className="shrink-0" /> <span>{cloudBusy ? t.saving : t.save}</span>
          </button>
        </div>
        <div className="mx-auto hidden w-full max-w-[1600px] flex-wrap items-center gap-2 px-3 pb-2 sm:flex sm:flex-nowrap sm:px-4">
          <button onClick={() => setConfirmAction("sample")} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:basis-auto sm:px-3 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
            <Sparkles size={15} className="shrink-0" /> <span className="truncate">{t.sample}</span>
          </button>
          <button onClick={() => setImportOpen(true)} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:basis-auto sm:px-3 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
            <Upload size={15} className="shrink-0" /> <span className="truncate">{CV_IMPORT_STRINGS[lang].importCv}</span>
          </button>
          <button onClick={() => void exportBackup()} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:basis-auto sm:px-3 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
            <Download size={15} className="shrink-0" /> <span className="truncate">{CV_IMPORT_STRINGS[lang].exportBackup}</span>
          </button>
          <span aria-hidden="true" className="hidden h-6 w-px shrink-0 bg-slate-200 sm:block dark:bg-slate-700" />
          <button onClick={() => setConfirmAction("clear")} aria-label={b.clearAction} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-100 sm:px-3 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-200">
            <Eraser size={15} className="shrink-0" /> <span className="truncate">{t.clear}</span>
          </button>
        </div>
        <details className="border-t border-slate-100 px-3 dark:border-slate-700 sm:hidden">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-center text-sm font-semibold text-slate-700 dark:text-slate-100">{lang === "bn" ? "আরো অপশন" : lang === "pt" ? "Mais ações" : lang === "es" ? "Más acciones" : lang === "fr" ? "Plus d'actions" : "More actions"}</summary>
          <div className="flex flex-wrap items-center gap-2 pb-2">
            <button onClick={() => setConfirmAction("sample")} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
              <Sparkles size={15} className="shrink-0" /> <span className="truncate">{t.sample}</span>
            </button>
            <button onClick={() => setImportOpen(true)} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200">
              <Upload size={15} className="shrink-0" /> <span className="truncate">{CV_IMPORT_STRINGS[lang].importCv}</span>
            </button>
            <button onClick={() => void exportBackup()} className="inline-flex min-h-11 min-w-0 flex-1 basis-[42%] items-center justify-center gap-1.5 truncate rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100">
              <Download size={15} className="shrink-0" /> <span className="truncate">{CV_IMPORT_STRINGS[lang].exportBackup}</span>
            </button>
            <button onClick={() => setConfirmAction("clear")} aria-label={b.clearAction} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-2 text-sm font-semibold text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-200">
              <Eraser size={15} className="shrink-0" /> <span className="truncate">{t.clear}</span>
            </button>
          </div>
        </details>
        <p className="qc-builder-status border-t border-slate-100 px-4 py-1.5 text-center text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-200 md:hidden">
          {score}% {t.complete}
          {savedLabel ? ` · ${b.savedAtLabel} ${savedLabel}` : ""} · {b.savedPdf}
        </p>
        <nav aria-label={t.buildYourCv} className="mx-auto flex w-full max-w-[1600px] snap-x gap-1 overflow-x-auto px-3 pb-2 [mask-image:linear-gradient(to_right,black_82%,transparent_98%)] sm:px-4 sm:[mask-image:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[[t.templateColour,"#template-section"],[t.personalDetails,"#personal-section"],[t.workExperience,"#experience-section"],[t.education,"#education-section"],[t.skillsLanguages,"#skills-section"]].map(([label,href],i)=>(
            <a key={href} href={href} aria-current={activeStep===i?"step":undefined} onClick={()=>{setMobileView("edit");setActiveStep(i);}} className={`inline-flex min-h-11 shrink-0 snap-start items-center gap-1.5 rounded-full border px-3 text-xs font-semibold ${activeStep===i?"border-emerald-600 bg-emerald-600 text-white":"border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"}`}><span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[11px] text-white">{i+1}</span>{label}</a>
          ))}
        </nav>
      </div>

      <main className="qc-builder-main mx-auto grid w-full max-w-[1600px] gap-5 p-3 pb-24 sm:p-5 sm:pb-24 lg:pb-5 lg:grid-cols-[minmax(390px,480px)_minmax(0,1fr)] print:hidden">
        <h1 className="sr-only">{t.buildYourCv}</h1>
        {/* ---------- FORM ---------- */}
        <div className={`space-y-5 ${mobileView==="preview" ? "hidden lg:block" : ""}`}>
          {isSampleData && (
            <div role="note" className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-amber-100">
              <span className="min-w-0 flex-1">{t.sampleBanner}</span>
              <button type="button" onClick={() => setConfirmAction("clear")} className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-amber-600 px-4 py-2 font-bold text-white hover:bg-amber-500">{t.startBlank}</button>
            </div>
          )}
          {/* Job preset */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{BUILDER_STRINGS[lang].startJob}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {BUILDER_STRINGS[lang].startJobHint}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <select
                aria-label={b.chooseJob}
                value={presetSlug}
                onChange={(e) => setPresetSlug(e.target.value)}
                className="min-h-[40px] min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 pr-9 text-base text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 sm:text-sm"
              >
                <option value="">{BUILDER_STRINGS[lang].chooseJob}</option>
                {JOB_EXAMPLES.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>{exampleCards[ex.slug as keyof typeof exampleCards].title}</option>
                ))}
              </select>
              <button
                onClick={loadPreset}
                disabled={!presetSlug}
                className="min-h-[40px] rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {b.loadExample}
              </button>
            </div>
          </section>

          {/* Template + accent */}
          <section id="template-section" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{t.templateColour}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <label htmlFor="uiLang" className="text-sm font-medium text-slate-600">{t.language}</label>
              <select
                id="uiLang"
                value={lang}
                onChange={(e) => {
                  const next = e.target.value as UiLang;
                  setLang(next);
                  set({ language: next });
                }}
                className="min-w-0 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 pr-8 text-sm font-medium text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              >
                {UI_LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </select>
              <span className="min-w-0 text-xs text-slate-400">{BUILDER_STRINGS[lang].interfaceCv}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label={t.templateColour}>
              {(["international", "bd-asia"] as const).map((cat) => (
                <button key={cat} type="button" role="tab" aria-selected={tplCat === cat} onClick={() => setTplCatManual(cat)} className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition ${tplCat === cat ? "bg-indigo-600 text-white" : "border border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                  {cat === "international" ? t.templatesIntl : t.templatesBdAsia}
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {TEMPLATES.filter((tpl) => tpl.category === tplCat).map((tpl) => (
                <button
                  key={tpl.id}
                  title={templateStrings[tpl.id].description}
                  onClick={() => { set({ template: tpl.id }); setTplCatManual(tpl.category); }}
                  className={`rounded-xl border px-2 py-2.5 text-sm font-semibold transition ${data.template === tpl.id ? "border-indigo-600 bg-indigo-50 text-indigo-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}
                >
                  {templateStrings[tpl.id].name}
                </button>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              <span className="text-sm text-slate-600">{t.accent}:</span>
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  title={b.accentNames[ACCENTS.findIndex((item) => item.id === a.id)]} aria-label={b.accentNames[ACCENTS.findIndex((item) => item.id === a.id)]}
                  onClick={() => set({ accent: a.value })}
                  className={`h-11 w-11 rounded-full border-2 transition ${data.accent === a.value ? "scale-110 border-slate-900" : "border-transparent hover:scale-105"}`}
                  style={{ backgroundColor: a.value }}
                />
              ))}
            </div>
          </section>

          {/* Sections */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">{SECTIONS_UI[lang].title}</h2>
                <p className="mt-1 text-sm text-slate-500">{SECTIONS_UI[lang].hint}</p>
              </div>
              <button type="button" onClick={addCustomSection} className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <Plus size={15} /> {SECTIONS_UI[lang].addCustom}
              </button>
            </div>
            <div className="mt-4 space-y-2">
              {sectionOrder.map((id, idx) => {
                const hidden = hiddenSections.has(id);
                return (
                  <div key={id} draggable onDragStart={(e) => onSectionDragStart(e, id)} onDragOver={(e) => e.preventDefault()} onDrop={(e) => onSectionDrop(e, id)} className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${hidden ? "border-slate-200 bg-slate-50 opacity-70" : "border-slate-200 bg-white"}`}>
                    <span className="cursor-grab text-slate-400" aria-hidden="true"><GripVertical size={16} /></span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-800">{sectionLabel(id)}</span>
                    <button type="button" onClick={() => moveSection(id, -1)} disabled={idx === 0} aria-label={SECTIONS_UI[lang].up} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40"><ChevronUp size={16} /></button>
                    <button type="button" onClick={() => moveSection(id, 1)} disabled={idx === sectionOrder.length - 1} aria-label={SECTIONS_UI[lang].down} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 disabled:opacity-40"><ChevronDown size={16} /></button>
                    <button type="button" onClick={() => toggleSectionHidden(id)} aria-label={hidden ? SECTIONS_UI[lang].show : SECTIONS_UI[lang].hide} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600">
                      {hidden ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    {id.startsWith("custom:") && (
                      <button type="button" onClick={() => removeCustomSection(id.slice("custom:".length))} aria-label={SECTIONS_UI[lang].remove} className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 text-rose-600"><Trash2 size={15} /></button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {(data.customSections || []).map((cs) => (
            <section key={cs.id} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-bold text-slate-900">{cs.title.trim() || SECTIONS_UI[lang].customTitle}</h2>
                <button type="button" onClick={() => removeCustomSection(cs.id)} className="text-sm font-medium text-rose-600 hover:text-rose-700">{SECTIONS_UI[lang].remove}</button>
              </div>
              <div className="mt-4">
                <label className={labelCls}>{SECTIONS_UI[lang].customTitle}</label>
                <input className={inputCls} value={cs.title} onChange={(e) => updateCustomSection(cs.id, { title: e.target.value })} placeholder={SECTIONS_UI[lang].customTitlePh} />
              </div>
              <div className="mt-4 space-y-4">
                {cs.entries.map((en) => (
                  <div key={en.id} className="rounded-xl border border-slate-200 p-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div><label className={labelCls}>{SECTIONS_UI[lang].entryTitle}</label><input className={inputCls} value={en.title} onChange={(e) => updateCustomEntry(cs.id, en.id, { title: e.target.value })} /></div>
                      <div><label className={labelCls}>{SECTIONS_UI[lang].entrySubtitle}</label><input className={inputCls} value={en.subtitle} onChange={(e) => updateCustomEntry(cs.id, en.id, { subtitle: e.target.value })} /></div>
                      <div><label className={labelCls}>{SECTIONS_UI[lang].entryDate}</label><input className={inputCls} value={en.date} onChange={(e) => updateCustomEntry(cs.id, en.id, { date: e.target.value })} /></div>
                      <div className="sm:col-span-2"><label className={labelCls}>{SECTIONS_UI[lang].entryDesc}</label><textarea className={inputCls} rows={3} value={en.description} onChange={(e) => updateCustomEntry(cs.id, en.id, { description: e.target.value })} /></div>
                    </div>
                    <div className="mt-2 flex justify-end">
                      <button type="button" onClick={() => removeCustomEntry(cs.id, en.id)} className="text-sm font-medium text-rose-600 hover:text-rose-700">{SECTIONS_UI[lang].remove}</button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => addCustomEntry(cs.id)} className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Plus size={15} /> {SECTIONS_UI[lang].addEntry}</button>
            </section>
          ))}

          {/* Personal */}
          <section id="personal-section" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{t.personalDetails}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <span className={labelCls}>{t.photo}</span>
                {cropUrl && (
                  <div>
                    <div
                      role="img"
                      aria-label={t.dragPhoto}
                      className="relative cursor-grab touch-none overflow-hidden rounded-2xl border-2 border-indigo-300 bg-slate-100 active:cursor-grabbing"
                      style={{ width: CROP_BOX, height: CROP_BOX }}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        cropDragRef.current = { startX: e.clientX, startY: e.clientY, origX: cropOffset.x, origY: cropOffset.y };
                      }}
                      onPointerMove={(e) => {
                        const d = cropDragRef.current;
                        if (!d) return;
                        const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
                        setCropOffset({
                          x: clamp(d.origX + (e.clientX - d.startX), CROP_BOX - cropDisp.w),
                          y: clamp(d.origY + (e.clientY - d.startY), CROP_BOX - cropDisp.h),
                        });
                      }}
                      onPointerUp={() => { cropDragRef.current = null; }}
                      onPointerCancel={() => { cropDragRef.current = null; }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cropUrl}
                        alt=""
                        draggable={false}
                        className="absolute max-w-none select-none"
                        style={{ width: cropDisp.w, height: cropDisp.h, left: cropOffset.x, top: cropOffset.y }}
                      />
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-600">{t.dragPhoto}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        onClick={applyCrop}
                        className="min-h-[40px] rounded-xl bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2446b7]"
                      >
                        {t.applyCrop}
                      </button>
                      <button
                        onClick={endCrop}
                        className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {t.cancel}
                      </button>
                    </div>
                    {photoMsg && <p className="mt-1 text-xs font-medium text-rose-600">{photoMsg}</p>}
                  </div>
                )}
                {!cropUrl && (
                <div className="flex flex-wrap items-center gap-4">
                  {data.photo ? (
                    <div
                      role="img"
                      aria-label={b.uploadedPhoto}
                      className="h-16 w-16 shrink-0 rounded-full bg-cover bg-center ring-2 ring-indigo-100"
                      style={{ backgroundImage: `url("${data.photo}")` }}
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Camera size={22} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        htmlFor="cvPhoto"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                      >
                        <Camera size={15} /> {data.photo ? t.changePhoto : t.uploadPhoto}
                      </label>
                      <input
                        id="cvPhoto"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          void onPhotoFile(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                      {data.photo && (
                        <button
                          onClick={() => { set({ photo: "" }); setPhotoMsg(""); }}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-100"
                        >
                          {t.removePhoto}
                        </button>
                      )}
                    </div>
                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">{t.photoHint}</p>
                    <Link href="/photo-resizer" className="mt-1 inline-block text-xs font-semibold text-indigo-600 hover:text-indigo-500">{t.photoResizerLink}</Link>
                    {photoMsg && <p className="mt-1 text-xs font-medium text-rose-600">{photoMsg}</p>}
                  </div>
                </div>
                )}
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="fullName">{t.fullName}</label>
                <input id="fullName" className={inputCls} value={data.fullName} onChange={(e) => set({ fullName: e.target.value })} placeholder={lang === "bn" ? "আনা সিলভা" : "Ana Silva"} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="title">{t.jobTitle}</label>
                <input id="title" className={inputCls} value={data.title} onChange={(e) => set({ title: e.target.value })} placeholder={lang === "bn" ? "মার্কেটিং বিশেষজ্ঞ" : lang === "pt" ? "Especialista de marketing" : lang === "es" ? "Especialista en marketing" : lang === "fr" ? "Spécialiste marketing" : "Marketing Specialist"} />
              </div>
              <div>
                <label className={labelCls} htmlFor="email">{t.email}</label>
                <input id="email" type="email" className={inputCls} value={data.email} onChange={(e) => set({ email: e.target.value })} placeholder={lang === "bn" ? "আপনার@ইমেইল.com" : "you@email.com"} aria-invalid={Boolean(validationAttempted && data.email.trim() && !/^\S+@\S+\.\S+$/.test(data.email))} aria-describedby="email-error" />
                {validationAttempted && data.email.trim() && !/^\S+@\S+\.\S+$/.test(data.email) && <p id="email-error" className="mt-1 text-sm text-rose-700">{t.emailError}</p>}
              </div>
              <div>
                <label className={labelCls} htmlFor="phone">{t.phone}</label>
                <input id="phone" className={inputCls} value={data.phone} onChange={(e) => set({ phone: e.target.value })} placeholder={lang === "bn" ? "+৮৮০ ১৭১১ ০০ ০০০০" : "+238 991 00 00"} />
              </div>
              <div>
                <label className={labelCls} htmlFor="location">{t.location}</label>
                <input id="location" className={inputCls} value={data.location} onChange={(e) => set({ location: e.target.value })} placeholder={lang === "bn" ? "ঢাকা, বাংলাদেশ" : "Praia, Cabo Verde"} />
              </div>
              <div>
                <label className={labelCls} htmlFor="website">{t.website}</label>
                <input id="website" className={inputCls} value={data.website} onChange={(e) => set({ website: e.target.value })} placeholder={lang === "bn" ? "linkedin.com/in/আপনি" : "linkedin.com/in/you"} />
              </div>
            </div>
          </section>

          {/* BD Govt / Bank details */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">{lang === "bn" ? "বিডি / এশিয়া অতিরিক্ত তথ্য (ঐচ্ছিক)" : "BD / Asia extra details (optional)"}</h2>
                <p className="mt-1 text-xs text-slate-500">{lang === "bn" ? "সরকারি/ব্যাংক ফরম্যাটের অতিরিক্ত তথ্য। সব ঘর ঐচ্ছিক।" : "Extra fields for Bangladesh government/bank format. All optional."}</p>
              </div>
              {!bdTpl && <button type="button" onClick={() => setShowBd((v)=>!v)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600">{showBd ? (lang==="bn"?"লুকান":"Hide") : (lang==="bn"?"দেখান":"Show")}</button>}
            </div>

            {(bdTpl || showBd) && (
            <div className="mt-4 space-y-4">

              <div className="grid gap-3 sm:grid-cols-2">
                {([
                  ["fatherName", cvl.fatherName],
                  ["motherName", cvl.motherName],
                  ["dateOfBirth", cvl.dateOfBirth],
                  ["nationality", cvl.nationality],
                  ["religion", cvl.religion],
                  ["maritalStatus", cvl.maritalStatus],
                  ["nid", cvl.nid],
                  ["bloodGroup", cvl.bloodGroup],
                ] as const).map(([key,label]) => (
                  <div key={key}>
                    <label className={labelCls}>{label}{key==="nid"? <span className="ml-1 normal-case tracking-normal text-slate-400">({lang==="bn"?"শুধু সার্কুলার চাইলে":"only if asked"})</span>:null}</label>
                    <input className={inputCls} value={data.bd[key]} onChange={(e)=>set({bd:{...data.bd,[key]:e.target.value}})} />
                  </div>
                ))}
              </div>
              <div>
                <label className={labelCls}>{cvl.presentAddress}</label>
                <textarea rows={2} className={inputCls} value={data.bd.presentAddress} onChange={(e)=>set({bd:{...data.bd,presentAddress:e.target.value}})} />
              </div>
              <div>
                <label className={labelCls}>{cvl.permanentAddress}</label>
                <textarea rows={2} className={inputCls} value={data.bd.permanentAddress} onChange={(e)=>set({bd:{...data.bd,permanentAddress:e.target.value}})} />
              </div>

              <div>
                <label className={labelCls}>{cvl.declaration}{lang==="bn" ? " (সম্পাদনাযোগ্য)" : " (editable)"}</label>
                <textarea rows={3} className={inputCls} value={data.declaration || defaultDecl} onChange={(e)=>set({declaration:e.target.value})} />
              </div>

            </div>
            )}
          </section>
          {/* Font */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{FONT_UI[lang].title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className={labelCls}>{FONT_UI[lang].font}</p>
                <div className="flex gap-2">
                  {(["sans","serif"] as const).map((f) => (
                    <button key={f} type="button" onClick={() => set({ fontFamily: f })} className={`min-h-[40px] rounded-lg border px-3 py-2 text-sm font-semibold ${ (data.fontFamily||"sans")===f ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}>{f==="sans"?FONT_UI[lang].sans:FONT_UI[lang].serif}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className={labelCls}>{FONT_UI[lang].size}</p>
                <div className="flex gap-2">
                  {(["s","m","l"] as const).map((s) => (
                    <button key={s} type="button" onClick={() => set({ fontSize: s })} className={`min-h-[40px] rounded-lg border px-3 py-2 text-sm font-semibold ${ (data.fontSize||"m")===s ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}>{s==="s"?FONT_UI[lang].s:s==="m"?FONT_UI[lang].m:FONT_UI[lang].l}</button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Summary / career objective (one field) */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
              <h2 className="font-bold text-slate-900">{bdTpl ? cvl.careerObjective : cvl.profile}</h2>
              {aiEnabled ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={aiBusy !== null}
                    onClick={() => {
                      const text = (data.summary || data.careerObjective || "").trim();
                      if (!text) { setAiError(AI_WRITER_STRINGS[lang].needText); return; }
                      void runAi("summary-improve", "improve_summary", { text, title: data.title }, text, (next) => set({ summary: next, careerObjective: next }), AI_WRITER_STRINGS[lang].improve);
                    }}
                    className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200"
                  >
                    <Sparkles size={13} /> {aiBusy === "summary-improve" ? AI_WRITER_STRINGS[lang].improving : AI_WRITER_STRINGS[lang].improve}
                  </button>
                  <button
                    type="button"
                    disabled={aiBusy !== null}
                    onClick={() => {
                      const exp = data.experience.map((e) => [e.role, e.company, e.description].filter(Boolean).join(" — ")).filter(Boolean);
                      if (!data.title.trim() && !exp.length && !data.skills.length) { setAiError(AI_WRITER_STRINGS[lang].needSummaryInput); return; }
                      void runAi("summary-write", "write_summary", { title: data.title, experience: exp, skills: data.skills }, (data.summary || data.careerObjective || "").trim(), (next) => set({ summary: next, careerObjective: next }), AI_WRITER_STRINGS[lang].writeSummary);
                    }}
                    className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                  >
                    <Sparkles size={13} /> {aiBusy === "summary-write" ? AI_WRITER_STRINGS[lang].writing : AI_WRITER_STRINGS[lang].writeSummary}
                  </button>
                </div>
              ) : null}
            </div>
            <textarea id="summary" aria-label={bdTpl ? cvl.careerObjective : cvl.profile} rows={5} className={`${inputCls} mt-3`} value={data.summary || data.careerObjective || ""} onChange={(e) => set({ summary: e.target.value, careerObjective: e.target.value })} placeholder={lang === "bn" ? "২–৪ বাক্যে নিজের পরিচয়, অভিজ্ঞতা ও প্রধান দক্ষতা লিখুন…" : lang === "pt" ? "2–4 frases: quem é, a sua experiência e principais pontos fortes…" : lang === "es" ? "2–4 frases: quién eres, tu experiencia y tus principales fortalezas…" : lang === "fr" ? "2 à 4 phrases : profil, expérience et principaux atouts…" : "2–4 sentences: who you are, your experience, and your biggest strengths…"} />
            {aiEnabled ? <p className="mt-2 text-xs text-slate-500">{AI_WRITER_STRINGS[lang].privacy}</p> : null}
          </section>

          {/* Experience */}
          <section id="experience-section" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">{t.workExperience}</h2>
              <button onClick={() => set({ experience: [...data.experience, emptyExperience(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> {t.add}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">{t.experienceHint}</p>
            <div className="mt-4 space-y-4">
              {data.experience.map((e) => (
                <div key={e.id} className={repeatableCardCls}>
                  <div className={repeatableGridCls}>
                    <div><label className={labelCls} htmlFor={`exp-role-${e.id}`}>{t.jobTitle}</label><input id={`exp-role-${e.id}`} className={inputCls} value={e.role} onChange={(ev) => updateItem("experience", e.id, { role: ev.target.value })} placeholder={t.jobTitle} /></div>
                    <div><label className={labelCls} htmlFor={`exp-company-${e.id}`}>{t.company}</label><input id={`exp-company-${e.id}`} className={inputCls} value={e.company} onChange={(ev) => updateItem("experience", e.id, { company: ev.target.value })} placeholder={t.company} /></div>
                    <div><label className={labelCls} htmlFor={`exp-start-${e.id}`}>{t.startYear}</label><input id={`exp-start-${e.id}`} inputMode="numeric" className={inputCls} value={e.start} onChange={(ev) => updateItem("experience", e.id, { start: ev.target.value })} placeholder={lang === "bn" ? "শুরু (যেমন ২০২২)" : lang === "pt" ? "Início (ex.: 2022)" : lang === "es" ? "Inicio (p. ej., 2022)" : lang === "fr" ? "Début (ex. 2022)" : "Start (e.g. 2022)"} /></div>
                    {!e.current && (
                      <div><label className={labelCls} htmlFor={`exp-end-${e.id}`}>{t.endYear}</label><input id={`exp-end-${e.id}`} inputMode="numeric" aria-invalid={Boolean(e.start && e.end && Number(e.end) < Number(e.start))} className={inputCls} value={e.end} onChange={(ev) => updateItem("experience", e.id, { end: ev.target.value })} placeholder={lang === "bn" ? "শেষ (যেমন ২০২৪)" : lang === "pt" ? "Fim (ex.: 2024)" : lang === "es" ? "Fin (p. ej., 2024)" : lang === "fr" ? "Fin (ex. 2024)" : "End (e.g. 2024)"} /></div>
                    )}
                  </div>
                  <label className="mt-2 flex min-h-11 items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-100">
                    <input type="checkbox" checked={e.current} onChange={(ev) => updateItem("experience", e.id, { current: ev.target.checked })} className="h-4 w-4 accent-indigo-600" />
                    {t.currentJob}
                  </label>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <label className={labelCls} htmlFor={`exp-description-${e.id}`}>{t.experienceDetails}</label>
                    {aiEnabled ? (
                      <button
                        type="button"
                        disabled={aiBusy !== null}
                        onClick={() => {
                          const text = e.description.trim();
                          if (!text) { setAiError(AI_WRITER_STRINGS[lang].needText); return; }
                          void runAi(`exp-${e.id}`, "improve_experience", { text, role: e.role, company: e.company, title: data.title }, text, (next) => updateItem("experience", e.id, { description: next }), AI_WRITER_STRINGS[lang].improve);
                        }}
                        className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 disabled:opacity-60 dark:border-indigo-500/40 dark:bg-indigo-950/40 dark:text-indigo-200"
                      >
                        <Sparkles size={13} /> {aiBusy === `exp-${e.id}` ? AI_WRITER_STRINGS[lang].improving : AI_WRITER_STRINGS[lang].improve}
                      </button>
                    ) : null}
                  </div>
                  <textarea id={`exp-description-${e.id}`} rows={3} className={`${inputCls} mt-2`} value={e.description} onChange={(ev) => updateItem("experience", e.id, { description: ev.target.value })} placeholder={lang === "bn" ? "প্রতি লাইনে একটি অর্জন…\nবিক্রয় ৩০% বাড়িয়েছি" : lang === "pt" ? "Principais resultados, um por linha…\nAumentei as vendas em 30%" : lang === "es" ? "Logros clave, uno por línea…\nAumenté las ventas un 30%" : lang === "fr" ? "Réalisations clés, une par ligne…\nHausse des ventes de 30 %" : "Key achievements, one per line…\nGrew sales by 30%"} />
                  <p className="mt-1 text-xs text-slate-500">{t.expNumberHint}</p>
                  <button onClick={() => removeItem("experience", e.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> {t.remove}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section id="education-section" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">{t.education}</h2>
              <button onClick={() => set({ education: [...data.education, emptyEducation(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> {t.add}
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {data.education.map((e, i) => bdTpl ? (
                <div key={e.id} className={repeatableCardCls}>
                  <div className={repeatableGridCls}>
                    <div><label className={labelCls} htmlFor={`edu-exam-${e.id}`}>{cvl.exam}</label><input id={`edu-exam-${e.id}`} className={inputCls} value={e.exam || e.degree || ""} onChange={(ev) => updateItem("education", e.id, { exam: ev.target.value, degree: ev.target.value })} placeholder={i === 0 ? "SSC" : i === 1 ? "HSC" : i === 2 ? "Honours" : ""} /></div>
                    <div><label className={labelCls} htmlFor={`edu-board-${e.id}`}>{cvl.board}</label><input id={`edu-board-${e.id}`} className={inputCls} value={e.board || e.school || ""} onChange={(ev) => updateItem("education", e.id, { board: ev.target.value, school: ev.target.value })} /></div>
                    <div><label className={labelCls} htmlFor={`edu-group-${e.id}`}>{cvl.group}</label><input id={`edu-group-${e.id}`} className={inputCls} value={e.group || e.field || ""} onChange={(ev) => updateItem("education", e.id, { group: ev.target.value, field: ev.target.value })} /></div>
                    <div><label className={labelCls} htmlFor={`edu-year-${e.id}`}>{cvl.year}</label><input id={`edu-year-${e.id}`} className={inputCls} value={e.year || e.end || e.start || ""} onChange={(ev) => updateItem("education", e.id, { year: ev.target.value, end: ev.target.value })} /></div>
                    <div className="sm:col-span-2"><label className={labelCls} htmlFor={`edu-result-${e.id}`}>{cvl.result}</label><input id={`edu-result-${e.id}`} className={inputCls} value={e.result || ""} onChange={(ev) => updateItem("education", e.id, { result: ev.target.value })} placeholder={lang === "bn" ? "GPA 5.00 / ১ম শ্রেণি" : "GPA 5.00 / 1st Class"} /></div>
                  </div>
                  {data.education.length > 1 && <button type="button" onClick={() => removeItem("education", e.id)} className="mt-2 text-sm font-medium text-rose-600">{t.remove}</button>}
                </div>
              ) : (
                <div key={e.id} className={repeatableCardCls}>
                  <div className={repeatableGridCls}>
                    <div><label className={labelCls} htmlFor={`edu-school-${e.id}`}>{t.schoolOrUniversity}</label><input id={`edu-school-${e.id}`} className={inputCls} value={e.school} onChange={(ev) => updateItem("education", e.id, { school: ev.target.value })} placeholder={t.schoolOrUniversity} /></div>
                    <div><label className={labelCls} htmlFor={`edu-field-${e.id}`}>{t.fieldOfStudy}</label><input id={`edu-field-${e.id}`} className={inputCls} value={e.field} onChange={(ev) => updateItem("education", e.id, { field: ev.target.value })} placeholder={t.fieldOfStudy} /></div>
                    <div><label className={labelCls} htmlFor={`edu-degree-${e.id}`}>{t.degree}</label><input id={`edu-degree-${e.id}`} className={inputCls} value={e.degree} onChange={(ev) => updateItem("education", e.id, { degree: ev.target.value })} placeholder={t.degree} /></div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div><label className={labelCls} htmlFor={`edu-start-${e.id}`}>{t.startYear}</label><input id={`edu-start-${e.id}`} inputMode="numeric" className={inputCls} value={e.start} onChange={(ev) => updateItem("education", e.id, { start: ev.target.value })} placeholder={t.startYear} /></div>
                      <div><label className={labelCls} htmlFor={`edu-end-${e.id}`}>{t.endYear}</label><input id={`edu-end-${e.id}`} inputMode="numeric" aria-invalid={Boolean(e.start && e.end && Number(e.end) < Number(e.start))} className={inputCls} value={e.end} onChange={(ev) => updateItem("education", e.id, { end: ev.target.value })} placeholder={t.endYear} /></div>
                    </div>
                  </div>
                  <label className={`${labelCls} mt-2`} htmlFor={`edu-description-${e.id}`}>{t.educationNotes}</label><textarea id={`edu-description-${e.id}`} rows={2} className={`${inputCls} mt-2`} value={e.description} onChange={(ev) => updateItem("education", e.id, { description: ev.target.value })} placeholder={lang === "bn" ? "ঐচ্ছিক নোট (থিসিস, সম্মাননা…)" : lang === "pt" ? "Notas opcionais (tese, distinções…)" : lang === "es" ? "Notas opcionales (tesis, honores…)" : lang === "fr" ? "Notes facultatives (mémoire, distinctions…)" : "Optional notes (thesis, honours…)"} />
                  <button onClick={() => removeItem("education", e.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> {t.remove}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">{t.projects} <span className="text-sm font-normal text-slate-400">({t.optional})</span></h2>
              <button onClick={() => set({ projects: [...data.projects, emptyProject(uid())] })} className="flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                <Plus size={15} /> {t.add}
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {data.projects.map((p) => (
                <div key={p.id} className={repeatableCardCls}>
                  <div className={repeatableGridCls}>
                    <div><label className={labelCls} htmlFor={`project-name-${p.id}`}>{t.projectName}</label><input id={`project-name-${p.id}`} className={inputCls} value={p.name} onChange={(ev) => updateItem("projects", p.id, { name: ev.target.value })} placeholder={t.projectName} /></div>
                    <div><label className={labelCls} htmlFor={`project-link-${p.id}`}>{t.projectLink}</label><input id={`project-link-${p.id}`} className={inputCls} value={p.link} onChange={(ev) => updateItem("projects", p.id, { link: ev.target.value })} placeholder={lang === "bn" ? "লিংক (ঐচ্ছিক)" : lang === "pt" ? "Link (opcional)" : lang === "es" ? "Enlace (opcional)" : lang === "fr" ? "Lien (facultatif)" : "Link (optional)"} /></div>
                  </div>
                  <label className={`${labelCls} mt-2`} htmlFor={`project-description-${p.id}`}>{t.projectDescription}</label><textarea id={`project-description-${p.id}`} rows={2} className={`${inputCls} mt-2`} value={p.description} onChange={(ev) => updateItem("projects", p.id, { description: ev.target.value })} placeholder={lang === "bn" ? "কী ছিল? ফলাফল কী?" : lang === "pt" ? "O que foi? Qual foi o resultado?" : lang === "es" ? "¿Qué fue? ¿Cuál fue el resultado?" : lang === "fr" ? "De quoi s’agissait-il ? Quel résultat ?" : "What was it? What was the result?"} />
                  <button onClick={() => removeItem("projects", p.id)} className="mt-2 flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-500">
                    <Trash2 size={14} /> {t.remove}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Skills & languages */}
          <section id="skills-section" className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{t.skillsLanguages}</h2>
            <div className="mt-4 grid gap-3">
              <div>
                <label id="skills-label" className={labelCls} htmlFor="skills">{t.skills} {b.skillsComma}</label>
                <textarea id="skills" rows={2} className={inputCls} value={skillsInput} onChange={(e) => { setSkillsInput(e.target.value); set({ skills: parseList(e.target.value) }); }} placeholder={lang === "bn" ? "এক্সেল, গ্রাহকসেবা, ফটোশপ…" : lang === "pt" ? "Excel, Atendimento ao cliente, Photoshop…" : lang === "es" ? "Excel, Atención al cliente, Photoshop…" : lang === "fr" ? "Excel, Service client, Photoshop…" : "Excel, Customer service, Photoshop…"} />
              </div>
              <div>
                <label className={labelCls} htmlFor="languages">{t.languages}</label>
                <input id="languages" list="common-languages" className={`${inputCls} languages-combobox min-w-0`} value={data.languages.join(", ")} onChange={(e) => set({ languages: parseList(e.target.value) })} placeholder={b.languagesPlaceholder} aria-describedby="languages-hint" />
                <datalist id="common-languages">
                  {COMMON_LANGUAGE_CHIPS[lang].map((item) => (
                    <option key={item.value} value={item.value} />
                  ))}
                </datalist>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span id="languages-hint" className="w-full text-xs text-slate-500 dark:text-slate-300">{b.languagesHintShort}</span>
                  {COMMON_LANGUAGE_CHIPS[lang].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => addLanguage(item.value)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {BUILDER_STRINGS[lang].autoSaveNote}
            </p>
          </section>

          {/* References (all templates, optional) */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-bold text-slate-900">{cvl.references}</h2>
              <button type="button" onClick={() => setData((d) => ({ ...d, references: [...d.references, emptyReference(uid())] }))} className="text-xs font-semibold text-indigo-600">+ {t.add}</button>
            </div>
            <div className="mt-3 space-y-3">
              {(data.references || []).map((r) => (
                <div key={r.id} className={repeatableCardCls}>
                  <div className={repeatableGridCls}>
                    <div><label className={labelCls}>{cvl.name}</label><input className={inputCls} value={r.name} onChange={(e) => setData((d) => ({ ...d, references: d.references.map((x) => x.id === r.id ? { ...x, name: e.target.value } : x) }))} /></div>
                    <div><label className={labelCls}>{cvl.designation}</label><input className={inputCls} value={r.designation} onChange={(e) => setData((d) => ({ ...d, references: d.references.map((x) => x.id === r.id ? { ...x, designation: e.target.value } : x) }))} /></div>
                    <div><label className={labelCls}>{cvl.organization}</label><input className={inputCls} value={r.organization} onChange={(e) => setData((d) => ({ ...d, references: d.references.map((x) => x.id === r.id ? { ...x, organization: e.target.value } : x) }))} /></div>
                    <div><label className={labelCls}>{t.phone}</label><input className={inputCls} value={r.phone} onChange={(e) => setData((d) => ({ ...d, references: d.references.map((x) => x.id === r.id ? { ...x, phone: e.target.value } : x) }))} /></div>
                    <div><label className={labelCls}>{t.email}</label><input className={inputCls} value={r.email} onChange={(e) => setData((d) => ({ ...d, references: d.references.map((x) => x.id === r.id ? { ...x, email: e.target.value } : x) }))} /></div>
                  </div>
                  <button type="button" onClick={() => setData((d) => ({ ...d, references: d.references.filter((x) => x.id !== r.id) }))} className="mt-2 text-sm font-medium text-rose-600">{t.remove}</button>
                </div>
              ))}
              {(data.references || []).length === 0 && <p className="text-xs text-slate-500">{lang === "bn" ? "কোনো রেফারেন্স যোগ করা হয়নি।" : "No references added."}</p>}
            </div>
          </section>

          {/* ATS Match */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{BUILDER_STRINGS[lang].atsTitle}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {BUILDER_STRINGS[lang].atsIntro}
            </p>
            <textarea
              id="jdText"
              rows={5}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder={b.atsPlaceholder}
              className={`${inputCls} mt-3`}
            />
            {atsAnalysis ? (
              <div className="mt-5">
                <AtsResults analysis={atsAnalysis} />
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-400">
                {BUILDER_STRINGS[lang].atsEmpty}
              </p>
            )}
          </section>
          {/* Cloud save */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_5px_22px_rgba(25,39,75,.045)]">
            <h2 className="font-bold text-slate-900">{t.cloudTitle}</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {BUILDER_STRINGS[lang].withFree}
              <span className="break-all font-mono font-semibold text-indigo-600">quickcv.cv/c/{effectiveSlug}</span>.{" "}
              {BUILDER_STRINGS[lang].guestShare}
            </p>
            <label className={labelCls} htmlFor="cloudSlug">{t.shortLinkSlug}</label>
            <div className="flex items-center gap-2">
              <span className="shrink-0 font-mono text-sm text-slate-400">/c/</span>
              <input
                id="cloudSlug"
                className={inputCls}
                value={slugInput}
                onChange={(e) => { setSlugInput(e.target.value); setSavedSlug(""); }}
                placeholder={effectiveSlug}
              />
            </div>
            <label className="mt-3 flex items-start gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-indigo-600"
              />
              <span>
                <strong className="font-semibold text-slate-800">{BUILDER_STRINGS[lang].publicLink}</strong> — {BUILDER_STRINGS[lang].publicHint}
              </span>
            </label>
            <div className="mt-3 flex flex-wrap gap-2">
              {savedSlug && (
                <button onClick={() => void copyCloudLink()} className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white ${cloudCopied ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"}`}>
                  {cloudCopied ? <Check size={15} /> : <Link2 size={15} />} {cloudCopied ? b.shortCopied : b.copyShort}
                </button>
              )}
            </div>
            {savedSlug && <QrCard path={`/c/${savedSlug}`} title={`quickcv.cv/c/${savedSlug}`} />}
            {cloudMsg && (
              <p className={`mt-3 rounded-lg px-3 py-2 text-sm font-medium ${cloudMsg.startsWith("Saved") || cloudMsg.startsWith("Updated") || cloudMsg.startsWith("Guardado") || cloudMsg.startsWith("Atualizado") || cloudMsg.startsWith("Mis à jour") || cloudMsg.startsWith("সংরক্ষিত") || cloudMsg.startsWith("হালনাগাদ") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}`}>
                {cloudMsg}
              </p>
            )}
            {isSupabaseConfigured && !user && (
              <p className="mt-3 text-sm text-slate-600">
                <Link href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500">{BUILDER_STRINGS[lang].signInCreate}</Link>{" "}
                {BUILDER_STRINGS[lang].enableCloud}
              </p>
            )}
            {user && (
              <p className="mt-3 text-sm text-slate-600">
                {BUILDER_STRINGS[lang].signedInAs} <span className="font-medium text-slate-800">{user.email}</span> —{" "}
                <Link href="/dashboard" className="font-semibold text-indigo-600 hover:text-indigo-500">{BUILDER_STRINGS[lang].openDashboard}</Link>{" "}
                {BUILDER_STRINGS[lang].manageSaved}
              </p>
            )}
            {!isSupabaseConfigured && (
              <p className="mt-3 text-sm text-slate-500">{BUILDER_STRINGS[lang].cloudUnavailable}</p>
            )}
          </section>

          <section className="rounded-2xl border border-indigo-200/70 bg-indigo-50/70 p-4 text-sm dark:border-indigo-500/30 dark:bg-indigo-950/30">
            <Link href="/cover-letter" className="font-semibold text-indigo-700 hover:text-indigo-500 dark:text-indigo-200">{t.coverLetterCta}</Link>
          </section>
        </div>

        {/* ---------- PREVIEW ---------- */}
        <div className={`lg:sticky lg:top-20 lg:self-start ${mobileView==="edit" ? "hidden lg:block" : ""}`}>
          <p className="print:hidden mb-2 text-center text-xs font-medium uppercase tracking-wide text-slate-400">
            {t.livePreview}
          </p>
          {/* Scaled A4 preview: outer box reserves the scaled height (297mm ≈ 1123px × scale) */}
          <div className="qc-preview-pane relative mx-auto w-full max-w-[210mm] overflow-y-auto overflow-x-hidden" style={{ height: previewPaneH }} tabIndex={0} role="region" aria-label={t.livePreview}>
            <div ref={previewMeasureRef} className="absolute left-1/2 top-0 w-[210mm] origin-top -translate-x-1/2 scale-[0.36] min-[400px]:scale-[0.42] sm:scale-[0.68] lg:scale-[0.75] xl:scale-[0.92] 2xl:scale-100">
              <CVPreview data={data} language={lang} />
              {previewBreaks.map((y, i) => (
                <div key={y} className="pointer-events-none absolute left-0 right-0" style={{ top: y, borderTop: `${2.5 / pScale}px dashed #f43f5e` }}>
                  <span className="absolute right-0 rounded-full bg-rose-500 font-semibold text-white" style={{ fontSize: 11 / pScale, lineHeight: 1.4, padding: `${3 / pScale}px ${9 / pScale}px`, marginTop: 4 / pScale, marginRight: 8 / pScale }}>{t.pageLabel.replace("{page}", String(i + 2))}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="print:hidden mx-auto mt-3 max-w-md text-center text-xs text-slate-400">
            {pdfMsg || b.pdfGenerated}
          </p>
          {previewPages > 1 && <p className="print:hidden mx-auto mt-2 max-w-md text-center text-xs font-semibold text-rose-600">{t.overflowNote} — {t.pageLabel.replace("{page}", String(previewPages))}</p>}
          <div className="print:hidden mx-auto mt-5 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm">
            <div className="flex items-baseline justify-between">
              <h3 className="font-bold text-slate-900">{BUILDER_STRINGS[lang].resumeScore}</h3>
              <span className={`text-xl font-bold ${score >= 80 ? "text-emerald-600" : score >= 50 ? "text-amber-600" : "text-rose-600"}`}>
                {score}%
              </span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all ${score >= 80 ? "bg-emerald-500" : score >= 50 ? "bg-amber-500" : "bg-rose-500"}`}
                style={{ width: `${score}%` }}
              />
            </div>
            <ul className="mt-3 space-y-1.5">
              {scoreChecks.map((c) => (
                <li key={c.label} className={`flex items-center gap-2 text-sm ${c.ok ? "text-slate-700" : "text-slate-500"}`}>
                  {c.ok ? <Check size={15} className="shrink-0 text-emerald-500" /> : <X size={15} className="shrink-0 text-rose-400" />}
                  <a href={c.href} className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">{c.label}</a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-400">{BUILDER_STRINGS[lang].scoreTip}</p>
          </div>
        </div>
      </main>
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 lg:hidden print:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <button type="button" aria-pressed={mobileView==="edit"} onClick={()=>setMobileView("edit")} className={`min-h-12 rounded-xl text-sm font-bold ${mobileView==="edit"?"bg-emerald-600 text-white":"border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-100"}`}>{lang==="bn"?"এডিট":"Edit"}</button>
          <button type="button" aria-pressed={mobileView==="preview"} aria-label={t.livePreview} onClick={()=>{setMobileView("preview"); window.scrollTo({top:0,behavior:"smooth"});}} className={`min-h-12 rounded-xl px-1 text-[12px] font-bold leading-tight ${mobileView==="preview"?"bg-emerald-600 text-white":"border border-slate-300 text-slate-700 dark:border-slate-600 dark:text-slate-100"}`}>{t.livePreview}</button>
          <button type="button" disabled={pdfBusy} onClick={()=>void downloadPdf()} className="min-h-12 rounded-xl bg-slate-900 text-sm font-bold text-white disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900">PDF</button>
        </div>
      </div>
      {aiModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 p-3 sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) { setAiModal(null); setAiError(""); } }}>
          <section role="dialog" aria-modal="true" aria-labelledby="ai-modal-title" className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-4 dark:border-slate-700">
              <div>
                <h2 id="ai-modal-title" className="text-lg font-bold">{aiModal.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{AI_WRITER_STRINGS[lang].privacy}</p>
              </div>
              <button type="button" onClick={() => { setAiModal(null); setAiError(""); }} aria-label={AI_WRITER_STRINGS[lang].close} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"><X size={18} /></button>
            </div>
            <div className="grid flex-1 gap-4 overflow-y-auto p-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{AI_WRITER_STRINGS[lang].original}</p>
                <div className="min-h-[120px] whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{aiModal.original || "—"}</div>
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">{AI_WRITER_STRINGS[lang].suggestion}</p>
                <div className="min-h-[120px] whitespace-pre-wrap rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-sm leading-relaxed text-slate-800 dark:border-indigo-500/40 dark:bg-indigo-950/20 dark:text-slate-100">{aiModal.suggestion}</div>
              </div>
            </div>
            {aiError ? <p role="status" className="px-4 pb-2 text-sm font-medium text-rose-700">{aiError}</p> : null}
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 p-4 dark:border-slate-700">
              <button type="button" onClick={() => { setAiModal(null); setAiError(""); }} className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200">{AI_WRITER_STRINGS[lang].reject}</button>
              <button type="button" onClick={aiModal.apply} className="min-h-[40px] rounded-lg bg-[#3157d5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2446b7]">{AI_WRITER_STRINGS[lang].accept}</button>
            </div>
          </section>
        </div>
      )}
      {importOpen && (
        <CvImportDialog onClose={() => setImportOpen(false)} onApply={(imported, fields) => void handleImportApply(imported, fields)} />
      )}
      {shareOpen && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-slate-950/60 p-3 sm:items-center sm:p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) setShareOpen(false); }}>
          <section ref={shareDialogRef} role="dialog" aria-modal="true" aria-labelledby="share-dialog-title" className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 text-slate-900 shadow-2xl sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="share-dialog-title" className="text-lg font-bold">{t.shareTitle}</h2>
                <p className="mt-1 text-sm text-slate-600">{t.shareAudience}</p>
              </div>
              <button ref={shareCloseRef} type="button" onClick={() => setShareOpen(false)} aria-label={t.closeShare} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><X size={18} /></button>
            </div>

            {!isSupabaseConfigured ? (
              <div className="mt-4 rounded-xl bg-amber-50 p-3 text-sm leading-relaxed text-amber-950">
                <p>{SHARE_UI[lang].legacyHint}</p>
                <p className="mt-2">{t.sharePhoto}</p>
              </div>
            ) : !shareUrl ? (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-sm text-slate-700">{SHARE_UI[lang].createHint}</p>
                <label className="mt-3 block text-xs font-bold uppercase tracking-wide text-slate-500">{SHARE_UI[lang].expiryLabel}</label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {([
                    { value: 7, label: SHARE_UI[lang].days7 },
                    { value: 30, label: SHARE_UI[lang].days30 },
                    { value: 90, label: SHARE_UI[lang].days90 },
                    { value: null, label: SHARE_UI[lang].never },
                  ] as const).map((opt) => (
                    <button key={String(opt.value)} type="button" onClick={() => setShareExpiryDays(opt.value)} className={`min-h-[40px] rounded-lg border px-2 py-2 text-sm font-semibold ${shareExpiryDays === opt.value ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-500">{t.sharePhoto}</p>
                {shareError ? <p role="status" className="mt-2 text-sm font-medium text-rose-700">{shareError}</p> : null}
                <div className="mt-4 flex justify-end">
                  <button type="button" onClick={() => void createShareLink()} disabled={shareBusy} className="min-h-[42px] rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
                    {shareBusy ? SHARE_UI[lang].creating : SHARE_UI[lang].create}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${shareRevoked ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>{shareRevoked ? SHARE_UI[lang].revoked : SHARE_UI[lang].active}</span>
                  <span className="text-xs text-slate-600">
                    {SHARE_UI[lang].expiresOn} {shareExpiresAt ? new Date(shareExpiresAt).toLocaleDateString(lang === "pt" ? "pt-PT" : lang === "es" ? "es-ES" : lang === "fr" ? "fr-FR" : lang === "bn" ? "bn-BD" : "en-GB") : SHARE_UI[lang].noExpiry}
                  </span>
                </div>
                {shareRevoked ? <p className="mt-2 text-sm text-rose-700">{SHARE_UI[lang].revokedHint}</p> : null}
              </div>
            )}

            {shareUrl && (
              <>
                <label htmlFor="guest-share-url" className="mt-4 block text-xs font-bold uppercase tracking-wide text-slate-500">{t.shareUrl}</label>
                <textarea id="guest-share-url" readOnly rows={3} value={shareUrl} className="mt-1 w-full break-all rounded-lg border border-slate-300 bg-slate-50 p-3 text-xs text-slate-800" />
                {shareUrl.length <= 1200 ? (
                  <div ref={shareQrRef} className="mt-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">{SHARE_UI[lang].qrLabel}</p>
                    <QRCode value={shareUrl} size={160} bgColor="#ffffff" fgColor="#0f172a" />
                    <button type="button" onClick={downloadQrPng} className="mt-3 min-h-[40px] rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      {SHARE_UI[lang].downloadQr}
                    </button>
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-slate-500">{t.shareEncoding}</p>
                )}
              </>
            )}

            {shareError && shareUrl ? <p role="status" className="mt-3 text-sm font-medium text-rose-700">{shareError}</p> : null}

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {shareRecordId && shareRevokeToken && !shareRevoked && (
                <button type="button" onClick={() => void revokeShareLink()} disabled={shareBusy} className="min-h-[40px] rounded-lg border border-rose-300 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60">
                  {shareBusy ? SHARE_UI[lang].revoking : SHARE_UI[lang].revoke}
                </button>
              )}
              <button type="button" onClick={() => setShareOpen(false)} className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">{t.cancel}</button>
              {shareUrl && (
                <button type="button" onClick={() => void copyShareLink()} className="min-h-[40px] rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">{copied ? t.linkCopied : t.copyShare}</button>
              )}
            </div>
          </section>
        </div>
      )}
      {confirmAction && (
        <div role="dialog" aria-modal="true" aria-label={confirmAction === "clear" ? b.clearAction : t.sample} className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl dark:bg-slate-800">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-100">{confirmAction === "clear" ? t.confirmClear : t.confirmSample}</p>
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              <button type="button" onClick={() => setConfirmAction(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-100">{t.cancel}</button>
              <button type="button" autoFocus onClick={() => { const action = confirmAction; setConfirmAction(null); if (action === "clear") executeClearDraft(); else executeLoadSample(); }} className={`rounded-lg px-4 py-2 text-sm font-semibold text-white ${confirmAction === "clear" ? "bg-rose-600 hover:bg-rose-700" : "bg-slate-900 hover:bg-slate-800"}`}>{confirmAction === "clear" ? b.clearAction : t.sample}</button>
            </div>
          </div>
        </div>
      )}
      {aiError && !aiModal && !undoData && (
        <div role="status" className="fixed bottom-4 left-1/2 z-[100] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-xl bg-rose-700 px-4 py-3 text-sm text-white shadow-xl">
          <span>{aiError}</span>
          <button type="button" onClick={() => setAiError("")} aria-label={AI_WRITER_STRINGS[lang].close}><X size={16} /></button>
        </div>
      )}
      {undoData && (
        <div role="status" className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl">
          <span>{undoMessage}</span>
          <button type="button" onClick={undoReplace} className="font-bold underline underline-offset-2">{t.undo}</button>
          <button type="button" onClick={() => { setUndoData(null); setUndoMessage(""); }} aria-label={t.dismissUndo}><X size={16} /></button>
        </div>
      )}
    </div>
  );
}
