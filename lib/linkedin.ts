import type { UiLang } from "./i18n";

export interface LinkedinFields { name: string; role: string; company: string; skills: string; highlights: string }

export interface LinkedinStrings {
  eyebrow: string; title: string; intro: string; metaDesc: string;
  nameLabel: string; roleLabel: string; companyLabel: string; skillsLabel: string; skillsHint: string;
  highlightsLabel: string; highlightsHint: string; aboutLabel: string; headlineLabel: string;
  generateAi: string; generating: string; copy: string; copied: string; aiNote: string; tipsHeading: string; tips: string[];
}

export const LINKEDIN_STRINGS: Record<UiLang, LinkedinStrings> = {
  en: {
    eyebrow: "Free tool · No signup", title: "LinkedIn Summary Generator — About & Headline",
    intro: "Create a LinkedIn headline and About section from your role and skills. Edit the draft, use AI to polish it, then copy it into LinkedIn.",
    metaDesc: "Free LinkedIn summary generator: headline and About section from your role, skills and experience. AI polish, instant copy, no signup.",
    nameLabel: "Your name", roleLabel: "Current/target role", companyLabel: "Company (optional)", skillsLabel: "Key skills (comma separated)", skillsHint: "e.g. Excel, Customer Service, Sales",
    highlightsLabel: "Experience highlights", highlightsHint: "One or two lines: what you did and any result you can prove",
    aboutLabel: "About section", headlineLabel: "Headline", generateAi: "Improve with AI", generating: "Writing…", copy: "Copy", copied: "Copied", aiNote: "AI rewrites only the facts you give — placeholders stay yours to fill.",
    tipsHeading: "LinkedIn tips", tips: ["Put your role and strongest skill in the first headline line — recruiters scan it in seconds.", "Open your About with what you do now and who you help, then one proof point.", "Add your location and open-to-work preferences in LinkedIn settings after pasting."],
  },
  bn: {
    eyebrow: "ফ্রি টুল · সাইন-আপ নেই", title: "LinkedIn সামারি জেনারেটর — About ও হেডলাইন",
    intro: "আপনার পদ ও দক্ষতা থেকে LinkedIn হেডলাইন ও About সেকশন তৈরি করুন। খসড়া এডিট করুন, AI দিয়ে পলিশ করুন, তারপর LinkedIn-এ কপি করুন।",
    metaDesc: "ফ্রি LinkedIn সামারি জেনারেটর: আপনার পদ, দক্ষতা ও অভিজ্ঞতা থেকে হেডলাইন ও About। AI পলিশ, সাথে সাথে কপি, সাইন-আপ নেই।",
    nameLabel: "আপনার নাম", roleLabel: "বর্তমান/লক্ষ্য পদ", companyLabel: "কোম্পানি (ঐচ্ছিক)", skillsLabel: "মূল দক্ষতা (কমা দিয়ে আলাদা)", skillsHint: "যেমন Excel, Customer Service, Sales",
    highlightsLabel: "অভিজ্ঞতার মূল পয়েন্ট", highlightsHint: "এক-দুই লাইন: কী করেছেন এবং প্রমাণযোগ্য ফলাফল",
    aboutLabel: "About সেকশন", headlineLabel: "হেডলাইন", generateAi: "AI দিয়ে উন্নত করুন", generating: "লিখছি…", copy: "কপি", copied: "কপি হয়েছে", aiNote: "AI শুধু আপনার দেওয়া তথ্য নতুন করে সাজায় — প্লেসহোল্ডার আপনারই পূরণ করতে হবে।",
    tipsHeading: "LinkedIn টিপস", tips: ["হেডলাইনের প্রথম লাইনে পদ ও সবচেয়ে শক্তিশালী দক্ষতা রাখুন — রিক্রুটার মুহূর্তে স্ক্যান করে।", "About এখন কী করেন ও কাকে সাহায্য করেন দিয়ে শুরু করুন, তারপর একটি প্রমাণ।", "পেস্টের পর LinkedIn সেটিংসে লোকেশন ও open-to-work পছন্দ যোগ করুন।"],
  },
  pt: {
    eyebrow: "Ferramenta grátis · Sem registo", title: "Gerador de Resumo do LinkedIn — Sobre e Título",
    intro: "Crie o título e a secção Sobre do LinkedIn a partir do seu cargo e competências. Edite, melhore com IA e copie para o LinkedIn.",
    metaDesc: "Gerador grátis de resumo do LinkedIn: título e secção Sobre a partir do cargo, competências e experiência. Melhoria com IA, cópia imediata.",
    nameLabel: "O seu nome", roleLabel: "Cargo atual/desejado", companyLabel: "Empresa (opcional)", skillsLabel: "Competências-chave (separadas por vírgula)", skillsHint: "Ex.: Excel, Atendimento, Vendas",
    highlightsLabel: "Destaques da experiência", highlightsHint: "Uma ou duas linhas: o que fez e um resultado comprovável",
    aboutLabel: "Secção Sobre", headlineLabel: "Título", generateAi: "Melhorar com IA", generating: "A escrever…", copy: "Copiar", copied: "Copiado", aiNote: "A IA reescreve apenas os factos fornecidos — preencha os espaços.",
    tipsHeading: "Dicas de LinkedIn", tips: ["Coloque cargo e melhor competência na primeira linha do título.", "Abra o Sobre com o que faz hoje e quem ajuda, depois uma prova.", "Depois de colar, adicione localização e preferências em definições."],
  },
  es: {
    eyebrow: "Herramienta gratuita · Sin registro", title: "Generador de Resumen de LinkedIn — Acerca de y Titular",
    intro: "Crea el titular y la sección Acerca de de LinkedIn desde tu puesto y habilidades. Edita el borrador, mejóralo con IA y cópialo en LinkedIn.",
    metaDesc: "Generador gratuito de resumen de LinkedIn: titular y sección Acerca de desde tu puesto, habilidades y experiencia. Mejora con IA, copia al instante.",
    nameLabel: "Tu nombre", roleLabel: "Puesto actual/objetivo", companyLabel: "Empresa (opcional)", skillsLabel: "Habilidades clave (separadas por coma)", skillsHint: "Ej.: Excel, Atención al cliente, Ventas",
    highlightsLabel: "Aspectos destacados", highlightsHint: "Una o dos líneas: qué hiciste y un resultado demostrable",
    aboutLabel: "Sección Acerca de", headlineLabel: "Titular", generateAi: "Mejorar con IA", generating: "Escribiendo…", copy: "Copiar", copied: "Copiado", aiNote: "La IA reescribe solo los datos que das: tú completas los marcadores.",
    tipsHeading: "Consejos para LinkedIn", tips: ["Pon tu puesto y tu mejor habilidad en la primera línea del titular.", "Abre Acerca de con lo que haces hoy y a quién ayudas, luego una prueba.", "Tras pegar, añade ubicación y preferencias en los ajustes."],
  },
  fr: {
    eyebrow: "Outil gratuit · Sans inscription", title: "Générateur de Résumé LinkedIn — À propos et Titre",
    intro: "Créez votre titre et votre section À propos LinkedIn à partir de votre poste et de vos compétences. Modifiez le brouillon, améliorez-le par IA, puis copiez-le dans LinkedIn.",
    metaDesc: "Générateur gratuit de résumé LinkedIn : titre et section À propos à partir de votre poste, compétences et expérience. Amélioration IA, copie immédiate.",
    nameLabel: "Votre nom", roleLabel: "Poste actuel/visé", companyLabel: "Entreprise (optionnel)", skillsLabel: "Compétences clés (séparées par des virgules)", skillsHint: "Ex. : Excel, Service client, Ventes",
    highlightsLabel: "Points forts d'expérience", highlightsHint: "Une ou deux lignes : ce que vous avez fait et un résultat démontrable",
    aboutLabel: "Section À propos", headlineLabel: "Titre", generateAi: "Améliorer avec l'IA", generating: "Rédaction…", copy: "Copier", copied: "Copié", aiNote: "L'IA réécrit uniquement les faits fournis — à vous de remplir les espaces.",
    tipsHeading: "Conseils LinkedIn", tips: ["Mettez votre poste et votre meilleure compétence dès la première ligne du titre.", "Ouvrez À propos par ce que vous faites aujourd'hui et qui vous aidez, puis une preuve.", "Après le collage, ajoutez lieu et préférences dans les paramètres."],
  },
};

export function linkedinSkills(f: LinkedinFields): string[] {
  return f.skills.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 8);
}

export function linkedinHeadline(f: LinkedinFields): string {
  const role = f.role.trim() || "Professional";
  const skills = linkedinSkills(f).slice(0, 2).join(" · ");
  const at = f.company.trim() ? ` at ${f.company.trim()}` : "";
  return [role + at, skills].filter(Boolean).join(" | ");
}

const ABOUT: Record<UiLang, (f: LinkedinFields, skills: string[]) => string> = {
  en: (f, s) => `Hi, I'm ${f.name.trim() || "[your name]"} — a ${f.role.trim() || "[your role]"}${f.company.trim() ? ` at ${f.company.trim()}` : ""}. ${s.length ? `I specialise in ${s.join(", ")}.` : ""} ${f.highlights.trim()}`.trim(),
  bn: (f, s) => `হ্যালো, আমি ${f.name.trim() || "[আপনার নাম]"} — ${f.company.trim() ? `${f.company.trim()}-এ ` : ""}${f.role.trim() || "[আপনার পদ]"}। ${s.length ? `আমার বিশেষত্ব ${s.join(", ")}।` : ""} ${f.highlights.trim()}`.trim(),
  pt: (f, s) => `Olá, sou ${f.name.trim() || "[o seu nome]"} — ${f.role.trim() || "[o seu cargo]"}${f.company.trim() ? ` na ${f.company.trim()}` : ""}. ${s.length ? `Especializo-me em ${s.join(", ")}.` : ""} ${f.highlights.trim()}`.trim(),
  es: (f, s) => `Hola, soy ${f.name.trim() || "[tu nombre]"} — ${f.role.trim() || "[tu puesto]"}${f.company.trim() ? ` en ${f.company.trim()}` : ""}. ${s.length ? `Me especializo en ${s.join(", ")}.` : ""} ${f.highlights.trim()}`.trim(),
  fr: (f, s) => `Bonjour, je suis ${f.name.trim() || "[votre nom]"} — ${f.role.trim() || "[votre poste]"}${f.company.trim() ? ` chez ${f.company.trim()}` : ""}. ${s.length ? `Je suis spécialisé(e) en ${s.join(", ")}.` : ""} ${f.highlights.trim()}`.trim(),
};

export function linkedinAbout(f: LinkedinFields, lang: UiLang): string {
  return ABOUT[lang](f, linkedinSkills(f));
}
