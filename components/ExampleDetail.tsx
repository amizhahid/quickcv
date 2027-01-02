"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import ScaledPreview from "@/components/ScaledPreview";
import { useLanguage } from "@/components/LanguageProvider";
import { getJobExample, JOB_EXAMPLES } from "@/lib/examples";

const UI = {
  en: { home:"Home", examples:"CV Examples", why:"Why this example works", edit:"Edit this example", all:"All examples", opens:"Opens in the builder with sample text you can replace — then download your one-page PDF free.", preview:"Live preview — editable sample CV", swap:"Swap in your name, experience and skills — keep the structure.", faq:"Frequently asked questions", more:"More CV examples", cta:"Make it yours in minutes", ctaText:"Edit the example, download the PDF, share the link — all free.", start:"Start with this example", card:"CV example", faqs:[["Is this CV example really free?","Yes — open it in the builder, edit every word, and download the PDF free. No signup and no watermark."],["Can I change the template and colours?","Anytime. Switch between all sixteen templates and ten accent colours in the builder — your text stays the same, and the PDF regenerates to match."],["Can I add a photo and share my CV?","Yes. Upload a photo in the builder (saved cloud CVs keep it), then share a link or QR code, or download the PDF for applications."]] },
  pt: { home:"Início", examples:"Exemplos de CV", why:"Porque funciona este exemplo", edit:"Editar este exemplo", all:"Todos os exemplos", opens:"Abre no editor com texto de exemplo que pode substituir — depois descarregue gratuitamente o PDF de uma página.", preview:"Pré-visualização — CV de exemplo editável", swap:"Substitua o nome, a experiência e as competências — mantenha a estrutura.", faq:"Perguntas frequentes", more:"Mais exemplos de CV", cta:"Personalize em poucos minutos", ctaText:"Edite o exemplo, descarregue o PDF e partilhe o link — tudo grátis.", start:"Começar com este exemplo", card:"Exemplo de CV", faqs:[["Este exemplo de CV é mesmo gratuito?","Sim — abra-o no editor, altere qualquer texto e descarregue o PDF gratuitamente. Sem registo nem marca de água."],["Posso mudar o modelo e as cores?","A qualquer momento. Escolha entre doze modelos e dez cores no editor; o texto mantém-se e o PDF é atualizado."],["Posso adicionar uma fotografia e partilhar o CV?","Sim. Carregue uma fotografia no editor e partilhe um link ou código QR, ou descarregue o PDF."]] },
  es: { home:"Inicio", examples:"Ejemplos de CV", why:"Por qué funciona este ejemplo", edit:"Editar este ejemplo", all:"Todos los ejemplos", opens:"Se abre en el editor con texto de muestra que puedes sustituir; después descarga gratis tu PDF de una página.", preview:"Vista previa — CV de ejemplo editable", swap:"Cambia tu nombre, experiencia y habilidades; conserva la estructura.", faq:"Preguntas frecuentes", more:"Más ejemplos de CV", cta:"Hazlo tuyo en minutos", ctaText:"Edita el ejemplo, descarga el PDF y comparte el enlace: todo gratis.", start:"Empezar con este ejemplo", card:"Ejemplo de CV", faqs:[["¿Este ejemplo de CV es realmente gratis?","Sí: ábrelo en el editor, cambia cualquier texto y descarga el PDF gratis. Sin registro ni marca de agua."],["¿Puedo cambiar la plantilla y los colores?","Cuando quieras. Elige entre doce plantillas y diez colores en el editor; el texto se conserva y el PDF se actualiza."],["¿Puedo añadir una foto y compartir mi CV?","Sí. Sube una foto en el editor y comparte un enlace o código QR, o descarga el PDF."]] },
  fr: { home:"Accueil", examples:"Exemples de CV", why:"Pourquoi cet exemple fonctionne", edit:"Modifier cet exemple", all:"Tous les exemples", opens:"Ouvrez-le dans l’éditeur avec un texte que vous pouvez remplacer, puis téléchargez gratuitement votre PDF d’une page.", preview:"Aperçu — exemple de CV modifiable", swap:"Remplacez le nom, l’expérience et les compétences — gardez la structure.", faq:"Questions fréquentes", more:"Autres exemples de CV", cta:"Personnalisez-le en quelques minutes", ctaText:"Modifiez l’exemple, téléchargez le PDF et partagez le lien — gratuitement.", start:"Commencer avec cet exemple", card:"Exemple de CV", faqs:[["Cet exemple de CV est-il vraiment gratuit ?","Oui : ouvrez-le dans l’éditeur, modifiez le texte et téléchargez le PDF gratuitement. Sans inscription ni filigrane."],["Puis-je changer le modèle et les couleurs ?","À tout moment. Choisissez parmi douze modèles et dix couleurs ; votre texte est conservé et le PDF est actualisé."],["Puis-je ajouter une photo et partager mon CV ?","Oui. Ajoutez une photo dans l’éditeur, puis partagez un lien ou un QR code, ou téléchargez le PDF."]] },
  bn: { home:"হোম", examples:"CV-এর নমুনা", why:"এই নমুনাটি কেন কার্যকর", edit:"নমুনাটি সম্পাদনা করুন", all:"সব নমুনা", opens:"নমুনার লেখা পরিবর্তন করতে বিল্ডারে খুলুন—তারপর বিনামূল্যে এক পৃষ্ঠার PDF ডাউনলোড করুন।", preview:"লাইভ প্রিভিউ — সম্পাদনাযোগ্য CV নমুনা", swap:"নিজের নাম, অভিজ্ঞতা ও দক্ষতা বসান—কাঠামোটি বজায় রাখুন।", faq:"সাধারণ জিজ্ঞাসা", more:"আরও CV নমুনা", cta:"কয়েক মিনিটেই নিজের মতো করুন", ctaText:"নমুনা সম্পাদনা করুন, PDF ডাউনলোড করুন ও লিংক শেয়ার করুন—সব বিনামূল্যে।", start:"এই নমুনা দিয়ে শুরু করুন", card:"CV নমুনা", faqs:[["এই CV নমুনাটি কি সত্যিই বিনামূল্যে?","হ্যাঁ—বিল্ডারে খুলে যেকোনো লেখা সম্পাদনা করুন এবং বিনামূল্যে PDF ডাউনলোড করুন। সাইনআপ বা ওয়াটারমার্ক নেই।"],["টেমপ্লেট ও রং পরিবর্তন করা যাবে?","যেকোনো সময়। বিল্ডারে বারোটি টেমপ্লেট ও দশটি রং থেকে বেছে নিন; লেখা ঠিক থাকবে এবং PDF নতুনভাবে তৈরি হবে।"],["ছবি যোগ করে CV শেয়ার করতে পারব?","হ্যাঁ। বিল্ডারে ছবি যোগ করে লিংক বা QR কোড শেয়ার করুন, অথবা আবেদন করার জন্য PDF ডাউনলোড করুন।"]] }
} as const;

export default function ExampleDetail({ slug }: { slug: string }) {
  const { lang, localizedHref } = useLanguage();
  const ex = getJobExample(slug, lang);
  const t = UI[lang];
  if (!ex) return null;
  const start = Math.max(0, JOB_EXAMPLES.findIndex((e) => e.slug === ex.slug)); const others = [...JOB_EXAMPLES.slice(start + 1), ...JOB_EXAMPLES.slice(0, start)].slice(0, 5);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        <Link href={localizedHref("/")} className="hover:text-slate-900">{t.home}</Link><ChevronRight size={14}/>
        <Link href={localizedHref("/examples")} className="hover:text-slate-900">{t.examples}</Link><ChevronRight size={14}/>
        <span className="font-medium text-slate-900">{ex.jobLabel}</span>
      </nav>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{ex.heading}</h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">{ex.description}</p>
          <h2 className="mt-7 font-bold">{t.why}</h2>
          <ul className="mt-2 space-y-1.5">{ex.highlights.map((h)=><li key={h} className="flex items-start gap-2 text-slate-700"><Check size={16} className="mt-0.5 shrink-0 text-emerald-500"/>{h}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={localizedHref(`/builder?example=${ex.slug}`)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-500">{t.edit}<ArrowRight size={18}/></Link>
            <Link href={localizedHref("/examples")} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">{t.all}</Link><Link href={localizedHref("/templates")} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Browse free CV templates</Link>
            <Link href={localizedHref("/cv-score-checker")} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">CV Score Checker</Link>
            <Link href={localizedHref("/cover-letter-examples")} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Cover Letter Examples</Link>
            {lang === "bn" && <Link href={localizedHref("/govt-job-cv")} className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">Government Job CV</Link>}
          </div>
          <h2 className="mt-7 font-bold">{{en:"Sample summary & key skills",pt:"Resumo de exemplo e competências",es:"Resumen de ejemplo y habilidades",fr:"Exemple de résumé et compétences",bn:"নমুনা সারাংশ ও মূল দক্ষতা"}[lang]}</h2>
          {ex.data.summary && <p className="mt-2 leading-relaxed text-slate-600">{ex.data.summary}</p>}
          {ex.data.skills.length>0 && <ul className="mt-3 flex flex-wrap gap-2">{ex.data.skills.map((sk)=><li key={sk} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700">{sk}</li>)}</ul>}
          <p className="mt-4 text-sm text-slate-500">{t.opens}</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
          <p className="mb-3 text-center text-xs font-medium uppercase tracking-wide text-slate-400">{t.preview}</p>
          <ScaledPreview data={ex.data} heightClass="h-[337px] min-[400px]:h-[404px] sm:h-[640px] lg:h-[696px]" innerClassName="scale-[0.30] min-[400px]:scale-[0.36] sm:scale-[0.57] lg:scale-[0.62]" />
          <p className="mt-3 text-center text-sm text-slate-500">{t.swap}</p>
        </div>
      </div>
      <section className="mx-auto mt-16 max-w-3xl"><h2 className="text-center text-2xl font-bold">{t.faq}</h2><div className="mt-6 space-y-3">{t.faqs.map(([q,a])=><details key={q} className="group rounded-2xl border border-slate-200 p-5 [&_summary::-webkit-details-marker]:hidden"><summary className="min-h-[28px] cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">{a}</p></details>)}</div></section>
      <section className="mt-16"><h2 className="text-center text-2xl font-bold">{t.more}</h2><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{others.map(o=><Link key={o.slug} href={localizedHref(`/examples/${o.slug}`)} className="rounded-2xl border border-slate-200 p-4 text-center shadow-sm transition hover:border-indigo-300 hover:shadow-md"><span className="font-bold">{getJobExample(o.slug,lang)?.jobLabel ?? o.jobLabel}</span><span className="mt-1 block text-sm text-slate-500">{t.card}</span></Link>)}</div></section>
      <div className="mt-16 rounded-3xl bg-indigo-600 px-6 py-10 text-center text-white"><h2 className="text-2xl font-bold sm:text-3xl">{t.cta}</h2><p className="mx-auto mt-2 max-w-md text-indigo-100">{t.ctaText}</p><Link href={localizedHref(`/builder?example=${ex.slug}`)} className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">{t.start}<ArrowRight size={18}/></Link></div>
    </main>
  );
}
