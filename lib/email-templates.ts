import type { UiLang } from "./i18n";

export type EmailKind = "application" | "followup" | "thankyou";
export const EMAIL_KINDS: EmailKind[] = ["application", "followup", "thankyou"];

export interface EmailStrings {
  eyebrow: string; title: string; intro: string; metaDesc: string;
  nameLabel: string; roleLabel: string; companyLabel: string; managerLabel: string;
  typeLabel: string; types: Record<EmailKind, string>;
  subjectLabel: string; bodyLabel: string; copy: string; copied: string; writeEmail: string; tipsHeading: string; tips: string[];
}

interface EmailTemplate { subject: string; body: string }

export const EMAIL_TEMPLATES: Record<UiLang, Record<EmailKind, EmailTemplate>> = {
  en: {
    application: { subject: "Application for {role} — {name}", body: "Dear {manager},\n\nI am applying for the {role} position at {company}. With experience in [your key skill] and a background in [your field], I can contribute from day one.\n\nMy CV is attached. I would welcome the chance to discuss how I can support your team.\n\nThank you for your time and consideration.\n\nBest regards,\n{name}" },
    followup: { subject: "Following up on my {role} application — {name}", body: "Dear {manager},\n\nI hope you are well. I submitted my application for the {role} position at {company} on [date], and I wanted to check whether you need any further information from me.\n\nI remain very enthusiastic about the role and would welcome the opportunity to speak with you.\n\nThank you for your time.\n\nBest regards,\n{name}" },
    thankyou: { subject: "Thank you — {role} interview", body: "Dear {manager},\n\nThank you for taking the time to speak with me today about the {role} position at {company}. I enjoyed learning more about the team and the priorities for this role.\n\nOur conversation strengthened my enthusiasm for the opportunity. Please let me know the next steps, and I am happy to provide anything else you may need.\n\nBest regards,\n{name}" },
  },
  bn: {
    application: { subject: "{role} পদে আবেদন — {name}", body: "প্রিয় {manager},\n\nআমি {company}-এ {role} পদের জন্য আবেদন করছি। [আপনার মূল দক্ষতা]-তে অভিজ্ঞতা এবং [আপনার ক্ষেত্র]-তে পটভূমি থাকায় আমি প্রথম দিন থেকেই অবদান রাখতে পারব।\n\nআমার CV সংযুক্ত আছে। আপনার দলকে কীভাবে সহায়তা করতে পারি আলোচনার সুযোগ পেলে খুশি হব।\n\nসময় ও বিবেচনার জন্য ধন্যবাদ।\n\nবিনীত,\n{name}" },
    followup: { subject: "{role} আবেদন সম্পর্কে — {name}", body: "প্রিয় {manager},\n\nআশা করি ভালো আছেন। আমি [তারিখ]-এ {company}-এ {role} পদের জন্য আবেদন জমা দিয়েছি এবং জানতে চাই আমার কাছ থেকে আর কোনো তথ্য প্রয়োজন আছে কি না।\n\nএই পদের ব্যাপারে আমি এখনো খুব আগ্রহী এবং আপনার সঙ্গে কথা বলার সুযোগ পেলে খুশি হব।\n\nসময়ের জন্য ধন্যবাদ।\n\nবিনীত,\n{name}" },
    thankyou: { subject: "ধন্যবাদ — {role} ইন্টারভিউ", body: "প্রিয় {manager},\n\nআজ {company}-এ {role} পদ সম্পর্কে কথা বলার জন্য সময় দেওয়ার জন্য ধন্যবাদ। দল ও এই পদের অগ্রাধিকার সম্পর্কে জানতে পেরে ভালো লেগেছে।\n\nআমাদের কথোপকথন এই সুযোগের প্রতি আমার উৎসাহ আরও বাড়িয়েছে। পরবর্তী ধাপ জানাবেন, আর যা প্রয়োজন দিতে প্রস্তুত আছি।\n\nবিনীত,\n{name}" },
  },
  pt: {
    application: { subject: "Candidatura para {role} — {name}", body: "Exmo. {manager},\n\nEstou a candidatar-me ao cargo de {role} na {company}. Com experiência em [a sua competência principal] e formação em [a sua área], posso contribuir desde o primeiro dia.\n\nO meu CV segue em anexo. Teria todo o gosto em discutir como posso apoiar a sua equipa.\n\nObrigado pelo seu tempo e consideração.\n\nCom os melhores cumprimentos,\n{name}" },
    followup: { subject: "Acompanhamento da candidatura a {role} — {name}", body: "Exmo. {manager},\n\nEspero que esteja bem. Submeti a minha candidatura ao cargo de {role} na {company} em [data] e gostaria de saber se precisa de mais alguma informação da minha parte.\n\nContinuo muito entusiasmado com a função e terei todo o gosto em falar consigo.\n\nObrigado pelo seu tempo.\n\nCom os melhores cumprimentos,\n{name}" },
    thankyou: { subject: "Obrigado — entrevista para {role}", body: "Exmo. {manager},\n\nObrigado por ter dedicado tempo hoje a falar comigo sobre o cargo de {role} na {company}. Gostei de conhecer melhor a equipa e as prioridades da função.\n\nA nossa conversa reforçou o meu entusiasmo pela oportunidade. Por favor, diga-me os próximos passos; terei todo o gosto em fornecer o que for necessário.\n\nCom os melhores cumprimentos,\n{name}" },
  },
  es: {
    application: { subject: "Postulación para {role} — {name}", body: "Estimado/a {manager}:\n\nMe postulo al puesto de {role} en {company}. Con experiencia en [tu habilidad principal] y formación en [tu área], puedo contribuir desde el primer día.\n\nAdjunto mi CV. Me encantaría conversar sobre cómo puedo apoyar a su equipo.\n\nGracias por su tiempo y consideración.\n\nAtentamente,\n{name}" },
    followup: { subject: "Seguimiento de mi postulación a {role} — {name}", body: "Estimado/a {manager}:\n\nEspero que se encuentre bien. Envié mi postulación al puesto de {role} en {company} el [fecha] y quería saber si necesita alguna información adicional de mi parte.\n\nSigo muy entusiasmado/a con el puesto y me encantaría conversar con usted.\n\nGracias por su tiempo.\n\nAtentamente,\n{name}" },
    thankyou: { subject: "Gracias — entrevista para {role}", body: "Estimado/a {manager}:\n\nGracias por dedicar tiempo hoy a conversar conmigo sobre el puesto de {role} en {company}. Disfruté conocer más al equipo y las prioridades del puesto.\n\nNuestra conversación reforzó mi entusiasmo por la oportunidad. Por favor, indíqueme los próximos pasos; con gusto proporcionaré lo que necesite.\n\nAtentamente,\n{name}" },
  },
  fr: {
    application: { subject: "Candidature pour le poste de {role} — {name}", body: "Madame, Monsieur,\n\nJe postule au poste de {role} chez {company}. Fort d'une expérience en [votre compétence principale] et d'une formation en [votre domaine], je peux contribuer dès le premier jour.\n\nMon CV est joint à ce message. Je serais ravi(e) de discuter de la manière dont je peux soutenir votre équipe.\n\nJe vous remercie de votre temps et de votre attention.\n\nCordialement,\n{name}" },
    followup: { subject: "Suivi de ma candidature au poste de {role} — {name}", body: "Madame, Monsieur,\n\nJ'espère que vous allez bien. J'ai déposé ma candidature pour le poste de {role} chez {company} le [date] et je souhaitais savoir si vous aviez besoin d'informations complémentaires.\n\nJe reste très motivé(e) par ce poste et je serais ravi(e) d'en discuter avec vous.\n\nJe vous remercie de votre temps.\n\nCordialement,\n{name}" },
    thankyou: { subject: "Merci — entretien pour le poste de {role}", body: "Madame, Monsieur,\n\nJe vous remercie du temps consacré aujourd'hui à notre échange concernant le poste de {role} chez {company}. J'ai apprécié découvrir l'équipe et les priorités du poste.\n\nNotre conversation a renforcé mon enthousiasme pour cette opportunité. Merci de m'indiquer les prochaines étapes ; je serai heureux(se) de fournir tout document nécessaire.\n\nCordialement,\n{name}" },
  },
};

export const EMAIL_STRINGS: Record<UiLang, EmailStrings> = {
  en: {
    eyebrow: "Free tool · No signup", title: "Job Application Email Templates — Copy & Send",
    intro: "Ready email templates for applying, following up and thanking after an interview. Fill your details, keep the subject short, and copy or open in your mail app.",
    metaDesc: "Free job application email templates: application, follow-up and thank-you emails in 5 languages with subject lines. Copy, edit and send — no signup.",
    nameLabel: "Your name", roleLabel: "Role / position", companyLabel: "Company", managerLabel: "Manager name (or Hiring Team)",
    typeLabel: "Email type", types: { application: "Application email", followup: "Follow-up email", thankyou: "Thank-you email" },
    subjectLabel: "Subject", bodyLabel: "Email body", copy: "Copy email", copied: "Copied", writeEmail: "Open in mail app",
    tipsHeading: "Email tips", tips: ["Attach your CV as PDF with a clear file name: YourName-Position-CV.pdf.", "Send Tuesday–Thursday morning when inboxes are checked most.", "One polite follow-up after 7–10 days is professional; more than two is spam."],
  },
  bn: {
    eyebrow: "ফ্রি টুল · সাইন-আপ নেই", title: "চাকরির আবেদন ইমেইল টেমপ্লেট — কপি করে পাঠান",
    intro: "আবেদন, ফলো-আপ ও ইন্টারভিউ পরবর্তী ধন্যবাদ জানানোর তৈরি ইমেইল টেমপ্লেট। তথ্য পূরণ করে, বিষয় সংক্ষিপ্ত রেখে, কপি করুন বা মেইল অ্যাপে খুলুন।",
    metaDesc: "ফ্রি চাকরির আবেদন ইমেইল টেমপ্লেট: ৫ ভাষায় আবেদন, ফলো-আপ ও ধন্যবাদ ইমেইল বিষয়সহ। কপি করে পাঠান — সাইন-আপ নেই।",
    nameLabel: "আপনার নাম", roleLabel: "পদ", companyLabel: "কোম্পানি", managerLabel: "ম্যানেজারের নাম (বা Hiring Team)",
    typeLabel: "ইমেইলের ধরণ", types: { application: "আবেদন ইমেইল", followup: "ফলো-আপ ইমেইল", thankyou: "ধন্যবাদ ইমেইল" },
    subjectLabel: "বিষয়", bodyLabel: "ইমেইলের মূল অংশ", copy: "ইমেইল কপি করুন", copied: "কপি হয়েছে", writeEmail: "মেইল অ্যাপে খুলুন",
    tipsHeading: "ইমেইল টিপস", tips: ["CV PDF হিসেবে স্পষ্ট ফাইলের নামে অ্যাটাচ করুন: YourName-Position-CV.pdf।", "মঙ্গলবার–বৃহস্পতিবার সকালে পাঠান, তখন ইনবক্স বেশি দেখা হয়।", "৭–১০ দিন পর একবার ভদ্র ফলো-আপ পেশাদার; দুইবারের বেশি স্প্যাম।"],
  },
  pt: {
    eyebrow: "Ferramenta grátis · Sem registo", title: "Modelos de Email de Candidatura — Copiar e Enviar",
    intro: "Modelos prontos de email para candidatar-se, fazer acompanhamento e agradecer após uma entrevista. Preencha, copie ou abra no seu email.",
    metaDesc: "Modelos grátis de email de candidatura: candidatura, acompanhamento e agradecimento em 5 línguas com assunto. Copiar, editar e enviar.",
    nameLabel: "O seu nome", roleLabel: "Cargo / posição", companyLabel: "Empresa", managerLabel: "Nome do gestor (ou Equipa de Recrutamento)",
    typeLabel: "Tipo de email", types: { application: "Email de candidatura", followup: "Email de acompanhamento", thankyou: "Email de agradecimento" },
    subjectLabel: "Assunto", bodyLabel: "Corpo do email", copy: "Copiar email", copied: "Copiado", writeEmail: "Abrir no email",
    tipsHeading: "Dicas de email", tips: ["Anexe o CV em PDF com nome claro: SeuNome-Cargo-CV.pdf.", "Envie de terça a quinta de manhã, quando a caixa de entrada é mais vista.", "Um acompanhamento educado após 7–10 dias é profissional; mais de dois é spam."],
  },
  es: {
    eyebrow: "Herramienta gratuita · Sin registro", title: "Plantillas de Correo de Postulación — Copiar y Enviar",
    intro: "Plantillas listas de correo para postularse, hacer seguimiento y agradecer tras una entrevista. Completa tus datos, copia o ábrelo en tu correo.",
    metaDesc: "Plantillas gratuitas de correo de postulación: postulación, seguimiento y agradecimiento en 5 idiomas con asunto. Copiar, editar y enviar.",
    nameLabel: "Tu nombre", roleLabel: "Puesto", companyLabel: "Empresa", managerLabel: "Nombre del gerente (o Equipo de Reclutamiento)",
    typeLabel: "Tipo de correo", types: { application: "Correo de postulación", followup: "Correo de seguimiento", thankyou: "Correo de agradecimiento" },
    subjectLabel: "Asunto", bodyLabel: "Cuerpo del correo", copy: "Copiar correo", copied: "Copiado", writeEmail: "Abrir en el correo",
    tipsHeading: "Consejos para el correo", tips: ["Adjunta tu CV en PDF con un nombre claro: TuNombre-Puesto-CV.pdf.", "Envía de martes a jueves por la mañana, cuando más se revisa la bandeja.", "Un seguimiento educado tras 7–10 días es profesional; más de dos es spam."],
  },
  fr: {
    eyebrow: "Outil gratuit · Sans inscription", title: "Modèles d'Email de Candidature — Copier et Envoyer",
    intro: "Des modèles d'email prêts pour postuler, relancer et remercier après un entretien. Remplissez vos informations, copiez ou ouvrez dans votre messagerie.",
    metaDesc: "Modèles gratuits d'email de candidature : candidature, relance et remerciement en 5 langues avec objet. Copier, modifier, envoyer.",
    nameLabel: "Votre nom", roleLabel: "Poste", companyLabel: "Entreprise", managerLabel: "Nom du manager (ou Équipe recrutement)",
    typeLabel: "Type d'email", types: { application: "Email de candidature", followup: "Email de relance", thankyou: "Email de remerciement" },
    subjectLabel: "Objet", bodyLabel: "Corps de l'email", copy: "Copier l'email", copied: "Copié", writeEmail: "Ouvrir dans la messagerie",
    tipsHeading: "Conseils email", tips: ["Joignez votre CV en PDF avec un nom clair : VotreNom-Poste-CV.pdf.", "Envoyez du mardi au jeudi le matin, quand la boîte mail est le plus consultée.", "Une relance polie après 7–10 jours est professionnelle ; plus de deux devient du spam."],
  },
};

export function fillEmail(text: string, f: { name: string; role: string; company: string; manager: string }): string {
  const v: Record<string, string> = {
    name: f.name.trim() || "[name]", role: f.role.trim() || "[position]", company: f.company.trim() || "[company]",
    manager: f.manager.trim() || (f.company.trim() ? "Hiring Team" : "[manager]"),
  };
  return text.replace(/\{(name|role|company|manager)\}/g, (_, k: string) => v[k]);
}
