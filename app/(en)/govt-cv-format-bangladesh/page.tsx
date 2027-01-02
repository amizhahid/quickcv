import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const BASE = "https://quickcv.cv";
const URL = `${BASE}/govt-cv-format-bangladesh`;

export const metadata: Metadata = {
  title: "Govt CV Format Bangladesh — Free PDF | QuickCV",
  description:
    "Bangladesh government job CV format with photo, signature and declaration. Fill online and download PDF free — BCS, bank and govt jobs.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Bangladesh Govt CV Format (PDF) — Free BD Job CV Maker",
    description:
      "Make a Bangladesh government/bank CV in English or Bangla. Education table, personal details, declaration, references — download as A4 PDF.",
    url: URL,
    type: "website",
  },
};

type Faq = { q: string; a: string };
type S = {
  eyebrow: string; h1: string; intro: string; make: string; view: string; more: string;
  incH: string; items: string[]; sampleH: string; sample: [string, string][]; faqH: string;
  reqH: string; reqB: string; start: string; faq: Faq[];
};

const STRINGS: Record<string, S> = {
  en: {
    eyebrow: "Bangladesh CV format", h1: "Bangladesh Government CV Format (PDF)",
    intro: "Make a formal BD government or bank CV in English or Bangla. Fill the right fields, keep the format clean, and download an A4 PDF.",
    make: "Make BD Govt CV", view: "View template", more: "More Bangladeshi / Asian formats:",
    incH: "What to include",
    items: ["Career objective", "Personal details (father/mother name, DOB, address)", "Education table: Exam, Board/University, Group/Subject, Year, Result", "Work experience (if any)", "Skills and languages", "References (2 persons)", "Declaration and signature/date", "Photo (optional) and NID only if the circular asks"],
    sampleH: "BD Govt CV sample structure",
    sample: [["Career Objective:", "A short, formal statement about the role you are applying for."], ["Personal Details:", "Name, father's/mother's name, date of birth, nationality, religion, marital status, address."], ["Education:", "SSC, HSC, Honours/Degree, Masters — with board/university, year and result."], ["Declaration:", "“I hereby declare that all the information stated above is true and correct…” (editable)."]],
    faqH: "FAQ", reqH: "Ready to make your BD CV?", reqB: "Choose the BD Govt template, fill your details, download the PDF.", start: "Start BD Govt CV",
    faq: [
      { q: "What is the Bangladesh government CV format?", a: "A formal CV format commonly used for government, bank and NGO applications in Bangladesh. It usually includes personal details, a career objective, education in a table (SSC/HSC/Honours/Masters), experience, skills, references, and a declaration with signature/date." },
      { q: "Can I make a BD govt CV in Bangla?", a: "Yes. QuickCV supports Bangla CV headings and text. The PDF embeds Bengali fonts so Bangla text renders and stays selectable." },
      { q: "Is this free?", a: "Yes. You can build and download the PDF for free. No signup is required to download." },
      { q: "What photo and signature size does Teletalk require?", a: "Photo 300×300 px (usually under 100 KB) and signature 300×80 px. Use the free Photo Resizer to match the exact size before applying." },
      { q: "Should I include my NID in a CV?", a: "Only if the job circular asks for it. QuickCV keeps the NID field optional and you can leave it blank." },
      { q: "Can I download as PDF?", a: "Yes. The builder downloads a clean A4 PDF. The text stays selectable." },
    ],
  },
  bn: {
    eyebrow: "বাংলাদেশ CV ফরম্যাট", h1: "বাংলাদেশ সরকারি CV ফরম্যাট (PDF)",
    intro: "ইংরেজি বা বাংলায় আনুষ্ঠানিক BD সরকারি বা ব্যাংক CV তৈরি করুন। সঠিক ঘরগুলো পূরণ করুন, ফরম্যাট পরিষ্কার রাখুন, A4 PDF ডাউনলোড করুন।",
    make: "BD Govt CV তৈরি করুন", view: "টেমপ্লেট দেখুন", more: "আরো বাংলাদেশি / এশিয়ান ফরম্যাট:",
    incH: "কী কী অন্তর্ভুক্ত করবেন",
    items: ["ক্যারিয়ার উদ্দেশ্য", "ব্যক্তিগত তথ্য (বাবা/মায়ের নাম, জন্মতারিখ, ঠিকানা)", "শিক্ষা টেবিল: পরীক্ষা, বোর্ড/বিশ্ববিদ্যালয়, গ্রুপ/বিষয়, সাল, ফলাফল", "কাজের অভিজ্ঞতা (থাকলে)", "দক্ষতা ও ভাষা", "রেফারেন্স (২ জন)", "ঘোষণা ও স্বাক্ষর/তারিখ", "ছবি (ঐচ্ছিক) এবং NID শুধু সার্কুলারে চাইলে"],
    sampleH: "BD Govt CV নমুনা কাঠামো",
    sample: [["ক্যারিয়ার উদ্দেশ্য:", "আপনি যে পদের জন্য আবেদন করছেন, তা নিয়ে সংক্ষিপ্ত আনুষ্ঠানিক বিবৃতি।"], ["ব্যক্তিগত তথ্য:", "নাম, বাবা/মায়ের নাম, জন্মতারিখ, জাতীয়তা, ধর্ম, বৈবাহিক অবস্থা, ঠিকানা।"], ["শিক্ষা:", "SSC, HSC, অনার্স/ডিগ্রি, মাস্টার্স — বোর্ড/বিশ্ববিদ্যালয়, সাল ও ফলাফলসহ।"], ["ঘোষণা:", "“আমি ঘোষণা করছি যে উপরের সব তথ্য সত্য ও সঠিক…” (সম্পাদনযোগ্য)।"]],
    faqH: "সাধারণ প্রশ্ন", reqH: "আপনার BD CV তৈরি করতে প্রস্তুত?", reqB: "BD Govt টেমপ্লেট বেছে নিন, তথ্য পূরণ করুন, PDF ডাউনলোড করুন।", start: "BD Govt CV শুরু করুন",
    faq: [
      { q: "বাংলাদেশ সরকারি CV ফরম্যাট কী?", a: "বাংলাদেশে সরকারি, ব্যাংক ও NGO আবেদনে ব্যবহৃত আনুষ্ঠানিক ফরম্যাট। এতে থাকে ব্যক্তিগত তথ্য, ক্যারিয়ার উদ্দেশ্য, শিক্ষা টেবিল (SSC/HSC/অনার্স/মাস্টার্স), অভিজ্ঞতা, দক্ষতা, রেফারেন্স এবং স্বাক্ষর/তারিখসহ ঘোষণা।" },
      { q: "আমি কি বাংলায় BD govt CV বানাতে পারি?", a: "হ্যাঁ। QuickCV বাংলা শিরোনাম ও লেখা সমর্থন করে। PDF-এ বাংলা ফন্ট এমবেড করা হয়, তাই বাংলা লেখা ঠিকমতো দেখায় ও সিলেক্ট করা যায়।" },
      { q: "এটা কি ফ্রি?", a: "হ্যাঁ। আপনি ফ্রিতে CV বানিয়ে PDF ডাউনলোড করতে পারবেন। ডাউনলোডের জন্য সাইন-আপ লাগে না।" },
      { q: "CV-তে NID অন্তর্ভুক্ত করা উচিত?", a: "শুধু চাকরির সার্কুলারে চাইলে। QuickCV-তে NID ঘরটি ঐচ্ছিক, ফাঁকা রাখতে পারবেন।" },
      { q: "আমি কি PDF ডাউনলোড করতে পারি?", a: "হ্যাঁ। বিল্ডার পরিষ্কার A4 PDF ডাউনলোড দেয়। লেখা সিলেক্টযোগ্য থাকে।" },
    ],
  },
  pt: {
    eyebrow: "Formato de CV do Bangladesh", h1: "Formato de CV para o Governo do Bangladesh (PDF)",
    intro: "Crie um CV formal para o governo ou bancos do Bangladesh em inglês ou bangla. Preencha os campos certos, mantenha o formato limpo e descarregue um PDF A4.",
    make: "Criar CV para o Governo", view: "Ver modelo", more: "Mais formatos do Bangladesh / Ásia:",
    incH: "O que incluir",
    items: ["Objetivo de carreira", "Dados pessoais (nome do pai/mãe, data de nascimento, endereço)", "Tabela de educação: Exame, Conselho/Universidade, Grupo/Disciplina, Ano, Resultado", "Experiência de trabalho (se houver)", "Competências e línguas", "Referências (2 pessoas)", "Declaração e assinatura/data", "Foto (opcional) e NID apenas se o anúncio pedir"],
    sampleH: "Estrutura de exemplo de CV para o governo",
    sample: [["Objetivo de carreira:", "Uma declaração formal e curta sobre o cargo a que se candidata."], ["Dados pessoais:", "Nome, nome do pai/mãe, data de nascimento, nacionalidade, religião, estado civil, endereço."], ["Educação:", "SSC, HSC, Licenciatura/Mestrado — com conselho/universidade, ano e resultado."], ["Declaração:", "“Declaro que todas as informações acima são verdadeiras e corretas…” (editável)."]],
    faqH: "Perguntas frequentes", reqH: "Pronto para fazer o seu CV?", reqB: "Escolha o modelo do governo, preencha os seus dados e descarregue o PDF.", start: "Começar CV para o Governo",
    faq: [
      { q: "O que é o formato de CV para o governo do Bangladesh?", a: "Um formato formal usado em candidaturas ao governo, bancos e ONGs no Bangladesh, com dados pessoais, objetivo, tabela de educação, experiência, competências, referências e declaração com assinatura/data." },
      { q: "Posso fazer este CV em bangla?", a: "Sim. O QuickCV suporta títulos e texto em bangla e incorpora fontes bengali no PDF." },
      { q: "É grátis?", a: "Sim. Pode criar e descarregar o PDF grátis, sem registo." },
      { q: "Devo incluir o NID no CV?", a: "Apenas se o anúncio pedir. O campo NID é opcional." },
      { q: "Posso descarregar em PDF?", a: "Sim. O construtor descarrega um PDF A4 limpo com texto selecionável." },
    ],
  },
  es: {
    eyebrow: "Formato de CV de Bangladés", h1: "Formato de CV para el Gobierno de Bangladés (PDF)",
    intro: "Crea un CV formal para el gobierno o la banca en Bangladés en inglés o bangla. Completa los campos correctos, mantén el formato limpio y descarga un PDF A4.",
    make: "Crear CV gubernamental", view: "Ver plantilla", more: "Más formatos de Bangladés / Asia:",
    incH: "Qué incluir",
    items: ["Objetivo profesional", "Datos personales (nombre del padre/madre, fecha de nacimiento, dirección)", "Tabla de educación: Examen, Junta/Universidad, Grupo/Asignatura, Año, Resultado", "Experiencia laboral (si la hay)", "Habilidades e idiomas", "Referencias (2 personas)", "Declaración y firma/fecha", "Foto (opcional) y NID solo si la convocatoria lo pide"],
    sampleH: "Estructura de ejemplo de CV gubernamental",
    sample: [["Objetivo profesional:", "Una declaración breve y formal sobre el puesto al que te presentas."], ["Datos personales:", "Nombre, nombre del padre/madre, fecha de nacimiento, nacionalidad, religión, estado civil, dirección."], ["Educación:", "SSC, HSC, Grado/Máster, con junta/universidad, año y resultado."], ["Declaración:", "“Declaro que toda la información anterior es verdadera y correcta…” (editable)."]],
    faqH: "Preguntas frecuentes", reqH: "¿Listo para crear tu CV?", reqB: "Elige la plantilla gubernamental, completa tus datos y descarga el PDF.", start: "Empezar CV gubernamental",
    faq: [
      { q: "¿Qué es el formato de CV gubernamental de Bangladés?", a: "Un formato formal usado en solicitudes al gobierno, la banca y las ONG en Bangladés, con datos personales, objetivo, tabla de educación, experiencia, habilidades, referencias y declaración con firma/fecha." },
      { q: "¿Puedo hacer este CV en bangla?", a: "Sí. QuickCV admite títulos y texto en bangla e incrusta fuentes bengalíes en el PDF." },
      { q: "¿Es gratis?", a: "Sí. Puedes crear y descargar el PDF gratis, sin registro." },
      { q: "¿Debo incluir mi NID en el CV?", a: "Solo si la convocatoria lo pide. El campo NID es opcional." },
      { q: "¿Puedo descargarlo en PDF?", a: "Sí. El creador descarga un PDF A4 limpio con texto seleccionable." },
    ],
  },
  fr: {
    eyebrow: "Format de CV du Bangladesh", h1: "Format de CV pour le gouvernement du Bangladesh (PDF)",
    intro: "Créez un CV formel pour le gouvernement ou les banques du Bangladesh en anglais ou en bangla. Remplissez les bons champs, gardez un format propre et téléchargez un PDF A4.",
    make: "Créer un CV gouvernemental", view: "Voir le modèle", more: "Autres formats du Bangladesh / Asie :",
    incH: "À inclure",
    items: ["Objectif de carrière", "Coordonnées personnelles (nom du père/de la mère, date de naissance, adresse)", "Tableau d'éducation : Examen, Conseil/Université, Groupe/Matière, Année, Résultat", "Expérience professionnelle (le cas échéant)", "Compétences et langues", "Références (2 personnes)", "Déclaration et signature/date", "Photo (optionnelle) et NID uniquement si l'annonce le demande"],
    sampleH: "Structure d'exemple de CV gouvernemental",
    sample: [["Objectif de carrière :", "Une courte déclaration formelle sur le poste visé."], ["Coordonnées personnelles :", "Nom, nom du père/de la mère, date de naissance, nationalité, religion, statut marital, adresse."], ["Éducation :", "SSC, HSC, Licence/Master — avec conseil/université, année et résultat."], ["Déclaration :", "« Je déclare que toutes les informations ci-dessus sont vraies et exactes… » (modifiable)."]],
    faqH: "Questions fréquentes", reqH: "Prêt à créer votre CV ?", reqB: "Choisissez le modèle gouvernemental, remplissez vos informations, téléchargez le PDF.", start: "Commencer mon CV gouvernemental",
    faq: [
      { q: "Qu'est-ce que le format de CV gouvernemental du Bangladesh ?", a: "Un format formel utilisé pour les candidatures au gouvernement, aux banques et aux ONG au Bangladesh, avec coordonnées, objectif, tableau d'éducation, expérience, compétences, références et déclaration signée/datée." },
      { q: "Puis-je faire ce CV en bangla ?", a: "Oui. QuickCV prend en charge les titres et textes en bangla et intègre les polices bengalies dans le PDF." },
      { q: "Est-ce gratuit ?", a: "Oui. Vous pouvez créer et télécharger le PDF gratuitement, sans inscription." },
      { q: "Dois-je inclure mon NID dans le CV ?", a: "Uniquement si l'annonce le demande. Le champ NID est facultatif." },
      { q: "Puis-je le télécharger en PDF ?", a: "Oui. Le créateur télécharge un PDF A4 propre au texte sélectionnable." },
    ],
  },
};

export default function GovtCvFormatBangladeshPage({ locale = "en" }: { locale?: string }) {
  const s = STRINGS[locale] ?? STRINGS.en;
  const lp = locale === "en" ? "" : `/${locale}`;
  const pageUrl = `${BASE}${lp}/govt-cv-format-bangladesh`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: s.h1, url: pageUrl, description: metadata.description },
      { "@type": "FAQPage", mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="qc-page">
      <main className="mx-auto max-w-4xl px-4 py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">{s.eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{s.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">{s.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`${lp}/builder?template=bd-govt`} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3157d5] px-5 py-3 font-semibold text-white hover:bg-[#2446b7]">
            {s.make} <ArrowRight size={18} />
          </Link>
          <Link href={`${lp}/templates/bd-govt`} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50">
            {s.view}
          </Link>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          {s.more}{" "}
          <Link href={`${lp}/templates/bd-classic`} className="font-semibold text-indigo-600 hover:text-indigo-500">BD Classic</Link> ·{" "}
          <Link href={`${lp}/templates/bd-modern`} className="font-semibold text-indigo-600 hover:text-indigo-500">BD Modern</Link> ·{" "}
          <Link href={`${lp}/templates/asia-biodata`} className="font-semibold text-indigo-600 hover:text-indigo-500">Asia Biodata</Link>
        </p>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">{s.incH}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" /> <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-12 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-2xl font-bold">{s.sampleH}</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {s.sample.map(([label, text]) => (
              <p key={label}><strong>{label}</strong> {text}</p>
            ))}
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">{s.faqH}</h2>
          <div className="mt-4 space-y-4">
            {s.faq.map((f) => (
              <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
        <div className="mt-12 rounded-[24px] bg-indigo-600 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">{s.reqH}</h2>
          <p className="mt-2 text-indigo-100">{s.reqB}</p>
          <Link href={`${lp}/builder?template=bd-govt`} className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700">
            {s.start} <ArrowRight size={18} />
          </Link>
        </div>
      </main>
    </div>
  );
}
