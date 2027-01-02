import type { UiLang } from "./i18n";
import type { CoverLetterData } from "./cover-letter";

export type LetterKind = "resignation" | "reference";
export const LETTER_KINDS: LetterKind[] = ["resignation", "reference"];

export interface LetterFields {
  name: string; candidate: string; recipient: string; company: string; role: string;
  contact: string; address: string; date: string;
}

interface LetterTemplateText { id: string; label: string; hint: string; greeting: string; body: string; closing: string }

export const LETTER_TEMPLATES: Record<LetterKind, Record<UiLang, LetterTemplateText[]>> = {
  resignation: {
    en: [
      { id: "standard", label: "Standard formal", hint: "Notice period + handover", greeting: "Dear {recipient},", closing: "Sincerely,", body: "I am writing to resign from my position as {role} at {company}. My last working day will be [notice date, e.g. two weeks from today].\n\nThank you for the opportunities for professional and personal development you have provided me. I have enjoyed working with the team and I am grateful for the support I received.\n\nI will ensure a smooth handover of my responsibilities and will do my best to complete pending work before my last day. Please let me know how you would like me to prioritise tasks during my notice period." },
      { id: "short", label: "Short & simple", hint: "One short paragraph", greeting: "Dear {recipient},", closing: "Kind regards,", body: "Please accept this letter as formal notice of resignation from my position as {role} at {company}, effective [last working day].\n\nThank you for the opportunities you have given me. I wish {company} continued success." },
    ],
    bn: [
      { id: "standard", label: "সাধারণ আনুষ্ঠানিক", hint: "নোটিশ ও হস্তান্তরসহ", greeting: "প্রিয় {recipient},", closing: "বিনীত,", body: "আমি {company}-এ {role} পদ থেকে পদত্যাগের আবেদন করছি। আমার শেষ কর্মদিবস হবে [নোটিশের তারিখ, যেমন আজ থেকে দুই সপ্তাহ]।\n\nআমাকে পেশাগত ও ব্যক্তিগত উন্নয়নের সুযোগ দেওয়ার জন্য আপনাকে ধন্যবাদ। দলের সঙ্গে কাজ করতে পেরে আমি আনন্দিত এবং পাওয়া সহায়তার জন্য কৃতজ্ঞ।\n\nআমার দায়িত্ব সঠিকভাবে হস্তান্তর নিশ্চিত করব এবং শেষ দিনের আগে চলমান কাজ শেষ করার সর্বোচ্চ চেষ্টা করব। নোটিশ পিরিয়ডে কোন কাজগুলো অগ্রাধিকার দেব, জানাবেন।" },
      { id: "short", label: "সংক্ষিপ্ত ও সহজ", hint: "একটি ছোট অনুচ্ছেদ", greeting: "প্রিয় {recipient},", closing: "শুভেচ্ছাসহ,", body: "অনুগ্রহ করে {company}-এ {role} পদ থেকে আমার পদত্যাগের আনুষ্ঠানিক আবেদন হিসেবে এই চিঠিটি গ্রহণ করুন, কার্যকর হবে [শেষ কর্মদিবস] থেকে।\n\nআমাকে দেওয়া সুযোগের জন্য ধন্যবাদ। {company}-এর উত্তরোত্তর সাফল্য কামনা করি।" },
    ],
    pt: [
      { id: "standard", label: "Formal padrão", hint: "Aviso prévio + passagem de funções", greeting: "Exmo. {recipient},", closing: "Com os melhores cumprimentos,", body: "Venho por este meio apresentar a minha demissão do cargo de {role} na {company}. O meu último dia de trabalho será [data do aviso, por exemplo daqui a duas semanas].\n\nObrigado pelas oportunidades de desenvolvimento profissional e pessoal que me proporcionaram. Foi um prazer trabalhar com a equipa e sou grato pelo apoio recebido.\n\nAssegurarei uma passagem de funções tranquila e farei o meu melhor para concluir o trabalho pendente antes do último dia. Por favor, diga-me como devo priorizar as tarefas durante o período de aviso." },
      { id: "short", label: "Curta e simples", hint: "Um parágrafo curto", greeting: "Exmo. {recipient},", closing: "Com os melhores cumprimentos,", body: "Aceite esta carta como aviso formal de demissão do cargo de {role} na {company}, com efeitos a partir de [último dia de trabalho].\n\nObrigado pelas oportunidades que me deram. Desejo à {company} contínuos sucessos." },
    ],
    es: [
      { id: "standard", label: "Formal estándar", hint: "Preaviso + entrega de funciones", greeting: "Estimado/a {recipient}:", closing: "Atentamente,", body: "Por la presente les comunico mi renuncia al puesto de {role} en {company}. Mi último día laboral será [fecha de preaviso, por ejemplo dentro de dos semanas].\n\nGracias por las oportunidades de desarrollo profesional y personal que me han brindado. Ha sido un placer trabajar con el equipo y agradezco el apoyo recibido.\n\nGarantizaré una entrega ordenada de mis responsabilidades y haré todo lo posible para completar el trabajo pendiente antes de mi último día. Por favor, indíqueme cómo priorizar las tareas durante el período de preaviso." },
      { id: "short", label: "Corta y sencilla", hint: "Un párrafo breve", greeting: "Estimado/a {recipient}:", closing: "Un cordial saludo,", body: "Acepten esta carta como notificación formal de renuncia a mi puesto de {role} en {company}, con efecto desde [último día laboral].\n\nGracias por las oportunidades que me han dado. Deseo a {company} el mayor de los éxitos." },
    ],
    fr: [
      { id: "standard", label: "Formelle standard", hint: "Préavis + passation de fonctions", greeting: "Madame, Monsieur,", closing: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", body: "Je vous informe de ma démission du poste de {role} au sein de {company}. Mon dernier jour de travail sera le [date de préavis, par exemple dans deux semaines].\n\nJe vous remercie pour les opportunités de développement professionnel et personnel que vous m'avez offertes. J'ai pris plaisir à travailler avec l'équipe et je suis reconnaissant pour le soutien reçu.\n\nJe veillerai à une passation de fonctions fluide et ferai de mon mieux pour achever le travail en cours avant mon départ. Merci de m'indiquer les priorités pendant mon préavis." },
      { id: "short", label: "Courte et simple", hint: "Un court paragraphe", greeting: "Madame, Monsieur,", closing: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", body: "Veuillez accepter cette lettre comme notification formelle de démission du poste de {role} au sein de {company}, effective le [dernier jour de travail].\n\nJe vous remercie pour les opportunités qui m'ont été offertes et je souhaite à {company} une pleine réussite." },
    ],
  },
  reference: {
    en: [
      { id: "recommendation", label: "Recommendation letter", hint: "You recommend someone", greeting: "Dear {recipient},", closing: "Sincerely,", body: "I am pleased to recommend {candidate} for the {role} position. I worked with {candidate} at {company}, where {candidate} consistently delivered high-quality work and showed strong professional integrity.\n\n{candidate} is reliable, skilled and a positive influence on any team. I am confident {candidate} will make a strong contribution, and I recommend {candidate} without reservation.\n\nPlease feel free to contact me if you would like further information." },
      { id: "request", label: "Request a reference", hint: "You ask someone to be your referee", greeting: "Dear {recipient},", closing: "Kind regards,", body: "I hope you are well. I am applying for the {role} position at {company}, and I would be grateful if you would be willing to act as one of my referees.\n\nYou know my work well, and I believe your reference would make a real difference. I am happy to send you my CV and the job description so it is easy to write.\n\nThank you very much for considering this request." },
    ],
    bn: [
      { id: "recommendation", label: "সুপারিশপত্র", hint: "আপনি কারো জন্য সুপারিশ করছেন", greeting: "প্রিয় {recipient},", closing: "বিনীত,", body: "আমি {role} পদের জন্য {candidate}-কে সুপারিশ করতে পেরে আনন্দিত। আমি {company}-এ {candidate}-এর সঙ্গে কাজ করেছি, যেখানে {candidate} ধারাবাহিকভাবে উচ্চমানের কাজ করেছেন এবং পেশাদার সততা দেখিয়েছেন।\n\n{candidate} নির্ভরযোগ্য, দক্ষ এবং যেকোনো দলের জন্য ইতিবাচক প্রভাব। আমি আত্মবিশ্বাসী {candidate} শক্তিশালী অবদান রাখবেন, এবং আমি দ্বিধাহীনভাবে {candidate}-কে সুপারিশ করছি।\n\nআরো তথ্য প্রয়োজন হলে আমার সঙ্গে যোগাযোগ করুন।" },
      { id: "request", label: "রেফারেন্সের আবেদন", hint: "কাউকে আপনার রেফারি হতে বলছেন", greeting: "প্রিয় {recipient},", closing: "শুভেচ্ছাসহ,", body: "আশা করি ভালো আছেন। আমি {company}-এ {role} পদের জন্য আবেদন করছি, এবং আপনি আমার একজন রেফারি হতে সম্মত হবেন কি না জানতে চাইছি।\n\nআপনি আমার কাজ ভালোভাবে জানেন, এবং আপনার রেফারেন্স সত্যিই পার্থক্য গড়বে। সহজে লেখার জন্য আমি আমার CV ও চাকরির বিবরণ পাঠাতে পারি।\n\nএই অনুরোধ বিবেচনা করার জন্য অনেক ধন্যবাদ।" },
    ],
    pt: [
      { id: "recommendation", label: "Carta de recomendação", hint: "Está a recomendar alguém", greeting: "Exmo. {recipient},", closing: "Com os melhores cumprimentos,", body: "É com prazer que recomendo {candidate} para o cargo de {role}. Trabalhei com {candidate} na {company}, onde {candidate} entregou consistentemente trabalho de alta qualidade e mostrou forte integridade profissional.\n\n{candidate} é fiável, competente e uma influência positiva em qualquer equipa. Estou confiante de que {candidate} dará um contributo forte e recomendo {candidate} sem reservas.\n\nFique à vontade para me contactar se precisar de mais informações." },
      { id: "request", label: "Pedir uma referência", hint: "Pede a alguém para ser a sua referência", greeting: "Exmo. {recipient},", closing: "Com os melhores cumprimentos,", body: "Espero que esteja bem. Estou a candidatar-me ao cargo de {role} na {company} e ficaria grato se aceitasse ser uma das minhas referências.\n\nConhece bem o meu trabalho e acredito que a sua referência fará uma verdadeira diferença. Posso enviar-lhe o meu CV e a descrição do cargo para facilitar.\n\nMuito obrigado por considerar este pedido." },
    ],
    es: [
      { id: "recommendation", label: "Carta de recomendación", hint: "Está recomendando a alguien", greeting: "Estimado/a {recipient}:", closing: "Atentamente,", body: "Me complace recomendar a {candidate} para el puesto de {role}. Trabajé con {candidate} en {company}, donde {candidate} entregó un trabajo de alta calidad de forma constante y demostró una gran integridad profesional.\n\n{candidate} es fiable, competente y una influencia positiva en cualquier equipo. Estoy seguro de que {candidate} hará una gran contribución y recomiendo a {candidate} sin reservas.\n\nNo dude en contactarme si necesita más información." },
      { id: "request", label: "Solicitar una referencia", hint: "Pide a alguien que sea tu referencia", greeting: "Estimado/a {recipient}:", closing: "Un cordial saludo,", body: "Espero que se encuentre bien. Estoy postulándome al puesto de {role} en {company} y le agradecería que aceptara ser una de mis referencias.\n\nUsted conoce bien mi trabajo y creo que su referencia marcará una verdadera diferencia. Puedo enviarle mi CV y la descripción del puesto para facilitarle la tarea.\n\nMuchas gracias por considerar esta solicitud." },
    ],
    fr: [
      { id: "recommendation", label: "Lettre de recommandation", hint: "Vous recommandez quelqu'un", greeting: "Madame, Monsieur,", closing: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", body: "J'ai le plaisir de recommander {candidate} pour le poste de {role}. J'ai travaillé avec {candidate} chez {company}, où {candidate} a fourni un travail de haute qualité de manière constante et fait preuve d'une grande intégrité professionnelle.\n\n{candidate} est fiable, compétent(e) et une influence positive dans toute équipe. Je suis convaincu(e) que {candidate} apportera une contribution précieuse et je recommande {candidate} sans réserve.\n\nN'hésitez pas à me contacter si vous souhaitez de plus amples informations." },
      { id: "request", label: "Demander une référence", hint: "Vous demandez à quelqu'un d'être votre référent", greeting: "Madame, Monsieur,", closing: "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.", body: "J'espère que vous allez bien. Je postule au poste de {role} chez {company} et je serais reconnaissant(e) si vous acceptiez d'être l'un(e) de mes référents.\n\nVous connaissez bien mon travail et je suis convaincu(e) que votre recommandation fera une réelle différence. Je peux vous envoyer mon CV et la description du poste pour faciliter la rédaction.\n\nMerci beaucoup d'envisager cette demande." },
    ],
  },
};

interface KindStrings {
  nav: string; title: string; intro: string; metaDesc: string;
  nameLabel: string; roleLabel: string; roleHint: string;
  tipsHeading: string; tips: string[]; stepsHeading: string; steps: string[];
}
interface CommonStrings {
  candidateLabel: string; recipientLabel: string; companyLabel: string; contactLabel: string;
  addressLabel: string; dateLabel: string; templateLabel: string; greetingLabel: string;
  bodyLabel: string; closingLabel: string;
}

export const LETTER_STRINGS: Record<UiLang, { common: CommonStrings; resignation: KindStrings; reference: KindStrings }> = {
  en: {
    common: { candidateLabel: "Candidate full name", recipientLabel: "Recipient name (manager / hiring manager)", companyLabel: "Company", contactLabel: "Your contact (email · phone)", addressLabel: "Company address (optional)", dateLabel: "Date", templateLabel: "Template", greetingLabel: "Greeting", bodyLabel: "Letter body", closingLabel: "Closing" },
    resignation: {
      nav: "Resignation Letter", title: "Resignation Letter Maker — Free, Ready to Download",
      intro: "Write a polite, formal resignation letter in minutes. Pick a template, add your role and last day, then download a clean PDF or Word file.",
      metaDesc: "Free resignation letter maker: formal and short resignation letter templates, notice period and handover wording, instant PDF/Word download — no signup.",
      nameLabel: "Your full name", roleLabel: "Your job title", roleHint: "e.g. Sales Executive",
      tipsHeading: "Resignation letter tips", tips: ["State your last working day clearly and follow your contract notice period.", "Thank your employer and keep the tone grateful and professional — you may need them as a reference.", "Offer a smooth handover and finish pending work before you leave."],
      stepsHeading: "How to use this maker", steps: ["Choose the standard or short template.", "Fill your name, role, company and last working day.", "Edit the greeting, body and closing, then download PDF or Word."],
    },
    reference: {
      nav: "Reference Letter", title: "Reference Letter Maker — Free Recommendation Letter",
      intro: "Write a recommendation letter for someone, or politely request a reference from a former manager. Two templates, instant PDF/Word download.",
      metaDesc: "Free reference letter maker: recommendation letter and reference request templates in English and Bangla, ready to edit and download as PDF — no signup.",
      nameLabel: "Your full name (referee / applicant)", roleLabel: "Role the letter is about", roleHint: "e.g. Accounts Officer (for recommendation) or target role (for request)",
      tipsHeading: "Reference letter tips", tips: ["Be specific: mention real work quality, reliability and results instead of generic praise.", "Keep it to one page and sign with your full name and contact details.", "When requesting a reference, send your CV and the job description to make it easy."],
      stepsHeading: "How to use this maker", steps: ["Choose recommendation or reference request.", "Fill candidate, role and company details.", "Edit the text, then download PDF or Word to share."],
    },
  },
  bn: {
    common: { candidateLabel: "পদপ্রার্থীর পুরো নাম", recipientLabel: "প্রাপকের নাম (ম্যানেজার / নিয়োগকর্তা)", companyLabel: "কোম্পানি", contactLabel: "আপনার যোগাযোগ (ইমেইল · ফোন)", addressLabel: "কোম্পানির ঠিকানা (ঐচ্ছিক)", dateLabel: "তারিখ", templateLabel: "টেমপ্লেট", greetingLabel: "সম্বোধন", bodyLabel: "চিঠির মূল অংশ", closingLabel: "শেষের সম্ভাষণ" },
    resignation: {
      nav: "পদত্যাগ পত্র", title: "পদত্যাগ পত্র তৈরি করুন — ফ্রি, PDF ডাউনলোড",
      intro: "মিনিটের মধ্যে ভদ্র ও আনুষ্ঠানিক পদত্যাগ পত্র লিখুন। টেমপ্লেট বেছে নিন, পদ ও শেষ কর্মদিবস যোগ করুন, পরিষ্কার PDF বা Word ডাউনলোড করুন।",
      metaDesc: "ফ্রি পদত্যাগ পত্র মেকার: আনুষ্ঠানিক ও সংক্ষিপ্ত টেমপ্লেট, নোটিশ পিরিয়ড ও হস্তান্তরের ভাষা, সাথে সাথে PDF/Word ডাউনলোড — সাইন-আপ নেই।",
      nameLabel: "আপনার পুরো নাম", roleLabel: "আপনার পদের নাম", roleHint: "যেমন Sales Executive",
      tipsHeading: "পদত্যাগ পত্রের টিপস", tips: ["শেষ কর্মদিবস স্পষ্ট লিখুন এবং চুক্তির নোটিশ পিরিয়ড মানুন।", "নিয়োগকর্তাকে ধন্যবাদ জানান ও সুর ভদ্র রাখুন — ভবিষ্যতে রেফারেন্স লাগতে পারে।", "সঠিক হস্তান্তরের প্রস্তাব দিন ও যাওয়ার আগে চলমান কাজ শেষ করুন।"],
      stepsHeading: "কীভাবে ব্যবহার করবেন", steps: ["সাধারণ বা সংক্ষিপ্ত টেমপ্লেট বেছে নিন।", "নাম, পদ, কোম্পানি ও শেষ কর্মদিবস পূরণ করুন।", "সম্বোধন, মূল অংশ ও শেষ সম্ভাষণ এডিট করে PDF বা Word ডাউনলোড করুন।"],
    },
    reference: {
      nav: "সুপারিশ পত্র", title: "সুপারিশ পত্র মেকার — ফ্রি রেকমেন্ডেশন লেটার",
      intro: "কারো জন্য সুপারিশ পত্র লিখুন, অথবা প্রাক্তন ম্যানেজারের কাছে ভদ্রভাবে রেফারেন্স চান। দুটি টেমপ্লেট, সাথে সাথে PDF/Word ডাউনলোড।",
      metaDesc: "ফ্রি সুপারিশ পত্র মেকার: ইংরেজি ও বাংলায় সুপারিশপত্র ও রেফারেন্স আবেদনের টেমপ্লেট, এডিট করে PDF ডাউনলোড — সাইন-আপ নেই।",
      nameLabel: "আপনার পুরো নাম (সুপারিশকারী / আবেদনকারী)", roleLabel: "চিঠি যার সম্পর্কে", roleHint: "যেমন Accounts Officer (সুপারিশের জন্য) বা লক্ষ্য পদ (আবেদনের জন্য)",
      tipsHeading: "সুপারিশ পত্রের টিপস", tips: ["নির্দিষ্ট করে লিখুন: সাধারণ প্রশংসার বদলে আসল কাজের মান, নির্ভরযোগ্যতা ও ফলাফল উল্লেখ করুন।", "এক পৃষ্ঠায় রাখুন এবং পুরো নাম ও যোগাযোগের তথ্য দিয়ে স্বাক্ষর করুন।", "রেফারেন্স চাইলে আপনার CV ও চাকরির বিবরণ পাঠান, যাতে সহজ হয়।"],
      stepsHeading: "কীভাবে ব্যবহার করবেন", steps: ["সুপারিশ বা রেফারেন্স আবেদন বেছে নিন।", "পদপ্রার্থী, পদ ও কোম্পানির তথ্য পূরণ করুন।", "লেখা এডিট করে PDF বা Word ডাউনলোড করুন।"],
    },
  },
  pt: {
    common: { candidateLabel: "Nome completo do candidato", recipientLabel: "Nome do destinatário (gestor / recrutador)", companyLabel: "Empresa", contactLabel: "O seu contacto (email · telefone)", addressLabel: "Morada da empresa (opcional)", dateLabel: "Data", templateLabel: "Modelo", greetingLabel: "Saudação", bodyLabel: "Corpo da carta", closingLabel: "Fecho" },
    resignation: {
      nav: "Carta de Demissão", title: "Criador de Carta de Demissão — Grátis, PDF Imediato",
      intro: "Escreva uma carta de demissão educada e formal em minutos. Escolha um modelo, adicione o cargo e o último dia, e descarregue um PDF limpo.",
      metaDesc: "Criador grátis de carta de demissão: modelos formais e curtos, aviso prévio e passagem de funções, PDF/Word imediato — sem registo.",
      nameLabel: "O seu nome completo", roleLabel: "O seu cargo", roleHint: "Ex.: Executivo de Vendas",
      tipsHeading: "Dicas para a carta de demissão", tips: ["Indique claramente o último dia de trabalho e respeite o aviso prévio do contrato.", "Agradeça ao empregador e mantenha um tom grato e profissional.", "Ofereça uma passagem de funções tranquila e conclua o trabalho pendente."],
      stepsHeading: "Como usar", steps: ["Escolha o modelo padrão ou curto.", "Preencha nome, cargo, empresa e último dia.", "Edite o texto e descarregue em PDF ou Word."],
    },
    reference: {
      nav: "Carta de Referência", title: "Criador de Carta de Referência — Recomendação Grátis",
      intro: "Escreva uma carta de recomendação para alguém ou peça uma referência a um antigo gestor. Dois modelos, PDF/Word imediato.",
      metaDesc: "Criador grátis de carta de referência: modelos de recomendação e de pedido de referência, prontos a editar e descarregar em PDF.",
      nameLabel: "O seu nome completo (recomendante / candidato)", roleLabel: "Cargo a que a carta se refere", roleHint: "Ex.: Contabilista (recomendação) ou cargo pretendido (pedido)",
      tipsHeading: "Dicas para a carta de referência", tips: ["Seja específico: qualidade do trabalho, fiabilidade e resultados reais.", "Mantenha uma página e assine com nome completo e contacto.", "Ao pedir uma referência, envie o CV e a descrição do cargo."],
      stepsHeading: "Como usar", steps: ["Escolha recomendação ou pedido de referência.", "Preencha candidato, cargo e empresa.", "Edite o texto e descarregue em PDF ou Word."],
    },
  },
  es: {
    common: { candidateLabel: "Nombre completo del candidato", recipientLabel: "Nombre del destinatario (gerente / reclutador)", companyLabel: "Empresa", contactLabel: "Tu contacto (correo · teléfono)", addressLabel: "Dirección de la empresa (opcional)", dateLabel: "Fecha", templateLabel: "Plantilla", greetingLabel: "Saludo", bodyLabel: "Cuerpo de la carta", closingLabel: "Cierre" },
    resignation: {
      nav: "Carta de Renuncia", title: "Creador de Carta de Renuncia — Gratis, PDF al Instante",
      intro: "Escribe una carta de renuncia educada y formal en minutos. Elige una plantilla, añade tu puesto y último día, y descarga un PDF limpio.",
      metaDesc: "Creador gratis de carta de renuncia: plantillas formales y cortas, preaviso y entrega de funciones, PDF/Word al instante — sin registro.",
      nameLabel: "Tu nombre completo", roleLabel: "Tu puesto", roleHint: "Ej.: Ejecutivo de Ventas",
      tipsHeading: "Consejos para la carta de renuncia", tips: ["Indica claramente tu último día laboral y respeta el preaviso del contrato.", "Agradece a tu empleador y mantén un tono agradecido y profesional.", "Ofrece una entrega ordenada y completa el trabajo pendiente."],
      stepsHeading: "Cómo usarlo", steps: ["Elige la plantilla estándar o corta.", "Completa nombre, puesto, empresa y último día.", "Edita el texto y descarga en PDF o Word."],
    },
    reference: {
      nav: "Carta de Referencia", title: "Creador de Carta de Referencia — Recomendación Gratis",
      intro: "Escribe una carta de recomendación para alguien o solicita una referencia a un antiguo gerente. Dos plantillas, PDF/Word al instante.",
      metaDesc: "Creador gratis de carta de referencia: plantillas de recomendación y de solicitud de referencia, listas para editar y descargar en PDF.",
      nameLabel: "Tu nombre completo (recomendador / solicitante)", roleLabel: "Puesto al que se refiere la carta", roleHint: "Ej.: Contable (recomendación) o puesto objetivo (solicitud)",
      tipsHeading: "Consejos para la carta de referencia", tips: ["Sé específico: calidad del trabajo, fiabilidad y resultados reales.", "Mantén una página y firma con nombre completo y contacto.", "Al solicitar una referencia, envía tu CV y la descripción del puesto."],
      stepsHeading: "Cómo usarlo", steps: ["Elige recomendación o solicitud de referencia.", "Completa candidato, puesto y empresa.", "Edita el texto y descarga en PDF o Word."],
    },
  },
  fr: {
    common: { candidateLabel: "Nom complet du candidat", recipientLabel: "Nom du destinataire (manager / recruteur)", companyLabel: "Entreprise", contactLabel: "Vos coordonnées (e-mail · téléphone)", addressLabel: "Adresse de l'entreprise (optionnel)", dateLabel: "Date", templateLabel: "Modèle", greetingLabel: "Formule d'appel", bodyLabel: "Corps de la lettre", closingLabel: "Formule de politesse" },
    resignation: {
      nav: "Lettre de Démission", title: "Créateur de Lettre de Démission — Gratuit, PDF Immédiat",
      intro: "Rédigez une lettre de démission polie et formelle en quelques minutes. Choisissez un modèle, ajoutez votre poste et votre dernier jour, puis téléchargez un PDF propre.",
      metaDesc: "Créateur gratuit de lettre de démission : modèles formels et courts, préavis et passation de fonctions, PDF/Word immédiat — sans inscription.",
      nameLabel: "Votre nom complet", roleLabel: "Votre poste", roleHint: "Ex. : Commercial",
      tipsHeading: "Conseils pour la lettre de démission", tips: ["Indiquez clairement votre dernier jour de travail et respectez le préavis contractuel.", "Remerciez votre employeur et gardez un ton reconnaissant et professionnel.", "Proposez une passation fluide et terminez le travail en cours."],
      stepsHeading: "Comment l'utiliser", steps: ["Choisissez le modèle standard ou court.", "Remplissez nom, poste, entreprise et dernier jour.", "Modifiez le texte puis téléchargez en PDF ou Word."],
    },
    reference: {
      nav: "Lettre de Recommandation", title: "Créateur de Lettre de Recommandation — Gratuit",
      intro: "Rédigez une lettre de recommandation pour quelqu'un ou demandez une référence à un ancien manager. Deux modèles, PDF/Word immédiat.",
      metaDesc: "Créateur gratuit de lettre de recommandation : modèles de recommandation et de demande de référence, prêts à modifier et télécharger en PDF.",
      nameLabel: "Votre nom complet (recommandant / demandeur)", roleLabel: "Poste concerné par la lettre", roleHint: "Ex. : Comptable (recommandation) ou poste visé (demande)",
      tipsHeading: "Conseils pour la lettre de recommandation", tips: ["Soyez précis : qualité du travail, fiabilité et résultats concrets.", "Gardez une page et signez avec nom complet et coordonnées.", "Pour demander une référence, envoyez votre CV et la description du poste."],
      stepsHeading: "Comment l'utiliser", steps: ["Choisissez recommandation ou demande de référence.", "Remplissez candidat, poste et entreprise.", "Modifiez le texte puis téléchargez en PDF ou Word."],
    },
  },
};

const DATE_TAGS: Record<UiLang, string> = { en: "en-GB", bn: "bn-BD", pt: "pt-BR", es: "es-ES", fr: "fr-FR" };
export function todayLetterDateForLang(lang: UiLang): string {
  return new Date().toLocaleDateString(DATE_TAGS[lang], { day: "numeric", month: "long", year: "numeric" });
}

export function fillLetterText(text: string, f: LetterFields): string {
  const v: Record<string, string> = { name: f.name.trim(), candidate: f.candidate.trim(), company: f.company.trim(), role: f.role.trim(), recipient: f.recipient.trim() };
  return text.replace(/\{(name|candidate|company|role|recipient)\}/g, (_, k: string) => v[k] || `[${k}]`);
}

export function letterTemplate(kind: LetterKind, lang: UiLang, templateId: string): LetterTemplateText {
  const list = LETTER_TEMPLATES[kind][lang] ?? LETTER_TEMPLATES[kind].en;
  return list.find((t) => t.id === templateId) ?? list[0];
}
export function letterTemplateIds(kind: LetterKind, lang: UiLang): LetterTemplateText[] {
  return LETTER_TEMPLATES[kind][lang] ?? LETTER_TEMPLATES[kind].en;
}

export function letterSubjectLine(kind: LetterKind, lang: UiLang, templateId: string, f: LetterFields): string {
  const name = f.name.trim() || (lang === "bn" ? "আপনার নাম" : "your name");
  const candidate = f.candidate.trim() || (lang === "bn" ? "পদপ্রার্থীর নাম" : "candidate");
  if (kind === "resignation") {
    return ({ en: `Resignation letter — ${name}`, bn: `পদত্যাগ আবেদন — ${name}`, pt: `Pedido de demissão — ${name}`, es: `Carta de renuncia — ${name}`, fr: `Lettre de démission — ${name}` } as Record<UiLang, string>)[lang];
  }
  if (templateId === "request") {
    return ({ en: `Request for a reference — ${name}`, bn: `রেফারেন্সের আবেদন — ${name}`, pt: `Pedido de referência — ${name}`, es: `Solicitud de referencia — ${name}`, fr: `Demande de référence — ${name}` } as Record<UiLang, string>)[lang];
  }
  return ({ en: `Recommendation for ${candidate}`, bn: `সুপারিশপত্র — ${candidate}`, pt: `Recomendação para ${candidate}`, es: `Recomendación para ${candidate}`, fr: `Recommandation pour ${candidate}` } as Record<UiLang, string>)[lang];
}

export function toCoverLetterData(
  kind: LetterKind, lang: UiLang, templateId: string, f: LetterFields,
  parts: { greeting: string; body: string; closing: string },
): CoverLetterData {
  return {
    template: "general",
    recipientName: f.recipient, company: f.company, address: f.address,
    jobTitle: f.role, date: f.date,
    greeting: parts.greeting, body: parts.body, closing: parts.closing,
    signatureName: f.name, contact: f.contact, accent: "#1e3a5f",
    language: lang === "bn" ? "bn" : "en",
    subjectLine: letterSubjectLine(kind, lang, templateId, f),
    fileLabel: kind === "resignation" ? "Resignation-Letter" : templateId === "request" ? "Reference-Request" : "Reference-Letter",
  };
}

export const LETTER_DRAFT_KEY = (kind: LetterKind) => `quickcv:letter-${kind}-draft:v1`;
