import type { CvLanguage } from "@/lib/cv";

export type UiLang = CvLanguage;

export const UI_LANGUAGES: { id: UiLang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "pt", label: "Português", short: "PT" },
  { id: "es", label: "Español", short: "ES" },
  { id: "fr", label: "Français", short: "FR" },
];

export function isUiLang(value: string | null | undefined): value is UiLang {
  return value === "en" || value === "pt" || value === "es" || value === "fr";
}

/** Detect the stored/browser language, defaulting to English. */
export function detectUiLang(stored: string | null, browser: string | undefined): UiLang {
  if (isUiLang(stored)) return stored;
  const b = (browser || "").toLowerCase();
  if (b.startsWith("pt")) return "pt";
  if (b.startsWith("es")) return "es";
  if (b.startsWith("fr")) return "fr";
  return "en";
}

export interface UiStrings {
  signIn: string;
  dashboard: string;
  logOut: string;
  sample: string;
  clear: string;
  save: string;
  saving: string;
  share: string;
  linkCopied: string;
  downloadPdf: string;
  preparingPdf: string;
  complete: string;
  templateColour: string;
  accent: string;
  language: string;
  personalDetails: string;
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  photo: string;
  uploadPhoto: string;
  changePhoto: string;
  removePhoto: string;
  photoHint: string;
  workExperience: string;
  education: string;
  projects: string;
  optional: string;
  add: string;
  remove: string;
  skillsLanguages: string;
  skills: string;
  languages: string;
  languagesHint: string;
  currentJob: string;
  experienceHint: string;
  livePreview: string;
  copyShareLink: string;
  copiedShare: string;
  cloudTitle: string;
  shortLinkSlug: string;
  scanToOpen: string;
  qrHint: string;
  dragPhoto: string;
  applyCrop: string;
  cancel: string;
}

export const UI_STRINGS: Record<UiLang, UiStrings> = {
  en: {
    signIn: "Sign in",
    dashboard: "Dashboard",
    logOut: "Log out",
    sample: "Sample",
    clear: "Clear",
    save: "Save",
    saving: "Saving…",
    share: "Share",
    linkCopied: "Link copied!",
    downloadPdf: "Download PDF",
    preparingPdf: "Preparing PDF…",
    complete: "complete",
    templateColour: "Template & colour",
    accent: "Accent",
    language: "Language",
    personalDetails: "Personal details",
    fullName: "Full name",
    jobTitle: "Job title",
    email: "Email",
    phone: "Phone",
    location: "Location",
    website: "Website / LinkedIn",
    summary: "Professional summary",
    photo: "Photo",
    uploadPhoto: "Upload photo",
    changePhoto: "Change photo",
    removePhoto: "Remove",
    photoHint: "Square professional photo — shown in the preview and the downloaded PDF. Guest share links omit it to stay short; cloud short links keep it.",
    workExperience: "Work experience",
    education: "Education",
    projects: "Projects",
    optional: "optional",
    add: "Add",
    remove: "Remove",
    skillsLanguages: "Skills & languages",
    skills: "Skills",
    languages: "Languages",
    languagesHint: "Tap to add a common language:",
    currentJob: "I currently work here",
    experienceHint: "One achievement per line in “Details” — each line becomes a bullet point.",
    livePreview: "Live preview — A4 — updates as you type",
    copyShareLink: "Copy share link",
    copiedShare: "Link copied — paste anywhere!",
    cloudTitle: "Cloud save & short link",
    shortLinkSlug: "Short link slug",
    scanToOpen: "Scan to open on your phone",
    qrHint: "Point your camera at the code",
    dragPhoto: "Drag to reposition your photo",
    applyCrop: "Use this crop",
    cancel: "Cancel",
  },
  pt: {
    signIn: "Entrar",
    dashboard: "Painel",
    logOut: "Sair",
    sample: "Exemplo",
    clear: "Limpar",
    save: "Guardar",
    saving: "A guardar…",
    share: "Partilhar",
    linkCopied: "Link copiado!",
    downloadPdf: "Descarregar PDF",
    preparingPdf: "A gerar PDF…",
    complete: "concluído",
    templateColour: "Modelo e cor",
    accent: "Cor",
    language: "Idioma",
    personalDetails: "Dados pessoais",
    fullName: "Nome completo",
    jobTitle: "Cargo",
    email: "Email",
    phone: "Telefone",
    location: "Localização",
    website: "Site / LinkedIn",
    summary: "Resumo profissional",
    photo: "Fotografia",
    uploadPhoto: "Carregar fotografia",
    changePhoto: "Alterar fotografia",
    removePhoto: "Remover",
    photoHint: "Fotografia quadrada e profissional — aparece na pré-visualização e no PDF. Os links de convidado não a incluem (ficariam longos demais); os links curtos da nuvem incluem-na.",
    workExperience: "Experiência profissional",
    education: "Educação",
    projects: "Projetos",
    optional: "opcional",
    add: "Adicionar",
    remove: "Remover",
    skillsLanguages: "Competências e idiomas",
    skills: "Competências",
    languages: "Idiomas",
    languagesHint: "Toque para adicionar uma língua comum:",
    currentJob: "Trabalho atual aqui",
    experienceHint: "Uma conquista por linha em “Detalhes” — cada linha vira um ponto.",
    livePreview: "Pré-visualização ao vivo — A4 — atualiza enquanto escreve",
    copyShareLink: "Copiar link de partilha",
    copiedShare: "Link copiado — colar em qualquer lugar!",
    cloudTitle: "Guardar na nuvem e link curto",
    shortLinkSlug: "Slug do link curto",
    scanToOpen: "Leia o código para abrir no telemóvel",
    qrHint: "Aponte a câmara para o código",
    dragPhoto: "Arraste para reposicionar a fotografia",
    applyCrop: "Usar este corte",
    cancel: "Cancelar",
  },
  es: {
    signIn: "Iniciar sesión",
    dashboard: "Panel",
    logOut: "Cerrar sesión",
    sample: "Ejemplo",
    clear: "Borrar",
    save: "Guardar",
    saving: "Guardando…",
    share: "Compartir",
    linkCopied: "Enlace copiado",
    downloadPdf: "Descargar PDF",
    preparingPdf: "Preparando PDF…",
    complete: "completo",
    templateColour: "Plantilla y color",
    accent: "Acento",
    language: "Idioma",
    personalDetails: "Datos personales",
    fullName: "Nombre completo",
    jobTitle: "Cargo",
    email: "Correo electrónico",
    phone: "Teléfono",
    location: "Ubicación",
    website: "Sitio web / LinkedIn",
    summary: "Resumen profesional",
    photo: "Foto",
    uploadPhoto: "Subir foto",
    changePhoto: "Cambiar foto",
    removePhoto: "Eliminar",
    photoHint: "Foto cuadrada y profesional: aparece en la vista previa y en el PDF. Los enlaces de invitado la omiten para no ser demasiado largos; los enlaces cortos en la nube la conservan.",
    workExperience: "Experiencia laboral",
    education: "Educación",
    projects: "Proyectos",
    optional: "opcional",
    add: "Añadir",
    remove: "Eliminar",
    skillsLanguages: "Habilidades e idiomas",
    skills: "Habilidades",
    languages: "Idiomas",
    languagesHint: "Toca para añadir un idioma común:",
    currentJob: "Trabajo actual aquí",
    experienceHint: "Un logro por línea en “Detalles”: cada línea se convierte en un punto.",
    livePreview: "Vista previa en vivo — A4 — se actualiza al escribir",
    copyShareLink: "Copiar enlace para compartir",
    copiedShare: "Enlace copiado — pégalo donde quieras",
    cloudTitle: "Guardar en la nube y enlace corto",
    shortLinkSlug: "Slug del enlace corto",
    scanToOpen: "Escanea para abrir en tu teléfono",
    qrHint: "Apunta tu cámara al código",
    dragPhoto: "Arrastra para reposicionar tu foto",
    applyCrop: "Usar este recorte",
    cancel: "Cancelar",
  },
  fr: {
    signIn: "Se connecter",
    dashboard: "Tableau de bord",
    logOut: "Se déconnecter",
    sample: "Exemple",
    clear: "Effacer",
    save: "Enregistrer",
    saving: "Enregistrement…",
    share: "Partager",
    linkCopied: "Lien copié !",
    downloadPdf: "Télécharger le PDF",
    preparingPdf: "Préparation du PDF…",
    complete: "terminé",
    templateColour: "Modèle et couleur",
    accent: "Couleur d’accent",
    language: "Langue",
    personalDetails: "Informations personnelles",
    fullName: "Nom complet",
    jobTitle: "Intitulé du poste",
    email: "E-mail",
    phone: "Téléphone",
    location: "Lieu",
    website: "Site web / LinkedIn",
    summary: "Résumé professionnel",
    photo: "Photo",
    uploadPhoto: "Téléverser une photo",
    changePhoto: "Changer la photo",
    removePhoto: "Retirer",
    photoHint: "Photo carrée et professionnelle — elle apparaît dans l’aperçu et dans le PDF. Les liens invité l’omettent pour rester courts ; les liens courts cloud la conservent.",
    workExperience: "Expérience professionnelle",
    education: "Formation",
    projects: "Projets",
    optional: "facultatif",
    add: "Ajouter",
    remove: "Retirer",
    skillsLanguages: "Compétences et langues",
    skills: "Compétences",
    languages: "Langues",
    languagesHint: "Touchez pour ajouter une langue courante :",
    currentJob: "Poste actuel ici",
    experienceHint: "Un résultat par ligne dans « Détails » — chaque ligne devient une puce.",
    livePreview: "Aperçu en direct — A4 — se met à jour pendant la saisie",
    copyShareLink: "Copier le lien de partage",
    copiedShare: "Lien copié — collez-le où vous voulez !",
    cloudTitle: "Sauvegarde cloud et lien court",
    shortLinkSlug: "Slug du lien court",
    scanToOpen: "Scannez pour ouvrir sur votre téléphone",
    qrHint: "Pointez votre appareil photo vers le code",
    dragPhoto: "Faites glisser pour repositionner votre photo",
    applyCrop: "Utiliser ce recadrage",
    cancel: "Annuler",
  },
};

export type UiStringKey = keyof UiStrings;

export function uiStrings(lang: UiLang): UiStrings {
  return UI_STRINGS[lang];
}

const CV_LABELS: Record<CvLanguage, Record<string, string>> = {
  en: { profile: "Profile", experience: "Experience", education: "Education", projects: "Projects", skills: "Skills", languages: "Languages", contact: "Contact", present: "Present" },
  pt: { profile: "Perfil", experience: "Experiência", education: "Educação", projects: "Projetos", skills: "Competências", languages: "Idiomas", contact: "Contacto", present: "Atual" },
  es: { profile: "Perfil", experience: "Experiencia", education: "Educación", projects: "Proyectos", skills: "Habilidades", languages: "Idiomas", contact: "Contacto", present: "Actual" },
  fr: { profile: "Profil", experience: "Expérience", education: "Formation", projects: "Projets", skills: "Compétences", languages: "Langues", contact: "Contact", present: "Présent" },
};

export type CvLabels = {
  profile: string;
  experience: string;
  education: string;
  projects: string;
  skills: string;
  languages: string;
  contact: string;
  present: string;
};

export function cvLabels(lang: CvLanguage | undefined): CvLabels {
  const l = CV_LABELS[lang ?? "en"] ?? CV_LABELS.en;
  return {
    profile: l.profile,
    experience: l.experience,
    education: l.education,
    projects: l.projects,
    skills: l.skills,
    languages: l.languages,
    contact: l.contact,
    present: l.present,
  };
}

export interface LandingStrings {
  navHow: string;
  navTemplates: string;
  navFaq: string;
  createMyCv: string;
  badge: string;
  heroTitleA: string;
  heroTitleAccent: string;
  heroTitleB: string;
  heroBody: string;
  heroCta: string;
  seeTemplates: string;
  bullets: string[];
  liveBadge: string;
  howTitle: string;
  howSub: string;
  steps: { title: string; text: string }[];
  templatesTitle: string;
  templatesSub: string;
  useTemplate: string;
  featuresTitle: string;
  features: { title: string; text: string }[];
  faqTitle: string;
  faqs: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  footerTagline: string;
  startCv: string;
  examplesLink: string;
  guidesLink: string;
  stats: string[];
}

export const LANDING_STRINGS: Record<UiLang, LandingStrings> = {
  en: {
    navHow: "How it works",
    navTemplates: "Templates",
    navFaq: "FAQ",
    createMyCv: "Create my CV",
    badge: "Free · No signup · Ready in minutes",
    heroTitleA: "Create a CV that gets you",
    heroTitleAccent: "hired",
    heroTitleB: "— share it with one link.",
    heroBody: "Fill in your details, watch a professional CV build itself live, then download the PDF or send a QuickCV share link to any employer.",
    heroCta: "Build my CV — it’s free",
    seeTemplates: "See templates",
    bullets: [
      "ATS-friendly layouts employers' systems can read",
      "Works on phone, tablet and computer",
      "Your draft auto-saves as you type",
    ],
    liveBadge: "Live preview — this is a real QuickCV template",
    howTitle: "Ready in three steps",
    howSub: "Most people finish their first CV on QuickCV.cv in under ten minutes.",
    steps: [
      { title: "1. Fill in the form", text: "Name, experience, education, skills — type on the left and watch your CV appear live on the right. No design skills needed." },
      { title: "2. Pick a template", text: "Six templates — Professional, Modern, Minimal, Executive, Creative and Compact — in ten colours, with an optional photo. Every template is clean and ready to send to employers." },
      { title: "3. Download or share", text: "Download a polished PDF for applications, or copy a share link for LinkedIn, WhatsApp and email. Done in minutes." },
    ],
    templatesTitle: "Pick your style",
    templatesSub: "Six professional templates, ten accent colours and an optional photo. Switch anytime; your words stay the same.",
    useTemplate: "Use this template",
    featuresTitle: "Why QuickCV.cv?",
    features: [
      { title: "Free PDF download", text: "No watermark, no paywall to see your CV. Download a print-ready A4 PDF." },
      { title: "One-link sharing", text: "Send recruiters a single QuickCV link instead of attaching files that get lost." },
      { title: "No signup needed", text: "Start instantly as a guest. Your draft auto-saves in your browser." },
      { title: "Free first", text: "QuickCV.cv is free to launch. Optional Pro features may come later — the basics stay free." },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      ["Is QuickCV.cv really free?", "Yes — creating, downloading PDFs and sharing links are free. We may add optional Pro templates later, but the core builder will stay free."],
      ["Do I need to create an account?", "No. Open the builder and start typing. Your draft auto-saves in your browser. Accounts for cloud saving are planned for a later phase."],
      ["How does the share link work?", "Click Share in the builder and we copy a link to your clipboard. Anyone with the link sees your CV and can download it as a PDF."],
      ["Will my CV work with application systems (ATS)?", "Our templates use standard headings and real, selectable text, so applicant tracking systems can read them. Compact is the densest ATS-safe choice; Professional and Minimal are also excellent."],
    ],
    ctaTitle: "Your next job starts with a better CV.",
    ctaBody: "Build it, download it, share it — all before your coffee cools.",
    ctaButton: "Create my free CV",
    footerTagline: "Create · Share · Download — made with ♥ for job seekers everywhere.",
    startCv: "Start your CV",
    examplesLink: "CV examples by job",
    guidesLink: "CV guides",
    stats: ["6 templates", "20 job examples", "Free 1‑page PDF", "No watermark"],
  },
  pt: {
    navHow: "Como funciona",
    navTemplates: "Modelos",
    navFaq: "Perguntas",
    createMyCv: "Criar o meu CV",
    badge: "Grátis · Sem conta · Pronto em minutos",
    heroTitleA: "Crie um CV que o",
    heroTitleAccent: "contrata",
    heroTitleB: "— partilhe com um link.",
    heroBody: "Preencha os seus dados, veja um CV profissional criar-se ao vivo e depois descarregue o PDF ou envie um link QuickCV a qualquer empregador.",
    heroCta: "Criar o meu CV — é grátis",
    seeTemplates: "Ver modelos",
    bullets: [
      "Modelos compatíveis com ATS que os sistemas lêem",
      "Funciona no telemóvel, tablet e computador",
      "O rascunho guarda automaticamente enquanto escreve",
    ],
    liveBadge: "Pré-visualização ao vivo — este é um modelo real do QuickCV",
    howTitle: "Pronto em três passos",
    howSub: "A maioria das pessoas termina o primeiro CV no QuickCV.cv em menos de dez minutos.",
    steps: [
      { title: "1. Preencha o formulário", text: "Nome, experiência, educação, competências — escreva à esquerda e veja o seu CV aparecer ao vivo à direita. Sem conhecimentos de design." },
      { title: "2. Escolha um modelo", text: "Seis modelos — Professional, Modern, Minimal, Executive, Creative e Compact — em dez cores, com fotografia opcional. Todos limpos e prontos a enviar." },
      { title: "3. Descarregue ou partilhe", text: "Descarregue um PDF cuidado para candidaturas ou copie um link para LinkedIn, WhatsApp e email. Feito em minutos." },
    ],
    templatesTitle: "Escolha o seu estilo",
    templatesSub: "Seis modelos profissionais, dez cores e uma fotografia opcional. Mude quando quiser; as suas palavras ficam iguais.",
    useTemplate: "Usar este modelo",
    featuresTitle: "Porquê o QuickCV.cv?",
    features: [
      { title: "PDF grátis", text: "Sem marca de água nem pagamentos para ver o seu CV. Descarregue um PDF A4 pronto a imprimir." },
      { title: "Partilha com um link", text: "Envie aos recrutadores um único link QuickCV em vez de ficheiros anexados que se perdem." },
      { title: "Sem conta obrigatória", text: "Comece já como convidado. O seu rascunho guarda automaticamente no navegador." },
      { title: "Grátis primeiro", text: "O QuickCV.cv é grátis no lançamento. Funções Pro opcionais podem vir depois — o essencial fica grátis." },
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      ["O QuickCV.cv é mesmo grátis?", "Sim — criar, descarregar PDFs e partilhar links é grátis. Podemos acrescentar modelos Pro opcionais mais tarde, mas o criador principal fica grátis."],
      ["Preciso de criar uma conta?", "Não. Abra o criador e comece a escrever. O rascunho guarda automaticamente no navegador. Contas para guardar na nuvem estão disponíveis na opção gratuita."],
      ["Como funciona o link de partilha?", "Clique em Partilhar e copiamos um link. Quem o tiver vê o seu CV e pode descarregá-lo em PDF."],
      ["O meu CV funciona com sistemas ATS?", "Os modelos usam títulos padrão e texto real selecionável, por isso os sistemas ATS lêem-nos. O Compact é a escolha mais densa e segura; Professional e Minimal também são excelentes."],
    ],
    ctaTitle: "O seu próximo emprego começa com um CV melhor.",
    ctaBody: "Crie-o, descarregue-o, partilhe-o — tudo antes de o café arrefecer.",
    ctaButton: "Criar o meu CV grátis",
    footerTagline: "Criar · Partilhar · Descarregar — feito com ♥ para quem procura emprego.",
    startCv: "Começar o CV",
    examplesLink: "Exemplos de CV por profissão",
    guidesLink: "Guias de CV",
    stats: ["6 modelos", "20 exemplos de CV", "PDF grátis de 1 página", "Sem marca de água"],
  },
  es: {
    navHow: "Cómo funciona",
    navTemplates: "Plantillas",
    navFaq: "Preguntas",
    createMyCv: "Crear mi CV",
    badge: "Gratis · Sin registro · Listo en minutos",
    heroTitleA: "Crea un CV que te consiga el",
    heroTitleAccent: "empleo",
    heroTitleB: "— compártelo con un solo enlace.",
    heroBody: "Completa tus datos, mira cómo se crea un CV profesional en vivo y luego descarga el PDF o envía un enlace de QuickCV a cualquier empleador.",
    heroCta: "Crear mi CV — es gratis",
    seeTemplates: "Ver plantillas",
    bullets: [
      "Diseños compatibles con ATS que los sistemas pueden leer",
      "Funciona en teléfono, tablet y computadora",
      "Tu borrador se guarda automáticamente al escribir",
    ],
    liveBadge: "Vista previa en vivo — esta es una plantilla real de QuickCV",
    howTitle: "Listo en tres pasos",
    howSub: "La mayoría termina su primer CV en QuickCV.cv en menos de diez minutos.",
    steps: [
      { title: "1. Completa el formulario", text: "Nombre, experiencia, educación, habilidades — escribe a la izquierda y mira tu CV aparecer en vivo a la derecha. Sin conocimientos de diseño." },
      { title: "2. Elige una plantilla", text: "Seis plantillas — Professional, Modern, Minimal, Executive, Creative y Compact — en diez colores, con foto opcional. Todas listas para enviar." },
      { title: "3. Descarga o comparte", text: "Descarga un PDF cuidado para postularte o copia un enlace para LinkedIn, WhatsApp y correo. En minutos." },
    ],
    templatesTitle: "Elige tu estilo",
    templatesSub: "Seis plantillas profesionales, diez colores y una foto opcional. Cambia cuando quieras; tus palabras se mantienen.",
    useTemplate: "Usar esta plantilla",
    featuresTitle: "¿Por qué QuickCV.cv?",
    features: [
      { title: "PDF gratis", text: "Sin marca de agua ni pago para ver tu CV. Descarga un PDF A4 listo para imprimir." },
      { title: "Compartir con un enlace", text: "Envía a los reclutadores un solo enlace de QuickCV en vez de archivos adjuntos que se pierden." },
      { title: "Sin registro obligatorio", text: "Empieza al instante como invitado. Tu borrador se guarda automáticamente en tu navegador." },
      { title: "Gratis primero", text: "QuickCV.cv es gratis en su lanzamiento. Funciones Pro opcionales pueden venir después; lo básico seguirá gratis." },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿QuickCV.cv es realmente gratis?", "Sí: crear, descargar PDFs y compartir enlaces es gratis. Podemos añadir plantillas Pro opcionales más tarde, pero el creador principal seguirá gratis."],
      ["¿Necesito crear una cuenta?", "No. Abre el creador y empieza a escribir. Tu borrador se guarda en tu navegador. Hay cuentas gratuitas para guardar en la nube."],
      ["¿Cómo funciona el enlace para compartir?", "Haz clic en Compartir y copiamos un enlace. Quien lo tenga verá tu CV y podrá descargarlo en PDF."],
      ["¿Mi CV funcionará con sistemas ATS?", "Nuestras plantillas usan títulos estándar y texto real seleccionable, así que los sistemas ATS pueden leerlos. Compact es la opción más densa y segura; Professional y Minimal también son excelentes."],
    ],
    ctaTitle: "Tu próximo empleo empieza con un mejor CV.",
    ctaBody: "Créalo, descárgalo, compártelo — todo antes de que se enfríe tu café.",
    ctaButton: "Crear mi CV gratis",
    footerTagline: "Crear · Compartir · Descargar — hecho con ♥ para quienes buscan empleo.",
    startCv: "Empezar mi CV",
    examplesLink: "Ejemplos de CV por trabajo",
    guidesLink: "Guías de CV",
    stats: ["6 plantillas", "20 ejemplos de CV", "PDF gratuito de 1 página", "Sin marca de agua"],
  },
  fr: {
    navHow: "Comment ça marche",
    navTemplates: "Modèles",
    navFaq: "FAQ",
    createMyCv: "Créer mon CV",
    badge: "Gratuit · Sans inscription · Prêt en quelques minutes",
    heroTitleA: "Créez un CV qui vous trouve un",
    heroTitleAccent: "emploi",
    heroTitleB: "— partagez-le avec un seul lien.",
    heroBody: "Remplissez vos informations, regardez un CV professionnel se créer en direct, puis téléchargez le PDF ou envoyez un lien QuickCV à n’importe quel employeur.",
    heroCta: "Créer mon CV — c’est gratuit",
    seeTemplates: "Voir les modèles",
    bullets: [
      "Des modèles compatibles ATS que les systèmes peuvent lire",
      "Fonctionne sur téléphone, tablette et ordinateur",
      "Votre brouillon s’enregistre automatiquement pendant la saisie",
    ],
    liveBadge: "Aperçu en direct — voici un vrai modèle QuickCV",
    howTitle: "Prêt en trois étapes",
    howSub: "La plupart des utilisateurs terminent leur premier CV sur QuickCV.cv en moins de dix minutes.",
    steps: [
      { title: "1. Remplissez le formulaire", text: "Nom, expérience, formation, compétences — tapez à gauche et voyez votre CV apparaître en direct à droite. Aucune compétence en design requise." },
      { title: "2. Choisissez un modèle", text: "Six modèles — Professional, Modern, Minimal, Executive, Creative et Compact — en dix couleurs, avec photo optionnelle. Tous prêts à envoyer." },
      { title: "3. Téléchargez ou partagez", text: "Téléchargez un PDF soigné pour vos candidatures, ou copiez un lien pour LinkedIn, WhatsApp et l’e-mail. En quelques minutes." },
    ],
    templatesTitle: "Choisissez votre style",
    templatesSub: "Six modèles professionnels, dix couleurs d’accent et une photo optionnelle. Changez à tout moment ; vos textes restent les mêmes.",
    useTemplate: "Utiliser ce modèle",
    featuresTitle: "Pourquoi QuickCV.cv ?",
    features: [
      { title: "PDF gratuit", text: "Aucun filigrane, aucun paiement pour voir votre CV. Téléchargez un PDF A4 prêt à imprimer." },
      { title: "Partage en un lien", text: "Envoyez aux recruteurs un seul lien QuickCV au lieu de pièces jointes qui se perdent." },
      { title: "Aucune inscription requise", text: "Commencez immédiatement en invité. Votre brouillon s’enregistre automatiquement dans votre navigateur." },
      { title: "Gratuit d’abord", text: "QuickCV.cv est gratuit au lancement. Des fonctionnalités Pro optionnelles viendront peut-être plus tard — l’essentiel reste gratuit." },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      ["QuickCV.cv est-il vraiment gratuit ?", "Oui — créer, télécharger des PDF et partager des liens est gratuit. Nous ajouterons peut-être des modèles Pro optionnels plus tard, mais le créateur principal restera gratuit."],
      ["Dois-je créer un compte ?", "Non. Ouvrez le créateur et commencez à taper. Votre brouillon s’enregistre dans votre navigateur. Des comptes gratuits existent pour la sauvegarde cloud."],
      ["Comment fonctionne le lien de partage ?", "Cliquez sur Partager et nous copions un lien. Toute personne disposant du lien voit votre CV et peut le télécharger en PDF."],
      ["Mon CV fonctionnera-t-il avec les systèmes ATS ?", "Nos modèles utilisent des titres standards et du vrai texte sélectionnable, lisibles par les systèmes ATS. Compact est le choix le plus dense et sûr ; Professional et Minimal sont aussi excellents."],
    ],
    ctaTitle: "Votre prochain emploi commence par un meilleur CV.",
    ctaBody: "Créez-le, téléchargez-le, partagez-le — le tout avant que votre café refroidisse.",
    ctaButton: "Créer mon CV gratuit",
    footerTagline: "Créer · Partager · Télécharger — fait avec ♥ pour les chercheurs d’emploi.",
    startCv: "Commencer mon CV",
    examplesLink: "Exemples de CV par métier",
    guidesLink: "Guides de CV",
    stats: ["6 modèles", "20 exemples de CV", "PDF gratuit d’1 page", "Sans filigrane"],
  },
};
