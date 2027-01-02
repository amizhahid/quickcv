import type { CvLanguage } from "@/lib/cv";

export type UiLang = CvLanguage;

export const UI_LANGUAGES: { id: UiLang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "pt", label: "Português", short: "PT" },
  { id: "es", label: "Español", short: "ES" },
  { id: "fr", label: "Français", short: "FR" },
  { id: "bn", label: "বাংলা", short: "BN" },
];

export function isUiLang(value: string | null | undefined): value is UiLang {
  return value === "en" || value === "pt" || value === "es" || value === "fr" || value === "bn";
}

/** Detect the stored/browser language, defaulting to English. */
export function detectUiLang(stored: string | null, browser: string | undefined): UiLang {
  if (isUiLang(stored)) return stored;
  const b = (browser || "").toLowerCase();
  if (b.startsWith("pt")) return "pt";
  if (b.startsWith("es")) return "es";
  if (b.startsWith("fr")) return "fr";
  if (b.startsWith("bn")) return "bn";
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
  downloadWord: string;
  preparingWord: string;
  photoResizerLink: string;
  coverLetterCta: string;
  complete: string;
  templateColour: string;
  templatesIntl: string;
  templatesBdAsia: string;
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
  expNumberHint: string;
  livePreview: string;
  overflowNote: string;
  pageLabel: string;
  copyShareLink: string;
  copiedShare: string;
  cloudTitle: string;
  shortLinkSlug: string;
  scanToOpen: string;
  qrHint: string;
  dragPhoto: string;
  applyCrop: string;
  cancel: string;
  undo: string;
  dismissUndo: string;
  closeShare: string;
  emailError: string;
  confirmClear: string;
  clearSuccess: string;
  confirmExample: string;
  exampleLoaded: string;
  confirmSample: string;
  sampleLoaded: string;
  sampleBanner: string;
  startBlank: string;
  validationEmail: string;
  validationExperience: string;
  more: string;
  buildYourCv: string;
  downloadShort: string;
  company: string;
  startYear: string;
  endYear: string;
  experienceDetails: string;
  schoolOrUniversity: string;
  fieldOfStudy: string;
  degree: string;
  educationNotes: string;
  projectName: string;
  projectLink: string;
  projectDescription: string;
  shareTitle: string;
  shareAudience: string;
  sharePhoto: string;
  shareExpiry: string;
  shareRevocation: string;
  shareEncoding: string;
  shareUrl: string;
  copyShare: string;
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
    downloadWord: "Word",
    preparingWord: "Preparing Word…",
    photoResizerLink: "Need a passport-size photo? Open Photo Resizer →",
    coverLetterCta: "Need a cover letter? Open Cover Letter Maker →",
    complete: "complete",
    templateColour: "Template & colour",
    templatesIntl: "International",
    templatesBdAsia: "Bangladeshi / Asian",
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
    expNumberHint: "Add numbers, e.g. 80% / ৮০%",
    livePreview: "Live preview — A4 — updates as you type",
    overflowNote: "Longer than one page — the PDF includes every page shown here",
    pageLabel: "Page {page}",
    copyShareLink: "Copy share link",
    copiedShare: "Link copied — paste anywhere!",
    cloudTitle: "Cloud save & short link",
    shortLinkSlug: "Short link slug",
    scanToOpen: "Scan to open on your phone",
    qrHint: "Point your camera at the code",
    dragPhoto: "Drag to reposition your photo",
    applyCrop: "Use this crop",
    cancel: "Cancel",
    undo: "Undo",
    dismissUndo: "Dismiss undo message",
    closeShare: "Close share dialog",
    emailError: "Enter a valid email address.",
    confirmClear: "Clear your current CV? You can undo this change.",
    clearSuccess: "Your CV was cleared.",
    confirmExample: "Replace your current draft with the {job} example? Your current text will be replaced.",
    exampleLoaded: "{job} example loaded.",
    confirmSample: "Replace your current CV with the sample? You can undo this change.",
    sampleLoaded: "Sample CV loaded.",
    sampleBanner: "This is sample data, not your CV. Edit it, or start blank.",
    startBlank: "Start blank",
    validationEmail: "Please correct the email address.",
    validationExperience: "Please complete or remove the incomplete experience entry (and check its dates).",
    more: "More",
    buildYourCv: "Build your CV",
    downloadShort: "Download",
    company: "Company",
    startYear: "Start year",
    endYear: "End year",
    experienceDetails: "Experience details",
    schoolOrUniversity: "School or university",
    fieldOfStudy: "Field of study",
    degree: "Degree",
    educationNotes: "Education notes",
    projectName: "Project name",
    projectLink: "Project link",
    projectDescription: "Project description",
    shareTitle: "Before you share", shareAudience: "Anyone with this link can view the CV.", sharePhoto: "Photo: Your profile photo is excluded from guest share links.", shareExpiry: "Expiry: This link does not expire automatically.", shareRevocation: "Revocation: Guest links cannot currently be revoked. Anyone with the copied URL can continue viewing the CV. Do not share sensitive information.", shareEncoding: "The CV data is encoded in the URL fragment, not encrypted, and is not stored as a guest CV on our server.", shareUrl: "Your share URL", copyShare: "Copy share link",  },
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
    downloadWord: "Word",
    preparingWord: "A preparar Word…",
    photoResizerLink: "Precisa de uma fotografia tipo passe? Abra o Photo Resizer →",
    coverLetterCta: "Precisa de uma carta de apresentação? Abrir o Criador de Cartas →",
    complete: "concluído",
    templateColour: "Modelo e cor",
    templatesIntl: "Internacional",
    templatesBdAsia: "Bangladesh / Ásia",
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
    expNumberHint: "Adicione números, ex.: 80% / ৮০%",
    livePreview: "Pré-visualização ao vivo — A4 — atualiza enquanto escreve",
    overflowNote: "Mais de uma página — o PDF inclui todas as páginas mostradas aqui",
    pageLabel: "Página {page}",
    copyShareLink: "Copiar link de partilha",
    copiedShare: "Link copiado — colar em qualquer lugar!",
    cloudTitle: "Guardar na nuvem e link curto",
    shortLinkSlug: "Slug do link curto",
    scanToOpen: "Leia o código para abrir no telemóvel",
    qrHint: "Aponte a câmara para o código",
    dragPhoto: "Arraste para reposicionar a fotografia",
    applyCrop: "Usar este corte",
    cancel: "Cancelar",
    undo: "Desfazer",
    dismissUndo: "Dispensar mensagem de desfazer",
    closeShare: "Fechar janela de partilha",
    emailError: "Introduza um endereço de e-mail válido.",
    confirmClear: "Limpar o CV atual? Pode desfazer esta alteração.",
    clearSuccess: "O seu CV foi limpo.",
    confirmExample: "Substituir o rascunho atual pelo exemplo {job}? O texto atual será substituído.",
    exampleLoaded: "Exemplo {job} carregado.",
    confirmSample: "Substituir o CV atual pelo exemplo? Pode desfazer esta alteração.",
    sampleLoaded: "Exemplo de CV carregado.",
    sampleBanner: "Isto é um exemplo, não é o seu CV. Edite ou comece em branco.",
    startBlank: "Começar em branco",
    validationEmail: "Corrija o endereço de e-mail.",
    validationExperience: "Complete ou remova a experiência incompleta e verifique as datas.",
    more: "Mais",
    buildYourCv: "Crie o seu CV",
    downloadShort: "Descarregar",
    company: "Empresa",
    startYear: "Ano de início",
    endYear: "Ano de fim",
    experienceDetails: "Detalhes da experiência",
    schoolOrUniversity: "Escola ou universidade",
    fieldOfStudy: "Área de estudo",
    degree: "Grau académico",
    educationNotes: "Notas sobre educação",
    projectName: "Nome do projeto",
    projectLink: "Ligação do projeto",
    projectDescription: "Descrição do projeto",
    shareTitle: "Antes de partilhar", shareAudience: "Qualquer pessoa com este link pode ver o CV.", sharePhoto: "Foto: A sua foto de perfil não é incluída nos links de convidado.", shareExpiry: "Validade: Este link não expira automaticamente.", shareRevocation: "Revogação: Atualmente, os links de convidado não podem ser revogados. Quem tiver o URL copiado poderá continuar a ver o CV. Não partilhe informações sensíveis.", shareEncoding: "Os dados do CV estão codificados no fragmento do URL, não estão encriptados e não são guardados no servidor como CV de convidado.", shareUrl: "O seu link de partilha", copyShare: "Copiar link",  },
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
    downloadWord: "Word",
    preparingWord: "Preparando Word…",
    photoResizerLink: "¿Necesitas una foto tamaño carné? Abre Photo Resizer →",
    coverLetterCta: "¿Necesitas una carta de presentación? Abrir el Creador de Cartas →",
    complete: "completo",
    templateColour: "Plantilla y color",
    templatesIntl: "Internacional",
    templatesBdAsia: "Bangladés / Asia",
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
    expNumberHint: "Añade números, p. ej., 80% / ৮০%",
    livePreview: "Vista previa en vivo — A4 — se actualiza al escribir",
    overflowNote: "Más de una página: el PDF incluye todas las páginas mostradas aquí",
    pageLabel: "Página {page}",
    copyShareLink: "Copiar enlace para compartir",
    copiedShare: "Enlace copiado — pégalo donde quieras",
    cloudTitle: "Guardar en la nube y enlace corto",
    shortLinkSlug: "Slug del enlace corto",
    scanToOpen: "Escanea para abrir en tu teléfono",
    qrHint: "Apunta tu cámara al código",
    dragPhoto: "Arrastra para reposicionar tu foto",
    applyCrop: "Usar este recorte",
    cancel: "Cancelar",
    undo: "Deshacer",
    dismissUndo: "Cerrar mensaje de deshacer",
    closeShare: "Cerrar ventana para compartir",
    emailError: "Introduce una dirección de correo válida.",
    confirmClear: "¿Borrar tu CV actual? Puedes deshacer este cambio.",
    clearSuccess: "Tu CV se borró.",
    confirmExample: "¿Reemplazar tu borrador actual por el ejemplo {job}? Se reemplazará el texto actual.",
    exampleLoaded: "Ejemplo {job} cargado.",
    confirmSample: "¿Reemplazar tu CV actual por el ejemplo? Puedes deshacer este cambio.",
    sampleLoaded: "Ejemplo de CV cargado.",
    sampleBanner: "Esto es un ejemplo, no es tu CV. Edítalo o empieza en blanco.",
    startBlank: "Empezar en blanco",
    validationEmail: "Corrige la dirección de correo electrónico.",
    validationExperience: "Completa o elimina la experiencia incompleta y revisa las fechas.",
    more: "Más",
    buildYourCv: "Crea tu CV",
    downloadShort: "Descargar",
    company: "Empresa",
    startYear: "Año de inicio",
    endYear: "Año de fin",
    experienceDetails: "Detalles de la experiencia",
    schoolOrUniversity: "Escuela o universidad",
    fieldOfStudy: "Campo de estudio",
    degree: "Título",
    educationNotes: "Notas de educación",
    projectName: "Nombre del proyecto",
    projectLink: "Enlace del proyecto",
    projectDescription: "Descripción del proyecto",
    shareTitle: "Antes de compartir", shareAudience: "Cualquier persona con este enlace puede ver el CV.", sharePhoto: "Foto: La foto de perfil no se incluye en los enlaces de invitado.", shareExpiry: "Caducidad: Este enlace no caduca automáticamente.", shareRevocation: "Revocación: Actualmente, los enlaces de invitado no se pueden revocar. Quien tenga la URL copiada podrá seguir viendo el CV. No compartas información sensible.", shareEncoding: "Los datos del CV están codificados en el fragmento de la URL, no están cifrados y no se guardan en nuestro servidor como CV de invitado.", shareUrl: "Tu enlace para compartir", copyShare: "Copiar enlace",  },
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
    downloadWord: "Word",
    preparingWord: "Préparation du Word…",
    photoResizerLink: "Besoin d’une photo d’identité ? Ouvrir Photo Resizer →",
    coverLetterCta: "Besoin d’une lettre de motivation ? Ouvrir le créateur de lettres →",
    complete: "terminé",
    templateColour: "Modèle et couleur",
    templatesIntl: "International",
    templatesBdAsia: "Bangladesh / Asie",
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
    expNumberHint: "Ajoutez des chiffres, ex. 80 % / ৮০ %",
    livePreview: "Aperçu en direct — A4 — se met à jour pendant la saisie",
    overflowNote: "Plus d’une page — le PDF inclut toutes les pages affichées ici",
    pageLabel: "Page {page}",
    copyShareLink: "Copier le lien de partage",
    copiedShare: "Lien copié — collez-le où vous voulez !",
    cloudTitle: "Sauvegarde cloud et lien court",
    shortLinkSlug: "Slug du lien court",
    scanToOpen: "Scannez pour ouvrir sur votre téléphone",
    qrHint: "Pointez votre appareil photo vers le code",
    dragPhoto: "Faites glisser pour repositionner votre photo",
    applyCrop: "Utiliser ce recadrage",
    cancel: "Annuler",
    undo: "Annuler",
    dismissUndo: "Fermer le message d’annulation",
    closeShare: "Fermer la fenêtre de partage",
    emailError: "Saisissez une adresse e-mail valide.",
    confirmClear: "Effacer votre CV actuel ? Vous pouvez annuler cette action.",
    clearSuccess: "Votre CV a été effacé.",
    confirmExample: "Remplacer votre brouillon actuel par l’exemple {job} ? Votre texte actuel sera remplacé.",
    exampleLoaded: "Exemple {job} chargé.",
    confirmSample: "Remplacer votre CV actuel par l’exemple ? Vous pouvez annuler cette action.",
    sampleLoaded: "Exemple de CV chargé.",
    sampleBanner: "Ceci est un exemple, pas votre CV. Modifiez-le ou partez de zéro.",
    startBlank: "Partir de zéro",
    validationEmail: "Veuillez corriger l’adresse e-mail.",
    validationExperience: "Complétez ou supprimez l’expérience incomplète et vérifiez les dates.",
    more: "Plus",
    buildYourCv: "Créez votre CV",
    downloadShort: "Télécharger",
    company: "Entreprise",
    startYear: "Année de début",
    endYear: "Année de fin",
    experienceDetails: "Détails de l’expérience",
    schoolOrUniversity: "École ou université",
    fieldOfStudy: "Domaine d’études",
    degree: "Diplôme",
    educationNotes: "Notes sur la formation",
    projectName: "Nom du projet",
    projectLink: "Lien du projet",
    projectDescription: "Description du projet",
    shareTitle: "Avant de partager", shareAudience: "Toute personne possédant ce lien peut consulter le CV.", sharePhoto: "Photo : votre photo de profil n’est pas incluse dans les liens invités.", shareExpiry: "Expiration : ce lien n’expire pas automatiquement.", shareRevocation: "Révocation : les liens invités ne peuvent actuellement pas être révoqués. Toute personne ayant copié l’URL peut continuer à consulter le CV. Ne partagez pas d’informations sensibles.", shareEncoding: "Les données du CV sont encodées dans le fragment de l’URL, ne sont pas chiffrées et ne sont pas enregistrées sur notre serveur comme CV invité.", shareUrl: "Votre lien de partage", copyShare: "Copier le lien",  },
  bn: {
    signIn: "সাইন ইন",
    dashboard: "ড্যাশবোর্ড",
    logOut: "লগ আউট",
    sample: "নমুনা",
    clear: "মুছে ফেলুন",
    save: "সংরক্ষণ করুন",
    saving: "সংরক্ষণ হচ্ছে…",
    share: "শেয়ার করুন",
    linkCopied: "লিংক কপি হয়েছে!",
    downloadPdf: "PDF ডাউনলোড করুন",
    preparingPdf: "PDF তৈরি হচ্ছে…",
    downloadWord: "Word",
    preparingWord: "Word তৈরি হচ্ছে…",
    photoResizerLink: "পাসপোর্ট সাইজের ছবি দরকার? Photo Resizer খুলুন →",
    coverLetterCta: "কভার লেটার দরকার? Cover Letter Maker খুলুন →",
    complete: "সম্পূর্ণ",
    templateColour: "টেমপ্লেট ও রঙ",
    templatesIntl: "আন্তর্জাতিক",
    templatesBdAsia: "বাংলাদেশি / এশীয়",
    accent: "অ্যাকসেন্ট রঙ",
    language: "ভাষা",
    personalDetails: "ব্যক্তিগত তথ্য",
    fullName: "পুরো নাম",
    jobTitle: "পদের নাম",
    email: "ইমেইল",
    phone: "ফোন",
    location: "অবস্থান",
    website: "ওয়েবসাইট / LinkedIn",
    summary: "পেশাদার সারসংক্ষেপ",
    photo: "ছবি",
    uploadPhoto: "ছবি আপলোড করুন",
    changePhoto: "ছবি পরিবর্তন করুন",
    removePhoto: "সরান",
    photoHint: "বর্গাকার পেশাদার ছবি — প্রিভিউ ও ডাউনলোড করা PDF-তে দেখা যাবে। গেস্ট শেয়ার লিংকে এটি বাদ দেওয়া হয় যাতে লিংক ছোট থাকে; ক্লাউড শর্ট লিংকে থাকে।",
    workExperience: "কাজের অভিজ্ঞতা",
    education: "শিক্ষা",
    projects: "প্রকল্প",
    optional: "ঐচ্ছিক",
    add: "যোগ করুন",
    remove: "সরান",
    skillsLanguages: "দক্ষতা ও ভাষা",
    skills: "দক্ষতা",
    languages: "ভাষাসমূহ",
    languagesHint: "সাধারণ ভাষা যোগ করতে ট্যাপ করুন:",
    currentJob: "আমি বর্তমানে এখানে কাজ করি",
    experienceHint: "“বিবরণ”-এ প্রতি লাইনে একটি করে অর্জন লিখুন — প্রতিটি লাইন একটি বুলেট হবে।",
    expNumberHint: "সংখ্যা যোগ করুন, যেমন ৮০% / 80%",
    livePreview: "লাইভ প্রিভিউ — A4 — টাইপ করার সাথে সাথে আপডেট হয়",
    overflowNote: "এক পৃষ্ঠার বেশি — PDF-এ এখানে দেখানো সব পৃষ্ঠা থাকবে",
    pageLabel: "পৃষ্ঠা {page}",
    copyShareLink: "শেয়ার লিংক কপি করুন",
    copiedShare: "লিংক কপি হয়েছে — যেকোনো জায়গায় পেস্ট করুন!",
    cloudTitle: "ক্লাউডে সংরক্ষণ ও শর্ট লিংক",
    shortLinkSlug: "শর্ট লিংক স্লাগ",
    scanToOpen: "ফোনে খুলতে স্ক্যান করুন",
    qrHint: "ক্যামেরা কোডের দিকে তাক করুন",
    dragPhoto: "ছবিটি পুনঃস্থাপন করতে টেনে নিন",
    applyCrop: "এই ক্রপ ব্যবহার করুন",
    cancel: "বাতিল",
    undo: "পূর্বাবস্থায় ফিরুন",
    dismissUndo: "আনডু বার্তা বন্ধ করুন",
    closeShare: "শেয়ার উইন্ডো বন্ধ করুন",
    emailError: "সঠিক ইমেইল ঠিকানা লিখুন।",
    confirmClear: "আপনার বর্তমান CV মুছে ফেলবেন? এই পরিবর্তনটি ফিরিয়ে আনা যাবে।",
    clearSuccess: "আপনার CV মুছে ফেলা হয়েছে।",
    confirmExample: "বর্তমান ড্রাফটের পরিবর্তে {job} উদাহরণটি ব্যবহার করবেন? বর্তমান লেখা প্রতিস্থাপিত হবে।",
    exampleLoaded: "{job} উদাহরণ লোড হয়েছে।",
    confirmSample: "বর্তমান CV-এর পরিবর্তে নমুনা CV ব্যবহার করবেন? পরিবর্তনটি ফিরিয়ে আনা যাবে।",
    sampleLoaded: "নমুনা CV লোড হয়েছে।",
    sampleBanner: "এটা নমুনা তথ্য, আপনার CV নয়। এডিট করুন, অথবা খালি থেকে শুরু করুন।",
    startBlank: "খালি থেকে শুরু",
    validationEmail: "ইমেইল ঠিকানাটি সঠিক করুন।",
    validationExperience: "অসম্পূর্ণ কাজের অভিজ্ঞতা পূরণ করুন বা মুছে ফেলুন এবং তারিখ যাচাই করুন।",
    more: "আরও",
    buildYourCv: "আপনার CV তৈরি করুন",
    downloadShort: "ডাউনলোড",
    company: "কোম্পানি",
    startYear: "শুরুর বছর",
    endYear: "শেষের বছর",
    experienceDetails: "অভিজ্ঞতার বিবরণ",
    schoolOrUniversity: "স্কুল বা বিশ্ববিদ্যালয়",
    fieldOfStudy: "অধ্যয়নের ক্ষেত্র",
    degree: "ডিগ্রি",
    educationNotes: "শিক্ষা সংক্রান্ত নোট",
    projectName: "প্রকল্পের নাম",
    projectLink: "প্রকল্পের লিংক",
    projectDescription: "প্রকল্পের বিবরণ",
    shareTitle: "শেয়ার করার আগে", shareAudience: "এই লিংক যার কাছে থাকবে, সে আপনার CV দেখতে পারবে।", sharePhoto: "ছবি: গেস্ট শেয়ার লিংকে আপনার প্রোফাইল ছবি যুক্ত হয় না।", shareExpiry: "মেয়াদ: এই লিংকের স্বয়ংক্রিয় মেয়াদ শেষ হয় না।", shareRevocation: "বাতিল: বর্তমানে গেস্ট লিংক বাতিল করা যায় না। কেউ URL কপি করে রাখলে সে CV দেখতে পারবে। সংবেদনশীল তথ্য শেয়ার করবেন না।", shareEncoding: "CV-এর তথ্য URL-এর শেষাংশে এনকোড করা থাকে, এনক্রিপ্ট করা নয় এবং সার্ভারে গেস্ট CV হিসেবে সংরক্ষিত হয় না।", shareUrl: "আপনার শেয়ার লিংক", copyShare: "শেয়ার লিংক কপি করুন",  },
};

export type UiStringKey = keyof UiStrings;

export function uiStrings(lang: UiLang): UiStrings {
  return UI_STRINGS[lang];
}

const CV_LABELS: Record<CvLanguage, Record<string, string>> = {
  en: { profile: "Professional Summary", experience: "Experience", education: "Education", projects: "Projects", skills: "Skills", languages: "Languages", contact: "Contact", present: "Present", careerObjective:"Career Objective", personalDetails:"Personal Details", declaration:"Declaration", signature:"Signature", references:"References", fatherName:"Father's Name", motherName:"Mother's Name", dateOfBirth:"Date of Birth", nationality:"Nationality", religion:"Religion", maritalStatus:"Marital Status", presentAddress:"Present Address", permanentAddress:"Permanent Address", nid:"National ID (NID)", bloodGroup:"Blood Group", exam:"Exam", board:"Board/University", group:"Group/Subject", year:"Year", result:"Result", name:"Name", designation:"Designation", organization:"Organization" },
  pt: { profile: "Resumo Profissional", experience: "Experiência", education: "Educação", projects: "Projetos", skills: "Competências", languages: "Idiomas", contact: "Contacto", present: "Atual", careerObjective:"Objetivo Profissional", personalDetails:"Dados Pessoais", declaration:"Declaração", signature:"Assinatura", references:"Referências", fatherName:"Nome do Pai", motherName:"Nome da Mãe", dateOfBirth:"Data de Nascimento", nationality:"Nacionalidade", religion:"Religião", maritalStatus:"Estado Civil", presentAddress:"Morada Atual", permanentAddress:"Morada Permanente", nid:"Documento de Identidade", bloodGroup:"Grupo Sanguíneo", exam:"Exame", board:"Conselho/Universidade", group:"Grupo/Disciplina", year:"Ano", result:"Resultado", name:"Nome", designation:"Cargo", organization:"Organização" },
  es: { profile: "Resumen Profesional", experience: "Experiencia", education: "Educación", projects: "Proyectos", skills: "Habilidades", languages: "Idiomas", contact: "Contacto", present: "Actual", careerObjective:"Objetivo Profesional", personalDetails:"Datos Personales", declaration:"Declaración", signature:"Firma", references:"Referencias", fatherName:"Nombre del Padre", motherName:"Nombre de la Madre", dateOfBirth:"Fecha de Nacimiento", nationality:"Nacionalidad", religion:"Religión", maritalStatus:"Estado Civil", presentAddress:"Dirección Actual", permanentAddress:"Dirección Permanente", nid:"Documento de Identidad", bloodGroup:"Grupo Sanguíneo", exam:"Examen", board:"Junta/Universidad", group:"Grupo/Asignatura", year:"Año", result:"Resultado", name:"Nombre", designation:"Cargo", organization:"Organización" },
  fr: { profile: "Résumé professionnel", experience: "Expérience", education: "Formation", projects: "Projets", skills: "Compétences", languages: "Langues", contact: "Contact", present: "Présent", careerObjective:"Objectif Professionnel", personalDetails:"Informations Personnelles", declaration:"Déclaration", signature:"Signature", references:"Références", fatherName:"Nom du Père", motherName:"Nom de la Mère", dateOfBirth:"Date de Naissance", nationality:"Nationalité", religion:"Religion", maritalStatus:"État Civil", presentAddress:"Adresse Actuelle", permanentAddress:"Adresse Permanente", nid:"Carte d'Identité Nationale", bloodGroup:"Groupe Sanguin", exam:"Examen", board:"Conseil/Université", group:"Groupe/Matière", year:"Année", result:"Résultat", name:"Nom", designation:"Fonction", organization:"Organisation" },
  bn: { profile: "পেশাগত সারসংক্ষেপ", experience: "অভিজ্ঞতা", education: "শিক্ষা", projects: "প্রকল্প", skills: "দক্ষতা", languages: "ভাষা", contact: "যোগাযোগ", present: "বর্তমান", careerObjective:"ক্যারিয়ার উদ্দেশ্য", personalDetails:"ব্যক্তিগত তথ্য", declaration:"ঘোষণা", signature:"স্বাক্ষর", references:"রেফারেন্স", fatherName:"পিতার নাম", motherName:"মাতার নাম", dateOfBirth:"জন্ম তারিখ", nationality:"জাতীয়তা", religion:"ধর্ম", maritalStatus:"বৈবাহিক অবস্থা", presentAddress:"বর্তমান ঠিকানা", permanentAddress:"স্থায়ী ঠিকানা", nid:"জাতীয় পরিচয়পত্র (NID)", bloodGroup:"রক্তের গ্রুপ", exam:"পরীক্ষা", board:"বোর্ড/বিশ্ববিদ্যালয়", group:"বিভাগ/বিষয়", year:"সাল", result:"ফলাফল", name:"নাম", designation:"পদবি", organization:"প্রতিষ্ঠান" },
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
  careerObjective: string;
  personalDetails: string;
  declaration: string;
  signature: string;
  references: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  nationality: string;
  religion: string;
  maritalStatus: string;
  presentAddress: string;
  permanentAddress: string;
  nid: string;
  bloodGroup: string;
  exam: string;
  board: string;
  group: string;
  year: string;
  result: string;
  name: string;
  designation: string;
  organization: string;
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
    careerObjective: l.careerObjective,
    personalDetails: l.personalDetails,
    declaration: l.declaration,
    signature: l.signature,
    references: l.references,
    fatherName: l.fatherName,
    motherName: l.motherName,
    dateOfBirth: l.dateOfBirth,
    nationality: l.nationality,
    religion: l.religion,
    maritalStatus: l.maritalStatus,
    presentAddress: l.presentAddress,
    permanentAddress: l.permanentAddress,
    nid: l.nid,
    bloodGroup: l.bloodGroup,
    exam: l.exam,
    board: l.board,
    group: l.group,
    year: l.year,
    result: l.result,
    name: l.name,
    designation: l.designation,
    organization: l.organization,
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
      { title: "2. Pick a template", text: "Sixteen templates — international styles plus Bangladeshi/Asian formats like BD Govt/Bank — in ten colours, with an optional photo. Every template is clean and ready to send to employers." },
      { title: "3. Download or share", text: "Download a polished PDF for applications, or copy a share link for LinkedIn, WhatsApp and email. Done in minutes." },
    ],
    templatesTitle: "Pick your style",
    templatesSub: "Sixteen professional templates, ten accent colours and an optional photo. Switch anytime; your words stay the same.",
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
    stats: ["16 templates", "50+ job examples", "Free A4 PDF", "No watermark"],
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
      { title: "1. Preencha o formulário", text: "Nome, experiência, educação, competências — preencha os seus dados e veja o CV atualizar em direto. Sem conhecimentos de design." },
      { title: "2. Escolha um modelo", text: "Dezasseis modelos — estilos internacionais e formatos de Bangladesh/Ásia como BD Governo/Banco — em dez cores, com fotografia opcional. Todos prontos a enviar aos empregadores." },
      { title: "3. Descarregue ou partilhe", text: "Descarregue um PDF cuidado para candidaturas ou copie um link para LinkedIn, WhatsApp e email. Feito em minutos." },
    ],
    templatesTitle: "Escolha o seu estilo",
    templatesSub: "Dezasseis modelos profissionais, dez cores e uma fotografia opcional. Mude quando quiser; as suas palavras ficam iguais.",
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
    stats: ["16 modelos", "50+ exemplos de CV", "PDF grátis em A4", "Sem marca de água"],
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
      { title: "1. Completa el formulario", text: "Nombre, experiencia, educación, habilidades — completa tus datos y verás tu CV actualizarse en directo. Sin conocimientos de diseño." },
      { title: "2. Elige una plantilla", text: "Dieciséis plantillas — estilos internacionales y formatos de Bangladés/Asia como BD Gobierno/Banco — en diez colores, con foto opcional. Todas listas para enviar a empleadores." },
      { title: "3. Descarga o comparte", text: "Descarga un PDF cuidado para postularte o copia un enlace para LinkedIn, WhatsApp y correo. En minutos." },
    ],
    templatesTitle: "Elige tu estilo",
    templatesSub: "Dieciséis plantillas profesionales, diez colores y una foto opcional. Cambia cuando quieras; tus palabras se mantienen.",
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
    stats: ["16 plantillas", "50+ ejemplos de CV", "PDF gratuito en A4", "Sin marca de agua"],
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
      { title: "1. Remplissez le formulaire", text: "Nom, expérience, formation, compétences — renseignez vos informations et voyez votre CV se mettre à jour en direct. Aucune compétence en design requise." },
      { title: "2. Choisissez un modèle", text: "Seize modèles — styles internationaux et formats Bangladesh/Asie comme BD Gouvernement/Banque — en dix couleurs, avec photo facultative. Tous prêts à être envoyés aux employeurs." },
      { title: "3. Téléchargez ou partagez", text: "Téléchargez un PDF soigné pour vos candidatures, ou copiez un lien pour LinkedIn, WhatsApp et l’e-mail. En quelques minutes." },
    ],
    templatesTitle: "Choisissez votre style",
    templatesSub: "Seize modèles professionnels, dix couleurs d’accent et une photo optionnelle. Changez à tout moment ; vos textes restent les mêmes.",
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
    stats: ["16 modèles", "50+ exemples de CV", "PDF gratuit en A4", "Sans filigrane"],
  },
  bn: {
    navHow: "কীভাবে কাজ করে",
    navTemplates: "টেমপ্লেট",
    navFaq: "সাধারণ প্রশ্ন",
    createMyCv: "আমার CV তৈরি করুন",
    badge: "বিনামূল্যে · সাইন-আপ নেই · মিনিটেই প্রস্তুত",
    heroTitleA: "এমন একটি CV তৈরি করুন যা আপনাকে",
    heroTitleAccent: "চাকরি পাইয়ে দেবে",
    heroTitleB: "— একটি লিংক দিয়ে শেয়ার করুন।",
    heroBody: "আপনার তথ্য পূরণ করুন, একটি পেশাদার CV লাইভ তৈরি হতে দেখুন, তারপর PDF ডাউনলোড করুন বা যেকোনো নিয়োগকর্তাকে QuickCV শেয়ার লিংক পাঠান।",
    heroCta: "আমার CV তৈরি করুন — এটি বিনামূল্যে",
    seeTemplates: "টেমপ্লেট দেখুন",
    bullets: [
      "ATS-বান্ধব লেআউট যা নিয়োগকর্তার সিস্টেম পড়তে পারে",
      "ফোন, ট্যাবলেট ও কম্পিউটারে কাজ করে",
      "টাইপ করার সাথে সাথে ড্রাফট স্বয়ংক্রিয় সংরক্ষিত হয়",
    ],
    liveBadge: "লাইভ প্রিভিউ — এটি একটি আসল QuickCV টেমপ্লেট",
    howTitle: "তিন ধাপে প্রস্তুত",
    howSub: "বেশিরভাগ মানুষ দশ মিনিটের কম সময়ে QuickCV.cv-তে প্রথম CV শেষ করেন।",
    steps: [
      { title: "1. ফর্ম পূরণ করুন", text: "নাম, অভিজ্ঞতা, শিক্ষা, দক্ষতা — আপনার তথ্য লিখুন এবং সাথে সাথে CV আপডেট হতে দেখুন। কোনো ডিজাইন দক্ষতা লাগবে না।" },
      { title: "2. একটি টেমপ্লেট বেছে নিন", text: "ষোলোটি টেমপ্লেট — আন্তর্জাতিক স্টাইলসহ বিডি সরকারি/ব্যাংক জাতীয় বাংলাদেশি/এশীয় ফরম্যাট — দশটি রঙে, ঐচ্ছিক ছবিসহ। প্রতিটি টেমপ্লেট নিয়োগকর্তার কাছে পাঠানোর জন্য প্রস্তুত।" },
      { title: "3. ডাউনলোড বা শেয়ার করুন", text: "আবেদনের জন্য পরিপাটি একটি PDF ডাউনলোড করুন, অথবা LinkedIn, WhatsApp ও ইমেইলের জন্য একটি শেয়ার লিংক কপি করুন। মিনিটেই শেষ।" },
    ],
    templatesTitle: "আপনার স্টাইল বেছে নিন",
    templatesSub: "ষোলোটি পেশাদার টেমপ্লেট, দশটি অ্যাকসেন্ট রঙ ও একটি ঐচ্ছিক ছবি। যেকোনো সময় বদলান; আপনার লেখা একই থাকবে।",
    useTemplate: "এই টেমপ্লেট ব্যবহার করুন",
    featuresTitle: "কেন QuickCV.cv?",
    features: [
      { title: "বিনামূল্যে PDF ডাউনলোড", text: "আপনার CV দেখতে কোনো ওয়াটারমার্ক বা পেওয়াল নেই। প্রিন্ট-প্রস্তুত একটি A4 PDF ডাউনলোড করুন।" },
      { title: "এক-লিংক শেয়ারিং", text: "হারিয়ে যাওয়া ফাইলের বদলে নিয়োগকর্তাদের একটি মাত্র QuickCV লিংক পাঠান।" },
      { title: "সাইন-আপ লাগে না", text: "অতিথি হিসেবে সাথে সাথে শুরু করুন। আপনার ড্রাফট ব্রাউজারে স্বয়ংক্রিয় সংরক্ষিত হয়।" },
      { title: "আগে বিনামূল্যে", text: "QuickCV.cv চালুতে বিনামূল্যে। পরে ঐচ্ছিক Pro ফিচার আসতে পারে — মৌলিক সুবিধা বিনামূল্যেই থাকবে।" },
    ],
    faqTitle: "সাধারণ প্রশ্ন",
    faqs: [
      ["QuickCV.cv কি সত্যিই বিনামূল্যে?", "হ্যাঁ — তৈরি করা, PDF ডাউনলোড করা এবং লিংক শেয়ার করা বিনামূল্যে। পরে আমরা ঐচ্ছিক Pro টেমপ্লেট যোগ করতে পারি, কিন্তু মূল বিল্ডার বিনামূল্যেই থাকবে।"],
      ["আমার কি অ্যাকাউন্ট তৈরি করতে হবে?", "না। বিল্ডার খুলে লেখা শুরু করুন। আপনার ড্রাফট ব্রাউজারে স্বয়ংক্রিয় সংরক্ষিত হয়। ক্লাউডে সংরক্ষণের জন্য বিনামূল্যে অ্যাকাউন্ট পাওয়া যায়।"],
      ["শেয়ার লিংক কীভাবে কাজ করে?", "বিল্ডারে শেয়ার-এ ক্লিক করলে আমরা একটি লিংক কপি করি। যার কাছে লিংকটি আছে তিনি আপনার CV দেখতে ও PDF ডাউনলোড করতে পারবেন।"],
      ["আমার CV কি আবেদন ব্যবস্থায় (ATS) কাজ করবে?", "আমাদের টেমপ্লেটে স্ট্যান্ডার্ড শিরোনাম ও আসল, নির্বাচনযোগ্য টেক্সট ব্যবহৃত হয়, তাই ATS সিস্টেম সেগুলো পড়তে পারে। Compact সবচেয়ে ঘন ATS-নিরাপদ পছন্দ; Professional ও Minimal-ও চমৎকার।"],
    ],
    ctaTitle: "আপনার পরবর্তী চাকরি শুরু হোক আরও ভালো একটি CV দিয়ে।",
    ctaBody: "তৈরি করুন, ডাউনলোড করুন, শেয়ার করুন — কফি ঠান্ডা হওয়ার আগেই।",
    ctaButton: "আমার বিনামূল্যে CV তৈরি করুন",
    footerTagline: "তৈরি করুন · শেয়ার করুন · ডাউনলোড করুন — চাকরিপ্রার্থীদের জন্য ♥ দিয়ে তৈরি।",
    startCv: "আমার CV শুরু করুন",
    examplesLink: "পেশা অনুযায়ী CV উদাহরণ",
    guidesLink: "CV গাইড",
    stats: ["16টি টেমপ্লেট", "50+ চাকরির উদাহরণ", "বিনামূল্যে A4 PDF", "কোনো ওয়াটারমার্ক নেই"],
  },
};

export interface TemplatePageStrings {
  eyebrow: string;
  title: string;
  intro: string;
  tplCatIntl: string;
  tplCatBdAsia: string;
  useTemplate: string;
  viewDetails: string;
  popularStyles: string;
  popularStylesIntro: string;
  unsureTitle: string;
  unsureBody: string;
  buildCta: string;
  presets: string[];
  templates: Record<string, { name: string; description: string; bestFor: string[] }>;
}

export const TEMPLATE_PAGE_STRINGS: Record<UiLang, TemplatePageStrings> = {
  en: {
    eyebrow: "Free CV templates",
    title: "CV templates for every job — download free as PDF",
    intro: "Sixteen templates, ten accent colours and an optional photo. Every template generates a clean A4 PDF — no signup, no watermark. Switch anytime; your words stay the same.",
    tplCatIntl: "International",
    tplCatBdAsia: "Bangladeshi / Asian",
    useTemplate: "Use this template",
    viewDetails: "View details",
    popularStyles: "Popular styles",
    popularStylesIntro: "Every template × colour combination is one click away in the builder. Start with a preset, change anything later.",
    unsureTitle: "Not sure which template fits?",
    unsureBody: "Start with Professional — it’s safe everywhere. You can switch templates anytime without retyping a word.",
    buildCta: "Build my CV — it’s free",
    presets: ["Professional · Navy", "Modern · Royal Blue", "Creative · Burgundy", "Executive · Bronze", "Minimal · Slate", "Compact · Teal"],
    templates: {
      professional: { name: "Professional", description: "Classic, centered header. Safe for any industry and ATS-friendly.", bestFor: ["Corporate roles", "Finance & administration", "First CVs"] },
      modern: { name: "Modern", description: "Coloured sidebar layout. Bold, contemporary, great for tech & marketing.", bestFor: ["Tech & startups", "Marketing", "Designers"] },
      minimal: { name: "Minimal", description: "Lots of whitespace, clean typography. Understated and elegant.", bestFor: ["Experienced professionals", "Academia", "Consultants"] },
      executive: { name: "Executive", description: "Serif elegance with fine rules and generous spacing. Boardroom-ready.", bestFor: ["Managers & senior roles", "Finance & law", "Senior leadership"] },
      creative: { name: "Creative", description: "Bold coloured header band. Great for design, marketing and portfolios.", bestFor: ["Design & portfolios", "Marketing & social media", "Media & content"] },
      compact: { name: "Compact", description: "Dense single-column layout that fits more on one page. Fully ATS-safe text.", bestFor: ["ATS applications", "Long work histories", "One-page constraints"] },
      timeline: { name: "Timeline", description: "Dates in a left column with a fine guide line, so your career reads at a glance. Single reading flow, ATS-safe.", bestFor: ["Career progression", "Project-based work", "Mid-level professionals"] },
      bold: { name: "Bold", description: "Large left-aligned name under a thick accent bar, with plain-text skills in clean columns. Confident and ATS-safe.", bestFor: ["Sales & business roles", "Leadership applications", "Standing out on one page"] },
      "bd-govt": { name: "BD Govt / Bank", description: "Bangladesh government and bank CV format with personal details, education table, declaration and signature.", bestFor: ["Bangladesh government jobs", "Bank applications", "NGO / formal CVs"] },
      "bd-classic": { name: "BD Classic", description: "Traditional Bangladeshi biodata style with serif headings, photo top-right, personal details and education tables, declaration and signature.", bestFor: ["Bangladesh government jobs", "Bank applications", "Formal biodata CVs"] },
      "bd-modern": { name: "BD Modern", description: "Bangladeshi CV with an accent photo header band, sidebar personal details and a clean education table.", bestFor: ["Bank and corporate jobs in Bangladesh", "Modern BD applications", "NGO / formal CVs"] },
      "asia-biodata": { name: "Asia Biodata", description: "Table-heavy biodata format used across Bangladesh, India and Pakistan for government and private applications.", bestFor: ["South Asian government applications", "Biodata requests", "Formal table formats"] },
      "bd-govt-2": { name: "BD Govt Classic 2", description: "Second Bangladesh government format with personal details and education table.", bestFor: ["Bangladesh government jobs", "Bank applications"] },
      "bank-modern": { name: "Bank Modern", description: "Modern bank CV format for Bangladesh with clean tables.", bestFor: ["Bank applications", "Corporate jobs"] },
      "creative-dark": { name: "Creative Dark", description: "Dark creative header for design and marketing roles.", bestFor: ["Design & portfolios", "Marketing"] },
      "minimal-serif": { name: "Minimal Serif", description: "Minimal serif layout, calm and formal.", bestFor: ["Formal applications", "Academia"] },
    },
  },
  pt: {
    eyebrow: "Modelos de CV gratuitos",
    title: "Modelos de CV para todas as profissões — descarregue grátis em PDF",
    intro: "Dezasseis modelos, dez cores de destaque e uma fotografia opcional. Cada modelo cria um PDF A4 limpo, sem registo nem marca de água. Mude quando quiser; o texto mantém-se.",
    tplCatIntl: "Internacional",
    tplCatBdAsia: "Bangladesh / Ásia",
    useTemplate: "Usar este modelo",
    viewDetails: "Ver detalhes",
    popularStyles: "Estilos populares",
    popularStylesIntro: "Cada combinação de modelo e cor está a um clique no criador. Comece com uma opção predefinida e altere o que quiser mais tarde.",
    unsureTitle: "Não sabe qual modelo escolher?",
    unsureBody: "Comece pelo Profissional — é adequado a qualquer setor. Pode mudar de modelo quando quiser, sem voltar a escrever nada.",
    buildCta: "Criar o meu CV — é grátis",
    presets: ["Profissional · Azul-marinho", "Moderno · Azul-real", "Criativo · Bordô", "Executivo · Bronze", "Minimalista · Ardósia", "Compacto · Verde-azulado"],
    templates: {
      professional: { name: "Profissional", description: "Cabeçalho clássico e centralizado. Adequado a qualquer setor e compatível com ATS.", bestFor: ["Funções empresariais", "Finanças e administração", "Primeiros CV"] },
      modern: { name: "Moderno", description: "Estrutura com barra lateral colorida. Arrojado e atual, ideal para tecnologia e marketing.", bestFor: ["Tecnologia e startups", "Marketing", "Designers"] },
      minimal: { name: "Minimalista", description: "Muito espaço em branco e tipografia limpa. Discreto e elegante.", bestFor: ["Profissionais experientes", "Meio académico", "Consultores"] },
      executive: { name: "Executivo", description: "Elegância serifada, linhas finas e espaçamento generoso. Pronto para cargos de direção.", bestFor: ["Gestores e cargos sénior", "Finanças e direito", "Liderança sénior"] },
      creative: { name: "Criativo", description: "Faixa de cabeçalho com cor forte. Ideal para design, marketing e portefólios.", bestFor: ["Design e portefólios", "Marketing e redes sociais", "Media e conteúdos"] },
      compact: { name: "Compacto", description: "Estrutura densa de coluna única que permite incluir mais informação numa página. Texto totalmente compatível com ATS.", bestFor: ["Candidaturas com ATS", "Percursos profissionais longos", "Limite de uma página"] },
      timeline: { name: "Cronologia", description: "Datas numa coluna à esquerda com uma linha-guia fina, para ler o percurso de relance. Leitura em fluxo único, compatível com ATS.", bestFor: ["Evolução de carreira", "Trabalho por projetos", "Profissionais de nível intermédio"] },
      bold: { name: "Destaque", description: "Nome grande alinhado à esquerda sob uma barra de cor espessa, com competências em texto simples e colunas limpas. Confiante e compatível com ATS.", bestFor: ["Vendas e negócios", "Candidaturas de liderança", "Destacar-se numa página"] },
      "bd-govt": { name: "BD Governo / Banco", description: "Formato de CV para governo e bancos de Bangladesh com dados pessoais, tabela de formação, declaração e assinatura.", bestFor: ["Empregos públicos em Bangladesh", "Candidaturas bancárias", "ONG / CV formal"] },
      "bd-classic": { name: "BD Clássico", description: "Estilo biodata tradicional de Bangladesh com títulos serifados, foto no canto superior direito, tabelas de dados pessoais e formação, declaração e assinatura.", bestFor: ["Empregos públicos em Bangladesh", "Candidaturas bancárias", "Biodata formal"] },
      "bd-modern": { name: "BD Moderno", description: "CV de Bangladesh com faixa de foto em cor de destaque, detalhes pessoais na barra lateral e tabela de formação limpa.", bestFor: ["Bancos e empresas em Bangladesh", "Candidaturas modernas", "ONG / CV formal"] },
      "asia-biodata": { name: "Biodata Ásia", description: "Formato biodata com muitas tabelas usado em Bangladesh, Índia e Paquistão para candidaturas públicas e privadas.", bestFor: ["Candidaturas públicas na Ásia do Sul", "Pedidos de biodata", "Formatos formais em tabela"] },
      "bd-govt-2": { name: "BD Govt Classic 2", description: "Second Bangladesh government format with personal details and education table.", bestFor: ["Bangladesh government jobs", "Bank applications"] },
      "bank-modern": { name: "Bank Modern", description: "Modern bank CV format for Bangladesh with clean tables.", bestFor: ["Bank applications", "Corporate jobs"] },
      "creative-dark": { name: "Creative Dark", description: "Dark creative header for design and marketing roles.", bestFor: ["Design & portfolios", "Marketing"] },
      "minimal-serif": { name: "Minimal Serif", description: "Minimal serif layout, calm and formal.", bestFor: ["Formal applications", "Academia"] },
    },
  },
  es: {
    eyebrow: "Plantillas de CV gratis",
    title: "Plantillas de CV para cualquier empleo — descarga gratis en PDF",
    intro: "Dieciséis plantillas, doce colores de acento y una foto opcional. Cada plantilla genera un PDF A4 limpo, sin registro ni marca de agua. Cambia cuando quieras; tu texto se mantiene.",
    tplCatIntl: "Internacional",
    tplCatBdAsia: "Bangladés / Asia",
    useTemplate: "Usar esta plantilla",
    viewDetails: "Ver detalles",
    popularStyles: "Estilos populares",
    popularStylesIntro: "Cada combinación de plantilla y color está a un clic en el creador. Empieza con un estilo predeterminado y cambia lo que quieras después.",
    unsureTitle: "¿No sabes qué plantilla elegir?",
    unsureBody: "Empieza con Profesional: es adecuada para cualquier sector. Puedes cambiar de plantilla cuando quieras sin volver a escribir nada.",
    buildCta: "Crear mi CV — es gratis",
    presets: ["Profesional · Azul marino", "Moderno · Azul real", "Creativo · Borgoña", "Ejecutivo · Bronce", "Minimalista · Pizarra", "Compacto · Verde azulado"],
    templates: {
      professional: { name: "Profesional", description: "Encabezado clásico y centrado. Adecuada para cualquier sector y compatible con ATS.", bestFor: ["Puestos corporativos", "Finanzas y administración", "Primeros CV"] },
      modern: { name: "Moderno", description: "Diseño con barra lateral de color. Atrevido y actual, ideal para tecnología y marketing.", bestFor: ["Tecnología y startups", "Marketing", "Diseñadores"] },
      minimal: { name: "Minimalista", description: "Mucho espacio en blanco y tipografía limpia. Discreta y elegante.", bestFor: ["Profesionales con experiencia", "Ámbito académico", "Consultores"] },
      executive: { name: "Ejecutivo", description: "Elegancia serif, líneas finas y espacios amplios. Lista para puestos directivos.", bestFor: ["Gerentes y puestos sénior", "Finanzas y derecho", "Alta dirección"] },
      creative: { name: "Creativo", description: "Franja superior de color intenso. Ideal para diseño, marketing y portafolios.", bestFor: ["Diseño y portafolios", "Marketing y redes sociales", "Medios y contenido"] },
      compact: { name: "Compacto", description: "Diseño denso de una columna que permite incluir más en una página. Texto totalmente compatible con ATS.", bestFor: ["Solicitudes con ATS", "Trayectorias laborales largas", "Límite de una página"] },
      timeline: { name: "Cronología", description: "Fechas en una columna a la izquierda con una línea guía fina para leer tu trayectoria de un vistazo. Lectura lineal, compatible con ATS.", bestFor: ["Evolución profesional", "Trabajo por proyectos", "Perfiles de nivel intermedio"] },
      bold: { name: "Destacado", description: "Nombre grande alineado a la izquierda bajo una barra de color gruesa, con habilidades en texto simple y columnas limpias. Seguro y compatible con ATS.", bestFor: ["Ventas y negocios", "Candidaturas de liderazgo", "Destacar en una página"] },
      "bd-govt": { name: "BD Gobierno / Banco", description: "Formato de CV para gobierno y bancos de Bangladesh con datos personales, tabla de estudios, declaración y firma.", bestFor: ["Empleos públicos en Bangladesh", "Solicitudes bancarias", "ONG / CV formal"] },
      "bd-classic": { name: "BD Clásico", description: "Estilo biodata tradicional de Bangladesh con títulos serif, foto arriba a la derecha, tablas de datos personales y educación, declaración y firma.", bestFor: ["Empleos públicos en Bangladesh", "Solicitudes bancarias", "Biodata formal"] },
      "bd-modern": { name: "BD Moderno", description: "CV de Bangladesh con banda de foto en color de acento, datos personales en barra lateral y tabla de educación limpia.", bestFor: ["Bancos y empresas en Bangladesh", "Solicitudes modernas", "ONG / CV formal"] },
      "asia-biodata": { name: "Biodata Asia", description: "Formato biodata con muchas tablas usado en Bangladesh, India y Pakistán para solicitudes públicas y privadas.", bestFor: ["Solicitudes públicas en Asia del Sur", "Solicitudes de biodata", "Formatos formales en tabla"] },
      "bd-govt-2": { name: "BD Govt Classic 2", description: "Second Bangladesh government format with personal details and education table.", bestFor: ["Bangladesh government jobs", "Bank applications"] },
      "bank-modern": { name: "Bank Modern", description: "Modern bank CV format for Bangladesh with clean tables.", bestFor: ["Bank applications", "Corporate jobs"] },
      "creative-dark": { name: "Creative Dark", description: "Dark creative header for design and marketing roles.", bestFor: ["Design & portfolios", "Marketing"] },
      "minimal-serif": { name: "Minimal Serif", description: "Minimal serif layout, calm and formal.", bestFor: ["Formal applications", "Academia"] },
    },
  },
  fr: {
    eyebrow: "Modèles de CV gratuits",
    title: "Des modèles de CV pour chaque métier — téléchargez gratuitement en PDF",
    intro: "Seize modèles, douze couleurs d’accent et une photo facultative. Chaque modèle produit un PDF A4 propre, sans inscription ni filigrane. Changez à tout moment ; votre texte reste identique.",
    tplCatIntl: "International",
    tplCatBdAsia: "Bangladesh / Asie",
    useTemplate: "Utiliser ce modèle",
    viewDetails: "Voir les détails",
    popularStyles: "Styles populaires",
    popularStylesIntro: "Chaque combinaison de modèle et de couleur est accessible en un clic dans le créateur. Commencez par un préréglage et modifiez-le ensuite.",
    unsureTitle: "Vous ne savez pas quel modèle choisir ?",
    unsureBody: "Commencez par Professionnel — il convient à tous les secteurs. Vous pouvez changer de modèle à tout moment sans rien retaper.",
    buildCta: "Créer mon CV — c’est gratuit",
    presets: ["Professionnel · Bleu marine", "Moderne · Bleu roi", "Créatif · Bordeaux", "Exécutif · Bronze", "Minimaliste · Ardoise", "Compact · Sarcelle"],
    templates: {
      professional: { name: "Professionnel", description: "En-tête classique centré. Convient à tous les secteurs et compatible ATS.", bestFor: ["Fonctions en entreprise", "Finance et administration", "Premiers CV"] },
      modern: { name: "Moderne", description: "Mise en page avec une barre latérale colorée. Audacieuse et actuelle, idéale pour la tech et le marketing.", bestFor: ["Tech et startups", "Marketing", "Designers"] },
      minimal: { name: "Minimaliste", description: "Beaucoup d’espace blanc et une typographie épurée. Sobre et élégant.", bestFor: ["Professionnels expérimentés", "Milieu universitaire", "Consultants"] },
      executive: { name: "Exécutif", description: "Élégance des caractères serif, lignes fines et espacement généreux. Adapté aux postes de direction.", bestFor: ["Managers et postes seniors", "Finance et droit", "Direction générale"] },
      creative: { name: "Créatif", description: "Bandeau supérieur fortement coloré. Idéal pour le design, le marketing et les portfolios.", bestFor: ["Design et portfolios", "Marketing et réseaux sociaux", "Médias et contenu"] },
      compact: { name: "Compact", description: "Mise en page dense sur une colonne pour intégrer davantage de contenu sur une page. Texte entièrement compatible ATS.", bestFor: ["Candidatures avec ATS", "Parcours professionnels longs", "Contrainte d’une page"] },
      timeline: { name: "Chronologie", description: "Dates dans une colonne à gauche avec un fin trait de repère pour lire le parcours d’un coup d’œil. Lecture linéaire, compatible ATS.", bestFor: ["Évolution de carrière", "Travail par projets", "Profils intermédiaires"] },
      bold: { name: "Affirmé", description: "Grand nom aligné à gauche sous une épaisse barre de couleur, compétences en texte simple sur colonnes nettes. Confiant et compatible ATS.", bestFor: ["Vente et affaires", "Candidatures de direction", "Se démarquer sur une page"] },
      "bd-govt": { name: "BD Gouvernement / Banque", description: "Format de CV Bangladesh pour le public et les banques avec informations personnelles, tableau d'études, déclaration et signature.", bestFor: ["Emplois publics au Bangladesh", "Candidatures bancaires", "ONG / CV formel"] },
      "bd-classic": { name: "BD Classique", description: "Style biodata traditionnel du Bangladesh avec titres serif, photo en haut à droite, tableaux d'informations personnelles et d'études, déclaration et signature.", bestFor: ["Emplois publics au Bangladesh", "Candidatures bancaires", "Biodata formel"] },
      "bd-modern": { name: "BD Moderne", description: "CV du Bangladesh avec bandeau photo aux couleurs d'accent, informations personnelles en colonne latérale et tableau d'études épuré.", bestFor: ["Banques et entreprises au Bangladesh", "Candidatures modernes", "ONG / CV formel"] },
      "asia-biodata": { name: "Biodata Asie", description: "Format biodata riche en tableaux utilisé au Bangladesh, en Inde et au Pakistan pour les candidatures publiques et privées.", bestFor: ["Candidatures publiques en Asie du Sud", "Demandes de biodata", "Formats formels en tableaux"] },
      "bd-govt-2": { name: "BD Govt Classic 2", description: "Second Bangladesh government format with personal details and education table.", bestFor: ["Bangladesh government jobs", "Bank applications"] },
      "bank-modern": { name: "Bank Modern", description: "Modern bank CV format for Bangladesh with clean tables.", bestFor: ["Bank applications", "Corporate jobs"] },
      "creative-dark": { name: "Creative Dark", description: "Dark creative header for design and marketing roles.", bestFor: ["Design & portfolios", "Marketing"] },
      "minimal-serif": { name: "Minimal Serif", description: "Minimal serif layout, calm and formal.", bestFor: ["Formal applications", "Academia"] },
    },
  },
  bn: {
    eyebrow: "বিনামূল্যের CV টেমপ্লেট",
    title: "সব ধরনের চাকরির জন্য CV টেমপ্লেট — বিনামূল্যে PDF ডাউনলোড করুন",
    intro: "ষোলোটি টেমপ্লেট, দশটি অ্যাকসেন্ট রং এবং ঐচ্ছিক ছবি। প্রতিটি টেমপ্লেট থেকে পরিষ্কার A4 PDF তৈরি হয়—সাইন-আপ বা ওয়াটারমার্ক নেই। যেকোনো সময় বদলান; আপনার লেখা একই থাকবে।",
    tplCatIntl: "আন্তর্জাতিক",
    tplCatBdAsia: "বাংলাদেশি / এশীয়",
    useTemplate: "এই টেমপ্লেট ব্যবহার করুন",
    viewDetails: "বিস্তারিত দেখুন",
    popularStyles: "জনপ্রিয় স্টাইল",
    popularStylesIntro: "বিল্ডারে এক ক্লিকেই প্রতিটি টেমপ্লেট ও রঙের সমন্বয় পাবেন। একটি প্রিসেট দিয়ে শুরু করে পরে যেকোনো কিছু বদলাতে পারবেন।",
    unsureTitle: "কোন টেমপ্লেটটি বেছে নেবেন বুঝতে পারছেন না?",
    unsureBody: "Professional দিয়ে শুরু করুন—এটি সব ধরনের শিল্পক্ষেত্রের জন্য উপযোগী। কিছু পুনরায় না লিখেই যেকোনো সময় টেমপ্লেট বদলাতে পারবেন।",
    buildCta: "আমার CV তৈরি করুন — বিনামূল্যে",
    presets: ["পেশাদার · নেভি", "আধুনিক · রয়্যাল ব্লু", "সৃজনশীল · বারগান্ডি", "নির্বাহী · ব্রোঞ্জ", "মিনিমাল · স্লেট", "কমপ্যাক্ট · টিল"],
    templates: {
      professional: { name: "পেশাদার", description: "ক্লাসিক, মাঝখানে সাজানো হেডার। যেকোনো শিল্পক্ষেত্রের জন্য উপযোগী এবং ATS-বান্ধব।", bestFor: ["করপোরেট পদ", "অর্থ ও প্রশাসন", "প্রথম CV"] },
      modern: { name: "আধুনিক", description: "রঙিন সাইডবার লেআউট। আধুনিক ও নজরকাড়া—প্রযুক্তি ও মার্কেটিংয়ের জন্য ভালো।", bestFor: ["প্রযুক্তি ও স্টার্টআপ", "মার্কেটিং", "ডিজাইনার"] },
      minimal: { name: "মিনিমাল", description: "প্রচুর ফাঁকা জায়গা ও পরিষ্কার টাইপোগ্রাফি। সংযত ও মার্জিত।", bestFor: ["অভিজ্ঞ পেশাজীবী", "শিক্ষাক্ষেত্র", "পরামর্শক"] },
      executive: { name: "এক্সিকিউটিভ", description: "সেরিফ ফন্টের আভিজাত্য, সূক্ষ্ম রেখা ও পর্যাপ্ত ফাঁকা জায়গা। উচ্চপদস্থ পদের জন্য উপযোগী।", bestFor: ["ব্যবস্থাপক ও সিনিয়র পদ", "অর্থ ও আইন", "জ্যেষ্ঠ নেতৃত্ব"] },
      creative: { name: "সৃজনশীল", description: "গাঢ় রঙের হেডার ব্যান্ড। ডিজাইন, মার্কেটিং ও পোর্টফোলিওর জন্য দারুণ।", bestFor: ["ডিজাইন ও পোর্টফোলিও", "মার্কেটিং ও সামাজিক মাধ্যম", "মিডিয়া ও কনটেন্ট"] },
      compact: { name: "কমপ্যাক্ট", description: "ঘন এক-কলামের লেআউট, যাতে এক পৃষ্ঠায় বেশি তথ্য রাখা যায়। সম্পূর্ণ ATS-বান্ধব টেক্সট।", bestFor: ["ATS আবেদন", "দীর্ঘ কর্ম-অভিজ্ঞতা", "এক পৃষ্ঠার সীমা"] },
      timeline: { name: "টাইমলাইন", description: "বাম কলামে তারিখ ও সূক্ষ্ম গাইড লাইন, যাতে ক্যারিয়ার এক নজরে পড়া যায়। একক পঠনধারা, ATS-বান্ধব।", bestFor: ["ক্যারিয়ার অগ্রগতি", "প্রকল্পভিত্তিক কাজ", "মধ্যম পর্যায়ের পেশাজীবী"] },
      bold: { name: "বোল্ড", description: "মোটা অ্যাকসেন্ট বারের নিচে বাম-সারিবদ্ধ বড় নাম এবং পরিচ্ছন্ন কলামে সাধারণ টেক্সটের দক্ষতা। আত্মবিশ্বাসী ও ATS-বান্ধব।", bestFor: ["সেলস ও ব্যবসা", "নেতৃত্বের আবেদন", "এক পৃষ্ঠায় আলাদা হয়ে ওঠা"] },
      "bd-govt": { name: "বিডি সরকারি / ব্যাংক", description: "বাংলাদেশ সরকারি ও ব্যাংক চাকরির CV ফরম্যাট—ব্যক্তিগত তথ্য, শিক্ষার সারণি, ঘোষণা ও স্বাক্ষরসহ।", bestFor: ["বাংলাদেশ সরকারি চাকরি", "ব্যাংক আবেদন", "এনজিও / আনুষ্ঠানিক CV"] },
      "bd-classic": { name: "বিডি ক্লাসিক", description: "সেরিফ শিরোনাম, উপরে-ডানে ছবি, ব্যক্তিগত তথ্য ও শিক্ষার সারণি, ঘোষণা ও স্বাক্ষরসহ প্রচলিত বাংলাদেশি বায়োডাটা স্টাইল।", bestFor: ["বাংলাদেশ সরকারি চাকরি", "ব্যাংক আবেদন", "আনুষ্ঠানিক বায়োডাটা"] },
      "bd-modern": { name: "বিডি মডার্ন", description: "অ্যাকসেন্ট রঙের ছবি হেডার ব্যান্ড, পাশে ব্যক্তিগত তথ্য ও পরিষ্কার শিক্ষা সারণিসহ বাংলাদেশি CV।", bestFor: ["বাংলাদেশে ব্যাংক ও কর্পোরেট চাকরি", "আধুনিক আবেদন", "এনজিও / আনুষ্ঠানিক CV"] },
      "asia-biodata": { name: "এশিয়া বায়োডাটা", description: "বাংলাদেশ, ভারত ও পাকিস্তানে সরকারি ও বেসরকারি আবেদনে ব্যবহৃত সারণি-নির্ভর বায়োডাটা ফরম্যাট।", bestFor: ["দক্ষিণ এশিয়ার সরকারি আবেদন", "বায়োডাটা চাহিদা", "আনুষ্ঠানিক সারণি ফরম্যাট"] },
      "bd-govt-2": { name: "বিডি সরকারি ক্লাসিক ২", description: "ব্যক্তিগত তথ্য ও শিক্ষার সারণিসহ বাংলাদেশ সরকারি ফরম্যাটের দ্বিতীয় সংস্করণ।", bestFor: ["বাংলাদেশ সরকারি চাকরি", "ব্যাংক আবেদন"] },
      "bank-modern": { name: "ব্যাংক মডার্ন", description: "পরিষ্কার সারণিসহ বাংলাদেশের জন্য আধুনিক ব্যাংক CV ফরম্যাট।", bestFor: ["ব্যাংক আবেদন", "কর্পোরেট চাকরি"] },
      "creative-dark": { name: "সৃজনশীল ডার্ক", description: "ডিজাইন ও মার্কেটিং পদের জন্য গাঢ় সৃজনশীল হেডার।", bestFor: ["ডিজাইন ও পোর্টফোলিও", "মার্কেটিং"] },
      "minimal-serif": { name: "মিনিমাল সেরিফ", description: "মিনিমাল সেরিফ লেআউট, শান্ত ও আনুষ্ঠানিক।", bestFor: ["আনুষ্ঠানিক আবেদন", "শিক্ষাক্ষেত্র"] },
    },
  },
};



export const EXAMPLE_CARD_STRINGS = {
  "en": {
    "marketing": {
      "title": "Marketing CV Example",
      "description": "A results-led marketing CV featuring social growth, paid campaigns and traffic-driving content. Replace the figures with your own achievements."
    },
    "teacher": {
      "title": "Teacher CV Example",
      "description": "For primary and secondary teachers, showcasing classroom outcomes, curriculum expertise and parent communication."
    },
    "developer": {
      "title": "Developer CV Example",
      "description": "For frontend and full-stack roles, with skills first, linked projects and a modern layout tech recruiters expect."
    },
    "administrator": {
      "title": "Administrator CV Example",
      "description": "Highlights organisation, accuracy and office software in a compact, ATS-friendly one-page layout."
    },
    "designer": {
      "title": "Designer CV Example",
      "description": "A creative CV with portfolio links and Figma and Adobe skills, presented for design hiring managers."
    },
    "sales": {
      "title": "Sales CV Example",
      "description": "Numbers-led sales experience: targets, revenue and new clients in an executive B2B-ready layout."
    },
    "nurse": {
      "title": "Nurse CV Example",
      "description": "For hospital and clinic roles, putting clinical skills, certifications and patient outcomes first."
    },
    "accountant": {
      "title": "Accountant CV Example",
      "description": "Showcases reconciliations, VAT, payroll and audit support in a compact ATS-friendly layout."
    },
    "engineer": {
      "title": "Engineer CV Example",
      "description": "For construction and infrastructure roles, quantifying projects, site work and certifications."
    },
    "customer-service": {
      "title": "Customer Service CV Example",
      "description": "Highlights satisfaction, first-contact resolution and languages in a friendly professional layout."
    },
    "student": {
      "title": "Student CV Example (First Job)",
      "description": "For first-time applicants, presenting education, projects, volunteering and skills without work history."
    },
    "receptionist": {
      "title": "Receptionist CV Example",
      "description": "Highlights first impressions, switchboard, booking systems and languages in a clean minimal layout."
    },
    "manager": {
      "title": "Manager CV Example",
      "description": "For operations managers and team leads, showcasing budgets, team growth and process improvements."
    },
    "driver": {
      "title": "Driver CV Example",
      "description": "Shows licence categories, a clean record and route experience in a compact ATS-friendly format."
    },
    "chef": {
      "title": "Chef CV Example",
      "description": "For hotel and restaurant kitchens, featuring covers served, cuisine strengths and hygiene certifications."
    },
    "electrician": {
      "title": "Electrician CV Example",
      "description": "Highlights certifications, voltage experience and safety record in a compact layout."
    },
    "cashier": {
      "title": "Cashier CV Example",
      "description": "Focuses on till reconciliation, queue speed and loss prevention in a clear retail-ready layout."
    },
    "security-guard": {
      "title": "Security Guard CV Example",
      "description": "Presents licence, incident record and post experience in a concise professional layout."
    },
    "hairdresser": {
      "title": "Hairdresser CV Example",
      "description": "Showcases daily clients, services and salon experience in a creative, readable layout."
    },
    "project-manager": {
      "title": "Project Manager CV Example",
      "description": "Highlights budgets, deadlines and team sizes delivered in an executive project-leadership layout."
    },
    "data-entry": {
      "title": "Data Entry Operator CV Example",
      "description": "A data entry CV example showing speed, accuracy and software skills for office and freelance roles in Bangladesh and beyond."
    },
    "ngo-officer": {
      "title": "NGO Field Officer CV Example",
      "description": "An NGO CV example for field and program roles, highlighting community work, reporting and donor-funded project experience."
    },
    "pharma-sales": {
      "title": "Pharmaceutical Sales Rep CV Example",
      "description": "A pharma sales CV example showing doctor coverage, sales growth and product knowledge for pharmaceutical companies."
    },
    "waiter": {
      "title": "Waiter CV Example",
      "description": "A waiter CV example for restaurants and hotels, highlighting customer service, order accuracy and busy-shift experience."
    },
    "call-center": {
      "title": "Call Center Agent CV Example",
      "description": "A call center CV example focused on call handling, customer satisfaction and issue resolution for BPO and telecom roles."
    },
    "hr-officer": {
      "title": "HR Officer CV Example",
      "description": "An HR CV example showing recruitment, payroll support and employee relations for corporate and factory HR roles."
    },
    "admin-officer": {
      "title": "Admin Officer CV Example",
      "description": "An admin officer CV example for office administration roles, showing coordination, records and vendor management skills."
    },
    "pharmacist": {
      "title": "Pharmacist CV Example",
      "description": "A pharmacist CV example for retail and hospital pharmacy roles, highlighting dispensing, counseling and inventory control."
    },
    "lab-technician": {
      "title": "Lab Technician CV Example",
      "description": "A lab technician CV example for diagnostic and industrial labs, showing sample handling, testing and safety compliance."
    },
    "digital-marketer": {
      "title": "Digital Marketer CV Example",
      "description": "A digital marketing CV example showing campaign results, SEO and paid ads skills for agencies and in-house roles."
    },
    "content-writer": {
      "title": "Content Writer CV Example",
      "description": "A content writer CV example showing published work, SEO writing and clear communication for media and marketing teams."
    },
    "mechanical-engineer": {
      "title": "Mechanical Engineer CV Example",
      "description": "A mechanical engineer CV example for factory and project roles, highlighting maintenance, design and safety achievements."
    },
    "garment-merchandiser": {
      "title": "Garment Merchandiser CV Example",
      "description": "A garment merchandiser CV example for RMG buying and production roles, showing order handling, T&A and buyer communication."
    },
    "quality-inspector": {
      "title": "Quality Inspector CV Example",
      "description": "A QC inspector CV example for factory and production roles, showing defect control, AQL and inspection reporting."
    },
    "store-keeper": {
      "title": "Store Keeper CV Example",
      "description": "A store keeper CV example for warehouse and factory store roles, showing inventory control, receiving and record keeping."
    },
    "delivery-rider": {
      "title": "Delivery Rider CV Example",
      "description": "A delivery rider CV example for courier and food delivery roles, showing safe riding, on-time delivery and customer handling."
    },
    "tutor": {
      "title": "Private Tutor CV Example",
      "description": "A tutor CV example for home and coaching-center teaching, showing subjects, student results and teaching style."
    },
    "madrasa-teacher": {
      "title": "Madrasa Teacher CV Example",
      "description": "A madrasa teacher CV example highlighting Islamic studies teaching, Hifz supervision and community leadership."
    },
    "agricultural-officer": {
      "title": "Agricultural Officer CV Example",
      "description": "An agriculture CV example for extension and field officer roles, showing farmer support, crop yield and training work."
    },
    "fisheries-officer": {
      "title": "Fisheries Officer CV Example",
      "description": "A fisheries CV example for aquaculture and extension roles, showing pond management, farmer training and production gains."
    },
    "midwife": {
      "title": "Midwife CV Example",
      "description": "A midwife CV example for hospital and community roles, highlighting maternal care, deliveries and patient counseling."
    },
    "physiotherapist": {
      "title": "Physiotherapist CV Example",
      "description": "A physiotherapist CV example for clinic and hospital roles, showing treatment plans, patient recovery and therapy skills."
    },
    "bank-cashier": {
      "title": "Bank Cashier CV Example",
      "description": "A bank cashier CV example for bank teller roles, showing cash handling, customer service and compliance accuracy."
    },
    "it-support": {
      "title": "IT Support Officer CV Example",
      "description": "An IT support CV example for helpdesk and desktop support roles, showing troubleshooting, ticket resolution and uptime."
    },
    "plumber": {
      "title": "Plumber CV Example",
      "description": "A plumber CV example for construction and maintenance roles, showing installation, repair and safety skills."
    },
    "social-worker": {
      "title": "Social Worker CV Example",
      "description": "A social worker CV example for NGO and community roles, showing case management, counseling and program delivery."
    },
    "hotel-housekeeping": {
      "title": "Housekeeping Staff CV Example",
      "description": "A housekeeping CV example for hotel and facility roles, showing room standards, speed and guest satisfaction."
    },
    "travel-agent": {
      "title": "Travel Agent CV Example",
      "description": "A travel agent CV example for ticketing and visa support roles, showing bookings, GDS tools and customer service."
    },
    "journalist": {
      "title": "Journalist CV Example",
      "description": "A journalist CV example for newsroom and digital media roles, showing beats, published stories and reporting skills."
    },
    "garments-worker": {
      "title": "Garments Worker CV Example",
      "description": "A garment worker CV example for sewing operator and factory floor roles, showing production targets and quality."
    },
    "librarian": {
      "title": "Librarian CV Example",
      "description": "A librarian CV example for school and university library roles, showing cataloging, digital resources and student support."
    },
    "welder": {
      "title": "Welder CV Example",
      "description": "A welder CV example for fabrication and construction roles, showing welding types, safety and project work."
    },
    "govt-officer-bd": {
      "title": "Government Officer CV Example (Bangla)",
      "description": "Bangla govt job CV in BD format with education table and declaration."
    },
    "bank-officer-bd": {
      "title": "Bank Officer CV Example (Bangla)",
      "description": "Bangla bank job CV for officer and trainee posts in BD format."
    },
    "primary-teacher-bd": {
      "title": "Primary Teacher CV Example (Bangla)",
      "description": "Bangla primary assistant teacher CV with classroom results."
    },
    "garments-merchandiser-bd": {
      "title": "Garments Merchandiser CV Example (Bangla)",
      "description": "Bangla RMG merchandiser CV with buyer and order follow-up."
    },
  },
  "pt": {
    "marketing": {
      "title": "Exemplo de CV de Marketing",
      "description": "CV orientado para resultados, com crescimento nas redes sociais, campanhas pagas e conteúdos que geram tráfego. Adapte os números à sua experiência."
    },
    "teacher": {
      "title": "Exemplo de CV de Professor",
      "description": "Para docentes do ensino básico e secundário, destacando resultados em sala de aula, currículo e comunicação com encarregados de educação."
    },
    "developer": {
      "title": "Exemplo de CV de Programador",
      "description": "Para funções frontend e full-stack, com competências em destaque, projetos ligados e um visual moderno para recrutadores de tecnologia."
    },
    "administrator": {
      "title": "Exemplo de CV de Administrativo",
      "description": "Destaca organização, rigor e competências informáticas num modelo compacto, compatível com ATS e de uma página."
    },
    "designer": {
      "title": "Exemplo de CV de Designer",
      "description": "CV criativo com portefólio e competências em Figma e Adobe, apresentado para recrutadores de design."
    },
    "sales": {
      "title": "Exemplo de CV de Vendas",
      "description": "Experiência de vendas com resultados: metas, receita e novos clientes num modelo executivo adequado a funções B2B."
    },
    "nurse": {
      "title": "Exemplo de CV de Enfermeiro",
      "description": "Para hospitais e clínicas, destacando competências clínicas, certificações e resultados no cuidado dos doentes."
    },
    "accountant": {
      "title": "Exemplo de CV de Contabilista",
      "description": "Apresenta reconciliações, IVA, salários e apoio à auditoria num modelo compacto compatível com ATS."
    },
    "engineer": {
      "title": "Exemplo de CV de Engenheiro",
      "description": "Para construção e infraestruturas, quantificando projetos, trabalho em obra e certificações."
    },
    "customer-service": {
      "title": "Exemplo de CV de Apoio ao Cliente",
      "description": "Destaca satisfação, resolução no primeiro contacto e idiomas num modelo profissional acessível."
    },
    "student": {
      "title": "Exemplo de CV de Estudante (Primeiro emprego)",
      "description": "Para quem procura o primeiro emprego, valorizando formação, projetos, voluntariado e competências."
    },
    "receptionist": {
      "title": "Exemplo de CV de Rececionista",
      "description": "Destaca atendimento inicial, central telefónica, reservas e idiomas num modelo minimalista."
    },
    "manager": {
      "title": "Exemplo de CV de Gestor",
      "description": "Para gestão operacional e liderança de equipas, mostrando orçamentos, crescimento das equipas e melhorias."
    },
    "driver": {
      "title": "Exemplo de CV de Motorista",
      "description": "Apresenta categorias de carta, registo sem acidentes e experiência de rotas num formato compacto compatível com ATS."
    },
    "chef": {
      "title": "Exemplo de CV de Cozinheiro",
      "description": "Para cozinhas de hotéis e restaurantes, com número de refeições, especialidades e certificações de higiene."
    },
    "electrician": {
      "title": "Exemplo de CV de Eletricista",
      "description": "Destaca certificações, experiência com tensão elétrica e segurança num modelo compacto."
    },
    "cashier": {
      "title": "Exemplo de CV de Operador de Caixa",
      "description": "Foca reconciliação de caixa, rapidez no atendimento e prevenção de perdas num formato claro para o retalho."
    },
    "security-guard": {
      "title": "Exemplo de CV de Segurança",
      "description": "Apresenta licença, registo de incidentes e experiência em postos num formato profissional conciso."
    },
    "hairdresser": {
      "title": "Exemplo de CV de Cabeleireiro",
      "description": "Mostra clientes por dia, serviços e experiência em salão num modelo criativo e legível."
    },
    "project-manager": {
      "title": "Exemplo de CV de Gestor de Projetos",
      "description": "Destaca orçamentos, prazos e dimensão das equipas num modelo executivo."
    },
    "data-entry": {
      "title": "Exemplo de CV de Data Entry Operator",
      "description": "Exemplo de CV para Data Entry Operator, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "ngo-officer": {
      "title": "Exemplo de CV de NGO Field Officer",
      "description": "Exemplo de CV para NGO Field Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "pharma-sales": {
      "title": "Exemplo de CV de Pharmaceutical Sales Representative",
      "description": "Exemplo de CV para Pharmaceutical Sales Representative, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "waiter": {
      "title": "Exemplo de CV de Waiter / Service Staff",
      "description": "Exemplo de CV para Waiter / Service Staff, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "call-center": {
      "title": "Exemplo de CV de Call Center Agent",
      "description": "Exemplo de CV para Call Center Agent, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "hr-officer": {
      "title": "Exemplo de CV de HR Officer",
      "description": "Exemplo de CV para HR Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "admin-officer": {
      "title": "Exemplo de CV de Admin Officer",
      "description": "Exemplo de CV para Admin Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "pharmacist": {
      "title": "Exemplo de CV de Pharmacist",
      "description": "Exemplo de CV para Pharmacist, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "lab-technician": {
      "title": "Exemplo de CV de Laboratory Technician",
      "description": "Exemplo de CV para Laboratory Technician, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "digital-marketer": {
      "title": "Exemplo de CV de Digital Marketer",
      "description": "Exemplo de CV para Digital Marketer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "content-writer": {
      "title": "Exemplo de CV de Content Writer",
      "description": "Exemplo de CV para Content Writer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "mechanical-engineer": {
      "title": "Exemplo de CV de Mechanical Engineer",
      "description": "Exemplo de CV para Mechanical Engineer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "garment-merchandiser": {
      "title": "Exemplo de CV de Garment Merchandiser",
      "description": "Exemplo de CV para Garment Merchandiser, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "quality-inspector": {
      "title": "Exemplo de CV de Quality Inspector (QC)",
      "description": "Exemplo de CV para Quality Inspector (QC), com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "store-keeper": {
      "title": "Exemplo de CV de Store Keeper",
      "description": "Exemplo de CV para Store Keeper, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "delivery-rider": {
      "title": "Exemplo de CV de Delivery Rider",
      "description": "Exemplo de CV para Delivery Rider, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "tutor": {
      "title": "Exemplo de CV de Private Tutor / Teacher",
      "description": "Exemplo de CV para Private Tutor / Teacher, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "madrasa-teacher": {
      "title": "Exemplo de CV de Madrasa / Imam Teacher",
      "description": "Exemplo de CV para Madrasa / Imam Teacher, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "agricultural-officer": {
      "title": "Exemplo de CV de Agricultural Officer",
      "description": "Exemplo de CV para Agricultural Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "fisheries-officer": {
      "title": "Exemplo de CV de Fisheries Officer",
      "description": "Exemplo de CV para Fisheries Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "midwife": {
      "title": "Exemplo de CV de Midwife",
      "description": "Exemplo de CV para Midwife, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "physiotherapist": {
      "title": "Exemplo de CV de Physiotherapist",
      "description": "Exemplo de CV para Physiotherapist, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "bank-cashier": {
      "title": "Exemplo de CV de Bank Cashier / Teller",
      "description": "Exemplo de CV para Bank Cashier / Teller, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "it-support": {
      "title": "Exemplo de CV de IT Support Officer",
      "description": "Exemplo de CV para IT Support Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "plumber": {
      "title": "Exemplo de CV de Plumber",
      "description": "Exemplo de CV para Plumber, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "social-worker": {
      "title": "Exemplo de CV de Social Worker",
      "description": "Exemplo de CV para Social Worker, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "hotel-housekeeping": {
      "title": "Exemplo de CV de Hotel Housekeeping Staff",
      "description": "Exemplo de CV para Hotel Housekeeping Staff, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "travel-agent": {
      "title": "Exemplo de CV de Travel Agent / Ticketing Officer",
      "description": "Exemplo de CV para Travel Agent / Ticketing Officer, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "journalist": {
      "title": "Exemplo de CV de Journalist / Reporter",
      "description": "Exemplo de CV para Journalist / Reporter, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "garments-worker": {
      "title": "Exemplo de CV de Garment Machine Operator",
      "description": "Exemplo de CV para Garment Machine Operator, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "librarian": {
      "title": "Exemplo de CV de Librarian",
      "description": "Exemplo de CV para Librarian, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "welder": {
      "title": "Exemplo de CV de Welder",
      "description": "Exemplo de CV para Welder, com estrutura clara e profissional. Adapte ao seu percurso."
    },
    "govt-officer-bd": {
      "title": "Exemplo CV Funcionário Público (Bangla)",
      "description": "CV público em Bangla no formato BD."
    },
    "bank-officer-bd": {
      "title": "Exemplo CV Bancário (Bangla)",
      "description": "CV bancário em Bangla no formato BD."
    },
    "primary-teacher-bd": {
      "title": "Exemplo CV Professor Primário (Bangla)",
      "description": "CV de professor primário em Bangla."
    },
    "garments-merchandiser-bd": {
      "title": "Exemplo CV Merchandiser Têxtil (Bangla)",
      "description": "CV de merchandiser têxtil em Bangla."
    },
  },
  "es": {
    "marketing": {
      "title": "Ejemplo de CV de Marketing",
      "description": "CV orientado a resultados, con crecimiento en redes, campañas pagadas y contenido que atrae tráfico. Adapta las cifras a tu experiencia."
    },
    "teacher": {
      "title": "Ejemplo de CV de Profesor",
      "description": "Para docentes de primaria y secundaria: resultados en el aula, competencias curriculares y comunicación con las familias."
    },
    "developer": {
      "title": "Ejemplo de CV de Desarrollador",
      "description": "Para puestos frontend y full-stack, con habilidades destacadas, proyectos enlazados y diseño moderno para selección tecnológica."
    },
    "administrator": {
      "title": "Ejemplo de CV de Administración",
      "description": "Destaca organización, precisión y herramientas de oficina en un formato compacto, compatible con ATS y de una página."
    },
    "designer": {
      "title": "Ejemplo de CV de Diseñador",
      "description": "CV creativo con enlaces al portafolio y habilidades de Figma y Adobe, pensado para responsables de diseño."
    },
    "sales": {
      "title": "Ejemplo de CV de Ventas",
      "description": "Experiencia comercial basada en cifras: objetivos, ingresos y nuevos clientes en un diseño ejecutivo para B2B."
    },
    "nurse": {
      "title": "Ejemplo de CV de Enfermero",
      "description": "Para hospitales y clínicas, con competencias clínicas, certificaciones y resultados de atención al paciente."
    },
    "accountant": {
      "title": "Ejemplo de CV de Contable",
      "description": "Presenta conciliaciones, IVA, nóminas y apoyo a auditorías en un formato compacto compatible con ATS."
    },
    "engineer": {
      "title": "Ejemplo de CV de Ingeniero",
      "description": "Para construcción e infraestructuras, cuantificando proyectos, trabajo en obra y certificaciones."
    },
    "customer-service": {
      "title": "Ejemplo de CV de Atención al Cliente",
      "description": "Destaca satisfacción, resolución en el primer contacto e idiomas en un diseño profesional y cercano."
    },
    "student": {
      "title": "Ejemplo de CV de Estudiante (Primer empleo)",
      "description": "Para quienes buscan su primer empleo: formación, proyectos, voluntariado y habilidades sin experiencia laboral."
    },
    "receptionist": {
      "title": "Ejemplo de CV de Recepcionista",
      "description": "Destaca la atención inicial, centralita, reservas e idiomas en un diseño minimalista."
    },
    "manager": {
      "title": "Ejemplo de CV de Gerente",
      "description": "Para operaciones y liderazgo de equipos, mostrando presupuestos, crecimiento de equipos y mejoras de procesos."
    },
    "driver": {
      "title": "Ejemplo de CV de Conductor",
      "description": "Incluye categorías de permiso, historial limpio y experiencia de rutas en un formato compacto compatible con ATS."
    },
    "chef": {
      "title": "Ejemplo de CV de Cocinero",
      "description": "Para cocinas de hoteles y restaurantes, con servicios atendidos, especialidades y certificados de higiene."
    },
    "electrician": {
      "title": "Ejemplo de CV de Electricista",
      "description": "Destaca certificaciones, experiencia eléctrica y seguridad en un diseño compacto."
    },
    "cashier": {
      "title": "Ejemplo de CV de Cajero",
      "description": "Se centra en arqueo de caja, rapidez en colas y prevención de pérdidas, ideal para comercios."
    },
    "security-guard": {
      "title": "Ejemplo de CV de Vigilante de Seguridad",
      "description": "Presenta licencia, historial de incidentes y experiencia en puestos en un formato profesional conciso."
    },
    "hairdresser": {
      "title": "Ejemplo de CV de Peluquero",
      "description": "Muestra clientes diarios, servicios y experiencia en salón con un diseño creativo y legible."
    },
    "project-manager": {
      "title": "Ejemplo de CV de Jefe de Proyecto",
      "description": "Destaca presupuestos, plazos y tamaño de los equipos en un diseño ejecutivo."
    },
    "data-entry": {
      "title": "Ejemplo de CV de Data Entry Operator",
      "description": "Ejemplo de CV para Data Entry Operator, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "ngo-officer": {
      "title": "Ejemplo de CV de NGO Field Officer",
      "description": "Ejemplo de CV para NGO Field Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "pharma-sales": {
      "title": "Ejemplo de CV de Pharmaceutical Sales Representative",
      "description": "Ejemplo de CV para Pharmaceutical Sales Representative, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "waiter": {
      "title": "Ejemplo de CV de Waiter / Service Staff",
      "description": "Ejemplo de CV para Waiter / Service Staff, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "call-center": {
      "title": "Ejemplo de CV de Call Center Agent",
      "description": "Ejemplo de CV para Call Center Agent, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "hr-officer": {
      "title": "Ejemplo de CV de HR Officer",
      "description": "Ejemplo de CV para HR Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "admin-officer": {
      "title": "Ejemplo de CV de Admin Officer",
      "description": "Ejemplo de CV para Admin Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "pharmacist": {
      "title": "Ejemplo de CV de Pharmacist",
      "description": "Ejemplo de CV para Pharmacist, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "lab-technician": {
      "title": "Ejemplo de CV de Laboratory Technician",
      "description": "Ejemplo de CV para Laboratory Technician, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "digital-marketer": {
      "title": "Ejemplo de CV de Digital Marketer",
      "description": "Ejemplo de CV para Digital Marketer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "content-writer": {
      "title": "Ejemplo de CV de Content Writer",
      "description": "Ejemplo de CV para Content Writer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "mechanical-engineer": {
      "title": "Ejemplo de CV de Mechanical Engineer",
      "description": "Ejemplo de CV para Mechanical Engineer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "garment-merchandiser": {
      "title": "Ejemplo de CV de Garment Merchandiser",
      "description": "Ejemplo de CV para Garment Merchandiser, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "quality-inspector": {
      "title": "Ejemplo de CV de Quality Inspector (QC)",
      "description": "Ejemplo de CV para Quality Inspector (QC), con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "store-keeper": {
      "title": "Ejemplo de CV de Store Keeper",
      "description": "Ejemplo de CV para Store Keeper, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "delivery-rider": {
      "title": "Ejemplo de CV de Delivery Rider",
      "description": "Ejemplo de CV para Delivery Rider, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "tutor": {
      "title": "Ejemplo de CV de Private Tutor / Teacher",
      "description": "Ejemplo de CV para Private Tutor / Teacher, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "madrasa-teacher": {
      "title": "Ejemplo de CV de Madrasa / Imam Teacher",
      "description": "Ejemplo de CV para Madrasa / Imam Teacher, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "agricultural-officer": {
      "title": "Ejemplo de CV de Agricultural Officer",
      "description": "Ejemplo de CV para Agricultural Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "fisheries-officer": {
      "title": "Ejemplo de CV de Fisheries Officer",
      "description": "Ejemplo de CV para Fisheries Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "midwife": {
      "title": "Ejemplo de CV de Midwife",
      "description": "Ejemplo de CV para Midwife, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "physiotherapist": {
      "title": "Ejemplo de CV de Physiotherapist",
      "description": "Ejemplo de CV para Physiotherapist, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "bank-cashier": {
      "title": "Ejemplo de CV de Bank Cashier / Teller",
      "description": "Ejemplo de CV para Bank Cashier / Teller, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "it-support": {
      "title": "Ejemplo de CV de IT Support Officer",
      "description": "Ejemplo de CV para IT Support Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "plumber": {
      "title": "Ejemplo de CV de Plumber",
      "description": "Ejemplo de CV para Plumber, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "social-worker": {
      "title": "Ejemplo de CV de Social Worker",
      "description": "Ejemplo de CV para Social Worker, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "hotel-housekeeping": {
      "title": "Ejemplo de CV de Hotel Housekeeping Staff",
      "description": "Ejemplo de CV para Hotel Housekeeping Staff, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "travel-agent": {
      "title": "Ejemplo de CV de Travel Agent / Ticketing Officer",
      "description": "Ejemplo de CV para Travel Agent / Ticketing Officer, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "journalist": {
      "title": "Ejemplo de CV de Journalist / Reporter",
      "description": "Ejemplo de CV para Journalist / Reporter, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "garments-worker": {
      "title": "Ejemplo de CV de Garment Machine Operator",
      "description": "Ejemplo de CV para Garment Machine Operator, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "librarian": {
      "title": "Ejemplo de CV de Librarian",
      "description": "Ejemplo de CV para Librarian, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "welder": {
      "title": "Ejemplo de CV de Welder",
      "description": "Ejemplo de CV para Welder, con estructura clara y profesional. Adáptalo a tu perfil."
    },
    "govt-officer-bd": {
      "title": "Ejemplo CV Funcionario Público (Bangla)",
      "description": "CV público en Bangla en formato BD."
    },
    "bank-officer-bd": {
      "title": "Ejemplo CV Bancario (Bangla)",
      "description": "CV bancario en Bangla en formato BD."
    },
    "primary-teacher-bd": {
      "title": "Ejemplo CV Maestro Primaria (Bangla)",
      "description": "CV de maestro de primaria en Bangla."
    },
    "garments-merchandiser-bd": {
      "title": "Ejemplo CV Merchandiser Textil (Bangla)",
      "description": "CV de merchandiser textil en Bangla."
    },
  },
  "fr": {
    "marketing": {
      "title": "Exemple de CV Marketing",
      "description": "Un CV axé sur les résultats : croissance sociale, campagnes payantes et contenus générant du trafic. Adaptez les chiffres à votre parcours."
    },
    "teacher": {
      "title": "Exemple de CV Enseignant",
      "description": "Pour le primaire et le secondaire, avec résultats en classe, compétences pédagogiques et communication avec les familles."
    },
    "developer": {
      "title": "Exemple de CV Développeur",
      "description": "Pour les postes frontend et full-stack : compétences en tête, projets liés et mise en page moderne appréciée dans la tech."
    },
    "administrator": {
      "title": "Exemple de CV Administratif",
      "description": "Met en avant organisation, précision et logiciels de bureau dans un format compact, compatible ATS et sur une page."
    },
    "designer": {
      "title": "Exemple de CV Designer",
      "description": "CV créatif avec portfolio et compétences Figma et Adobe, présenté pour les recruteurs du design."
    },
    "sales": {
      "title": "Exemple de CV Commercial",
      "description": "Un parcours commercial chiffré : objectifs atteints, chiffre d’affaires et nouveaux clients dans un format exécutif B2B."
    },
    "nurse": {
      "title": "Exemple de CV Infirmier",
      "description": "Pour hôpitaux et cliniques, avec compétences cliniques, certifications et résultats auprès des patients."
    },
    "accountant": {
      "title": "Exemple de CV Comptable",
      "description": "Présente rapprochements, TVA, paie et soutien aux audits dans un format compact compatible ATS."
    },
    "engineer": {
      "title": "Exemple de CV Ingénieur",
      "description": "Pour le BTP et les infrastructures, avec projets, chantiers et certifications quantifiés."
    },
    "customer-service": {
      "title": "Exemple de CV Service client",
      "description": "Met en avant satisfaction, résolution au premier contact et langues dans une présentation professionnelle et accueillante."
    },
    "student": {
      "title": "Exemple de CV Étudiant (Premier emploi)",
      "description": "Pour un premier poste, valorisant études, projets, bénévolat et compétences sans expérience professionnelle."
    },
    "receptionist": {
      "title": "Exemple de CV Réceptionniste",
      "description": "Met en avant accueil, standard, réservations et langues dans une mise en page minimaliste."
    },
    "manager": {
      "title": "Exemple de CV Manager",
      "description": "Pour les opérations et l’encadrement : budgets, développement des équipes et amélioration des processus."
    },
    "driver": {
      "title": "Exemple de CV Chauffeur",
      "description": "Présente catégories de permis, dossier sans incident et expérience des itinéraires dans un format compact compatible ATS."
    },
    "chef": {
      "title": "Exemple de CV Cuisinier",
      "description": "Pour les cuisines d’hôtels et restaurants, avec couverts servis, spécialités et certifications d’hygiène."
    },
    "electrician": {
      "title": "Exemple de CV Électricien",
      "description": "Met en avant certifications, expérience électrique et sécurité dans une mise en page compacte."
    },
    "cashier": {
      "title": "Exemple de CV Caissier",
      "description": "Met l’accent sur les clôtures de caisse, la rapidité en file et la prévention des pertes."
    },
    "security-guard": {
      "title": "Exemple de CV Agent de sécurité",
      "description": "Présente licence, incidents et expérience de poste dans un format professionnel concis."
    },
    "hairdresser": {
      "title": "Exemple de CV Coiffeur",
      "description": "Présente clients par jour, prestations et expérience en salon dans une mise en page créative et lisible."
    },
    "project-manager": {
      "title": "Exemple de CV Chef de projet",
      "description": "Met en avant budgets, délais et taille des équipes dans une présentation exécutive."
    },
    "data-entry": {
      "title": "Exemple de CV de Data Entry Operator",
      "description": "Exemple de CV pour Data Entry Operator, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "ngo-officer": {
      "title": "Exemple de CV de NGO Field Officer",
      "description": "Exemple de CV pour NGO Field Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "pharma-sales": {
      "title": "Exemple de CV de Pharmaceutical Sales Representative",
      "description": "Exemple de CV pour Pharmaceutical Sales Representative, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "waiter": {
      "title": "Exemple de CV de Waiter / Service Staff",
      "description": "Exemple de CV pour Waiter / Service Staff, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "call-center": {
      "title": "Exemple de CV de Call Center Agent",
      "description": "Exemple de CV pour Call Center Agent, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "hr-officer": {
      "title": "Exemple de CV de HR Officer",
      "description": "Exemple de CV pour HR Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "admin-officer": {
      "title": "Exemple de CV de Admin Officer",
      "description": "Exemple de CV pour Admin Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "pharmacist": {
      "title": "Exemple de CV de Pharmacist",
      "description": "Exemple de CV pour Pharmacist, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "lab-technician": {
      "title": "Exemple de CV de Laboratory Technician",
      "description": "Exemple de CV pour Laboratory Technician, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "digital-marketer": {
      "title": "Exemple de CV de Digital Marketer",
      "description": "Exemple de CV pour Digital Marketer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "content-writer": {
      "title": "Exemple de CV de Content Writer",
      "description": "Exemple de CV pour Content Writer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "mechanical-engineer": {
      "title": "Exemple de CV de Mechanical Engineer",
      "description": "Exemple de CV pour Mechanical Engineer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "garment-merchandiser": {
      "title": "Exemple de CV de Garment Merchandiser",
      "description": "Exemple de CV pour Garment Merchandiser, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "quality-inspector": {
      "title": "Exemple de CV de Quality Inspector (QC)",
      "description": "Exemple de CV pour Quality Inspector (QC), avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "store-keeper": {
      "title": "Exemple de CV de Store Keeper",
      "description": "Exemple de CV pour Store Keeper, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "delivery-rider": {
      "title": "Exemple de CV de Delivery Rider",
      "description": "Exemple de CV pour Delivery Rider, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "tutor": {
      "title": "Exemple de CV de Private Tutor / Teacher",
      "description": "Exemple de CV pour Private Tutor / Teacher, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "madrasa-teacher": {
      "title": "Exemple de CV de Madrasa / Imam Teacher",
      "description": "Exemple de CV pour Madrasa / Imam Teacher, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "agricultural-officer": {
      "title": "Exemple de CV de Agricultural Officer",
      "description": "Exemple de CV pour Agricultural Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "fisheries-officer": {
      "title": "Exemple de CV de Fisheries Officer",
      "description": "Exemple de CV pour Fisheries Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "midwife": {
      "title": "Exemple de CV de Midwife",
      "description": "Exemple de CV pour Midwife, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "physiotherapist": {
      "title": "Exemple de CV de Physiotherapist",
      "description": "Exemple de CV pour Physiotherapist, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "bank-cashier": {
      "title": "Exemple de CV de Bank Cashier / Teller",
      "description": "Exemple de CV pour Bank Cashier / Teller, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "it-support": {
      "title": "Exemple de CV de IT Support Officer",
      "description": "Exemple de CV pour IT Support Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "plumber": {
      "title": "Exemple de CV de Plumber",
      "description": "Exemple de CV pour Plumber, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "social-worker": {
      "title": "Exemple de CV de Social Worker",
      "description": "Exemple de CV pour Social Worker, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "hotel-housekeeping": {
      "title": "Exemple de CV de Hotel Housekeeping Staff",
      "description": "Exemple de CV pour Hotel Housekeeping Staff, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "travel-agent": {
      "title": "Exemple de CV de Travel Agent / Ticketing Officer",
      "description": "Exemple de CV pour Travel Agent / Ticketing Officer, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "journalist": {
      "title": "Exemple de CV de Journalist / Reporter",
      "description": "Exemple de CV pour Journalist / Reporter, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "garments-worker": {
      "title": "Exemple de CV de Garment Machine Operator",
      "description": "Exemple de CV pour Garment Machine Operator, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "librarian": {
      "title": "Exemple de CV de Librarian",
      "description": "Exemple de CV pour Librarian, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "welder": {
      "title": "Exemple de CV de Welder",
      "description": "Exemple de CV pour Welder, avec une structure claire et professionnelle. Adaptez-le à votre profil."
    },
    "govt-officer-bd": {
      "title": "Exemple CV Fonctionnaire (Bangla)",
      "description": "CV public en bangla au format BD."
    },
    "bank-officer-bd": {
      "title": "Exemple CV Bancaire (Bangla)",
      "description": "CV bancaire en bangla au format BD."
    },
    "primary-teacher-bd": {
      "title": "Exemple CV Enseignant Primaire (Bangla)",
      "description": "CV d'enseignant primaire en bangla."
    },
    "garments-merchandiser-bd": {
      "title": "Exemple CV Merchandiser Textile (Bangla)",
      "description": "CV de merchandiser textile en bangla."
    },
  },
  "bn": {
    "marketing": {
      "title": "মার্কেটিং CV-এর উদাহরণ",
      "description": "সোশ্যাল মিডিয়ার বৃদ্ধি, পেইড ক্যাম্পেইন ও ট্রাফিক আনা কনটেন্টের পরিমাপযোগ্য ফলাফলসহ মার্কেটিং CV। নিজের অভিজ্ঞতা অনুযায়ী সংখ্যা বদলান।"
    },
    "teacher": {
      "title": "শিক্ষক CV-এর উদাহরণ",
      "description": "প্রাথমিক ও মাধ্যমিক শিক্ষকদের জন্য—শ্রেণিকক্ষের ফলাফল, পাঠ্যক্রম দক্ষতা ও অভিভাবকদের সঙ্গে যোগাযোগ তুলে ধরে।"
    },
    "developer": {
      "title": "ডেভেলপার CV-এর উদাহরণ",
      "description": "ফ্রন্টএন্ড ও ফুল-স্ট্যাক পদের জন্য—দক্ষতা আগে, লিংকসহ প্রকল্প এবং প্রযুক্তি নিয়োগকারীদের উপযোগী আধুনিক বিন্যাস।"
    },
    "administrator": {
      "title": "প্রশাসনিক CV-এর উদাহরণ",
      "description": "সংগঠিত কাজ, নির্ভুলতা ও অফিস সফটওয়্যার দক্ষতা তুলে ধরে; কমপ্যাক্ট, ATS-বান্ধব এক পৃষ্ঠার বিন্যাস।"
    },
    "designer": {
      "title": "ডিজাইনার CV-এর উদাহরণ",
      "description": "পোর্টফোলিও লিংক এবং Figma ও Adobe দক্ষতাসহ সৃজনশীল CV, ডিজাইন নিয়োগকারীদের উপযোগীভাবে সাজানো।"
    },
    "sales": {
      "title": "সেলস CV-এর উদাহরণ",
      "description": "লক্ষ্যমাত্রা অর্জন, আয় বৃদ্ধি ও নতুন গ্রাহকের সংখ্যাসহ ফলাফলভিত্তিক সেলস CV; B2B পদের উপযোগী।"
    },
    "nurse": {
      "title": "নার্স CV-এর উদাহরণ",
      "description": "হাসপাতাল ও ক্লিনিকের পদের জন্য—ক্লিনিক্যাল দক্ষতা, সনদ ও রোগীসেবার ফলাফল সামনে রাখে।"
    },
    "accountant": {
      "title": "অ্যাকাউন্ট্যান্ট CV-এর উদাহরণ",
      "description": "হিসাব মিল, VAT, বেতন ব্যবস্থাপনা ও অডিট সহায়তার অভিজ্ঞতা কমপ্যাক্ট ATS-বান্ধব বিন্যাসে তুলে ধরে।"
    },
    "engineer": {
      "title": "ইঞ্জিনিয়ার CV-এর উদাহরণ",
      "description": "নির্মাণ ও অবকাঠামো খাতের জন্য—প্রকল্প, সাইটের কাজ ও সনদের পরিমাপযোগ্য বিবরণসহ।"
    },
    "customer-service": {
      "title": "কাস্টমার সার্ভিস CV-এর উদাহরণ",
      "description": "গ্রাহক সন্তুষ্টি, প্রথম যোগাযোগেই সমাধান ও ভাষাজ্ঞান তুলে ধরে সহজবোধ্য পেশাদার বিন্যাসে।"
    },
    "student": {
      "title": "শিক্ষার্থী CV-এর উদাহরণ (প্রথম চাকরি)",
      "description": "প্রথম চাকরিপ্রার্থীদের জন্য—কাজের অভিজ্ঞতা না থাকলেও শিক্ষা, প্রকল্প, স্বেচ্ছাসেবা ও দক্ষতা তুলে ধরে।"
    },
    "receptionist": {
      "title": "রিসেপশনিস্ট CV-এর উদাহরণ",
      "description": "প্রথম অভ্যর্থনা, ফোন পরিচালনা, বুকিং সিস্টেম ও ভাষাজ্ঞান তুলে ধরে পরিচ্ছন্ন মিনিমাল বিন্যাসে।"
    },
    "manager": {
      "title": "ম্যানেজার CV-এর উদাহরণ",
      "description": "অপারেশন ও দল পরিচালনার জন্য—বাজেট, দলের উন্নয়ন এবং কাজের প্রক্রিয়া উন্নতির ফলাফল দেখায়।"
    },
    "driver": {
      "title": "ড্রাইভার CV-এর উদাহরণ",
      "description": "ড্রাইভিং লাইসেন্সের শ্রেণি, পরিচ্ছন্ন রেকর্ড ও রুটের অভিজ্ঞতা কমপ্যাক্ট ATS-বান্ধব বিন্যাসে তুলে ধরে।"
    },
    "chef": {
      "title": "শেফ CV-এর উদাহরণ",
      "description": "হোটেল ও রেস্তোরাঁর রান্নাঘরের জন্য—পরিবেশিত খাবারের সংখ্যা, বিশেষ রান্না ও স্বাস্থ্যবিধির সনদসহ।"
    },
    "electrician": {
      "title": "ইলেকট্রিশিয়ান CV-এর উদাহরণ",
      "description": "সনদ, বৈদ্যুতিক কাজের অভিজ্ঞতা ও নিরাপত্তার রেকর্ড কমপ্যাক্ট বিন্যাসে তুলে ধরে।"
    },
    "cashier": {
      "title": "ক্যাশিয়ার CV-এর উদাহরণ",
      "description": "ক্যাশ মিল, দ্রুত গ্রাহকসেবা ও ক্ষতি প্রতিরোধের দক্ষতাকে পরিষ্কার বিন্যাসে তুলে ধরে।"
    },
    "security-guard": {
      "title": "নিরাপত্তাকর্মী CV-এর উদাহরণ",
      "description": "লাইসেন্স, ঘটনার রেকর্ড ও দায়িত্ব পালনের অভিজ্ঞতা সংক্ষিপ্ত পেশাদার বিন্যাসে তুলে ধরে।"
    },
    "hairdresser": {
      "title": "হেয়ারড্রেসার CV-এর উদাহরণ",
      "description": "প্রতিদিনের গ্রাহক, সেবা ও সেলুনের অভিজ্ঞতা সৃজনশীল কিন্তু সহজপাঠ্য বিন্যাসে দেখায়।"
    },
    "project-manager": {
      "title": "প্রজেক্ট ম্যানেজার CV-এর উদাহরণ",
      "description": "বাজেট, সময়সীমা ও দলের আকারসহ সম্পন্ন প্রকল্পের ফলাফল নির্বাহী বিন্যাসে তুলে ধরে।"
    }    ,
    "data-entry": {
      "title": "ডাটা এন্ট্রি অপারেটর CV-এর উদাহরণ",
      "description": "ডাটা এন্ট্রি অপারেটর পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "ngo-officer": {
      "title": "এনজিও ফিল্ড অফিসার CV-এর উদাহরণ",
      "description": "এনজিও ফিল্ড অফিসার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "pharma-sales": {
      "title": "ফার্মাসিউটিক্যাল সেলস প্রতিনিধি CV-এর উদাহরণ",
      "description": "ফার্মাসিউটিক্যাল সেলস প্রতিনিধি পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "waiter": {
      "title": "ওয়েটার / সার্ভিস স্টাফ CV-এর উদাহরণ",
      "description": "ওয়েটার / সার্ভিস স্টাফ পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "call-center": {
      "title": "কল সেন্টার এজেন্ট CV-এর উদাহরণ",
      "description": "কল সেন্টার এজেন্ট পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "hr-officer": {
      "title": "এইচআর অফিসার CV-এর উদাহরণ",
      "description": "এইচআর অফিসার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "admin-officer": {
      "title": "অ্যাডমিন অফিসার CV-এর উদাহরণ",
      "description": "অ্যাডমিন অফিসার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "pharmacist": {
      "title": "ফার্মাসিস্ট CV-এর উদাহরণ",
      "description": "ফার্মাসিস্ট পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "lab-technician": {
      "title": "ল্যাব টেকনিশিয়ান CV-এর উদাহরণ",
      "description": "ল্যাব টেকনিশিয়ান পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "digital-marketer": {
      "title": "ডিজিটাল মার্কেটার CV-এর উদাহরণ",
      "description": "ডিজিটাল মার্কেটার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "content-writer": {
      "title": "কনটেন্ট রাইটার CV-এর উদাহরণ",
      "description": "কনটেন্ট রাইটার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "mechanical-engineer": {
      "title": "মেকানিক্যাল ইঞ্জিনিয়ার CV-এর উদাহরণ",
      "description": "মেকানিক্যাল ইঞ্জিনিয়ার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "garment-merchandiser": {
      "title": "গার্মেন্টস মার্চেন্ডাইজার CV-এর উদাহরণ",
      "description": "গার্মেন্টস মার্চেন্ডাইজার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "quality-inspector": {
      "title": "কোয়ালিটি ইন্সপেক্টর (QC) CV-এর উদাহরণ",
      "description": "কোয়ালিটি ইন্সপেক্টর (QC) পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "store-keeper": {
      "title": "স্টোর কিপার CV-এর উদাহরণ",
      "description": "স্টোর কিপার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "delivery-rider": {
      "title": "ডেলিভারি রাইডার CV-এর উদাহরণ",
      "description": "ডেলিভারি রাইডার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "tutor": {
      "title": "প্রাইভেট টিউটর CV-এর উদাহরণ",
      "description": "প্রাইভেট টিউটর পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "madrasa-teacher": {
      "title": "মাদ্রাসা শিক্ষক CV-এর উদাহরণ",
      "description": "মাদ্রাসা শিক্ষক পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "agricultural-officer": {
      "title": "কৃষি কর্মকর্তা CV-এর উদাহরণ",
      "description": "কৃষি কর্মকর্তা পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "fisheries-officer": {
      "title": "মৎস্য কর্মকর্তা CV-এর উদাহরণ",
      "description": "মৎস্য কর্মকর্তা পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "midwife": {
      "title": "মিডওয়াইফ CV-এর উদাহরণ",
      "description": "মিডওয়াইফ পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "physiotherapist": {
      "title": "ফিজিওথেরাপিস্ট CV-এর উদাহরণ",
      "description": "ফিজিওথেরাপিস্ট পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "bank-cashier": {
      "title": "ব্যাংক ক্যাশিয়ার / টেলার CV-এর উদাহরণ",
      "description": "ব্যাংক ক্যাশিয়ার / টেলার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "it-support": {
      "title": "আইটি সাপোর্ট অফিসার CV-এর উদাহরণ",
      "description": "আইটি সাপোর্ট অফিসার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "plumber": {
      "title": "প্লাম্বার CV-এর উদাহরণ",
      "description": "প্লাম্বার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "social-worker": {
      "title": "সোশ্যাল ওয়ার্কার CV-এর উদাহরণ",
      "description": "সোশ্যাল ওয়ার্কার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "hotel-housekeeping": {
      "title": "হোটেল হাউজকিপিং স্টাফ CV-এর উদাহরণ",
      "description": "হোটেল হাউজকিপিং স্টাফ পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "travel-agent": {
      "title": "ট্রাভেল এজেন্ট / টিকেটিং অফিসার CV-এর উদাহরণ",
      "description": "ট্রাভেল এজেন্ট / টিকেটিং অফিসার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "journalist": {
      "title": "সাংবাদিক / রিপোর্টার CV-এর উদাহরণ",
      "description": "সাংবাদিক / রিপোর্টার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "garments-worker": {
      "title": "গার্মেন্টস মেশিন অপারেটর CV-এর উদাহরণ",
      "description": "গার্মেন্টস মেশিন অপারেটর পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "librarian": {
      "title": "লাইব্রেরিয়ান CV-এর উদাহরণ",
      "description": "লাইব্রেরিয়ান পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    }    ,
    "welder": {
      "title": "ওয়েল্ডার CV-এর উদাহরণ",
      "description": "ওয়েল্ডার পদের জন্য একটি পেশাদার CV উদাহরণ। আপনার তথ্য দিয়ে সহজে এডিট করুন।"
    },
    "govt-officer-bd": {
      "title": "সরকারি কর্মকর্তা CV-এর উদাহরণ",
      "description": "শিক্ষার ছক ও ঘোষণাপত্রসহ বিডি ফরম্যাটে বাংলা সরকারি CV।"
    },
    "bank-officer-bd": {
      "title": "ব্যাংক অফিসার CV-এর উদাহরণ",
      "description": "অফিসার ও ট্রেইনি পদের জন্য বিডি ফরম্যাটে বাংলা ব্যাংক CV।"
    },
    "primary-teacher-bd": {
      "title": "প্রাথমিক শিক্ষক CV-এর উদাহরণ",
      "description": "শ্রেণিকক্ষের ফলাফলসহ বাংলা সহকারী শিক্ষক CV।"
    },
    "garments-merchandiser-bd": {
      "title": "বাংলাদেশ গার্মেন্টস মার্চেন্ডাইজার CV-এর উদাহরণ (RMG)",
      "description": "বায়ার ও অর্ডার ফলো-আপসহ বাংলা RMG মার্চেন্ডাইজার CV।"
    },
  },
} as const;

export const GUIDE_CARD_STRINGS = {
  "en": {
    "govt-job-salary-bangladesh": {"title":"Government Job Salary in Bangladesh (Pay Scale Guide)","description":"National pay scale, basic pay and allowances.","minutes":"5","readTimeLabel":"min read"},
    "bank-job-salary-bangladesh": {"title":"Bank Job Salary in Bangladesh","description":"Officer and trainee salary ranges.","minutes":"5","readTimeLabel":"min read"},
    "primary-teacher-salary-bangladesh": {"title":"Primary Teacher Salary in Bangladesh","description":"Assistant teacher pay scale and allowances.","minutes":"5","readTimeLabel":"min read"},
    "cv-summary": {
      "title": "How to Write a CV Summary (With Examples)",
      "description": "A CV summary is 2–4 lines that tell recruiters who you are, what you have achieved and why you fit the role. Learn a quick structure with ready-to-use examples.",
      "minutes": "4",
      "readTimeLabel": "min read"
    },
    "ats-keywords": {
      "title": "ATS Keywords: Words That Get You Interviews",
      "description": "Learn to find the important terms in a job advert and add them naturally to your CV so your relevant skills are easier to spot.",
      "minutes": "5",
      "readTimeLabel": "min read"
    },
    "one-page-cv": {
      "title": "One-Page CV: What to Cut (and What to Keep)",
      "description": "A one-page CV needs smart priorities. See what to keep, what to remove first and how to fit experience without tiny text.",
      "minutes": "4",
      "readTimeLabel": "min read"
    },
    "cover-letter": {
      "title": "How to Write a Cover Letter (With a Working Template)",
      "description": "Build a concise cover letter that explains why this company, why you and the proof you can do the job—with useful opening lines.",
      "minutes": "5",
      "readTimeLabel": "min read"
    },
    "cv-mistakes": {
      "title": "7 CV Mistakes That Cost You Interviews",
      "description": "Vague bullets, missing numbers and generic summaries can weaken an application. Learn seven common mistakes and quick fixes.",
      "minutes": "4",
      "readTimeLabel": "min read"
    },
    "career-change-cv": {
      "title": "Career Change CV: Reframe Your Experience",
      "description": "Show how skills from your previous career transfer to a new field, and shape a CV that makes your move credible.",
      "minutes": "5",
      "readTimeLabel": "min read"
    },
    "no-experience-cv": {
      "title": "CV With No Experience: Your First Job Guide",
      "description": "Turn education, projects, volunteering and skills into a strong first CV, even before you have formal work history.",
      "minutes": "5",
      "readTimeLabel": "min read"
    }
  },
  "pt": {
    "govt-job-salary-bangladesh": {"title":"Government Job Salary in Bangladesh","description":"Pay scale guide.","minutes":"5","readTimeLabel":"min read"},
    "bank-job-salary-bangladesh": {"title":"Bank Job Salary in Bangladesh","description":"Salary ranges.","minutes":"5","readTimeLabel":"min read"},
    "primary-teacher-salary-bangladesh": {"title":"Primary Teacher Salary in Bangladesh","description":"Pay scale.","minutes":"5","readTimeLabel":"min read"},
    "cv-summary": {
      "title": "Como escrever um resumo de CV (com exemplos)",
      "description": "O resumo do CV apresenta, em 2–4 linhas, quem é, o que alcançou e porque se adequa à função. Aprenda uma estrutura rápida com exemplos.",
      "minutes": "4",
      "readTimeLabel": "min de leitura"
    },
    "ats-keywords": {
      "title": "Palavras-chave ATS: termos que ajudam a conseguir entrevistas",
      "description": "Saiba identificar os termos importantes numa oferta e integrá-los naturalmente no CV para destacar as suas competências.",
      "minutes": "5",
      "readTimeLabel": "min de leitura"
    },
    "one-page-cv": {
      "title": "CV de uma página: o que cortar e o que manter",
      "description": "Um CV de uma página exige prioridades claras. Veja o que manter, o que retirar primeiro e como incluir experiência sem letra minúscula.",
      "minutes": "4",
      "readTimeLabel": "min de leitura"
    },
    "cover-letter": {
      "title": "Como escrever uma carta de apresentação (com modelo)",
      "description": "Crie uma carta concisa que explique porquê esta empresa, porquê você e que provas tem de conseguir fazer o trabalho.",
      "minutes": "5",
      "readTimeLabel": "min de leitura"
    },
    "cv-mistakes": {
      "title": "7 erros no CV que podem custar entrevistas",
      "description": "Pontos vagos, falta de números e resumos genéricos enfraquecem candidaturas. Conheça sete erros comuns e soluções rápidas.",
      "minutes": "4",
      "readTimeLabel": "min de leitura"
    },
    "career-change-cv": {
      "title": "CV para mudar de carreira: valorize a sua experiência",
      "description": "Mostre como as competências da carreira anterior se transferem para outra área e construa um CV convincente.",
      "minutes": "5",
      "readTimeLabel": "min de leitura"
    },
    "no-experience-cv": {
      "title": "CV sem experiência: guia para o primeiro emprego",
      "description": "Transforme formação, projetos, voluntariado e competências num bom primeiro CV, mesmo sem experiência profissional formal.",
      "minutes": "5",
      "readTimeLabel": "min de leitura"
    }
  },
  "es": {
    "govt-job-salary-bangladesh": {"title":"Government Job Salary in Bangladesh","description":"Pay scale guide.","minutes":"5","readTimeLabel":"min read"},
    "bank-job-salary-bangladesh": {"title":"Bank Job Salary in Bangladesh","description":"Salary ranges.","minutes":"5","readTimeLabel":"min read"},
    "primary-teacher-salary-bangladesh": {"title":"Primary Teacher Salary in Bangladesh","description":"Pay scale.","minutes":"5","readTimeLabel":"min read"},
    "cv-summary": {
      "title": "Cómo escribir un resumen de CV (con ejemplos)",
      "description": "El resumen explica en 2–4 líneas quién eres, qué has logrado y por qué encajas. Aprende una estructura rápida con ejemplos prácticos.",
      "minutes": "4",
      "readTimeLabel": "min de lectura"
    },
    "ats-keywords": {
      "title": "Palabras clave ATS: términos que te acercan a una entrevista",
      "description": "Aprende a detectar los términos importantes de una oferta e incorporarlos con naturalidad para destacar tus habilidades relevantes.",
      "minutes": "5",
      "readTimeLabel": "min de lectura"
    },
    "one-page-cv": {
      "title": "CV de una página: qué quitar y qué conservar",
      "description": "Un CV de una página exige prioridades. Descubre qué mantener, qué eliminar primero y cómo incluir experiencia sin reducir demasiado la letra.",
      "minutes": "4",
      "readTimeLabel": "min de lectura"
    },
    "cover-letter": {
      "title": "Cómo escribir una carta de presentación (con plantilla)",
      "description": "Redacta una carta breve que explique por qué la empresa, por qué tú y qué demuestra que puedes hacer el trabajo.",
      "minutes": "5",
      "readTimeLabel": "min de lectura"
    },
    "cv-mistakes": {
      "title": "7 errores de CV que pueden costarte entrevistas",
      "description": "Viñetas vagas, falta de cifras y resúmenes genéricos debilitan candidaturas. Conoce siete errores frecuentes y cómo corregirlos.",
      "minutes": "4",
      "readTimeLabel": "min de lectura"
    },
    "career-change-cv": {
      "title": "CV para cambiar de carrera: replantea tu experiencia",
      "description": "Muestra cómo tus habilidades anteriores se trasladan a otro sector y crea un CV que dé credibilidad al cambio.",
      "minutes": "5",
      "readTimeLabel": "min de lectura"
    },
    "no-experience-cv": {
      "title": "CV sin experiencia: guía para tu primer empleo",
      "description": "Convierte estudios, proyectos, voluntariado y habilidades en un buen primer CV, aunque aún no tengas experiencia formal.",
      "minutes": "5",
      "readTimeLabel": "min de lectura"
    }
  },
  "fr": {
    "govt-job-salary-bangladesh": {"title":"Government Job Salary in Bangladesh","description":"Pay scale guide.","minutes":"5","readTimeLabel":"min read"},
    "bank-job-salary-bangladesh": {"title":"Bank Job Salary in Bangladesh","description":"Salary ranges.","minutes":"5","readTimeLabel":"min read"},
    "primary-teacher-salary-bangladesh": {"title":"Primary Teacher Salary in Bangladesh","description":"Pay scale.","minutes":"5","readTimeLabel":"min read"},
    "cv-summary": {
      "title": "Comment rédiger un résumé de CV (avec exemples)",
      "description": "En 2 à 4 lignes, le résumé présente votre profil, vos résultats et votre adéquation au poste. Découvrez une méthode rapide et des exemples.",
      "minutes": "4",
      "readTimeLabel": "min de lecture"
    },
    "ats-keywords": {
      "title": "Mots-clés ATS : les termes qui mènent aux entretiens",
      "description": "Apprenez à repérer les termes importants d’une offre et à les intégrer naturellement pour mettre en valeur vos compétences.",
      "minutes": "5",
      "readTimeLabel": "min de lecture"
    },
    "one-page-cv": {
      "title": "CV d’une page : quoi supprimer et quoi garder",
      "description": "Un CV d’une page demande des choix. Découvrez les éléments à conserver, ceux à couper et comment gagner de la place sans réduire la police.",
      "minutes": "4",
      "readTimeLabel": "min de lecture"
    },
    "cover-letter": {
      "title": "Comment rédiger une lettre de motivation (avec modèle)",
      "description": "Rédigez une lettre concise : pourquoi cette entreprise, pourquoi vous et quelles preuves montrent que vous pouvez réussir le poste.",
      "minutes": "5",
      "readTimeLabel": "min de lecture"
    },
    "cv-mistakes": {
      "title": "7 erreurs de CV qui peuvent vous coûter un entretien",
      "description": "Des puces vagues, peu de chiffres et un résumé générique affaiblissent une candidature. Découvrez sept erreurs et leurs solutions.",
      "minutes": "4",
      "readTimeLabel": "min de lecture"
    },
    "career-change-cv": {
      "title": "CV pour une reconversion : reformulez votre expérience",
      "description": "Montrez comment vos compétences précédentes s’appliquent à un nouveau secteur et construisez un CV qui crédibilise votre transition.",
      "minutes": "5",
      "readTimeLabel": "min de lecture"
    },
    "no-experience-cv": {
      "title": "CV sans expérience : guide pour un premier emploi",
      "description": "Transformez études, projets, bénévolat et compétences en un premier CV solide, même sans expérience professionnelle formelle.",
      "minutes": "5",
      "readTimeLabel": "min de lecture"
    }
  },
  "bn": {
    "govt-job-salary-bangladesh": {"title":"বাংলাদেশে সরকারি চাকরির বেতন (বেতন স্কেল গাইড)","description":"জাতীয় বেতন স্কেল, মূল বেতন ও ভাতা — সার্কুলারে যা যাচাই করবেন।","minutes":"5","readTimeLabel":"মিনিট পড়তে"},
    "bank-job-salary-bangladesh": {"title":"বাংলাদেশে ব্যাংক চাকরির বেতন","description":"অফিসার ও ট্রেইনি পদের বেতনের ধারণা।","minutes":"5","readTimeLabel":"মিনিট পড়তে"},
    "primary-teacher-salary-bangladesh": {"title":"প্রাথমিক শিক্ষকের বেতন","description":"সহকারী শিক্ষকের বেতন স্কেল ও ভাতা।","minutes":"5","readTimeLabel":"মিনিট পড়তে"},
    "cv-summary": {
      "title": "CV-এর সারসংক্ষেপ কীভাবে লিখবেন (উদাহরণসহ)",
      "description": "২–৪ লাইনে নিজের পরিচয়, অর্জন ও পদের উপযোগিতা তুলে ধরুন। দ্রুত লেখার কাঠামো ও ব্যবহারযোগ্য উদাহরণ জানুন।",
      "minutes": "4",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "ats-keywords": {
      "title": "ATS কীওয়ার্ড: যে শব্দগুলো ইন্টারভিউ পেতে সাহায্য করে",
      "description": "চাকরির বিজ্ঞপ্তির গুরুত্বপূর্ণ শব্দ খুঁজে নিজের CV-তে স্বাভাবিকভাবে যুক্ত করে প্রাসঙ্গিক দক্ষতা তুলে ধরতে শিখুন।",
      "minutes": "5",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "one-page-cv": {
      "title": "এক পৃষ্ঠার CV: কী বাদ দেবেন, কী রাখবেন",
      "description": "এক পৃষ্ঠার CV-তে অগ্রাধিকার জরুরি। কোন তথ্য রাখবেন, আগে কী বাদ দেবেন এবং ছোট ফন্ট ছাড়া কীভাবে জায়গা করবেন জানুন।",
      "minutes": "4",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "cover-letter": {
      "title": "কভার লেটার কীভাবে লিখবেন (কার্যকর নমুনাসহ)",
      "description": "কেন এই প্রতিষ্ঠান, কেন আপনি এবং কাজটি পারবেন তার প্রমাণ—এই বিষয়গুলো নিয়ে সংক্ষিপ্ত কভার লেটার লিখুন।",
      "minutes": "5",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "cv-mistakes": {
      "title": "CV-এর ৭টি ভুল যা ইন্টারভিউয়ের সুযোগ কমায়",
      "description": "অস্পষ্ট বুলেট, সংখ্যা না থাকা ও সাধারণ সারসংক্ষেপ আবেদন দুর্বল করে। সাতটি সাধারণ ভুল ও দ্রুত সমাধান জানুন।",
      "minutes": "4",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "career-change-cv": {
      "title": "ক্যারিয়ার বদলের CV: আগের অভিজ্ঞতাকে নতুনভাবে তুলে ধরুন",
      "description": "আগের পেশার দক্ষতা নতুন ক্ষেত্রে কীভাবে কাজে লাগবে তা দেখিয়ে বিশ্বাসযোগ্য CV তৈরি করুন।",
      "minutes": "5",
      "readTimeLabel": "মিনিট পড়তে"
    },
    "no-experience-cv": {
      "title": "অভিজ্ঞতা ছাড়া CV: প্রথম চাকরির গাইড",
      "description": "আনুষ্ঠানিক কাজের অভিজ্ঞতা না থাকলেও শিক্ষা, প্রকল্প, স্বেচ্ছাসেবা ও দক্ষতা দিয়ে শক্তিশালী প্রথম CV তৈরি করুন।",
      "minutes": "5",
      "readTimeLabel": "মিনিট পড়তে"
    }
  },
} as const;

export const EXAMPLES_INDEX_STRINGS = {
  en: { eyebrow:"CV examples by job", title:"CV examples you can edit as your own", intro:"Pick the example closest to your job, open it in the builder, and replace the words with yours. Download a clean one-page PDF when you’re done — free, no signup.", edit:"Edit this CV", view:"View example", ctaTitle:"Your job not listed?", ctaBody:"Start from a template instead — Professional is safe for every industry, and you can switch styles anytime.", ctaButton:"Browse CV templates" },
  pt: { eyebrow:"Exemplos de CV por profissão", title:"Exemplos de CV para adaptar", intro:"Escolha o exemplo mais próximo da sua profissão, abra-o no editor e substitua o texto pelo seu. No final, descarregue um PDF de uma página — grátis e sem registo.", edit:"Editar este CV", view:"Ver exemplo", ctaTitle:"A sua profissão não está na lista?", ctaBody:"Comece por um modelo — o Profissional adapta-se a qualquer setor e pode mudar de estilo quando quiser.", ctaButton:"Ver modelos de CV" },
  es: { eyebrow:"Ejemplos de CV por empleo", title:"Ejemplos de CV que puedes adaptar", intro:"Elige el ejemplo más parecido a tu trabajo, ábrelo en el editor y sustituye el texto por el tuyo. Descarga un PDF limpio de una página — gratis y sin registro.", edit:"Editar este CV", view:"Ver ejemplo", ctaTitle:"¿Tu empleo no aparece?", ctaBody:"Empieza con una plantilla: Profesional sirve para cualquier sector y puedes cambiar de estilo cuando quieras.", ctaButton:"Ver plantillas de CV" },
  fr: { eyebrow:"Exemples de CV par métier", title:"Des exemples de CV à personnaliser", intro:"Choisissez l’exemple le plus proche de votre métier, ouvrez-le dans l’éditeur et remplacez le texte par le vôtre. Téléchargez ensuite un PDF d’une page, gratuitement et sans inscription.", edit:"Modifier ce CV", view:"Voir l’exemple", ctaTitle:"Votre métier n’est pas listé ?", ctaBody:"Commencez par un modèle : Professionnel convient à tous les secteurs et vous pouvez changer de style à tout moment.", ctaButton:"Voir les modèles de CV" },
  bn: { eyebrow:"পেশাভিত্তিক CV উদাহরণ", title:"নিজের মতো করে সম্পাদনা করার CV উদাহরণ", intro:"আপনার কাজের সঙ্গে সবচেয়ে মেলে এমন উদাহরণ বেছে বিল্ডারে খুলুন, তারপর নিজের তথ্য দিয়ে লেখা বদলান। শেষে বিনামূল্যে এক পৃষ্ঠার PDF ডাউনলোড করুন—সাইন-আপ লাগবে না।", edit:"এই CV সম্পাদনা করুন", view:"উদাহরণ দেখুন", ctaTitle:"আপনার পেশা তালিকায় নেই?", ctaBody:"একটি টেমপ্লেট দিয়ে শুরু করুন—পেশাদার টেমপ্লেট সব ক্ষেত্রের জন্য উপযোগী, চাইলে যেকোনো সময় স্টাইল বদলাতে পারবেন।", ctaButton:"CV টেমপ্লেট দেখুন" },
} as const;

export const GUIDES_INDEX_STRINGS = {
  en: { eyebrow:"CV guides", title:"Write a CV that gets interviews", intro:"Short, practical guides with copy-paste formulas and real examples. Read one, then open the builder.", read:"Read the guide", ctaTitle:"Ready to write yours?", ctaBody:"Start from a template or a job example — download the PDF free.", build:"Build my CV", examples:"See examples" },
  pt: { eyebrow:"Guias de CV", title:"Crie um CV que consiga entrevistas", intro:"Guias curtos e práticos, com fórmulas prontas a usar e exemplos reais. Leia um e abra o editor.", read:"Ler o guia", ctaTitle:"Pronto para criar o seu?", ctaBody:"Comece por um modelo ou exemplo profissional — descarregue o PDF grátis.", build:"Criar o meu CV", examples:"Ver exemplos" },
  es: { eyebrow:"Guías de CV", title:"Escribe un CV que consiga entrevistas", intro:"Guías breves y prácticas con fórmulas listas para copiar y ejemplos reales. Lee una y abre el editor.", read:"Leer la guía", ctaTitle:"¿Listo para crear el tuyo?", ctaBody:"Empieza con una plantilla o un ejemplo de empleo y descarga el PDF gratis.", build:"Crear mi CV", examples:"Ver ejemplos" },
  fr: { eyebrow:"Guides CV", title:"Rédigez un CV qui décroche des entretiens", intro:"Des guides courts et pratiques, avec des formules à copier et de vrais exemples. Lisez-en un, puis ouvrez l’éditeur.", read:"Lire le guide", ctaTitle:"Prêt à créer le vôtre ?", ctaBody:"Commencez par un modèle ou un exemple de métier — PDF gratuit à télécharger.", build:"Créer mon CV", examples:"Voir les exemples" },
  bn: { eyebrow:"CV গাইড", title:"এমন CV লিখুন যা ইন্টারভিউ এনে দেয়", intro:"কপি করার মতো ফর্মুলা ও বাস্তব উদাহরণসহ ছোট, ব্যবহারিক গাইড। একটি পড়ুন, তারপর বিল্ডার খুলুন।", read:"গাইড পড়ুন", ctaTitle:"নিজের CV লিখতে প্রস্তুত?", ctaBody:"টেমপ্লেট বা পেশার উদাহরণ দিয়ে শুরু করুন—PDF বিনামূল্যে ডাউনলোড করুন।", build:"আমার CV তৈরি করুন", examples:"উদাহরণ দেখুন" },
} as const;


export const PRICING_STRINGS = {
en:{eyebrow:"Pricing",title:"Free forever. Pro when you need superpowers.",intro:"Everything you need to build and send a professional CV is free — no credit card, no watermark, no limits. Pro will add AI help for people applying to many jobs.",free:"Free",forever:"forever",noCard:"No credit card. Start instantly as a guest.",freeItems:["Unlimited CVs (guest + cloud)","All 16 templates × 10 colours","Photo upload with drag-to-crop","Unlimited one-page PDF downloads — no watermark","Share links + QR codes","Cloud saving, dashboard & view counts","ATS Match checker in the Builder","50+ job examples + CV guides"],start:"Start building free",pro:"Pro",soon:"COMING SOON",from:"From €6",month:"/month planned",founders:"Founding members lock launch pricing. Cancel anytime.",proItems:["AI summary & bullet-point writer","AI job tailoring (match any advert in minutes)","Unlimited ATS deep-checks vs job descriptions","Premium templates (exclusive layouts & fonts)","Custom short-link slug of your choice","Priority support"],waitLabel:"Join the waitlist for launch updates:",faq:"Pricing FAQ",questions:["Is QuickCV really free?","When does Pro launch?","Will my CVs stay safe if I don’t upgrade?","Why charge at all?"],answers:["Yes — building, downloading PDFs, sharing links and ATS checks are free with no watermark and no account required. Cloud saving needs a free account.","We’re building the AI features now (summary/bullet writing and job tailoring). Join the waitlist above and we’ll email you at launch — founding members get the launch price locked.","Always. Free CVs are never deleted for billing reasons, and your data stays yours — private by default unless you share a public link.","Hosting, PDF generation and AI APIs cost money. Pro funds those while keeping the core builder free forever."]},
pt:{eyebrow:"Preços",title:"Grátis para sempre. Pro quando precisar de mais.",intro:"Tudo o que precisa para criar e enviar um CV profissional é grátis — sem cartão, marca de água ou limites. O Pro acrescentará ajuda de IA para candidaturas a vários empregos.",free:"Grátis",forever:"para sempre",noCard:"Sem cartão. Comece já como convidado.",freeItems:["CVs ilimitados (convidado e nuvem)","16 modelos × 10 cores","Carregar e recortar foto","PDFs de uma página ilimitados, sem marca de água","Links de partilha e códigos QR","Nuvem, painel e contagem de visualizações","Verificador ATS no editor","20 exemplos de emprego e guias de CV"],start:"Criar CV grátis",pro:"Pro",soon:"EM BREVE",from:"Desde €6",month:"/mês previsto",founders:"Membros fundadores garantem o preço de lançamento. Cancele quando quiser.",proItems:["Resumo e tópicos com IA","Adaptação do CV a ofertas com IA","Verificações ATS ilimitadas e detalhadas","Modelos premium exclusivos","Slug personalizado para link curto","Suporte prioritário"],waitLabel:"Receba novidades do lançamento:",faq:"Perguntas sobre preços",questions:["O QuickCV é mesmo grátis?","Quando será lançado o Pro?","Os meus CVs ficam seguros sem atualizar?","Porque cobrar?"],answers:["Sim. Criar, descarregar PDFs, partilhar links e verificar ATS é grátis, sem marca de água ou conta. Guardar na nuvem exige uma conta gratuita.","Estamos a desenvolver as funções de IA. Entre na lista e enviaremos um e-mail no lançamento; os membros fundadores mantêm o preço inicial.","Sim. Os CVs gratuitos nunca são apagados por motivos de faturação e os seus dados continuam a ser seus — privados por predefinição.","Alojamento, PDFs e APIs de IA têm custos. O Pro financia-os e mantém o editor principal grátis."]},
es:{eyebrow:"Precios",title:"Gratis para siempre. Pro cuando necesites más.",intro:"Todo lo necesario para crear y enviar un CV profesional es gratis: sin tarjeta, marca de agua ni límites. Pro añadirá ayuda de IA para solicitar muchos empleos.",free:"Gratis",forever:"para siempre",noCard:"Sin tarjeta. Empieza como invitado.",freeItems:["CV ilimitados (invitado y nube)","16 plantillas × 10 colores","Subida y recorte de foto","PDF de una página ilimitados, sin marca de agua","Enlaces y códigos QR","Nube, panel y visitas","Comprobador ATS en el editor","20 ejemplos de empleo y guías"],start:"Crear CV gratis",pro:"Pro",soon:"PRÓXIMAMENTE",from:"Desde 6 €",month:"/mes previsto",founders:"Los miembros fundadores fijan el precio de lanzamiento. Cancela cuando quieras.",proItems:["Resumen y viñetas con IA","Adaptación del CV a ofertas con IA","Revisiones ATS detalladas ilimitadas","Plantillas premium exclusivas","Slug personalizado para enlaces cortos","Soporte prioritario"],waitLabel:"Recibe novedades del lanzamiento:",faq:"Preguntas sobre precios",questions:["¿QuickCV es realmente gratis?","¿Cuándo sale Pro?","¿Mis CV estarán seguros si no actualizo?","¿Por qué cobrar?"],answers:["Sí. Crear, descargar PDF, compartir enlaces y revisar ATS es gratis, sin marca de agua ni cuenta. Guardar en la nube requiere una cuenta gratuita.","Estamos creando las funciones de IA. Apúntate y te avisaremos por correo; los miembros fundadores conservan el precio inicial.","Siempre. Nunca se borran CV gratis por motivos de pago y tus datos siguen siendo tuyos, privados salvo que compartas un enlace público.","El alojamiento, los PDF y las API de IA cuestan dinero. Pro los financia y mantiene gratis el editor principal."]},
fr:{eyebrow:"Tarifs",title:"Gratuit pour toujours. Pro quand vous en avez besoin.",intro:"Tout le nécessaire pour créer et envoyer un CV professionnel est gratuit : sans carte, filigrane ni limite. Pro ajoutera une aide IA pour les candidatures multiples.",free:"Gratuit",forever:"pour toujours",noCard:"Sans carte bancaire. Commencez comme invité.",freeItems:["CV illimités (invité et cloud)","16 modèles × 10 couleurs","Ajout et recadrage de photo","PDF d’une page illimités, sans filigrane","Liens de partage et QR codes","Cloud, tableau de bord et vues","Vérificateur ATS dans l’éditeur","20 exemples de métiers et guides"],start:"Créer un CV gratuit",pro:"Pro",soon:"BIENTÔT",from:"Dès 6 €",month:"/mois prévu",founders:"Les membres fondateurs conservent le tarif de lancement. Résiliation libre.",proItems:["Résumé et puces rédigés par IA","Adaptation du CV aux offres par IA","Analyses ATS approfondies illimitées","Modèles premium exclusifs","Slug personnalisé pour lien court","Assistance prioritaire"],waitLabel:"Recevez les nouvelles du lancement :",faq:"Questions sur les tarifs",questions:["QuickCV est-il vraiment gratuit ?","Quand Pro sera-t-il lancé ?","Mes CV restent-ils en sécurité sans mise à niveau ?","Pourquoi faire payer ?"],answers:["Oui. Création, PDF, partage et vérification ATS sont gratuits, sans filigrane ni compte. La sauvegarde cloud demande un compte gratuit.","Nous développons les fonctions IA. Inscrivez-vous et nous vous écrirons au lancement ; les membres fondateurs gardent le tarif initial.","Toujours. Les CV gratuits ne sont jamais supprimés pour facturation et vos données restent les vôtres, privées sauf partage public.","L’hébergement, les PDF et les API IA coûtent de l’argent. Pro les finance tout en gardant l’éditeur principal gratuit."]},
bn:{eyebrow:"মূল্য",title:"আজীবন বিনামূল্যে। বাড়তি সুবিধার জন্য Pro।",intro:"পেশাদার CV তৈরি ও পাঠানোর প্রয়োজনীয় সবকিছু বিনামূল্যে—কার্ড, ওয়াটারমার্ক বা সীমা নেই। অনেক চাকরিতে আবেদনের জন্য Pro-তে AI সহায়তা যোগ হবে।",free:"বিনামূল্যে",forever:"আজীবন",noCard:"কার্ড লাগবে না। অতিথি হিসেবে শুরু করুন।",freeItems:["সীমাহীন CV (অতিথি ও ক্লাউড)","১২টি টেমপ্লেট × ১০টি রং","ছবি আপলোড ও কাটছাঁট","ওয়াটারমার্ক ছাড়া সীমাহীন এক-পৃষ্ঠার PDF","শেয়ার লিংক ও QR কোড","ক্লাউড সেভ, ড্যাশবোর্ড ও ভিউ সংখ্যা","বিল্ডারে ATS মিল যাচাই","৫০+ চাকরির উদাহরণ ও CV গাইড"],start:"বিনামূল্যে তৈরি করুন",pro:"Pro",soon:"শিগগিরই আসছে",from:"€৬ থেকে",month:"/মাস (পরিকল্পিত)",founders:"প্রথম সদস্যরা লঞ্চের মূল্য ধরে রাখতে পারবেন। যেকোনো সময় বাতিল করুন।",proItems:["AI সারসংক্ষেপ ও বুলেট লেখক","AI দিয়ে চাকরির বিজ্ঞপ্তি অনুযায়ী CV সাজানো","সীমাহীন বিস্তারিত ATS যাচাই","এক্সক্লুসিভ প্রিমিয়াম টেমপ্লেট","নিজস্ব শর্ট-লিংক নাম","অগ্রাধিকার সহায়তা"],waitLabel:"লঞ্চের খবর পেতে তালিকায় যোগ দিন:",faq:"মূল্য সম্পর্কে প্রশ্ন",questions:["QuickCV কি সত্যিই বিনামূল্যে?","Pro কবে আসবে?","আপগ্রেড না করলেও CV নিরাপদ থাকবে?","টাকা নেওয়া হবে কেন?"],answers:["হ্যাঁ। তৈরি, PDF ডাউনলোড, লিংক শেয়ার ও ATS যাচাই বিনামূল্যে; ওয়াটারমার্ক বা অ্যাকাউন্ট লাগে না। ক্লাউডে রাখতে বিনামূল্যের অ্যাকাউন্ট লাগবে।","AI সুবিধাগুলো তৈরি হচ্ছে। তালিকায় যোগ দিন; চালুর সময় ইমেইল পাবেন এবং প্রথম সদস্যরা শুরুর মূল্য পাবেন।","অবশ্যই। বিলের কারণে বিনামূল্যের CV মুছে ফেলা হয় না। পাবলিক লিংক না দিলে আপনার তথ্য ব্যক্তিগতই থাকে।","হোস্টিং, PDF তৈরি ও AI API-তে খরচ হয়। Pro সেই খরচ মেটাবে, মূল বিল্ডার বিনামূল্যে রেখেই।"]},
} as const;

export const ATS_PAGE_STRINGS = {
en:{eyebrow:"Free ATS checker",title:"How closely does your CV match this job?",intro:"Compare your CV with a job description, identify relevant missing terms and find practical ways to improve your application. This is a text-based estimate, not a prediction of any employer’s screening decision.",how:"How it works",steps:[["Paste your CV + the job advert","Copy your CV text and the full job description. The more detail you paste, the more accurate the score."],["Get your score + gaps","Keyword match %, section scores (contact, experience evidence, skills), and exactly which terms are missing."],["Fix, then re-check","Weave in the missing keywords where they’re true, quantify your bullets, and re-run the scan in seconds."]],what:"What you get",benefits:["Keyword gap analysis — the exact terms in the advert that your CV is missing","Section-by-section breakdown (contact, experience evidence, skills, summary, education)","Specific fixes tied to the job you pasted — not generic tips","Private by design — analysis runs in your browser, nothing is uploaded or stored"],disclaimer:"The score is a text-based estimate, not a measure of an employer’s ATS and not a guarantee of passing screening. Never add skills or experience you do not have.",ctaTitle:"Build an ATS-ready CV from scratch",ctaBody:"Standard headings, selectable text, one-page PDF — QuickCV templates are built to be parsed.",cta:"Build my CV — free"},
pt:{eyebrow:"Verificador ATS grátis",title:"Até que ponto o seu CV corresponde a esta vaga?",intro:"Compare o seu CV com uma descrição de emprego, encontre termos relevantes em falta e descubra melhorias práticas. É uma estimativa baseada em texto, não uma previsão da decisão de seleção de qualquer empregador.",how:"Como funciona",steps:[["Cole o CV e a oferta","Copie o texto do CV e a descrição completa da vaga. Mais detalhes tornam a pontuação mais precisa."],["Veja a pontuação e lacunas","Correspondência de palavras-chave, pontuações por secção e os termos em falta."],["Corrija e volte a verificar","Inclua palavras-chave verdadeiras, quantifique os resultados e repita a análise em segundos."]],what:"O que recebe",benefits:["Análise das palavras-chave em falta na oferta","Análise por secção: contacto, experiência, competências, resumo e formação","Sugestões específicas para a vaga, não dicas genéricas","Privado: a análise decorre no navegador; nada é enviado ou guardado"],disclaimer:"A pontuação é uma estimativa textual, não mede o ATS do empregador nem garante aprovação. Nunca acrescente competências ou experiência que não possui.",ctaTitle:"Crie um CV compatível com ATS",ctaBody:"Títulos padrão, texto selecionável e PDF de uma página — modelos preparados para leitura automática.",cta:"Criar CV grátis"},
es:{eyebrow:"Comprobador ATS gratis",title:"¿Cuánto coincide tu CV con este empleo?",intro:"Compara tu CV con una descripción del puesto, detecta términos relevantes que faltan y encuentra mejoras prácticas. Es una estimación basada en texto, no una predicción de la decisión de selección de ninguna empresa.",how:"Cómo funciona",steps:[["Pega tu CV y la oferta","Copia el texto de tu CV y la descripción completa. Cuantos más detalles, más precisa será la puntuación."],["Consulta tu puntuación y carencias","Coincidencia de palabras clave, puntuaciones por sección y términos que faltan."],["Corrige y vuelve a revisar","Incluye palabras clave que sean ciertas, cuantifica tus logros y repite el análisis en segundos."]],what:"Qué obtienes",benefits:["Análisis de las palabras clave del anuncio que faltan en tu CV","Desglose por sección: contacto, experiencia, habilidades, resumen y formación","Mejoras concretas para la oferta, no consejos genéricos","Privado: el análisis se ejecuta en tu navegador; no se sube ni guarda nada"],disclaimer:"La puntuación es una estimación textual, no mide el ATS de la empresa ni garantiza superar el filtro. Nunca añadas habilidades o experiencia que no tengas.",ctaTitle:"Crea un CV preparado para ATS",ctaBody:"Títulos estándar, texto seleccionable y PDF de una página: plantillas diseñadas para ser interpretadas.",cta:"Crear mi CV gratis"},
fr:{eyebrow:"Vérificateur ATS gratuit",title:"Dans quelle mesure votre CV correspond-il à ce poste ?",intro:"Comparez votre CV à une description de poste, repérez les termes pertinents manquants et trouvez des améliorations concrètes. Il s’agit d’une estimation textuelle, pas d’une prédiction de la décision d’un employeur.",how:"Fonctionnement",steps:[["Collez votre CV et l’offre","Copiez le texte du CV et la description complète. Plus vous donnez de détails, plus le score est précis."],["Consultez le score et les écarts","Correspondance des mots-clés, scores par rubrique et termes manquants."],["Corrigez puis relancez","Ajoutez les mots-clés exacts s’ils vous correspondent, chiffrez vos résultats et relancez l’analyse." ]],what:"Résultats",benefits:["Analyse des mots-clés de l’offre absents de votre CV","Détail par rubrique : contact, expérience, compétences, résumé et formation","Corrections liées à l’offre, pas des conseils génériques","Confidentiel : analyse dans le navigateur, aucun envoi ni stockage"],disclaimer:"Le score est une estimation textuelle ; il ne mesure pas l’ATS d’un employeur et ne garantit pas la sélection. N’ajoutez jamais de compétences ou d’expérience que vous n’avez pas.",ctaTitle:"Créez un CV compatible ATS",ctaBody:"Titres standard, texte sélectionnable, PDF d’une page : les modèles QuickCV sont conçus pour être analysés.",cta:"Créer mon CV gratuitement"},
bn:{eyebrow:"বিনামূল্যের ATS যাচাই",title:"এই চাকরির সঙ্গে আপনার CV কতটা মেলে?",intro:"চাকরির বিবরণের সঙ্গে CV তুলনা করুন, প্রাসঙ্গিক অনুপস্থিত শব্দ খুঁজুন এবং আবেদন উন্নত করার বাস্তব উপায় জানুন। এটি টেক্সটভিত্তিক অনুমান, কোনো নিয়োগকর্তার বাছাইয়ের ফলের পূর্বাভাস নয়।",how:"যেভাবে কাজ করে",steps:[["CV ও চাকরির বিজ্ঞপ্তি পেস্ট করুন","CV-এর লেখা ও সম্পূর্ণ চাকরির বিবরণ কপি করুন। বিস্তারিত বেশি হলে স্কোর আরও নির্ভুল হবে।"],["স্কোর ও ঘাটতি দেখুন","কীওয়ার্ডের মিল, বিভাগভিত্তিক স্কোর এবং কোন শব্দ নেই তা দেখুন।"],["সংশোধন করে আবার যাচাই করুন","সত্য হলে অনুপস্থিত কীওয়ার্ড যোগ করুন, অর্জন পরিমাপ করুন এবং কয়েক সেকেন্ডে আবার স্ক্যান করুন।"]],what:"যা পাবেন",benefits:["বিজ্ঞপ্তির যে কীওয়ার্ড CV-তে নেই তার বিশ্লেষণ","যোগাযোগ, অভিজ্ঞতা, দক্ষতা, সারসংক্ষেপ ও শিক্ষার বিভাগভিত্তিক বিশ্লেষণ","আপনার দেওয়া চাকরির জন্য নির্দিষ্ট পরামর্শ","গোপনীয়: বিশ্লেষণ ব্রাউজারেই হয়; কিছু আপলোড বা সংরক্ষণ হয় না"],disclaimer:"স্কোরটি টেক্সটভিত্তিক অনুমান; এটি নিয়োগকর্তার ATS-এর পরিমাপ নয় বা নির্বাচিত হওয়ার নিশ্চয়তা নয়। নিজের নেই এমন দক্ষতা বা অভিজ্ঞতা যোগ করবেন না।",ctaTitle:"শুরু থেকেই ATS-বান্ধব CV তৈরি করুন",ctaBody:"প্রচলিত শিরোনাম, নির্বাচনযোগ্য লেখা ও এক-পৃষ্ঠার PDF—QuickCV টেমপ্লেট স্বয়ংক্রিয় পাঠের উপযোগী।",cta:"বিনামূল্যে CV তৈরি করুন"},
} as const;


export const CONTACT_PAGE_STRINGS = {
en:{title:"We’d love to hear from you",intro:"A question about your CV or account, a bug, or a suggestion? Send us a message and we’ll get back to you.",help:"How we can help",helpText:"CV/account questions, bugs, feedback, partnerships",response:"Response time",responseText:"Typically 24–48 hours, Monday to Friday",direct:"Direct email",name:"Name",namePlaceholder:"Your name",email:"Email",message:"Message",messagePlaceholder:"How can we help?",send:"Send message",emailHint:"Opens your email app addressed to hello@quickcv.cv. We typically reply within 24–48 hours, Monday to Friday."},
pt:{title:"Gostaríamos de ouvir a sua opinião",intro:"Tem uma dúvida sobre o CV ou a conta, encontrou um erro ou tem uma sugestão? Envie-nos uma mensagem.",help:"Como podemos ajudar",helpText:"Dúvidas sobre CV/conta, erros, opiniões e parcerias",response:"Tempo de resposta",responseText:"Normalmente 24–48 horas, de segunda a sexta",direct:"E-mail direto",name:"Nome",namePlaceholder:"O seu nome",email:"E-mail",message:"Mensagem",messagePlaceholder:"Como podemos ajudar?",send:"Enviar mensagem",emailHint:"Abre a sua aplicação de e-mail para hello@quickcv.cv. Respondemos normalmente em 24–48 horas, de segunda a sexta."},
es:{title:"Nos encantará saber de ti",intro:"¿Tienes una pregunta sobre tu CV o cuenta, un error que informar o una sugerencia? Envíanos un mensaje.",help:"Cómo podemos ayudar",helpText:"Dudas sobre CV/cuenta, errores, comentarios y colaboraciones",response:"Tiempo de respuesta",responseText:"Normalmente 24–48 horas, de lunes a viernes",direct:"Correo directo",name:"Nombre",namePlaceholder:"Tu nombre",email:"Correo electrónico",message:"Mensaje",messagePlaceholder:"¿Cómo podemos ayudarte?",send:"Enviar mensaje",emailHint:"Abre tu aplicación de correo dirigida a hello@quickcv.cv. Respondemos normalmente en 24–48 horas, de lunes a viernes."},
fr:{title:"Nous serions ravis de vous lire",intro:"Une question sur votre CV ou votre compte, un problème ou une suggestion ? Envoyez-nous un message.",help:"Comment vous aider",helpText:"Questions CV/compte, problèmes, retours et partenariats",response:"Délai de réponse",responseText:"En général sous 24 à 48 h, du lundi au vendredi",direct:"E-mail direct",name:"Nom",namePlaceholder:"Votre nom",email:"E-mail",message:"Message",messagePlaceholder:"Comment pouvons-nous vous aider ?",send:"Envoyer",emailHint:"Ouvre votre messagerie à destination de hello@quickcv.cv. Nous répondons généralement sous 24 à 48 h, du lundi au vendredi."},
bn:{title:"আপনার কথা শুনতে চাই",intro:"CV বা অ্যাকাউন্ট নিয়ে প্রশ্ন, কোনো সমস্যা বা পরামর্শ আছে? আমাদের বার্তা পাঠান, আমরা উত্তর দেব।",help:"যেভাবে সাহায্য করতে পারি",helpText:"CV/অ্যাকাউন্টের প্রশ্ন, সমস্যা, মতামত ও অংশীদারত্ব",response:"উত্তরের সময়",responseText:"সাধারণত ২৪–৪৮ ঘণ্টা, সোমবার থেকে শুক্রবার",direct:"সরাসরি ইমেইল",name:"নাম",namePlaceholder:"আপনার নাম",email:"ইমেইল",message:"বার্তা",messagePlaceholder:"কীভাবে সাহায্য করতে পারি?",send:"বার্তা পাঠান",emailHint:"hello@quickcv.cv ঠিকানায় আপনার ইমেইল অ্যাপ খুলবে। সাধারণত সোমবার থেকে শুক্রবার ২৪–৪৮ ঘণ্টার মধ্যে উত্তর দিই।"},
} as const;

export const LOGIN_STRINGS = {
en:{loading:"Loading…",notReady:"Accounts are being set up",notReadyText:"Cloud accounts (save CVs online, short share links) are coming in Phase 3 — the project database is being created now. You can still build, download and share CVs for free without an account.",guest:"Create a CV (guest mode)",welcome:"Welcome back",createTitle:"Create your account",optional:"Optional — guests can always create, download and share without signing in.",google:"Continue with Google",orEmail:"or with email",email:"Email",password:"Password",signIn:"Sign in",create:"Create account",newUser:"New to QuickCV?",already:"Already have an account?",createLink:"Create an account",signInLink:"Sign in",notice:"Account created — check your email to confirm your address, then sign in.",genericError:"Something went wrong. Please try again.",googleDisabled:"Google sign-in is not enabled yet in Supabase (Authentication → Providers → Google). Email sign-in works now."},
pt:{loading:"A carregar…",notReady:"As contas estão a ser configuradas",notReadyText:"As contas cloud (guardar CVs online e links curtos) chegam na Fase 3 — a base de dados está a ser criada. Ainda pode criar, descarregar e partilhar CVs grátis sem conta.",guest:"Criar CV (modo convidado)",welcome:"Bem-vindo de volta",createTitle:"Criar a sua conta",optional:"Opcional — os convidados podem criar, descarregar e partilhar sem iniciar sessão.",google:"Continuar com Google",orEmail:"ou por e-mail",email:"E-mail",password:"Palavra-passe",signIn:"Entrar",create:"Criar conta",newUser:"Ainda não usa o QuickCV?",already:"Já tem uma conta?",createLink:"Criar conta",signInLink:"Entrar",notice:"Conta criada — confirme o endereço no e-mail e depois entre.",genericError:"Algo correu mal. Tente novamente.",googleDisabled:"O acesso Google ainda não está ativado no Supabase (Authentication → Providers → Google). O acesso por e-mail já funciona."},
es:{loading:"Cargando…",notReady:"Estamos configurando las cuentas",notReadyText:"Las cuentas en la nube (guardar CV y enlaces cortos) llegarán en la Fase 3; estamos creando la base de datos. Mientras tanto, puedes crear, descargar y compartir CV gratis sin cuenta.",guest:"Crear CV (modo invitado)",welcome:"Te damos la bienvenida",createTitle:"Crea tu cuenta",optional:"Opcional: puedes crear, descargar y compartir como invitado sin iniciar sesión.",google:"Continuar con Google",orEmail:"o con correo",email:"Correo electrónico",password:"Contraseña",signIn:"Iniciar sesión",create:"Crear cuenta",newUser:"¿Nuevo en QuickCV?",already:"¿Ya tienes una cuenta?",createLink:"Crear una cuenta",signInLink:"Iniciar sesión",notice:"Cuenta creada: revisa tu correo para confirmar la dirección y luego inicia sesión.",genericError:"Algo salió mal. Inténtalo de nuevo.",googleDisabled:"El acceso con Google aún no está activado en Supabase (Authentication → Providers → Google). El acceso por correo ya funciona."},
fr:{loading:"Chargement…",notReady:"Configuration des comptes en cours",notReadyText:"Les comptes cloud (sauvegarde des CV et liens courts) arrivent en phase 3 ; la base de données est en cours de création. Vous pouvez déjà créer, télécharger et partager gratuitement sans compte.",guest:"Créer un CV (mode invité)",welcome:"Ravi de vous revoir",createTitle:"Créer votre compte",optional:"Facultatif — les invités peuvent créer, télécharger et partager sans se connecter.",google:"Continuer avec Google",orEmail:"ou par e-mail",email:"E-mail",password:"Mot de passe",signIn:"Se connecter",create:"Créer un compte",newUser:"Nouveau sur QuickCV ?",already:"Vous avez déjà un compte ?",createLink:"Créer un compte",signInLink:"Se connecter",notice:"Compte créé — vérifiez votre e-mail pour confirmer votre adresse, puis connectez-vous.",genericError:"Une erreur s’est produite. Réessayez.",googleDisabled:"La connexion Google n’est pas encore activée dans Supabase (Authentication → Providers → Google). La connexion par e-mail fonctionne."},
bn:{loading:"লোড হচ্ছে…",notReady:"অ্যাকাউন্ট ব্যবস্থা তৈরি হচ্ছে",notReadyText:"ক্লাউড অ্যাকাউন্ট (অনলাইনে CV রাখা ও শর্ট লিংক) ফেজ ৩-এ আসবে—ডেটাবেস তৈরি হচ্ছে। আপাতত অ্যাকাউন্ট ছাড়াই বিনামূল্যে CV তৈরি, ডাউনলোড ও শেয়ার করতে পারবেন।",guest:"CV তৈরি করুন (অতিথি মোড)",welcome:"আবার স্বাগতম",createTitle:"অ্যাকাউন্ট তৈরি করুন",optional:"ঐচ্ছিক—অতিথি হিসেবেও সাইন ইন ছাড়া তৈরি, ডাউনলোড ও শেয়ার করতে পারবেন।",google:"Google দিয়ে চালিয়ে যান",orEmail:"অথবা ইমেইল দিয়ে",email:"ইমেইল",password:"পাসওয়ার্ড",signIn:"সাইন ইন",create:"অ্যাকাউন্ট তৈরি",newUser:"QuickCV-তে নতুন?",already:"আগে থেকেই অ্যাকাউন্ট আছে?",createLink:"অ্যাকাউন্ট তৈরি করুন",signInLink:"সাইন ইন",notice:"অ্যাকাউন্ট তৈরি হয়েছে—ইমেইল দেখে ঠিকানা নিশ্চিত করে সাইন ইন করুন।",genericError:"কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।",googleDisabled:"Supabase-এ Google সাইন-ইন এখনো চালু নেই (Authentication → Providers → Google)। ইমেইল সাইন-ইন কাজ করছে।"},
} as const;


export const ATS_TOOL_STRINGS = {
en:{cv:"Your CV text",cvHint:"Paste your CV text here (or build one free in the Builder and copy its text)…",tip:"Tip: in the Builder, the ATS Match panel analyses your CV directly — no pasting needed.",job:"Job description",jobHint:"Paste the full job advert here — the more detail, the more useful the comparison…",check:"Check job match",free:"Free · Runs in your browser · Nothing is stored or uploaded.",report:"Your ATS report",fix:"Fix it in the Builder",guide:"How ATS keywords work",estimate:"Job match estimate",keyword:"Keyword match",matched:"matched",missing:"missing",missingTitle:"Missing keywords",matchedTitle:"Matched",disclaimer:"This is a keyword and CV-content estimate, not a test against an employer’s ATS software or a guarantee of selection.",fixFirst:"What to fix first"},
pt:{cv:"Texto do seu CV",cvHint:"Cole aqui o texto do CV (ou crie um grátis no editor e copie o texto)…",tip:"Dica: no editor, o painel ATS analisa o CV diretamente — sem colar texto.",job:"Descrição da vaga",jobHint:"Cole a oferta completa — quanto mais detalhes, melhor a comparação…",check:"Verificar compatibilidade",free:"Grátis · No navegador · Nada é enviado ou guardado.",report:"Relatório ATS",fix:"Corrigir no editor",guide:"Como funcionam as palavras-chave ATS",estimate:"Estimativa de correspondência",keyword:"Correspondência de palavras-chave",matched:"correspondentes",missing:"em falta",missingTitle:"Palavras-chave em falta",matchedTitle:"Correspondências",disclaimer:"Esta é uma estimativa de palavras-chave e conteúdo do CV, não um teste ao ATS do empregador nem uma garantia de seleção.",fixFirst:"O que corrigir primeiro"},
es:{cv:"Texto de tu CV",cvHint:"Pega aquí el texto de tu CV (o créalo gratis en el editor y copia el texto)…",tip:"Consejo: el panel ATS del editor analiza tu CV directamente, sin pegarlo.",job:"Descripción del empleo",jobHint:"Pega aquí la oferta completa; cuantos más detalles, mejor será la comparación…",check:"Comprobar coincidencia",free:"Gratis · En tu navegador · No se guarda ni envía nada.",report:"Tu informe ATS",fix:"Corregir en el editor",guide:"Cómo funcionan las palabras clave ATS",estimate:"Estimación de coincidencia",keyword:"Coincidencia de palabras clave",matched:"coincidentes",missing:"faltantes",missingTitle:"Palabras clave que faltan",matchedTitle:"Coincidentes",disclaimer:"Esta es una estimación de palabras clave y contenido del CV, no una prueba del ATS de una empresa ni una garantía de selección.",fixFirst:"Qué mejorar primero"},
fr:{cv:"Texte de votre CV",cvHint:"Collez le texte de votre CV ici (ou créez-le gratuitement dans l’éditeur et copiez-le)…",tip:"Conseil : le panneau ATS de l’éditeur analyse directement votre CV, sans collage.",job:"Description du poste",jobHint:"Collez l’offre complète ici — plus elle est détaillée, plus la comparaison est utile…",check:"Vérifier la correspondance",free:"Gratuit · Dans le navigateur · Rien n’est envoyé ni enregistré.",report:"Votre rapport ATS",fix:"Corriger dans l’éditeur",guide:"Comprendre les mots-clés ATS",estimate:"Estimation de correspondance",keyword:"Correspondance des mots-clés",matched:"correspondants",missing:"manquants",missingTitle:"Mots-clés manquants",matchedTitle:"Correspondances",disclaimer:"Cette estimation porte sur les mots-clés et le contenu du CV ; elle ne teste pas le logiciel ATS d’un employeur et ne garantit pas la sélection.",fixFirst:"À corriger en priorité"},
bn:{cv:"আপনার CV-এর লেখা",cvHint:"এখানে CV-এর লেখা পেস্ট করুন (অথবা বিল্ডারে বিনামূল্যে তৈরি করে লেখা কপি করুন)…",tip:"পরামর্শ: বিল্ডারের ATS প্যানেল সরাসরি CV বিশ্লেষণ করে—পেস্ট করতে হয় না।",job:"চাকরির বিবরণ",jobHint:"সম্পূর্ণ চাকরির বিজ্ঞপ্তি পেস্ট করুন—বিস্তারিত বেশি হলে তুলনা আরও কার্যকর হবে…",check:"চাকরির সঙ্গে মিল দেখুন",free:"বিনামূল্যে · ব্রাউজারেই চলে · কিছু পাঠানো বা সংরক্ষণ হয় না।",report:"আপনার ATS রিপোর্ট",fix:"বিল্ডারে ঠিক করুন",guide:"ATS কীওয়ার্ড যেভাবে কাজ করে",estimate:"চাকরির সঙ্গে মিলের অনুমান",keyword:"কীওয়ার্ডের মিল",matched:"মিলেছে",missing:"অনুপস্থিত",missingTitle:"অনুপস্থিত কীওয়ার্ড",matchedTitle:"মিলেছে",disclaimer:"এটি কীওয়ার্ড ও CV বিষয়বস্তুর একটি অনুমান; কোনো নিয়োগকর্তার ATS সফটওয়্যারের পরীক্ষা বা নির্বাচনের নিশ্চয়তা নয়।",fixFirst:"প্রথমে যা ঠিক করবেন"},
} as const;


export const WAITLIST_STRINGS = {
en:{email:"Email address",join:"Join the waitlist",done:"Almost done — your email app should have opened with your waitlist request. Just hit send!",subject:"QuickCV Pro waitlist",body:"Please add {email} to the QuickCV Pro waitlist."},
pt:{email:"Endereço de e-mail",join:"Entrar na lista",done:"Quase pronto — a sua aplicação de e-mail abriu o pedido. Só falta enviar!",subject:"Lista de espera QuickCV Pro",body:"Adicione {email} à lista de espera do QuickCV Pro."},
es:{email:"Correo electrónico",join:"Unirme a la lista",done:"Casi listo: tu correo debería haberse abierto con la solicitud. ¡Solo tienes que enviarla!",subject:"Lista de espera QuickCV Pro",body:"Añade {email} a la lista de espera de QuickCV Pro."},
fr:{email:"Adresse e-mail",join:"Rejoindre la liste",done:"Presque terminé — votre messagerie devrait afficher la demande. Il ne reste qu’à l’envoyer !",subject:"Liste d’attente QuickCV Pro",body:"Veuillez ajouter {email} à la liste d’attente QuickCV Pro."},
bn:{email:"ইমেইল ঠিকানা",join:"তালিকায় যোগ দিন",done:"প্রায় শেষ—আপনার ইমেইল অ্যাপে অনুরোধটি খোলার কথা। শুধু পাঠিয়ে দিন!",subject:"QuickCV Pro অপেক্ষমাণ তালিকা",body:"{email}-কে QuickCV Pro অপেক্ষমাণ তালিকায় যোগ করুন।"},
} as const;


export const DASHBOARD_STRINGS = {
en:{workspace:"Your workspace",title:"My CVs",intro:"Cloud-saved CVs with short links you can share anywhere.",notReady:"Cloud accounts are not set up yet",notReadyText:"The Supabase project still needs to be created and connected (URL + anon key env vars). Guest mode keeps working meanwhile.",loading:"Loading your CVs…",empty:"No saved CVs yet",emptyText:"Create your first CV and save it to your cloud workspace.",create:"Create your first CV",public:"Public",private:"Private",updated:"Updated",views:"views",saving:"Saving…",save:"Save",cancel:"Cancel",view:"View",copied:"Copied",copy:"Copy link",edit:"Edit",duplicate:"Duplicate",makePrivate:"Make private",makePublic:"Make public",rename:"Rename",delete:"Delete",cvTitle:"CV title",slug:"Short link slug",publicHint:"Anyone with the link can view this CV",privateHint:"Only you (signed in) can view this CV",slugEmpty:"The short link cannot be empty — use letters, numbers and hyphens.",slugTaken:"That short link is already taken — choose another slug.",saveError:"Could not save those changes.",visibilityError:"Could not change visibility.",duplicateError:"Could not duplicate this CV.",copyLimit:"Could not find a free short link for the copy — rename the original slug first.",deleteConfirm:'Delete "{title}" (short link {slug})? This cannot be undone.',copySuffix:"(copy)"},
pt:{workspace:"O seu espaço",title:"Os meus CVs",intro:"CVs guardados na nuvem com links curtos para partilhar.",notReady:"As contas cloud ainda não estão configuradas",notReadyText:"Ainda é necessário criar e ligar o projeto Supabase (URL e chave anónima). O modo convidado continua disponível.",loading:"A carregar os seus CVs…",empty:"Ainda não há CVs guardados",emptyText:"Crie o primeiro CV e guarde-o na nuvem.",create:"Criar o primeiro CV",public:"Público",private:"Privado",updated:"Atualizado",views:"visualizações",saving:"A guardar…",save:"Guardar",cancel:"Cancelar",view:"Ver",copied:"Copiado",copy:"Copiar link",edit:"Editar",duplicate:"Duplicar",makePrivate:"Tornar privado",makePublic:"Tornar público",rename:"Renomear",delete:"Eliminar",cvTitle:"Título do CV",slug:"Slug do link curto",publicHint:"Qualquer pessoa com o link pode ver este CV",privateHint:"Só você, com sessão iniciada, pode ver este CV",slugEmpty:"O link curto não pode ficar vazio — use letras, números e hífenes.",slugTaken:"Este link já está ocupado — escolha outro.",saveError:"Não foi possível guardar as alterações.",visibilityError:"Não foi possível alterar a visibilidade.",duplicateError:"Não foi possível duplicar este CV.",copyLimit:"Não foi encontrado um link livre — renomeie primeiro o slug original.",deleteConfirm:'Eliminar "{title}" (link curto {slug})? Esta ação é irreversível.',copySuffix:"(cópia)"},
es:{workspace:"Tu espacio",title:"Mis CV",intro:"CV guardados en la nube con enlaces cortos para compartir.",notReady:"Las cuentas en la nube aún no están configuradas",notReadyText:"Falta crear y conectar el proyecto de Supabase (URL y clave anónima). El modo invitado sigue disponible.",loading:"Cargando tus CV…",empty:"Aún no hay CV guardados",emptyText:"Crea tu primer CV y guárdalo en tu espacio en la nube.",create:"Crear mi primer CV",public:"Público",private:"Privado",updated:"Actualizado",views:"visitas",saving:"Guardando…",save:"Guardar",cancel:"Cancelar",view:"Ver",copied:"Copiado",copy:"Copiar enlace",edit:"Editar",duplicate:"Duplicar",makePrivate:"Hacer privado",makePublic:"Hacer público",rename:"Renombrar",delete:"Eliminar",cvTitle:"Título del CV",slug:"Slug del enlace corto",publicHint:"Cualquiera con el enlace puede ver este CV",privateHint:"Solo tú, con sesión iniciada, puedes ver este CV",slugEmpty:"El enlace corto no puede estar vacío: usa letras, números y guiones.",slugTaken:"Ese enlace ya está ocupado; elige otro.",saveError:"No se pudieron guardar los cambios.",visibilityError:"No se pudo cambiar la visibilidad.",duplicateError:"No se pudo duplicar este CV.",copyLimit:"No se encontró un enlace libre; cambia primero el slug original.",deleteConfirm:'¿Eliminar "{title}" (enlace {slug})? No se puede deshacer.',copySuffix:"(copia)"},
fr:{workspace:"Votre espace",title:"Mes CV",intro:"CV enregistrés dans le cloud avec des liens courts à partager.",notReady:"Les comptes cloud ne sont pas encore configurés",notReadyText:"Le projet Supabase doit encore être créé et connecté (URL et clé anonyme). Le mode invité reste disponible.",loading:"Chargement de vos CV…",empty:"Aucun CV enregistré",emptyText:"Créez votre premier CV et enregistrez-le dans votre espace cloud.",create:"Créer mon premier CV",public:"Public",private:"Privé",updated:"Mis à jour",views:"vues",saving:"Enregistrement…",save:"Enregistrer",cancel:"Annuler",view:"Voir",copied:"Copié",copy:"Copier le lien",edit:"Modifier",duplicate:"Dupliquer",makePrivate:"Rendre privé",makePublic:"Rendre public",rename:"Renommer",delete:"Supprimer",cvTitle:"Titre du CV",slug:"Slug du lien court",publicHint:"Toute personne ayant le lien peut voir ce CV",privateHint:"Vous seul, connecté, pouvez voir ce CV",slugEmpty:"Le lien court ne peut pas être vide — utilisez lettres, chiffres et tirets.",slugTaken:"Ce lien est déjà utilisé — choisissez-en un autre.",saveError:"Impossible d’enregistrer ces modifications.",visibilityError:"Impossible de modifier la visibilité.",duplicateError:"Impossible de dupliquer ce CV.",copyLimit:"Aucun lien libre trouvé — renommez d’abord le slug d’origine.",deleteConfirm:'Supprimer « {title} » (lien {slug}) ? Cette action est irréversible.',copySuffix:"(copie)"},
bn:{workspace:"আপনার কর্মক্ষেত্র",title:"আমার CV",intro:"ক্লাউডে রাখা CV, যেগুলো শর্ট লিংকে যেকোনো জায়গায় শেয়ার করতে পারবেন।",notReady:"ক্লাউড অ্যাকাউন্ট এখনো প্রস্তুত নয়",notReadyText:"Supabase প্রজেক্ট তৈরি ও সংযোগ করতে হবে (URL ও anon key)। এর মধ্যে অতিথি মোড কাজ করবে।",loading:"আপনার CV লোড হচ্ছে…",empty:"এখনো কোনো CV সংরক্ষণ করা হয়নি",emptyText:"প্রথম CV তৈরি করে ক্লাউড কর্মক্ষেত্রে সংরক্ষণ করুন।",create:"প্রথম CV তৈরি করুন",public:"সবার জন্য",private:"ব্যক্তিগত",updated:"আপডেট",views:"বার দেখা হয়েছে",saving:"সংরক্ষণ হচ্ছে…",save:"সংরক্ষণ",cancel:"বাতিল",view:"দেখুন",copied:"কপি হয়েছে",copy:"লিংক কপি",edit:"সম্পাদনা",duplicate:"কপি তৈরি",makePrivate:"ব্যক্তিগত করুন",makePublic:"সবার জন্য করুন",rename:"নাম বদলান",delete:"মুছুন",cvTitle:"CV-এর শিরোনাম",slug:"শর্ট লিংকের নাম",publicHint:"লিংক থাকলে যে কেউ এই CV দেখতে পারবেন",privateHint:"শুধু আপনি সাইন ইন করে এই CV দেখতে পারবেন",slugEmpty:"শর্ট লিংক খালি রাখা যাবে না—অক্ষর, সংখ্যা ও হাইফেন ব্যবহার করুন।",slugTaken:"এই লিংকটি নেওয়া হয়েছে—অন্য নাম দিন।",saveError:"পরিবর্তন সংরক্ষণ করা যায়নি।",visibilityError:"দৃশ্যমানতা বদলানো যায়নি।",duplicateError:"CV কপি করা যায়নি।",copyLimit:"ফাঁকা শর্ট লিংক পাওয়া যায়নি—আগের লিংকের নাম বদলান।",deleteConfirm:'"{title}" ({slug} লিংক) মুছবেন? এটি আর ফেরানো যাবে না।',copySuffix:"(কপি)"},
} as const;


export const LEGAL_STRINGS = {
en:{privacyTitle:"Privacy Policy",termsTitle:"Terms of Service",updated:"Last updated: 28 December 2026",privacyHeadings:["Who we are","What we collect","Public and private CVs","How we use data","Sharing and processors","Your rights","Security","Changes"],privacyParas:["QuickCV.cv (“QuickCV”, “we”) is a free online CV builder. This policy explains what personal data we process when you use the site, why, and the choices you have. Questions: see our contact page.","Guest mode: your CV draft is stored only in your own browser (localStorage). We never receive it unless you share or save it.\nAccounts (email or Google): your email address and authentication data, handled by Supabase Auth.\nCloud CVs: if you save to cloud, CV contents (including uploaded photos) are stored in our Supabase database (EU West, Ireland) so you can reopen them on any device.\nUploaded photos are resized and cropped in your browser before saving; the resulting image is stored only inside the CV you save.\nAnalytics: Vercel Analytics collects anonymous, aggregate usage data (pages visited, referrers, device type). It does not build advertising profiles.\nATS Checker: analysis runs entirely in your browser. CV text and job descriptions you paste are never sent to or stored by us.","CVs saved as Public can be viewed by anyone who has the short link (e.g. quickcv.cv/c/your-name) — treat public links like published documents. CVs saved as Private are visible only to you while signed in. You can switch a CV between public and private at any time from your Dashboard or the Builder. Guest share links encode the CV in the URL itself — anyone you send the link to can open it.","To provide the builder, cloud saving, sharing and PDF generation you request.\nTo authenticate your account and keep your CVs secure (row-level security).\nTo understand aggregate usage and improve the service.\nWe never sell personal data, and we never use your CV contents for advertising.","We share data only with the infrastructure providers needed to run the site: Supabase (database/auth/hosting of data) and Vercel (hosting/analytics). We do not share your CVs with employers or third parties unless you share a link yourself.","Delete any cloud CV from your Dashboard at any time — deletion is permanent.\nClear your guest draft by clearing browser storage for this site.\nRequest access, correction or deletion of your account data via the contact page.","Connections are encrypted (HTTPS). Passwords are handled by Supabase Auth and never stored by us in plain text. Access to saved CVs is enforced by database row-level security policies.","If we materially change this policy we’ll update this page and its date. Continued use after changes means you accept the updated policy."],termsHeadings:["1. The service","2. Your content and ownership","3. Public links","4. Acceptable use","5. No guarantees","6. Availability","7. Privacy","8. Contact"],termsParas:["QuickCV.cv is a free online CV builder. You can create, edit, share and download CVs as PDF without an account. Optional accounts let you save CVs to the cloud. Features may change over time; the core builder, PDF download and sharing are intended to remain free.","You retain full ownership of everything you write and upload. We claim no rights to your CV content and never sell it. By saving a CV as public or sharing a link, you grant the people you share it with permission to view and download that CV.","Anyone with a public short link (or a guest share link) can view that CV — treat links like published documents and don’t share them more widely than intended. Don’t put sensitive personal data (such as national ID numbers) in a CV you share publicly.","Don’t misuse the service (attempting to access other users’ data, disrupting availability, etc.).\nDon’t upload unlawful, infringing or harmful content.\nDon’t impersonate other people or misrepresent qualifications.\nWe may remove content or accounts that violate these terms.","Templates are designed to be readable by applicant tracking systems, and the ATS checker gives indicative scores — but no tool can guarantee interviews, job offers, or that any particular employer’s system will accept a CV. Always review your CV before sending it.","The service is provided “as is”. We may change, suspend or discontinue features, and we’re not liable for loss caused by unavailable service or deleted cloud data beyond what is required by law. Download your PDF before relying on a saved copy.","How we handle personal data is described in our Privacy Policy.","Questions about these terms: use the contact page." ]},
pt:{privacyTitle:"Política de Privacidade",termsTitle:"Termos de Serviço",updated:"Última atualização: 28 de dezembro de 2026",privacyHeadings:["Quem somos","O que recolhemos","CVs públicos e privados","Como usamos os dados","Partilha e fornecedores","Os seus direitos","Segurança","Alterações"],privacyParas:["QuickCV.cv (“QuickCV”, “nós”) é um criador de CV online gratuito. Esta política explica que dados pessoais tratamos quando utiliza o site, porquê e quais são as suas opções. Dúvidas: consulte a página de contacto.","Modo convidado: o rascunho do CV fica apenas no seu navegador (localStorage). Não o recebemos, salvo se o partilhar ou guardar.\nContas (e-mail ou Google): endereço de e-mail e dados de autenticação tratados pelo Supabase Auth.\nCVs na nuvem: ao guardar na nuvem, o conteúdo do CV (incluindo fotografias) é guardado na nossa base Supabase (EU West, Irlanda) para poder reabri-lo em qualquer dispositivo.\nAs fotografias são redimensionadas e recortadas no navegador; a imagem resultante fica apenas no CV guardado.\nAnálises: Vercel Analytics recolhe dados de utilização anónimos e agregados (páginas, referências e tipo de dispositivo), sem criar perfis publicitários.\nVerificador ATS: a análise ocorre inteiramente no navegador. O texto do CV e as descrições de emprego coladas não nos são enviados nem armazenados.","Os CVs guardados como Públicos podem ser vistos por qualquer pessoa com o link curto (por exemplo, quickcv.cv/c/o-seu-nome) — trate os links públicos como documentos publicados. Os CVs Privados só são visíveis para si enquanto tiver sessão iniciada. Pode alterar a visibilidade no Painel ou no Editor. Os links de convidado incluem o CV no próprio URL; qualquer pessoa a quem envie o link pode abri-lo.","Para fornecer o editor, a gravação na nuvem, a partilha e a criação de PDF solicitadas.\nPara autenticar a conta e proteger os CVs (segurança ao nível das linhas).\nPara compreender a utilização agregada e melhorar o serviço.\nNunca vendemos dados pessoais nem usamos o conteúdo dos CVs para publicidade.","Partilhamos dados apenas com fornecedores de infraestrutura necessários: Supabase (base de dados/autenticação/alojamento de dados) e Vercel (alojamento/análises). Não partilhamos CVs com empregadores ou terceiros, salvo se partilhar um link.","Pode eliminar permanentemente qualquer CV na nuvem no Painel.\nApague o rascunho de convidado limpando o armazenamento do navegador para este site.\nPeça acesso, correção ou eliminação dos dados da conta através da página de contacto.","As ligações são encriptadas (HTTPS). As palavras-passe são tratadas pelo Supabase Auth e nunca guardadas por nós em texto simples. O acesso aos CVs guardados é controlado por políticas de segurança ao nível das linhas da base de dados.","Se alterarmos materialmente esta política, atualizaremos esta página e a data. A utilização continuada após as alterações significa que aceita a política atualizada."],termsHeadings:["1. O serviço","2. O seu conteúdo e propriedade","3. Links públicos","4. Utilização aceitável","5. Sem garantias","6. Disponibilidade","7. Privacidade","8. Contacto"],termsParas:["QuickCV.cv é um criador de CV online gratuito. Pode criar, editar, partilhar e descarregar CVs em PDF sem conta. As contas opcionais permitem guardar CVs na nuvem. As funcionalidades podem mudar; o editor principal, o PDF e a partilha destinam-se a continuar gratuitos.","Mantém a propriedade total de tudo o que escreve e carrega. Não reivindicamos direitos sobre o conteúdo do CV nem o vendemos. Ao guardar um CV como público ou partilhar um link, permite que os destinatários vejam e descarreguem esse CV.","Qualquer pessoa com um link público curto (ou link de convidado) pode ver o CV. Trate os links como documentos publicados e não os divulgue além do pretendido. Não inclua dados pessoais sensíveis, como números de identificação nacional, num CV público.","Não utilize o serviço indevidamente (por exemplo, tentar aceder a dados de terceiros ou prejudicar a disponibilidade).\nNão carregue conteúdo ilegal, que viole direitos ou prejudicial.\nNão se faça passar por outras pessoas nem deturpe qualificações.\nPodemos remover conteúdo ou contas que violem estes termos.","Os modelos foram concebidos para serem legíveis por sistemas de acompanhamento de candidaturas e o verificador ATS fornece pontuações indicativas; nenhuma ferramenta garante entrevistas, ofertas ou aceitação por um sistema específico. Reveja sempre o CV antes de o enviar.","O serviço é fornecido “tal como está”. Podemos alterar, suspender ou descontinuar funcionalidades e não somos responsáveis por perdas causadas por indisponibilidade ou eliminação de dados na nuvem, salvo quando a lei o exigir. Descarregue o PDF antes de depender de uma cópia guardada.","A forma como tratamos os dados pessoais está descrita na nossa Política de Privacidade.","Dúvidas sobre estes termos: utilize a página de contacto."]},
es:{privacyTitle:"Política de privacidad",termsTitle:"Términos del servicio",updated:"Última actualización: 28 de diciembre de 2026",privacyHeadings:["Quiénes somos","Qué recopilamos","CV públicos y privados","Cómo usamos los datos","Compartición y proveedores","Tus derechos","Seguridad","Cambios"],privacyParas:["QuickCV.cv (“QuickCV”, “nosotros”) es un creador de CV gratuito en línea. Esta política explica qué datos personales tratamos al usar el sitio, por qué y qué opciones tienes. Dudas: consulta la página de contacto.","Modo invitado: el borrador del CV se guarda solo en tu navegador (localStorage). No lo recibimos salvo que lo compartas o guardes.\nCuentas (correo o Google): dirección de correo y datos de autenticación gestionados por Supabase Auth.\nCV en la nube: al guardar en la nube, el contenido del CV (incluidas las fotos) se almacena en nuestra base de Supabase (EU West, Irlanda) para abrirlo en cualquier dispositivo.\nLas fotos se redimensionan y recortan en tu navegador; la imagen resultante solo se guarda dentro del CV que guardes.\nAnalítica: Vercel Analytics recopila datos de uso anónimos y agregados (páginas, referencias y tipo de dispositivo), sin crear perfiles publicitarios.\nComprobador ATS: el análisis se ejecuta íntegramente en tu navegador. Nunca recibimos ni almacenamos el texto del CV ni las descripciones pegadas.","Los CV guardados como Públicos pueden verlos quienes tengan el enlace corto (por ejemplo, quickcv.cv/c/tu-nombre): trata esos enlaces como documentos publicados. Los CV Privados solo los ves tú al iniciar sesión. Puedes cambiar la visibilidad desde el Panel o el Editor. Los enlaces de invitado codifican el CV en la propia URL; cualquiera que reciba el enlace puede abrirlo.","Para ofrecer el editor, el guardado en la nube, el uso compartido y la generación de PDF que solicitas.\nPara autenticar tu cuenta y proteger tus CV (seguridad a nivel de fila).\nPara comprender el uso agregado y mejorar el servicio.\nNunca vendemos datos personales ni usamos el contenido de los CV para publicidad.","Compartimos datos solo con proveedores de infraestructura necesarios: Supabase (base de datos/autenticación/alojamiento de datos) y Vercel (alojamiento/analítica). No compartimos tus CV con empleadores ni terceros salvo que tú compartas un enlace.","Puedes eliminar permanentemente cualquier CV en la nube desde el Panel.\nBorra el borrador de invitado al borrar el almacenamiento del navegador para este sitio.\nSolicita acceso, corrección o eliminación de los datos de tu cuenta mediante la página de contacto.","Las conexiones están cifradas (HTTPS). Supabase Auth gestiona las contraseñas y nunca las guardamos en texto plano. Las políticas de seguridad a nivel de fila de la base de datos controlan el acceso a los CV guardados.","Si cambiamos sustancialmente esta política, actualizaremos esta página y su fecha. Si sigues usando el sitio después de los cambios, aceptas la política actualizada."],termsHeadings:["1. El servicio","2. Tu contenido y propiedad","3. Enlaces públicos","4. Uso aceptable","5. Sin garantías","6. Disponibilidad","7. Privacidad","8. Contacto"],termsParas:["QuickCV.cv es un creador de CV gratuito en línea. Puedes crear, editar, compartir y descargar CV en PDF sin cuenta. Las cuentas opcionales permiten guardarlos en la nube. Las funciones pueden cambiar; el editor principal, la descarga PDF y el uso compartido están pensados para seguir siendo gratuitos.","Conservas la propiedad plena de todo lo que escribes y subes. No reclamamos derechos sobre el contenido de tu CV ni lo vendemos. Al guardar un CV como público o compartir un enlace, autorizas a sus destinatarios a verlo y descargarlo.","Cualquiera que tenga un enlace público corto (o de invitado) puede ver ese CV. Trata los enlaces como documentos publicados y no los difundas más de lo previsto. No incluyas datos personales sensibles, como números de identidad nacional, en un CV público.","No hagas un uso indebido del servicio (intentar acceder a datos ajenos o interrumpir la disponibilidad, etc.).\nNo subas contenido ilegal, que infrinja derechos o sea dañino.\nNo suplantes a otras personas ni falsees tus cualificaciones.\nPodemos retirar contenido o cuentas que incumplan estos términos.","Las plantillas están diseñadas para que los sistemas de seguimiento de candidaturas puedan leerlas y el comprobador ATS ofrece puntuaciones orientativas; ninguna herramienta garantiza entrevistas, ofertas ni que el sistema de una empresa acepte un CV. Revisa siempre tu CV antes de enviarlo.","El servicio se ofrece «tal cual». Podemos cambiar, suspender o retirar funciones y no respondemos por pérdidas causadas por la falta de disponibilidad o la eliminación de datos en la nube, salvo obligación legal. Descarga tu PDF antes de depender de una copia guardada.","El tratamiento de datos personales se describe en nuestra Política de privacidad.","Si tienes preguntas sobre estos términos, usa la página de contacto."]},
fr:{privacyTitle:"Politique de confidentialité",termsTitle:"Conditions d’utilisation",updated:"Dernière mise à jour : 28 décembre 2026",privacyHeadings:["Qui sommes-nous ?","Données collectées","CV publics et privés","Utilisation des données","Partage et sous-traitants","Vos droits","Sécurité","Modifications"],privacyParas:["QuickCV.cv (« QuickCV », « nous ») est un créateur de CV gratuit en ligne. Cette politique explique quelles données personnelles nous traitons lorsque vous utilisez le site, pourquoi et quels choix vous avez. Questions : consultez la page de contact.","Mode invité : votre brouillon de CV est conservé uniquement dans votre navigateur (localStorage). Nous ne le recevons pas, sauf si vous le partagez ou l’enregistrez.\nComptes (e-mail ou Google) : votre adresse e-mail et les données d’authentification sont traitées par Supabase Auth.\nCV cloud : si vous enregistrez dans le cloud, le contenu du CV (y compris les photos) est stocké dans notre base Supabase (EU West, Irlande) afin de le rouvrir sur tout appareil.\nLes photos sont redimensionnées et recadrées dans votre navigateur avant l’enregistrement ; l’image obtenue est stockée uniquement dans le CV enregistré.\nAnalyses : Vercel Analytics recueille des données d’utilisation anonymes et agrégées (pages, référents, type d’appareil), sans créer de profils publicitaires.\nVérificateur ATS : l’analyse se déroule entièrement dans votre navigateur. Le texte du CV et les descriptions collés ne nous sont jamais transmis ni stockés.","Les CV enregistrés comme Publics sont accessibles à toute personne possédant le lien court (ex. quickcv.cv/c/votre-nom) : traitez ces liens comme des documents publiés. Les CV Privés ne sont visibles que par vous lorsque vous êtes connecté. Vous pouvez modifier ce réglage depuis le tableau de bord ou l’éditeur. Les liens invités encodent le CV dans l’URL ; toute personne recevant le lien peut l’ouvrir.","Pour fournir l’éditeur, la sauvegarde cloud, le partage et la génération PDF que vous demandez.\nPour authentifier votre compte et protéger vos CV (sécurité au niveau des lignes).\nPour comprendre l’utilisation globale et améliorer le service.\nNous ne vendons jamais de données personnelles et n’utilisons jamais le contenu de vos CV à des fins publicitaires.","Nous partageons les données uniquement avec les prestataires nécessaires au fonctionnement du site : Supabase (base de données/authentification/hébergement des données) et Vercel (hébergement/analyses). Nous ne partageons pas vos CV avec des employeurs ou des tiers, sauf si vous partagez vous-même un lien.","Supprimez à tout moment un CV cloud depuis votre tableau de bord ; la suppression est définitive.\nEffacez votre brouillon invité en supprimant le stockage du navigateur pour ce site.\nDemandez l’accès, la correction ou la suppression des données de votre compte via la page de contact.","Les connexions sont chiffrées (HTTPS). Les mots de passe sont gérés par Supabase Auth et ne sont jamais stockés en clair par nos soins. L’accès aux CV enregistrés est contrôlé par les règles de sécurité au niveau des lignes de la base.","En cas de modification importante, nous mettrons à jour cette page et sa date. La poursuite de l’utilisation après modification vaut acceptation de la politique mise à jour."],termsHeadings:["1. Le service","2. Votre contenu et sa propriété","3. Liens publics","4. Utilisation acceptable","5. Aucune garantie","6. Disponibilité","7. Confidentialité","8. Contact"],termsParas:["QuickCV.cv est un créateur de CV gratuit en ligne. Vous pouvez créer, modifier, partager et télécharger des CV en PDF sans compte. Les comptes facultatifs permettent de sauvegarder les CV dans le cloud. Les fonctionnalités peuvent évoluer ; l’éditeur principal, le PDF et le partage sont destinés à rester gratuits.","Vous conservez l’entière propriété de tout ce que vous rédigez et téléversez. Nous ne revendiquons aucun droit sur le contenu de votre CV et ne le vendons jamais. En enregistrant un CV comme public ou en partageant un lien, vous autorisez les destinataires à consulter et télécharger ce CV.","Toute personne disposant d’un lien court public (ou d’un lien invité) peut consulter le CV. Traitez ces liens comme des documents publiés et ne les diffusez pas au-delà de votre intention. N’incluez pas de données personnelles sensibles, telles que des numéros d’identité nationale, dans un CV public.","N’utilisez pas le service de manière abusive (tentative d’accès aux données d’autrui, perturbation de la disponibilité, etc.).\nNe téléversez pas de contenu illégal, portant atteinte aux droits ou nuisible.\nN’usurpez pas l’identité d’autrui et ne falsifiez pas vos qualifications.\nNous pouvons retirer tout contenu ou compte qui enfreint ces conditions.","Les modèles sont conçus pour être lisibles par les systèmes de suivi des candidatures et le vérificateur ATS fournit des scores indicatifs ; aucun outil ne garantit un entretien, une offre ou l’acceptation d’un CV par le système d’un employeur. Relisez toujours votre CV avant de l’envoyer.","Le service est fourni « en l’état ». Nous pouvons modifier, suspendre ou arrêter des fonctionnalités et ne sommes pas responsables des pertes dues à une indisponibilité ou à la suppression de données cloud, sauf obligation légale. Téléchargez votre PDF avant de vous fier à une copie enregistrée.","Le traitement des données personnelles est décrit dans notre Politique de confidentialité.","Pour toute question sur ces conditions, utilisez la page de contact."]},
bn:{privacyTitle:"গোপনীয়তা নীতি",termsTitle:"সেবার শর্তাবলি",updated:"সর্বশেষ হালনাগাদ: ২৮ ডিসেম্বর ২০২৬",privacyHeadings:["আমরা কারা","কী তথ্য সংগ্রহ করি","পাবলিক ও ব্যক্তিগত CV","তথ্য কীভাবে ব্যবহার করি","তথ্য শেয়ার ও সেবা-প্রদানকারী","আপনার অধিকার","নিরাপত্তা","পরিবর্তন"],privacyParas:["QuickCV.cv (“QuickCV”, “আমরা”) একটি বিনামূল্যের অনলাইন CV নির্মাতা। সাইট ব্যবহারের সময় কোন ব্যক্তিগত তথ্য প্রক্রিয়া করি, কেন করি এবং আপনার কী কী বিকল্প আছে—এই নীতিতে তা ব্যাখ্যা করা হয়েছে। প্রশ্ন থাকলে যোগাযোগ পৃষ্ঠা দেখুন।","অতিথি মোড: CV খসড়া শুধু আপনার ব্রাউজারে (localStorage) থাকে। আপনি শেয়ার বা সংরক্ষণ না করলে আমরা তা পাই না।\nঅ্যাকাউন্ট (ইমেইল বা Google): আপনার ইমেইল ঠিকানা ও প্রমাণীকরণ তথ্য Supabase Auth পরিচালনা করে।\nক্লাউড CV: ক্লাউডে সংরক্ষণ করলে CV-এর তথ্য (আপলোড করা ছবি সহ) আমাদের Supabase ডেটাবেসে (EU West, Ireland) রাখা হয়, যাতে যেকোনো ডিভাইসে খুলতে পারেন।\nছবি সংরক্ষণের আগে ব্রাউজারেই আকার পরিবর্তন ও ক্রপ হয়; তৈরি ছবি শুধু সংরক্ষিত CV-তে থাকে।\nঅ্যানালিটিক্স: Vercel Analytics বেনামি সামগ্রিক ব্যবহার-তথ্য (দেখা পৃষ্ঠা, রেফারার, ডিভাইসের ধরন) সংগ্রহ করে; বিজ্ঞাপনী প্রোফাইল তৈরি করে না।\nATS যাচাই: বিশ্লেষণ সম্পূর্ণ ব্রাউজারেই চলে। পেস্ট করা CV লেখা ও চাকরির বিবরণ আমাদের কাছে পাঠানো বা সংরক্ষণ করা হয় না।","Public হিসেবে রাখা CV শর্ট লিংক থাকা যে কেউ দেখতে পারেন (যেমন quickcv.cv/c/your-name)—পাবলিক লিংককে প্রকাশিত নথি হিসেবে বিবেচনা করুন। Private CV শুধু সাইন ইন করা অবস্থায় আপনি দেখতে পারেন। ড্যাশবোর্ড বা বিল্ডার থেকে যেকোনো সময় অবস্থা বদলাতে পারবেন। অতিথি শেয়ার লিংকে CV-এর তথ্য URL-এ থাকে—লিংক পাঠালে প্রাপক তা খুলতে পারবেন।","আপনার অনুরোধ করা বিল্ডার, ক্লাউড সংরক্ষণ, শেয়ার ও PDF তৈরি করতে।\nঅ্যাকাউন্ট যাচাই ও CV সুরক্ষিত রাখতে (row-level security)।\nসামগ্রিক ব্যবহার বুঝে সেবা উন্নত করতে।\nআমরা ব্যক্তিগত তথ্য বিক্রি করি না এবং CV-এর তথ্য বিজ্ঞাপনে ব্যবহার করি না।","সাইট চালাতে প্রয়োজনীয় অবকাঠামো-সেবাদাতার সঙ্গেই তথ্য শেয়ার করি: Supabase (ডেটাবেস/প্রমাণীকরণ/তথ্য হোস্টিং) এবং Vercel (হোস্টিং/অ্যানালিটিক্স)। আপনি নিজে লিংক শেয়ার না করলে নিয়োগকর্তা বা তৃতীয় পক্ষের সঙ্গে CV শেয়ার করি না।","ড্যাশবোর্ড থেকে যেকোনো ক্লাউড CV মুছতে পারবেন—মুছে ফেলা স্থায়ী।\nএই সাইটের ব্রাউজার স্টোরেজ মুছে অতিথি খসড়া সরাতে পারবেন।\nযোগাযোগ পৃষ্ঠার মাধ্যমে অ্যাকাউন্টের তথ্য দেখা, সংশোধন বা মুছে ফেলার অনুরোধ করতে পারবেন।","সংযোগ এনক্রিপ্ট করা (HTTPS)। পাসওয়ার্ড Supabase Auth পরিচালনা করে; আমরা কখনো সরল টেক্সট হিসেবে রাখি না। ডেটাবেসের row-level security নীতি সংরক্ষিত CV-তে প্রবেশ নিয়ন্ত্রণ করে।","নীতিতে গুরুত্বপূর্ণ পরিবর্তন হলে এই পৃষ্ঠা ও তারিখ হালনাগাদ করব। পরিবর্তনের পর সাইট ব্যবহার চালিয়ে গেলে হালনাগাদ নীতি মেনে নেওয়া হবে।"],termsHeadings:["১. সেবা","২. আপনার কনটেন্ট ও মালিকানা","৩. পাবলিক লিংক","৪. গ্রহণযোগ্য ব্যবহার","৫. কোনো নিশ্চয়তা নেই","৬. সেবার প্রাপ্যতা","৭. গোপনীয়তা","৮. যোগাযোগ"],termsParas:["QuickCV.cv একটি বিনামূল্যের অনলাইন CV নির্মাতা। অ্যাকাউন্ট ছাড়াই CV তৈরি, সম্পাদনা, শেয়ার ও PDF ডাউনলোড করতে পারবেন। ঐচ্ছিক অ্যাকাউন্টে ক্লাউডে CV রাখা যায়। সুবিধা সময়ের সঙ্গে বদলাতে পারে; মূল বিল্ডার, PDF ডাউনলোড ও শেয়ার বিনামূল্যে রাখার পরিকল্পনা রয়েছে।","আপনি যা লেখেন ও আপলোড করেন তার সম্পূর্ণ মালিকানা আপনারই থাকে। CV-এর কনটেন্টের ওপর আমরা কোনো অধিকার দাবি করি না বা তা বিক্রি করি না। CV পাবলিক হিসেবে সংরক্ষণ বা লিংক শেয়ার করলে প্রাপকদের সেটি দেখা ও ডাউনলোডের অনুমতি দেন।","পাবলিক শর্ট লিংক বা অতিথি শেয়ার লিংক থাকা যে কেউ CV দেখতে পারবেন। লিংককে প্রকাশিত নথি হিসেবে বিবেচনা করুন এবং নির্ধারিত সীমার বাইরে শেয়ার করবেন না। পাবলিক CV-তে জাতীয় পরিচয়পত্র নম্বরের মতো সংবেদনশীল তথ্য দেবেন না।","সেবার অপব্যবহার করবেন না (অন্যের তথ্য দেখার চেষ্টা বা সেবা ব্যাহত করা ইত্যাদি)।\nঅবৈধ, অধিকার লঙ্ঘনকারী বা ক্ষতিকর কনটেন্ট আপলোড করবেন না।\nঅন্যের পরিচয় ধারণ বা যোগ্যতা সম্পর্কে মিথ্যা তথ্য দেবেন না।\nএই শর্ত ভঙ্গকারী কনটেন্ট বা অ্যাকাউন্ট আমরা সরাতে পারি।","টেমপ্লেটগুলো আবেদনকারী-ট্র্যাকিং সিস্টেমে পাঠযোগ্য করার জন্য তৈরি এবং ATS যাচাই আনুমানিক স্কোর দেয়; কোনো টুল ইন্টারভিউ, চাকরির প্রস্তাব বা নির্দিষ্ট নিয়োগকর্তার সিস্টেমে CV গৃহীত হওয়ার নিশ্চয়তা দেয় না। পাঠানোর আগে CV যাচাই করুন।","সেবা “যেমন আছে” ভিত্তিতে দেওয়া হয়। আমরা সুবিধা বদলাতে, স্থগিত বা বন্ধ করতে পারি। আইনত প্রয়োজনীয় সীমা ছাড়া সেবা অনুপলব্ধ থাকা বা ক্লাউড তথ্য মুছে যাওয়ার কারণে ক্ষতির দায় নেব না। সংরক্ষিত কপির ওপর নির্ভর করার আগে PDF ডাউনলোড করুন।","ব্যক্তিগত তথ্য কীভাবে ব্যবহার করি তা আমাদের গোপনীয়তা নীতিতে বর্ণিত।","এই শর্তাবলি নিয়ে প্রশ্ন থাকলে যোগাযোগ পৃষ্ঠা ব্যবহার করুন।"]},
} as const;

export const SITE_CHROME_STRINGS = {
  "en": {
    "how": "How it works",
    "templates": "Templates",
    "examples": "CV examples by job",
    "guides": "CV guides",
    "ats": "ATS Checker",
    "photoResizer": "Photo Resizer",
    "coverLetter": "Cover Letter",
    "tools": "Tools",
    "biodata": "Biodata Maker",
    "resultAdmit": "Result & Admit Card",
    "circulars": "Job Circulars",
    "govtJobCv": "Government Job CV",
    "cvScore": "CV Score Checker",
    "coverExamples": "Cover Letter Examples",
    "cvByJob": "CV by job",
    "pricing": "Pricing",
    "faq": "FAQ",
    "create": "Create my CV",
    "tagline": "Create · Share · Download — made with care for job seekers.",
    "product": "Product",
    "resources": "Resources",
    "legal": "Legal",
    "privacy": "Privacy",
    "terms": "Terms",
    "contact": "Contact",
    "signIn": "Sign in",
    "home": "QuickCV.cv home",
    "openMenu": "Open navigation",
    "closeMenu": "Close navigation",
    "themeLight": "Switch to light mode",
    "themeDark": "Switch to dark mode",
    "mobileNavigation": "Mobile navigation",
    "siteNavigation": "Site navigation"
  },
  "pt": {
    "how": "Como funciona",
    "templates": "Modelos",
    "examples": "Exemplos de CV por profissão",
    "guides": "Guias de CV",
    "ats": "Verificador ATS",
    "photoResizer": "Redimensionar Foto",
    "coverLetter": "Carta de Apresentação",
    "tools": "Ferramentas",
    "biodata": "Criador de Biodata",
    "resultAdmit": "Resultados e Admissão",
    "circulars": "Concursos e Vagas",
    "govtJobCv": "CV Emprego Público",
    "cvScore": "Verificador de CV",
    "coverExamples": "Exemplos de Carta",
    "cvByJob": "CV por profissão",
    "pricing": "Preços",
    "faq": "Perguntas frequentes",
    "create": "Criar o meu CV",
    "tagline": "Criar · Partilhar · Descarregar — feito com dedicação para quem procura emprego.",
    "product": "Produto",
    "resources": "Recursos",
    "legal": "Legal",
    "privacy": "Privacidade",
    "terms": "Termos",
    "contact": "Contacto",
    "signIn": "Entrar",
    "home": "Página inicial do QuickCV.cv",
    "openMenu": "Abrir navegação",
    "closeMenu": "Fechar navegação",
    "themeLight": "Mudar para o modo claro",
    "themeDark": "Mudar para o modo escuro",
    "mobileNavigation": "Navegação móvel",
    "siteNavigation": "Navegação do site"
  },
  "es": {
    "how": "Cómo funciona",
    "templates": "Plantillas",
    "examples": "Ejemplos de CV por profesión",
    "guides": "Guías de CV",
    "ats": "Comprobador ATS",
    "photoResizer": "Redimensionar Foto",
    "coverLetter": "Carta de Presentación",
    "tools": "Herramientas",
    "biodata": "Creador de Biodata",
    "resultAdmit": "Resultados y Admisión",
    "circulars": "Ofertas de Empleo",
    "govtJobCv": "CV Empleo Público",
    "cvScore": "Comprobador de CV",
    "coverExamples": "Ejemplos de Carta",
    "cvByJob": "CV por profesión",
    "pricing": "Precios",
    "faq": "Preguntas frecuentes",
    "create": "Crear mi CV",
    "tagline": "Crear · Compartir · Descargar — hecho con dedicación para quienes buscan empleo.",
    "product": "Producto",
    "resources": "Recursos",
    "legal": "Legal",
    "privacy": "Privacidad",
    "terms": "Términos",
    "contact": "Contacto",
    "signIn": "Iniciar sesión",
    "home": "Inicio de QuickCV.cv",
    "openMenu": "Abrir navegación",
    "closeMenu": "Cerrar navegación",
    "themeLight": "Cambiar al modo claro",
    "themeDark": "Cambiar al modo oscuro",
    "mobileNavigation": "Navegación móvil",
    "siteNavigation": "Navegación del sitio"
  },
  "fr": {
    "how": "Comment ça marche",
    "templates": "Modèles",
    "examples": "Exemples de CV par métier",
    "guides": "Guides CV",
    "ats": "Vérificateur ATS",
    "photoResizer": "Redimensionner une Photo",
    "coverLetter": "Lettre de Motivation",
    "tools": "Outils",
    "biodata": "Créateur de Biodata",
    "resultAdmit": "Résultats et Admission",
    "circulars": "Offres d'Emploi",
    "govtJobCv": "CV Fonction Publique",
    "cvScore": "Vérificateur de CV",
    "coverExamples": "Exemples de Lettre",
    "cvByJob": "CV par métier",
    "pricing": "Tarifs",
    "faq": "FAQ",
    "create": "Créer mon CV",
    "tagline": "Créer · Partager · Télécharger — conçu avec soin pour les personnes en recherche d’emploi.",
    "product": "Produit",
    "resources": "Ressources",
    "legal": "Mentions légales",
    "privacy": "Confidentialité",
    "terms": "Conditions",
    "contact": "Contact",
    "signIn": "Se connecter",
    "home": "Accueil QuickCV.cv",
    "openMenu": "Ouvrir la navigation",
    "closeMenu": "Fermer la navigation",
    "themeLight": "Passer en mode clair",
    "themeDark": "Passer en mode sombre",
    "mobileNavigation": "Navigation mobile",
    "siteNavigation": "Navigation du site"
  },
  "bn": {
    "how": "যেভাবে কাজ করে",
    "templates": "টেমপ্লেট",
    "examples": "পেশাভিত্তিক CV উদাহরণ",
    "guides": "CV গাইড",
    "ats": "ATS যাচাই",
    "photoResizer": "ফটো রিসাইজার",
    "coverLetter": "কভার লেটার",
    "tools": "টুলস",
    "biodata": "বায়োডাটা মেকার",
    "resultAdmit": "রেজাল্ট ও অ্যাডমিট কার্ড",
    "circulars": "চাকরির সার্কুলার",
    "govtJobCv": "সরকারি চাকরির CV",
    "cvScore": "CV স্কোর চেকার",
    "coverExamples": "কভার লেটারের উদাহরণ",
    "cvByJob": "পেশা অনুযায়ী CV",
    "pricing": "মূল্য",
    "faq": "সাধারণ প্রশ্ন",
    "create": "আমার CV তৈরি করুন",
    "tagline": "তৈরি · শেয়ার · ডাউনলোড — চাকরিপ্রার্থীদের জন্য যত্নসহকারে তৈরি।",
    "product": "পণ্য",
    "resources": "রিসোর্স",
    "legal": "আইনি তথ্য",
    "privacy": "গোপনীয়তা",
    "terms": "শর্তাবলি",
    "contact": "যোগাযোগ",
    "signIn": "সাইন ইন",
    "home": "QuickCV.cv হোম",
    "openMenu": "মেনু খুলুন",
    "closeMenu": "মেনু বন্ধ করুন",
    "themeLight": "লাইট মোড চালু করুন",
    "themeDark": "ডার্ক মোড চালু করুন",
    "mobileNavigation": "মোবাইল নেভিগেশন",
    "siteNavigation": "সাইট নেভিগেশন"
  },
} as const;



export const COMMON_LANGUAGE_CHIPS: Record<UiLang, { label: string; value: string }[]> = {
  en: [
    { label: "Portuguese (Native)", value: "Portuguese (Native)" }, { label: "English (Fluent)", value: "English (Fluent)" },
    { label: "French", value: "French" }, { label: "Spanish", value: "Spanish" }, { label: "German", value: "German" },
    { label: "Italian", value: "Italian" }, { label: "Dutch", value: "Dutch" }, { label: "Arabic", value: "Arabic" },
    { label: "Russian", value: "Russian" }, { label: "Mandarin Chinese", value: "Mandarin Chinese" }, { label: "Japanese", value: "Japanese" },
    { label: "Hindi", value: "Hindi" }, { label: "Bengali (Fluent)", value: "Bengali (Fluent)" },
  ],
  pt: [
    { label: "Português (nativo)", value: "Português (nativo)" }, { label: "Inglês (fluente)", value: "Inglês (fluente)" },
    { label: "Francês", value: "Francês" }, { label: "Espanhol", value: "Espanhol" }, { label: "Alemão", value: "Alemão" },
    { label: "Italiano", value: "Italiano" }, { label: "Neerlandês", value: "Neerlandês" }, { label: "Árabe", value: "Árabe" },
    { label: "Russo", value: "Russo" }, { label: "Chinês mandarim", value: "Chinês mandarim" }, { label: "Japonês", value: "Japonês" },
    { label: "Hindi", value: "Hindi" }, { label: "Bengali (fluente)", value: "Bengali (fluente)" },
  ],
  es: [
    { label: "Portugués (nativo)", value: "Portugués (nativo)" }, { label: "Inglés (fluido)", value: "Inglés (fluido)" },
    { label: "Francés", value: "Francés" }, { label: "Español", value: "Español" }, { label: "Alemán", value: "Alemán" },
    { label: "Italiano", value: "Italiano" }, { label: "Neerlandés", value: "Neerlandés" }, { label: "Árabe", value: "Árabe" },
    { label: "Ruso", value: "Ruso" }, { label: "Chino mandarín", value: "Chino mandarín" }, { label: "Japonés", value: "Japonés" },
    { label: "Hindi", value: "Hindi" }, { label: "Bengalí (fluido)", value: "Bengalí (fluido)" },
  ],
  fr: [
    { label: "Portugais (natif)", value: "Portugais (natif)" }, { label: "Anglais (courant)", value: "Anglais (courant)" },
    { label: "Français", value: "Français" }, { label: "Espagnol", value: "Espagnol" }, { label: "Allemand", value: "Allemand" },
    { label: "Italien", value: "Italien" }, { label: "Néerlandais", value: "Néerlandais" }, { label: "Arabe", value: "Arabe" },
    { label: "Russe", value: "Russe" }, { label: "Chinois mandarin", value: "Chinois mandarin" }, { label: "Japonais", value: "Japonais" },
    { label: "Hindi", value: "Hindi" }, { label: "Bengali (courant)", value: "Bengali (courant)" },
  ],
  bn: [
    { label: "পর্তুগিজ (মাতৃভাষা)", value: "পর্তুগিজ (মাতৃভাষা)" }, { label: "ইংরেজি (সাবলীল)", value: "ইংরেজি (সাবলীল)" },
    { label: "ফরাসি", value: "ফরাসি" }, { label: "স্প্যানিশ", value: "স্প্যানিশ" }, { label: "জার্মান", value: "জার্মান" },
    { label: "ইতালীয়", value: "ইতালীয়" }, { label: "ডাচ", value: "ডাচ" }, { label: "আরবি", value: "আরবি" },
    { label: "রুশ", value: "রুশ" }, { label: "ম্যান্ডারিন চীনা", value: "ম্যান্ডারিন চীনা" }, { label: "জাপানি", value: "জাপানি" },
    { label: "হিন্দি", value: "হিন্দি" }, { label: "বাংলা (সাবলীল)", value: "বাংলা (সাবলীল)" },
  ],
};

export const BUILDER_STRINGS = {"en":{"autoSaveNote":"Your draft auto-saves in this browser. Use Sample to refill the example, Clear to start blank.","startJob":"Start from a job","startJobHint":"Load a tailored example for your role, then make it yours — title, summary, skills and bullets included.","chooseJob":"Choose a job…","loadExample":"Load example","interfaceCv":"Interface language · CV headings","withFree":"With a free account, save this CV online and share a clean link like ","guestShare":"Guests can still use Share/Download below without an account.","publicLink":"Public link","publicHint":"Anyone with the short link can view this CV. Untick to keep it private (only you, signed in, can open it).","saveCloud":"Save to cloud","updateCloud":"Update cloud copy","savingCloud":"Saving…","shortCopied":"Short link copied!","copyShort":"Copy short link","signInCreate":"Sign in / create a free account","enableCloud":"to enable cloud saving.","signedInAs":"Signed in as","openDashboard":"open your Dashboard","manageSaved":"to manage all saved CVs.","cloudUnavailable":"Cloud accounts are being connected — the builder works fully as a guest meanwhile.","saved":"Saved","savedAtLabel":"Saved","timeLocale":"en-US","builderTitle":"CV Builder","savedPdf":"PDF downloads as a clean A4 file","pdfGenerated":"Your PDF is generated as a clean A4 file — one page for a typical CV, with a second page only if the content doesn't fit.","printFallback":"Opening the print dialog instead — choose “Save as PDF”, A4, margins: None.","photoType":"Please choose an image file (JPG or PNG).","photoSize":"That image is too large — please choose one under 12 MB.","photoRead":"Could not read that photo — please try a JPG or PNG.","copySharePrompt":"Copy your QuickCV share link:","copyShortPrompt":"Copy your short link:","cloudSetup":"Cloud accounts are being set up — guest Share/Download work meanwhile.","signInFirst":"Sign in first to save to the cloud (free account, top right).","alreadyTaken":"That short link is already taken by another user — change the slug and try again.","saveError":"Could not save to the cloud.","skillsComma":"(separated by commas)","atsTitle":"ATS Match","atsIntro":"Paste a job description and we’ll score how well your CV matches it — keywords, sections and specific fixes. Nothing leaves your browser.","atsPlaceholder":"Paste the job advert here…","atsEmpty":"Add a few sentences from the job advert to see your match score. Longer adverts give a more accurate result.","resumeScore":"Resume Score","scoreTip":"Tip: paste a job advert into “ATS Match” for keyword-level fixes.","completeness":"CV completeness","uploadedPhoto":"Uploaded CV photo","nameJob":"Name + job title","emailPhone":"Valid email + phone","summary80":"Summary (80+ characters)","experienceEntry":"Valid experience entry","quantified":"Achievements mention a number","sixSkills":"6+ skills listed","educationAdded":"Education added","accentNames":["Navy","Emerald","Violet","Rose","Teal","Slate","Royal blue","Burgundy","Forest","Bronze"],"sections":["Contact information","Experience evidence","Relevant keywords","Professional summary","Education section"],"tips":["Email and phone are present.","Add a professional email and phone number.","Several experience bullets show outcomes or measurable evidence.","Describe what you did and the result; include truthful numbers where possible.","Use terms from the advert only where they accurately describe your experience.","A readable summary is present.","Add a concise summary tailored to this role.","An education section is present.","Add an education or qualifications section if relevant.","Tailor your examples to the employer's actual requirements.","Consider adding these terms only if accurate:"],"menuLabel":"Menu","menuDocument":"Document","menuSettings":"Settings","builderMenu":"Builder menu","closeBuilderMenu":"Close menu","builderMenuHint":"Choose an action","dangerZone":"Danger zone","themeLightLabel":"Light mode","themeDarkLabel":"Dark mode","themeSettings":"Appearance","languagesPlaceholder":"Portuguese (Native), English (Fluent)","languagesHintShort":"Tap a chip below or type to show suggestions.","menuNavigation":"Menu","toolbarActions":"Document actions","clearAction":"Clear CV"},"pt":{"autoSaveNote":"O seu rascunho é guardado automaticamente neste navegador. Use Amostra para repor o exemplo ou Limpar para começar de novo.","startJob":"Comece por uma profissão","startJobHint":"Carregue um exemplo adaptado à sua função e personalize-o — título, resumo, competências e resultados.","chooseJob":"Escolha uma profissão…","loadExample":"Carregar exemplo","interfaceCv":"Idioma da interface · títulos do CV","withFree":"Com uma conta gratuita, guarde este CV online e partilhe um link simples como ","guestShare":"Sem conta, também pode partilhar e descarregar o CV abaixo.","publicLink":"Link público","publicHint":"Qualquer pessoa com o link curto pode ver este CV. Desmarque para o manter privado (só você, com sessão iniciada, poderá abri-lo).","saveCloud":"Guardar na nuvem","updateCloud":"Atualizar cópia na nuvem","savingCloud":"A guardar…","shortCopied":"Link curto copiado!","copyShort":"Copiar link curto","signInCreate":"Entrar / criar conta gratuita","enableCloud":"para ativar a gravação na nuvem.","signedInAs":"Sessão iniciada como","openDashboard":"abrir o seu painel","manageSaved":"para gerir todos os CV guardados.","cloudUnavailable":"As contas cloud estão a ser ligadas — entretanto, pode usar o criador como convidado.","saved":"Guardado","savedAtLabel":"Guardado","timeLocale":"pt-PT","builderTitle":"Criador de CV","savedPdf":"O PDF é descarregado num formato A4 limpo","pdfGenerated":"O PDF é gerado em A4 limpo — uma página para um CV típico e uma segunda apenas se o conteúdo não couber.","printFallback":"A abrir a janela de impressão — escolha “Guardar como PDF”, A4 e margens: Nenhuma.","photoType":"Escolha uma imagem (JPG ou PNG).","photoSize":"A imagem é demasiado grande — escolha uma com menos de 12 MB.","photoRead":"Não foi possível ler a fotografia — tente um ficheiro JPG ou PNG.","copySharePrompt":"Copie o link de partilha do QuickCV:","copyShortPrompt":"Copie o seu link curto:","cloudSetup":"As contas cloud estão a ser configuradas — entretanto, a partilha e o download funcionam como convidado.","signInFirst":"Entre primeiro para guardar na nuvem (conta gratuita, no canto superior direito).","alreadyTaken":"Este link curto já pertence a outro utilizador — altere o endereço e tente novamente.","saveError":"Não foi possível guardar na nuvem.","skillsComma":"(separadas por vírgulas)","atsTitle":"Compatibilidade ATS","atsIntro":"Cole uma descrição de emprego para avaliar a correspondência do CV — palavras-chave, secções e melhorias específicas. Nada sai do seu navegador.","atsPlaceholder":"Cole aqui a oferta de emprego…","atsEmpty":"Adicione algumas frases da oferta para ver a correspondência. Anúncios mais completos dão resultados mais precisos.","resumeScore":"Pontuação do CV","scoreTip":"Dica: cole uma oferta em “Compatibilidade ATS” para obter sugestões de palavras-chave.","completeness":"Completude do CV","uploadedPhoto":"Fotografia do CV carregada","nameJob":"Nome e cargo","emailPhone":"E-mail e telefone válidos","summary80":"Resumo (80+ caracteres)","experienceEntry":"Experiência válida","quantified":"Conquistas com números","sixSkills":"6 ou mais competências","educationAdded":"Formação adicionada","accentNames":["Azul-marinho","Esmeralda","Violeta","Rosa","Verde-azulado","Ardósia","Azul-real","Bordô","Verde-floresta","Bronze"],"sections":["Informações de contacto","Experiência profissional","Palavras-chave relevantes","Resumo profissional","Formação"],"tips":["E-mail e telefone presentes.","Adicione um e-mail profissional e um número de telefone.","Vários pontos da experiência mostram resultados mensuráveis.","Descreva o que fez e o resultado; inclua números verdadeiros sempre que possível.","Use termos da oferta apenas quando descrevem corretamente a sua experiência.","O resumo é claro e legível.","Adicione um resumo breve e adaptado à função.","A secção de formação está presente.","Adicione formação ou qualificações, se forem relevantes.","Adapte os exemplos aos requisitos reais do empregador.","Considere estes termos apenas se forem verdadeiros:"],"menuLabel":"Menu","menuDocument":"Documento","menuSettings":"Definições","builderMenu":"Menu do editor","closeBuilderMenu":"Fechar menu","builderMenuHint":"Escolha uma ação","dangerZone":"Zona de perigo","themeLightLabel":"Modo claro","themeDarkLabel":"Modo escuro","themeSettings":"Aparência","languagesPlaceholder":"Português (nativo), Inglês (fluente)","languagesHintShort":"Toque numa etiqueta abaixo ou escreva para ver sugestões.","menuNavigation":"Menu","toolbarActions":"Ações do documento","clearAction":"Limpar CV"},"es":{"autoSaveNote":"Tu borrador se guarda automáticamente en este navegador. Usa Muestra para restaurar el ejemplo o Borrar para empezar de nuevo.","startJob":"Empieza por un puesto","startJobHint":"Carga un ejemplo adaptado a tu profesión y hazlo tuyo: título, resumen, habilidades y logros.","chooseJob":"Elige un puesto…","loadExample":"Cargar ejemplo","interfaceCv":"Idioma de la interfaz · títulos del CV","withFree":"Con una cuenta gratuita, guarda este CV en línea y comparte un enlace sencillo como ","guestShare":"También puedes compartir y descargar el CV sin una cuenta.","publicLink":"Enlace público","publicHint":"Cualquiera que tenga el enlace corto puede ver este CV. Desmárcalo para mantenerlo privado (solo tú, con sesión iniciada, podrás abrirlo).","saveCloud":"Guardar en la nube","updateCloud":"Actualizar copia en la nube","savingCloud":"Guardando…","shortCopied":"¡Enlace corto copiado!","copyShort":"Copiar enlace corto","signInCreate":"Iniciar sesión / crear cuenta gratis","enableCloud":"para activar el guardado en la nube.","signedInAs":"Sesión iniciada como","openDashboard":"abrir tu panel","manageSaved":"para gestionar todos tus CV.","cloudUnavailable":"Estamos conectando las cuentas en la nube; mientras tanto, puedes usar el creador como invitado.","saved":"Guardado","savedAtLabel":"Guardado","timeLocale":"es-ES","builderTitle":"Creador de CV","savedPdf":"El PDF se descarga como un archivo A4 limpio","pdfGenerated":"El PDF se genera en A4 limpio: una página para un CV habitual y una segunda solo si el contenido no cabe.","printFallback":"Abriendo el diálogo de impresión: elige «Guardar como PDF», A4 y márgenes: ninguno.","photoType":"Elige una imagen (JPG o PNG).","photoSize":"La imagen es demasiado grande; elige una de menos de 12 MB.","photoRead":"No se pudo leer la foto; prueba con un archivo JPG o PNG.","copySharePrompt":"Copia tu enlace para compartir de QuickCV:","copyShortPrompt":"Copia tu enlace corto:","cloudSetup":"Estamos configurando las cuentas en la nube; mientras tanto, compartir y descargar funciona como invitado.","signInFirst":"Inicia sesión para guardar en la nube (cuenta gratis, arriba a la derecha).","alreadyTaken":"Ese enlace corto ya pertenece a otro usuario; cambia el identificador e inténtalo de nuevo.","saveError":"No se pudo guardar en la nube.","skillsComma":"(separadas por comas)","atsTitle":"Coincidencia ATS","atsIntro":"Pega una descripción del empleo para evaluar cuánto coincide tu CV: palabras clave, secciones y mejoras concretas. Nada sale de tu navegador.","atsPlaceholder":"Pega aquí la oferta de empleo…","atsEmpty":"Añade unas frases de la oferta para ver la coincidencia. Los anuncios más completos dan resultados más precisos.","resumeScore":"Puntuación del CV","scoreTip":"Consejo: pega una oferta en «Coincidencia ATS» para obtener mejoras de palabras clave.","completeness":"Completitud del CV","uploadedPhoto":"Foto del CV cargada","nameJob":"Nombre y puesto","emailPhone":"Correo y teléfono válidos","summary80":"Resumen (80+ caracteres)","experienceEntry":"Experiencia válida","quantified":"Logros con cifras","sixSkills":"6 o más habilidades","educationAdded":"Formación añadida","accentNames":["Azul marino","Esmeralda","Violeta","Rosa","Verde azulado","Pizarra","Azul real","Burdeos","Verde bosque","Bronce"],"sections":["Información de contacto","Evidencia de experiencia","Palabras clave relevantes","Resumen profesional","Formación"],"tips":["El correo y el teléfono están presentes.","Añade un correo profesional y un teléfono.","Varios puntos de experiencia muestran resultados o datos medibles.","Describe lo que hiciste y el resultado; incluye cifras reales cuando puedas.","Usa términos del anuncio solo si describen tu experiencia con precisión.","Hay un resumen legible.","Añade un resumen breve adaptado al puesto.","Hay una sección de formación.","Añade estudios o cualificaciones si son relevantes.","Adapta tus ejemplos a los requisitos reales de la empresa.","Considera añadir estos términos solo si son ciertos:"],"menuLabel":"Menú","menuDocument":"Documento","menuSettings":"Ajustes","builderMenu":"Menú del editor","closeBuilderMenu":"Cerrar menú","builderMenuHint":"Elige una acción","dangerZone":"Zona de peligro","themeLightLabel":"Modo claro","themeDarkLabel":"Modo oscuro","themeSettings":"Apariencia","languagesPlaceholder":"Portugués (nativo), Inglés (fluido)","languagesHintShort":"Toca una etiqueta abajo o escribe para ver sugerencias.","menuNavigation":"Menú","toolbarActions":"Acciones del documento","clearAction":"Borrar CV"},"fr":{"autoSaveNote":"Votre brouillon est enregistré automatiquement dans ce navigateur. Utilisez Exemple pour le rétablir ou Effacer pour repartir de zéro.","startJob":"Commencer par un métier","startJobHint":"Chargez un exemple adapté à votre poste, puis personnalisez-le : titre, résumé, compétences et résultats.","chooseJob":"Choisir un métier…","loadExample":"Charger l’exemple","interfaceCv":"Langue de l’interface · titres du CV","withFree":"Avec un compte gratuit, enregistrez ce CV en ligne et partagez un lien simple comme ","guestShare":"Vous pouvez aussi partager et télécharger le CV sans compte.","publicLink":"Lien public","publicHint":"Toute personne ayant le lien court peut consulter ce CV. Décochez pour le garder privé (vous seul, connecté, pourrez l’ouvrir).","saveCloud":"Enregistrer dans le cloud","updateCloud":"Mettre à jour la copie cloud","savingCloud":"Enregistrement…","shortCopied":"Lien court copié !","copyShort":"Copier le lien court","signInCreate":"Se connecter / créer un compte gratuit","enableCloud":"pour activer l’enregistrement cloud.","signedInAs":"Connecté en tant que","openDashboard":"ouvrir votre tableau de bord","manageSaved":"pour gérer tous vos CV.","cloudUnavailable":"Les comptes cloud sont en cours de configuration ; en attendant, l’éditeur fonctionne en mode invité.","saved":"Enregistré","savedAtLabel":"Enregistré","timeLocale":"fr-FR","builderTitle":"Créateur de CV","savedPdf":"Le PDF est téléchargé dans un format A4 propre","pdfGenerated":"Le PDF est généré en A4 : une page pour un CV classique, une deuxième uniquement si le contenu ne tient pas.","printFallback":"Ouverture de la boîte d’impression : choisissez « Enregistrer au format PDF », A4, marges : aucune.","photoType":"Choisissez une image (JPG ou PNG).","photoSize":"Image trop volumineuse — choisissez un fichier de moins de 12 Mo.","photoRead":"Impossible de lire cette photo — essayez un fichier JPG ou PNG.","copySharePrompt":"Copiez votre lien de partage QuickCV :","copyShortPrompt":"Copiez votre lien court :","cloudSetup":"Les comptes cloud sont en cours de configuration ; le partage et le téléchargement restent accessibles en invité.","signInFirst":"Connectez-vous pour enregistrer dans le cloud (compte gratuit, en haut à droite).","alreadyTaken":"Ce lien court est déjà utilisé par un autre compte — modifiez-le et réessayez.","saveError":"Impossible d’enregistrer dans le cloud.","skillsComma":"(séparées par des virgules)","atsTitle":"Correspondance ATS","atsIntro":"Collez une offre d’emploi pour évaluer la correspondance de votre CV : mots-clés, rubriques et corrections concrètes. Rien ne quitte votre navigateur.","atsPlaceholder":"Collez l’offre d’emploi ici…","atsEmpty":"Ajoutez quelques phrases de l’offre pour afficher le score. Une annonce détaillée donne une comparaison plus précise.","resumeScore":"Score du CV","scoreTip":"Conseil : collez une offre dans « Correspondance ATS » pour obtenir des pistes sur les mots-clés.","completeness":"CV complété","uploadedPhoto":"Photo du CV importée","nameJob":"Nom et poste","emailPhone":"E-mail et téléphone valides","summary80":"Résumé (80 caractères ou plus)","experienceEntry":"Expérience renseignée","quantified":"Réalisations chiffrées","sixSkills":"6 compétences ou plus","educationAdded":"Formation ajoutée","accentNames":["Bleu marine","Émeraude","Violet","Rose","Sarcelle","Ardoise","Bleu roi","Bordeaux","Vert forêt","Bronze"],"sections":["Coordonnées","Preuves d’expérience","Mots-clés pertinents","Résumé professionnel","Formation"],"tips":["E-mail et téléphone présents.","Ajoutez un e-mail professionnel et un numéro de téléphone.","Plusieurs points d’expérience présentent des résultats mesurables.","Décrivez vos actions et leurs résultats ; ajoutez des chiffres exacts si possible.","Utilisez les termes de l’offre uniquement s’ils décrivent réellement votre expérience.","Un résumé lisible est présent.","Ajoutez un résumé concis adapté au poste.","Une rubrique formation est présente.","Ajoutez vos études ou qualifications si elles sont pertinentes.","Adaptez vos exemples aux exigences réelles de l’employeur.","N’ajoutez ces termes que s’ils sont exacts :"],"menuLabel":"Menu","menuDocument":"Document","menuSettings":"Paramètres","builderMenu":"Menu de l’éditeur","closeBuilderMenu":"Fermer le menu","builderMenuHint":"Choisissez une action","dangerZone":"Zone dangereuse","themeLightLabel":"Mode clair","themeDarkLabel":"Mode sombre","themeSettings":"Apparence","languagesPlaceholder":"Portugais (natif), Anglais (courant)","languagesHintShort":"Touchez une étiquette ci-dessous ou saisissez pour suggérer.","menuNavigation":"Menu","toolbarActions":"Actions du document","clearAction":"Effacer le CV"},"bn":{"autoSaveNote":"আপনার খসড়া এই ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়। নমুনা দিয়ে উদাহরণ ফিরিয়ে আনুন বা মুছে নতুন করে শুরু করুন।","startJob":"পেশা বেছে শুরু করুন","startJobHint":"আপনার পদের উপযোগী নমুনা নিন, তারপর নিজের মতো সাজান—পদবি, সারসংক্ষেপ, দক্ষতা ও অর্জনসহ।","chooseJob":"পেশা বেছে নিন…","loadExample":"নমুনা লোড করুন","interfaceCv":"ইন্টারফেসের ভাষা · CV শিরোনাম","withFree":"বিনামূল্যের অ্যাকাউন্টে CV অনলাইনে সংরক্ষণ করে সহজ লিংক শেয়ার করতে পারবেন, যেমন ","guestShare":"অ্যাকাউন্ট ছাড়াও নিচে শেয়ার ও ডাউনলোড ব্যবহার করতে পারবেন।","publicLink":"পাবলিক লিংক","publicHint":"শর্ট লিংক থাকা যে কেউ এই CV দেখতে পারবেন। ব্যক্তিগত রাখতে টিক তুলে দিন (শুধু সাইন ইন করা আপনি খুলতে পারবেন)।","saveCloud":"ক্লাউডে সংরক্ষণ","updateCloud":"ক্লাউড কপি হালনাগাদ","savingCloud":"সংরক্ষণ হচ্ছে…","shortCopied":"শর্ট লিংক কপি হয়েছে!","copyShort":"শর্ট লিংক কপি","signInCreate":"সাইন ইন / বিনামূল্যে অ্যাকাউন্ট তৈরি","enableCloud":"ক্লাউডে সংরক্ষণ চালু করতে।","signedInAs":"সাইন ইন করা আছে","openDashboard":"ড্যাশবোর্ড খুলুন","manageSaved":"সব সংরক্ষিত CV পরিচালনা করতে।","cloudUnavailable":"ক্লাউড অ্যাকাউন্ট সংযোগ করা হচ্ছে—এদিকে অতিথি হিসেবেও বিল্ডার ব্যবহার করতে পারবেন।","saved":"সংরক্ষিত","savedAtLabel":"সংরক্ষিত","timeLocale":"bn-BD","builderTitle":"CV তৈরি করুন","savedPdf":"PDF পরিষ্কার A4 ফাইল হিসেবে ডাউনলোড হবে","pdfGenerated":"PDF পরিষ্কার A4 ফরম্যাটে তৈরি হয়—সাধারণ CV এক পৃষ্ঠায়, কনটেন্ট না ধরলে দ্বিতীয় পৃষ্ঠা হবে।","printFallback":"প্রিন্ট ডায়ালগ খুলছে—“Save as PDF”, A4 এবং margins: None নির্বাচন করুন।","photoType":"JPG বা PNG ছবি নির্বাচন করুন।","photoSize":"ছবিটি অনেক বড়—১২ MB-এর কম আকারের ছবি নিন।","photoRead":"ছবিটি পড়া যায়নি—JPG বা PNG দিয়ে চেষ্টা করুন।","copySharePrompt":"আপনার QuickCV শেয়ার লিংক কপি করুন:","copyShortPrompt":"আপনার শর্ট লিংক কপি করুন:","cloudSetup":"ক্লাউড অ্যাকাউন্ট সেটআপ হচ্ছে—এদিকে অতিথি হিসেবেও শেয়ার ও ডাউনলোড করা যাবে।","signInFirst":"ক্লাউডে সংরক্ষণ করতে আগে সাইন ইন করুন (উপরে ডানদিকে বিনামূল্যের অ্যাকাউন্ট)।","alreadyTaken":"এই শর্ট লিংকটি অন্য ব্যবহারকারী নিয়েছেন—নাম বদলে আবার চেষ্টা করুন।","saveError":"ক্লাউডে সংরক্ষণ করা যায়নি।","skillsComma":"(কমা দিয়ে আলাদা করুন)","atsTitle":"ATS মিল","atsIntro":"চাকরির বিবরণ পেস্ট করে দেখুন আপনার CV কতটা মেলে—কীওয়ার্ড, বিভাগ ও নির্দিষ্ট সংশোধনের পরামর্শসহ। কিছুই ব্রাউজারের বাইরে যায় না।","atsPlaceholder":"চাকরির বিজ্ঞপ্তি এখানে পেস্ট করুন…","atsEmpty":"মিলের স্কোর দেখতে বিজ্ঞপ্তির কয়েকটি বাক্য যোগ করুন। বিস্তারিত বিজ্ঞপ্তিতে ফল আরও নির্ভুল হবে।","resumeScore":"CV-এর মানের স্কোর","scoreTip":"পরামর্শ: কীওয়ার্ডভিত্তিক সংশোধনের জন্য “ATS মিল”-এ চাকরির বিজ্ঞপ্তি পেস্ট করুন।","completeness":"CV সম্পূর্ণতা","uploadedPhoto":"আপলোড করা CV ছবি","nameJob":"নাম ও পদের শিরোনাম","emailPhone":"সঠিক ইমেইল ও ফোন","summary80":"সারসংক্ষেপ (৮০+ অক্ষর)","experienceEntry":"সঠিক কাজের অভিজ্ঞতা","quantified":"সংখ্যাযুক্ত অর্জন","sixSkills":"৬টি বা বেশি দক্ষতা","educationAdded":"শিক্ষাগত তথ্য যোগ করা","accentNames":["নেভি","এমেরাল্ড","ভায়োলেট","রোজ","টিল","স্লেট","রয়্যাল ব্লু","বারগান্ডি","ফরেস্ট","ব্রোঞ্জ"],"sections":["যোগাযোগের তথ্য","কাজের অভিজ্ঞতার প্রমাণ","প্রাসঙ্গিক কীওয়ার্ড","পেশাগত সারসংক্ষেপ","শিক্ষা বিভাগ"],"tips":["ইমেইল ও ফোন নম্বর আছে।","পেশাগত ইমেইল ও ফোন নম্বর যোগ করুন।","অভিজ্ঞতার কয়েকটি পয়েন্টে ফলাফল বা পরিমাপযোগ্য তথ্য আছে।","কী করেছেন ও ফল কী হয়েছে লিখুন; সম্ভব হলে সত্য সংখ্যা দিন।","বিজ্ঞপ্তির শব্দ কেবল নিজের অভিজ্ঞতার সঙ্গে মিললে ব্যবহার করুন।","পাঠযোগ্য সারসংক্ষেপ আছে।","এই পদের উপযোগী সংক্ষিপ্ত সারসংক্ষেপ যোগ করুন।","শিক্ষা বিভাগ আছে।","প্রাসঙ্গিক হলে শিক্ষা বা যোগ্যতার বিভাগ যোগ করুন।","নিয়োগকর্তার প্রকৃত চাহিদা অনুযায়ী উদাহরণ সাজান।","সত্য হলে এই শব্দগুলো যোগ করার কথা ভাবুন:"],"menuLabel":"মেনু","menuDocument":"নথি","menuSettings":"সেটিংস","builderMenu":"এডিটর মেনু","closeBuilderMenu":"মেনু বন্ধ করুন","builderMenuHint":"একটি কাজ বেছে নিন","dangerZone":"বিপজ্জনক এলাকা","themeLightLabel":"লাইট মোড","themeDarkLabel":"ডার্ক মোড","themeSettings":"চেহারা","languagesPlaceholder":"পর্তুগিজ (মাতৃভাষা), ইংরেজি (সাবলীল)","languagesHintShort":"নিচের ট্যাগে ট্যাপ করুন অথবা পরামর্শের জন্য লিখুন।","menuNavigation":"মেনু","toolbarActions":"নথির কাজ","clearAction":"CV মুছুন"}} as const;

export interface PhotoResizerStrings {
  eyebrow: string;
  title: string;
  intro: string;
  privacy: string;
  upload: string;
  changePhoto: string;
  uploadHint: string;
  errors: { type: string; read: string };
  presetLabel: string;
  presets: {
    photo: { label: string; hint: string };
    signature: { label: string; hint: string };
    passport: { label: string; hint: string };
    bcs: { label: string; hint: string };
    bank: { label: string; hint: string };
    sigbank: { label: string; hint: string };
    custom: { label: string; hint: string };
  };
  cropHint: string;
  zoom: string;
  width: string;
  height: string;
  maxKb: string;
  maxKbHint: string;
  format: string;
  jpg: string;
  png: string;
  download: string;
  processing: string;
  resultTitle: string;
  dimensions: string;
  fileSize: string;
  quality: string;
  underLimit: string;
  overLimit: string;
  overLimitPng: string;
  noLimit: string;
  emptyPreview: string;
  howTitle: string;
  howSteps: [string, string][];
  faqTitle: string;
  faqs: [string, string][];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
}

export const PHOTO_RESIZER_STRINGS: Record<UiLang, PhotoResizerStrings> = {
  en: {
    eyebrow: "Free tool · browser only",
    title: "Photo Resizer",
    intro: "Crop, resize and compress a photo or signature to exact pixel sizes and KB limits — ready for job, exam and passport applications. Runs entirely in your browser; nothing is uploaded.",
    privacy: "Your image is processed locally in your browser and never leaves your device.",
    upload: "Choose photo or signature",
    changePhoto: "Choose another image",
    uploadHint: "JPG, PNG or WebP. Drag inside the preview to reposition; use the zoom slider to crop.",
    errors: { type: "Please choose an image file (JPG, PNG or WebP).", read: "Could not read that image — please try another file." },
    presetLabel: "Preset",
    presets: {
      photo: { label: "Photo", hint: "300×300 px · ≤100 KB" },
      signature: { label: "Signature", hint: "300×80 px · ≤60 KB" },
      passport: { label: "Passport", hint: "413×531 px" },
      bcs: { label: "BCS / Govt", hint: "300×300 px · ≤100 KB" },
      bank: { label: "Bank job", hint: "200×200 px · ≤50 KB" },
      sigbank: { label: "Bank signature", hint: "200×80 px · ≤30 KB" },
      custom: { label: "Custom", hint: "Your size + KB limit" },
    },
    cropHint: "Drag the image to adjust the crop, or use the zoom slider.",
    zoom: "Zoom",
    width: "Width (px)",
    height: "Height (px)",
    maxKb: "Max size (KB)",
    maxKbHint: "Leave blank for no limit. JPG quality is lowered automatically to fit.",
    format: "Format",
    jpg: "JPG",
    png: "PNG",
    download: "Download",
    processing: "Preparing…",
    resultTitle: "Result",
    dimensions: "Dimensions",
    fileSize: "File size",
    quality: "JPG quality",
    underLimit: "Within the {kb} KB limit",
    overLimit: "Over the {kb} KB limit — try JPG or a simpler crop",
    overLimitPng: "PNG is larger than {kb} KB — switch to JPG to fit the limit",
    noLimit: "No size limit",
    emptyPreview: "Choose an image to start.",
    howTitle: "How it works",
    howSteps: [
      ["1. Pick a preset", "Photo 300×300 (≤100 KB), BCS/Govt 300×300, Bank photo 200×200 (≤50 KB), Signature 300×80 (≤60 KB), Bank signature 200×80 (≤30 KB) or Passport 413×531 — or enter a custom width, height and KB limit."],
      ["2. Crop and zoom", "Drag the image inside the frame and zoom until the face or signature fits. The output is always the exact pixel size of the preset."],
      ["3. Download", "JPG quality adjusts automatically until the file fits the KB limit. Download JPG or PNG."],
    ],
    faqTitle: "FAQ",
    faqs: [
      ["Is my photo uploaded to a server?", "No. The resizer runs entirely in your browser with the canvas API. Your image never leaves your device."],
      ["What does the Photo preset produce?", "An exact 300×300 px JPG under 100 KB, suitable for most online application forms."],
      ["What about the signature preset?", "A 300×80 px JPG under 60 KB, the common signature size for Bangladesh government and bank job portals."],
      ["Can I resize to a custom size?", "Yes. Choose Custom, enter width and height in pixels and an optional maximum KB."],
      ["Is it free?", "Yes, free with no signup and no watermark."],
    ],
    ctaTitle: "Need a CV to go with it?",
    ctaBody: "Build a free CV in QuickCV, attach your resized photo and download a clean PDF or Word file.",
    ctaButton: "Build my free CV",
  },
  pt: {
    eyebrow: "Ferramenta gratuita · só no navegador",
    title: "Photo Resizer",
    intro: "Recorte, redimensione e comprima uma fotografia ou assinatura para tamanhos exatos em pixels e limites em KB — pronta para candidaturas, exames e passaportes. Funciona totalmente no navegador; nada é enviado.",
    privacy: "A sua imagem é processada localmente no navegador e nunca sai do seu dispositivo.",
    upload: "Escolher fotografia ou assinatura",
    changePhoto: "Escolher outra imagem",
    uploadHint: "JPG, PNG ou WebP. Arraste na pré-visualização para reposicionar; use o cursor de zoom para recortar.",
    errors: { type: "Escolha um ficheiro de imagem (JPG, PNG ou WebP).", read: "Não foi possível ler a imagem — tente outro ficheiro." },
    presetLabel: "Predefinição",
    presets: {
      photo: { label: "Fotografia", hint: "300×300 px · ≤100 KB" },
      signature: { label: "Assinatura", hint: "300×80 px · ≤60 KB" },
      passport: { label: "Passaporte", hint: "413×531 px" },
      bcs: { label: "BCS / Governo", hint: "300×300 px · ≤100 KB" },
      bank: { label: "Emprego bancário", hint: "200×200 px · ≤50 KB" },
      sigbank: { label: "Assinatura bancária", hint: "200×80 px · ≤30 KB" },
      custom: { label: "Personalizado", hint: "O seu tamanho + limite KB" },
    },
    cropHint: "Arraste a imagem para ajustar o recorte ou use o cursor de zoom.",
    zoom: "Zoom",
    width: "Largura (px)",
    height: "Altura (px)",
    maxKb: "Tamanho máx. (KB)",
    maxKbHint: "Deixe em branco sem limite. A qualidade JPG é reduzida automaticamente para caber.",
    format: "Formato",
    jpg: "JPG",
    png: "PNG",
    download: "Descarregar",
    processing: "A preparar…",
    resultTitle: "Resultado",
    dimensions: "Dimensões",
    fileSize: "Tamanho do ficheiro",
    quality: "Qualidade JPG",
    underLimit: "Dentro do limite de {kb} KB",
    overLimit: "Acima do limite de {kb} KB — tente JPG ou um recorte mais simples",
    overLimitPng: "O PNG é maior que {kb} KB — mude para JPG para caber no limite",
    noLimit: "Sem limite de tamanho",
    emptyPreview: "Escolha uma imagem para começar.",
    howTitle: "Como funciona",
    howSteps: [
      ["1. Escolha uma predefinição", "Fotografia 300×300 (≤100 KB), BCS/Governo 300×300, foto de banco 200×200 (≤50 KB), assinatura 300×80 (≤60 KB), assinatura de banco 200×80 (≤30 KB) ou passaporte 413×531 — ou introduza largura, altura e limite KB personalizados."],
      ["2. Recorte e zoom", "Arraste a imagem dentro da moldura e amplie até o rosto ou assinatura caber. O resultado tem sempre o tamanho exato em pixels da predefinição."],
      ["3. Descarregue", "A qualidade JPG ajusta-se automaticamente até o ficheiro caber no limite KB. Descarregue JPG ou PNG."],
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      ["A minha fotografia é enviada para um servidor?", "Não. O redimensionador funciona inteiramente no navegador com a API canvas. A sua imagem nunca sai do dispositivo."],
      ["O que produz a predefinição Fotografia?", "Um JPG exato de 300×300 px com menos de 100 KB, adequado à maioria dos formulários online."],
      ["E a predefinição Assinatura?", "Um JPG de 300×80 px com menos de 60 KB, o tamanho comum de assinatura em portais de emprego de Bangladesh e bancos."],
      ["Posso redimensionar para um tamanho personalizado?", "Sim. Escolha Personalizado, introduza largura e altura em pixels e um máximo de KB opcional."],
      ["É gratuito?", "Sim, gratuito, sem registo e sem marca de água."],
    ],
    ctaTitle: "Precisa de um CV a acompanhar?",
    ctaBody: "Crie um CV gratuito no QuickCV, anexe a sua fotografia redimensionada e descarregue um PDF ou Word limpo.",
    ctaButton: "Criar o meu CV grátis",
  },
  es: {
    eyebrow: "Herramienta gratis · solo en el navegador",
    title: "Photo Resizer",
    intro: "Recorta, redimensiona y comprime una foto o firma a tamaños exactos en píxeles y límites en KB — lista para solicitudes de empleo, exámenes y pasaporte. Funciona íntegramente en tu navegador; no se sube nada.",
    privacy: "Tu imagen se procesa localmente en tu navegador y nunca sale de tu dispositivo.",
    upload: "Elegir foto o firma",
    changePhoto: "Elegir otra imagen",
    uploadHint: "JPG, PNG o WebP. Arrastra dentro de la vista previa para recolocar; usa el control de zoom para recortar.",
    errors: { type: "Elige un archivo de imagen (JPG, PNG o WebP).", read: "No se pudo leer la imagen; prueba con otro archivo." },
    presetLabel: "Preajuste",
    presets: {
      photo: { label: "Foto", hint: "300×300 px · ≤100 KB" },
      signature: { label: "Firma", hint: "300×80 px · ≤60 KB" },
      passport: { label: "Pasaporte", hint: "413×531 px" },
      bcs: { label: "BCS / Gobierno", hint: "300×300 px · ≤100 KB" },
      bank: { label: "Empleo bancario", hint: "200×200 px · ≤50 KB" },
      sigbank: { label: "Firma bancaria", hint: "200×80 px · ≤30 KB" },
      custom: { label: "Personalizado", hint: "Tu tamaño + límite KB" },
    },
    cropHint: "Arrastra la imagen para ajustar el recorte o usa el control de zoom.",
    zoom: "Zoom",
    width: "Ancho (px)",
    height: "Alto (px)",
    maxKb: "Tamaño máx. (KB)",
    maxKbHint: "Déjalo vacío sin límite. La calidad JPG se reduce automáticamente para ajustarse.",
    format: "Formato",
    jpg: "JPG",
    png: "PNG",
    download: "Descargar",
    processing: "Preparando…",
    resultTitle: "Resultado",
    dimensions: "Dimensiones",
    fileSize: "Tamaño del archivo",
    quality: "Calidad JPG",
    underLimit: "Dentro del límite de {kb} KB",
    overLimit: "Supera el límite de {kb} KB: prueba JPG o un recorte más simple",
    overLimitPng: "El PNG es mayor que {kb} KB: cambia a JPG para cumplir el límite",
    noLimit: "Sin límite de tamaño",
    emptyPreview: "Elige una imagen para empezar.",
    howTitle: "Cómo funciona",
    howSteps: [
      ["1. Elige un preajuste", "Foto 300×300 (≤100 KB), BCS/Gobierno 300×300, foto bancaria 200×200 (≤50 KB), firma 300×80 (≤60 KB), firma bancaria 200×80 (≤30 KB) o pasaporte 413×531 — o introduce ancho, alto y límite KB personalizados."],
      ["2. Recorta y amplía", "Arrastra la imagen dentro del marco y amplía hasta que quepa la cara o la firma. El resultado siempre tiene el tamaño exacto en píxeles del preajuste."],
      ["3. Descarga", "La calidad JPG se ajusta automáticamente hasta que el archivo cabe en el límite KB. Descarga JPG o PNG."],
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿Se sube mi foto a un servidor?", "No. El redimensionador funciona íntegramente en tu navegador con la API canvas. Tu imagen nunca sale de tu dispositivo."],
      ["¿Qué produce el preajuste Foto?", "Un JPG exacto de 300×300 px por debajo de 100 KB, válido para la mayoría de formularios online."],
      ["¿Y el preajuste Firma?", "Un JPG de 300×80 px por debajo de 60 KB, el tamaño habitual de firma en portales de empleo de Bangladés y bancos."],
      ["¿Puedo usar un tamaño personalizado?", "Sí. Elige Personalizado, introduce ancho y alto en píxeles y un máximo de KB opcional."],
      ["¿Es gratis?", "Sí, gratis, sin registro y sin marca de agua."],
    ],
    ctaTitle: "¿Necesitas también un CV?",
    ctaBody: "Crea un CV gratis en QuickCV, añade tu foto redimensionada y descarga un PDF o Word limpio.",
    ctaButton: "Crear mi CV gratis",
  },
  fr: {
    eyebrow: "Outil gratuit · uniquement dans le navigateur",
    title: "Photo Resizer",
    intro: "Recadrez, redimensionnez et compressez une photo ou une signature aux dimensions exactes en pixels et à la limite en Ko — prête pour les candidatures, examens et passeports. Tout se passe dans votre navigateur ; rien n’est envoyé.",
    privacy: "Votre image est traitée localement dans votre navigateur et ne quitte jamais votre appareil.",
    upload: "Choisir une photo ou une signature",
    changePhoto: "Choisir une autre image",
    uploadHint: "JPG, PNG ou WebP. Glissez dans l’aperçu pour repositionner ; utilisez le curseur de zoom pour recadrer.",
    errors: { type: "Choisissez un fichier image (JPG, PNG ou WebP).", read: "Impossible de lire cette image — essayez un autre fichier." },
    presetLabel: "Préréglage",
    presets: {
      photo: { label: "Photo", hint: "300×300 px · ≤100 Ko" },
      signature: { label: "Signature", hint: "300×80 px · ≤60 Ko" },
      passport: { label: "Passeport", hint: "413×531 px" },
      bcs: { label: "BCS / Gouvernement", hint: "300×300 px · ≤100 Ko" },
      bank: { label: "Emploi bancaire", hint: "200×200 px · ≤50 KB" },
      sigbank: { label: "Signature bancaire", hint: "200×80 px · ≤30 KB" },
      custom: { label: "Personnalisé", hint: "Votre taille + limite Ko" },
    },
    cropHint: "Glissez l’image pour ajuster le recadrage ou utilisez le curseur de zoom.",
    zoom: "Zoom",
    width: "Largeur (px)",
    height: "Hauteur (px)",
    maxKb: "Taille max (Ko)",
    maxKbHint: "Laissez vide pour aucune limite. La qualité JPG baisse automatiquement pour tenir dans la limite.",
    format: "Format",
    jpg: "JPG",
    png: "PNG",
    download: "Télécharger",
    processing: "Préparation…",
    resultTitle: "Résultat",
    dimensions: "Dimensions",
    fileSize: "Taille du fichier",
    quality: "Qualité JPG",
    underLimit: "Dans la limite de {kb} Ko",
    overLimit: "Au-delà de {kb} Ko — essayez JPG ou un recadrage plus simple",
    overLimitPng: "Le PNG dépasse {kb} Ko — passez en JPG pour respecter la limite",
    noLimit: "Aucune limite de taille",
    emptyPreview: "Choisissez une image pour commencer.",
    howTitle: "Comment ça marche",
    howSteps: [
      ["1. Choisissez un préréglage", "Photo 300×300 (≤100 Ko), BCS/Gouvernement 300×300, photo bancaire 200×200 (≤50 Ko), signature 300×80 (≤60 Ko), signature bancaire 200×80 (≤30 Ko) ou passeport 413×531 — ou saisissez largeur, hauteur et limite Ko personnalisées."],
      ["2. Recadrez et zoomez", "Glissez l’image dans le cadre et zoomez jusqu’à ce que le visage ou la signature tienne. Le résultat a toujours la taille exacte en pixels du préréglage."],
      ["3. Téléchargez", "La qualité JPG s’ajuste automatiquement jusqu’à ce que le fichier tienne dans la limite Ko. Téléchargez en JPG ou PNG."],
    ],
    faqTitle: "FAQ",
    faqs: [
      ["Ma photo est-elle envoyée à un serveur ?", "Non. L’outil fonctionne entièrement dans votre navigateur avec l’API canvas. Votre image ne quitte jamais votre appareil."],
      ["Que produit le préréglage Photo ?", "Un JPG exact de 300×300 px sous 100 Ko, adapté à la plupart des formulaires en ligne."],
      ["Et le préréglage Signature ?", "Un JPG de 300×80 px sous 60 Ko, taille courante des signatures sur les portails d’emploi du Bangladesh et des banques."],
      ["Puis-je utiliser une taille personnalisée ?", "Oui. Choisissez Personnalisé, saisissez largeur et hauteur en pixels et un maximum de Ko facultatif."],
      ["Est-ce gratuit ?", "Oui, gratuit, sans inscription ni filigrane."],
    ],
    ctaTitle: "Besoin d’un CV avec ça ?",
    ctaBody: "Créez un CV gratuit sur QuickCV, ajoutez votre photo redimensionnée et téléchargez un PDF ou Word propre.",
    ctaButton: "Créer mon CV gratuit",
  },
  bn: {
    eyebrow: "ফ্রি টুল · শুধু ব্রাউজারে",
    title: "Photo Resizer",
    intro: "চাকরি, পরীক্ষা ও পাসপোর্ট আবেদনের জন্য ছবি বা স্বাক্ষরকে সঠিক পিক্সেল ও KB সীমায় ক্রপ, রিসাইজ ও কম্প্রেস করুন। পুরোটাই আপনার ব্রাউজারে চলে; কিছুই আপলোড হয় না।",
    privacy: "আপনার ছবি ব্রাউজারেই প্রক্রিয়া হয়, ডিভাইস থেকে কোথাও যায় না।",
    upload: "ছবি বা স্বাক্ষর বেছে নিন",
    changePhoto: "অন্য ছবি বেছে নিন",
    uploadHint: "JPG, PNG বা WebP। প্রিভিউতে ড্র্যাগ করে সরান; জুম স্লাইডার দিয়ে ক্রপ করুন।",
    errors: { type: "একটি ছবি ফাইল বেছে নিন (JPG, PNG বা WebP)।", read: "ছবিটি পড়া যায়নি—অন্য ফাইল দিয়ে চেষ্টা করুন।" },
    presetLabel: "প্রিসেট",
    presets: {
      photo: { label: "ছবি", hint: "300×300 px · ≤100 KB" },
      signature: { label: "স্বাক্ষর", hint: "300×80 px · ≤60 KB" },
      passport: { label: "পাসপোর্ট", hint: "413×531 px" },
      bcs: { label: "BCS / সরকারি", hint: "300×300 px · ≤100 KB" },
      bank: { label: "ব্যাংক জব", hint: "200×200 px · ≤50 KB" },
      sigbank: { label: "ব্যাংক স্বাক্ষর", hint: "200×80 px · ≤30 KB" },
      custom: { label: "কাস্টম", hint: "নিজের সাইজ + KB সীমা" },
    },
    cropHint: "ছবিটি ড্র্যাগ করে ক্রপ ঠিক করুন, অথবা জুম স্লাইডার ব্যবহার করুন।",
    zoom: "জুম",
    width: "প্রস্থ (px)",
    height: "উচ্চতা (px)",
    maxKb: "সর্বোচ্চ সাইজ (KB)",
    maxKbHint: "সীমা না চাইলে ফাঁকা রাখুন। সীমায় আনতে JPG কোয়ালিটি নিজে থেকেই কমবে।",
    format: "ফরম্যাট",
    jpg: "JPG",
    png: "PNG",
    download: "ডাউনলোড",
    processing: "তৈরি হচ্ছে…",
    resultTitle: "ফলাফল",
    dimensions: "মাপ",
    fileSize: "ফাইলের আকার",
    quality: "JPG কোয়ালিটি",
    underLimit: "{kb} KB সীমার মধ্যে",
    overLimit: "{kb} KB সীমার বেশি—JPG বা সহজ ক্রপ দিয়ে চেষ্টা করুন",
    overLimitPng: "PNG {kb} KB-এর চেয়ে বড়—সীমায় আনতে JPG নিন",
    noLimit: "কোনো সাইজ সীমা নেই",
    emptyPreview: "শুরু করতে একটি ছবি বেছে নিন।",
    howTitle: "কীভাবে কাজ করে",
    howSteps: [
      ["1. প্রিসেট বেছে নিন", "ছবি 300×300 (≤100 KB), BCS/সরকারি 300×300, ব্যাংক ছবি 200×200 (≤50 KB), স্বাক্ষর 300×80 (≤60 KB), ব্যাংক স্বাক্ষর 200×80 (≤30 KB) বা পাসপোর্ট 413×531 — অথবা নিজের প্রস্থ, উচ্চতা ও KB সীমা লিখুন।"],
      ["2. ক্রপ ও জুম করুন", "ছবিটি ফ্রেমের ভেতরে ড্র্যাগ করুন এবং জুম করুন যতক্ষণ মুখ বা স্বাক্ষর ঠিকভাবে বসে। আউটপুট সবসময় প্রিসেটের সঠিক পিক্সেল মাপের হয়।"],
      ["3. ডাউনলোড করুন", "ফাইল KB সীমায় না আসা পর্যন্ত JPG কোয়ালিটি নিজে থেকেই কমে। JPG বা PNG ডাউনলোড করুন।"],
    ],
    faqTitle: "সাধারণ প্রশ্ন",
    faqs: [
      ["আমার ছবি কি সার্ভারে আপলোড হয়?", "না। রিসাইজারটি ব্রাউজারের canvas API দিয়ে চলে। আপনার ছবি ডিভাইস থেকে কোথাও যায় না।"],
      ["ছবি প্রিসেট কী তৈরি করে?", "সঠিক 300×300 px JPG, 100 KB-এর কম — অধিকাংশ অনলাইন আবেদন ফর্মের জন্য উপযুক্ত।"],
      ["স্বাক্ষর প্রিসেট?", "300×80 px JPG, 60 KB-এর কম — বাংলাদেশ সরকারি ও ব্যাংক চাকরির পোর্টালে প্রচলিত মাপ।"],
      ["কাস্টম সাইজ করা যাবে?", "হ্যাঁ। কাস্টম বেছে নিয়ে প্রস্থ-উচ্চতা পিক্সেলে ও ঐচ্ছিক সর্বোচ্চ KB দিন।"],
      ["এটি কি ফ্রি?", "হ্যাঁ, ফ্রি—সাইন-আপ বা ওয়াটারমার্ক ছাড়াই।"],
    ],
    ctaTitle: "এর সাথে একটি CV দরকার?",
    ctaBody: "QuickCV-তে ফ্রি CV বানান, রিসাইজ করা ছবি বসান এবং পরিষ্কার PDF বা Word ডাউনলোড করুন।",
    ctaButton: "আমার ফ্রি CV তৈরি করুন",
  },
};

export interface CoverLetterStrings {
  eyebrow: string;
  title: string;
  intro: string;
  autosave: string;
  letterLanguage: string;
  english: string;
  bangla: string;
  templateLabel: string;
  templates: {
    general: { label: string; hint: string };
    bank: { label: string; hint: string };
    fresher: { label: string; hint: string };
  };
  fromCvNote: string;
  contact: string;
  contactHint: string;
  recipientName: string;
  company: string;
  address: string;
  jobTitle: string;
  date: string;
  greeting: string;
  body: string;
  closing: string;
  signatureName: string;
  accent: string;
  livePreview: string;
  downloadPdf: string;
  preparingPdf: string;
  downloadWord: string;
  preparingWord: string;
  pdfReady: string;
  pdfError: string;
  howTitle: string;
  howSteps: [string, string][];
  faqTitle: string;
  faqs: [string, string][];
}

export const COVER_LETTER_STRINGS: Record<UiLang, CoverLetterStrings> = {
  en: {
    eyebrow: "Free tool · no signup",
    title: "Cover Letter Maker",
    intro: "Write a clear, professional cover letter in minutes. Pick a ready template for general, bank/government or fresher applications, fill the fields and download a clean A4 PDF or Word file.",
    autosave: "Your draft auto-saves in this browser.",
    letterLanguage: "Letter language",
    english: "English",
    bangla: "বাংলা",
    templateLabel: "Ready template",
    templates: {
      general: { label: "General", hint: "Any private-sector job" },
      bank: { label: "Bank / Govt", hint: "Formal bank, government or NGO application" },
      fresher: { label: "Fresher", hint: "Recent graduate with little experience" },
    },
    fromCvNote: "Name and contact are prefilled from your CV draft when available.",
    contact: "Your contact lines",
    contactHint: "Email, phone, location — one per line.",
    recipientName: "Recipient name",
    company: "Company / organization",
    address: "Recipient address",
    jobTitle: "Job title / position",
    date: "Date",
    greeting: "Greeting",
    body: "Letter body",
    closing: "Closing",
    signatureName: "Signature name",
    accent: "Accent colour",
    livePreview: "Live preview — A4",
    downloadPdf: "Download PDF",
    preparingPdf: "Preparing PDF…",
    downloadWord: "Word",
    preparingWord: "Preparing Word…",
    pdfReady: "PDF downloads as a clean A4 file.",
    pdfError: "Could not generate the PDF — please try again.",
    howTitle: "How it works",
    howSteps: [
      ["1. Pick a template", "Choose General, Bank / Govt or Fresher and the letter language (English, Bangla, Portuguese, Spanish or French). The body fills with ready text using your fields."],
      ["2. Fill the details", "Add recipient, company, job title and date. Your name and contact are reused from your CV draft if present. Edit any paragraph freely."],
      ["3. Download", "Save a selectable A4 PDF (Bengali fonts embedded for Bangla) or an editable Word .docx file."],
    ],
    faqTitle: "FAQ",
    faqs: [
      ["Is the cover letter free?", "Yes — free to write, preview and download as PDF or Word, with no signup and no watermark."],
      ["Which languages are supported?", "English, Bangla, Portuguese, Spanish and French — ready templates in all five. Bangla letters embed Bengali fonts in the PDF."],
      ["Will it match my CV?", "Your name and contact details are prefilled from your saved CV draft in this browser. You can edit them here without changing your CV."],
      ["Can I edit the template text?", "Yes — every field, including the body, is editable. Templates are a starting point filled with your details."],
    ],
  },
  pt: {
    eyebrow: "Ferramenta gratuita · sem registo",
    title: "Criador de Carta de Apresentação",
    intro: "Escreva uma carta de apresentação clara e profissional em minutos. Escolha um modelo pronto para candidaturas gerais, bancárias/governamentais ou de recém-licenciado, preencha os campos e descarregue um PDF A4 ou Word limpo.",
    autosave: "O seu rascunho é guardado automaticamente neste navegador.",
    letterLanguage: "Idioma da carta",
    english: "English",
    bangla: "বাংলা",
    templateLabel: "Modelo pronto",
    templates: {
      general: { label: "Geral", hint: "Qualquer emprego no setor privado" },
      bank: { label: "Banco / Governo", hint: "Candidatura formal a banco, governo ou ONG" },
      fresher: { label: "Recém-licenciado", hint: "Recém-formado com pouca experiência" },
    },
    fromCvNote: "O nome e o contacto são pré-preenchidos a partir do seu rascunho de CV, se existir.",
    contact: "As suas linhas de contacto",
    contactHint: "E-mail, telefone, localização — uma por linha.",
    recipientName: "Nome do destinatário",
    company: "Empresa / organização",
    address: "Morada do destinatário",
    jobTitle: "Cargo / função",
    date: "Data",
    greeting: "Saudação",
    body: "Corpo da carta",
    closing: "Despedida",
    signatureName: "Nome da assinatura",
    accent: "Cor de destaque",
    livePreview: "Pré-visualização — A4",
    downloadPdf: "Descarregar PDF",
    preparingPdf: "A preparar PDF…",
    downloadWord: "Word",
    preparingWord: "A preparar Word…",
    pdfReady: "O PDF é descarregado num ficheiro A4 limpo.",
    pdfError: "Não foi possível gerar o PDF — tente novamente.",
    howTitle: "Como funciona",
    howSteps: [
      ["1. Escolha um modelo", "Escolha Geral, Banco / Governo ou Recém-licenciado e o idioma da carta (inglês, bengali, português, espanhol ou francês). O corpo é preenchido com texto pronto usando os seus campos."],
      ["2. Preencha os dados", "Adicione destinatário, empresa, cargo e data. O seu nome e contacto são reutilizados do rascunho de CV, se existir. Edite qualquer parágrafo."],
      ["3. Descarregue", "Guarde um PDF A4 selecionável (fontes bengalis incorporadas em bengali) ou um ficheiro Word .docx editável."],
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      ["A carta de apresentação é gratuita?", "Sim — gratuita para escrever, pré-visualizar e descarregar em PDF ou Word, sem registo nem marca de água."],
      ["Quais idiomas são suportados?", "Inglês, bengali, português, espanhol e francês — modelos prontos nos cinco. As cartas em bengali incorporam fontes bengalis no PDF."],
      ["Vai combinar com o meu CV?", "O nome e os contactos são pré-preenchidos a partir do rascunho de CV guardado neste navegador. Pode editá-los aqui sem alterar o CV."],
      ["Posso editar o texto do modelo?", "Sim — todos os campos, incluindo o corpo, são editáveis. Os modelos são um ponto de partida preenchido com os seus dados."],
    ],
  },
  es: {
    eyebrow: "Herramienta gratis · sin registro",
    title: "Creador de Carta de Presentación",
    intro: "Escribe una carta de presentación clara y profesional en minutos. Elige una plantilla lista para solicitudes generales, de banca/gobierno o de recién graduado, completa los campos y descarga un PDF A4 o Word limpio.",
    autosave: "Tu borrador se guarda automáticamente en este navegador.",
    letterLanguage: "Idioma de la carta",
    english: "English",
    bangla: "বাংলা",
    templateLabel: "Plantilla lista",
    templates: {
      general: { label: "General", hint: "Cualquier empleo privado" },
      bank: { label: "Banca / Gobierno", hint: "Solicitud formal a banca, gobierno u ONG" },
      fresher: { label: "Recién graduado", hint: "Recién titulado con poca experiencia" },
    },
    fromCvNote: "El nombre y el contacto se rellenan desde tu borrador de CV si existe.",
    contact: "Tus líneas de contacto",
    contactHint: "Correo, teléfono, ubicación — una por línea.",
    recipientName: "Nombre del destinatario",
    company: "Empresa / organización",
    address: "Dirección del destinatario",
    jobTitle: "Puesto / cargo",
    date: "Fecha",
    greeting: "Saludo",
    body: "Cuerpo de la carta",
    closing: "Despedida",
    signatureName: "Nombre de la firma",
    accent: "Color de acento",
    livePreview: "Vista previa — A4",
    downloadPdf: "Descargar PDF",
    preparingPdf: "Preparando PDF…",
    downloadWord: "Word",
    preparingWord: "Preparando Word…",
    pdfReady: "El PDF se descarga como un archivo A4 limpio.",
    pdfError: "No se pudo generar el PDF; inténtalo de nuevo.",
    howTitle: "Cómo funciona",
    howSteps: [
      ["1. Elige una plantilla", "Elige General, Banca / Gobierno o Recién graduado y el idioma de la carta (inglés, bengalí, portugués, español o francés). El cuerpo se rellena con texto listo usando tus campos."],
      ["2. Completa los datos", "Añade destinatario, empresa, puesto y fecha. Tu nombre y contacto se reutilizan del borrador de CV si existe. Edita cualquier párrafo."],
      ["3. Descarga", "Guarda un PDF A4 seleccionable (fuentes bengalíes incrustadas en bengalí) o un archivo Word .docx editable."],
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      ["¿La carta de presentación es gratis?", "Sí: gratis para escribir, previsualizar y descargar en PDF o Word, sin registro ni marca de agua."],
      ["¿Qué idiomas admite?", "Inglés, bengalí, portugués, español y francés, con plantillas listas en los cinco. Las cartas en bengalí incrustan fuentes bengalíes en el PDF."],
      ["¿Coincidirá con mi CV?", "El nombre y los datos de contacto se rellenan desde tu borrador de CV guardado en este navegador. Puedes editarlos aquí sin cambiar tu CV."],
      ["¿Puedo editar el texto de la plantilla?", "Sí: todos los campos, incluido el cuerpo, son editables. Las plantillas son un punto de partida rellenado con tus datos."],
    ],
  },
  fr: {
    eyebrow: "Outil gratuit · sans inscription",
    title: "Créateur de Lettre de Motivation",
    intro: "Rédigez une lettre de motivation claire et professionnelle en quelques minutes. Choisissez un modèle prêt pour une candidature générale, banque/administration ou débutant, remplissez les champs et téléchargez un PDF A4 ou Word propre.",
    autosave: "Votre brouillon est enregistré automatiquement dans ce navigateur.",
    letterLanguage: "Langue de la lettre",
    english: "English",
    bangla: "বাংলা",
    templateLabel: "Modèle prêt",
    templates: {
      general: { label: "Général", hint: "Tout emploi du secteur privé" },
      bank: { label: "Banque / Administration", hint: "Candidature formelle banque, administration ou ONG" },
      fresher: { label: "Débutant", hint: "Jeune diplômé avec peu d’expérience" },
    },
    fromCvNote: "Le nom et les coordonnées sont préremplis depuis votre brouillon de CV s’il existe.",
    contact: "Vos coordonnées",
    contactHint: "E-mail, téléphone, localisation — une par ligne.",
    recipientName: "Nom du destinataire",
    company: "Entreprise / organisme",
    address: "Adresse du destinataire",
    jobTitle: "Poste / fonction",
    date: "Date",
    greeting: "Formule d’appel",
    body: "Corps de la lettre",
    closing: "Formule de politesse",
    signatureName: "Nom de la signature",
    accent: "Couleur d’accent",
    livePreview: "Aperçu en direct — A4",
    downloadPdf: "Télécharger le PDF",
    preparingPdf: "Préparation du PDF…",
    downloadWord: "Word",
    preparingWord: "Préparation du Word…",
    pdfReady: "Le PDF est téléchargé dans un fichier A4 propre.",
    pdfError: "Impossible de générer le PDF — veuillez réessayer.",
    howTitle: "Comment ça marche",
    howSteps: [
      ["1. Choisissez un modèle", "Choisissez Général, Banque / Administration ou Débutant et la langue de la lettre (anglais, bengali, portugais, espagnol ou français). Le corps se remplit avec le texte prêt à l’emploi et vos champs."],
      ["2. Remplissez les détails", "Ajoutez destinataire, entreprise, poste et date. Votre nom et vos coordonnées sont repris du brouillon de CV s’il existe. Modifiez librement chaque paragraphe."],
      ["3. Téléchargez", "Enregistrez un PDF A4 sélectionnable (polices bengalies intégrées en bengali) ou un fichier Word .docx modifiable."],
    ],
    faqTitle: "FAQ",
    faqs: [
      ["La lettre de motivation est-elle gratuite ?", "Oui — gratuite pour rédiger, prévisualiser et télécharger en PDF ou Word, sans inscription ni filigrane."],
      ["Quelles langues sont prises en charge ?", "Anglais, bengali, portugais, espagnol et français — des modèles prêts dans les cinq langues. Les lettres en bengali intègrent les polices bengalies au PDF."],
      ["Correspondra-t-elle à mon CV ?", "Le nom et les coordonnées sont préremplis depuis votre brouillon de CV enregistré dans ce navigateur. Vous pouvez les modifier ici sans changer votre CV."],
      ["Puis-je modifier le texte du modèle ?", "Oui — tous les champs, y compris le corps, sont modifiables. Les modèles sont un point de départ rempli avec vos informations."],
    ],
  },
  bn: {
    eyebrow: "ফ্রি টুল · সাইন-আপ ছাড়া",
    title: "কভার লেটার মেকার",
    intro: "কয়েক মিনিটেই একটি পরিষ্কার ও পেশাদার কভার লেটার লিখুন। সাধারণ, ব্যাংক/সরকারি বা ফ্রেশার আবেদনের জন্য প্রস্তুত টেমপ্লেট বেছে নিন, ঘরগুলো পূরণ করুন এবং পরিষ্কার A4 PDF বা Word ফাইল ডাউনলোড করুন।",
    autosave: "আপনার খসড়া এই ব্রাউজারে স্বয়ংক্রিয়ভাবে সংরক্ষিত হয়।",
    letterLanguage: "চিঠির ভাষা",
    english: "English",
    bangla: "বাংলা",
    templateLabel: "প্রস্তুত টেমপ্লেট",
    templates: {
      general: { label: "সাধারণ", hint: "যেকোনো বেসরকারি চাকরি" },
      bank: { label: "ব্যাংক / সরকারি", hint: "ব্যাংক, সরকারি বা এনজিওর আনুষ্ঠানিক আবেদন" },
      fresher: { label: "ফ্রেশার", hint: "সদ্য স্নাতক, অভিজ্ঞতা কম" },
    },
    fromCvNote: "সিভি খসড়া থাকলে সেখান থেকে নাম ও যোগাযোগ স্বয়ংক্রিয়ভাবে বসে যাবে।",
    contact: "আপনার যোগাযোগ",
    contactHint: "ইমেইল, ফোন, ঠিকানা — প্রতি লাইনে একটি।",
    recipientName: "প্রাপকের নাম",
    company: "প্রতিষ্ঠান / কোম্পানি",
    address: "প্রাপকের ঠিকানা",
    jobTitle: "পদবি / পদ",
    date: "তারিখ",
    greeting: "সম্বোধন",
    body: "চিঠির মূল অংশ",
    closing: "সমাপ্তি",
    signatureName: "স্বাক্ষরের নাম",
    accent: "অ্যাকসেন্ট রং",
    livePreview: "লাইভ প্রিভিউ — A4",
    downloadPdf: "PDF ডাউনলোড",
    preparingPdf: "PDF তৈরি হচ্ছে…",
    downloadWord: "Word",
    preparingWord: "Word তৈরি হচ্ছে…",
    pdfReady: "PDF পরিষ্কার A4 ফাইল হিসেবে ডাউনলোড হবে।",
    pdfError: "PDF তৈরি করা যায়নি—আবার চেষ্টা করুন।",
    howTitle: "কীভাবে কাজ করে",
    howSteps: [
      ["1. টেমপ্লেট বেছে নিন", "সাধারণ, ব্যাংক / সরকারি বা ফ্রেশার এবং চিঠির ভাষা (বাংলা, ইংরেজি, পর্তুগিজ, স্প্যানিশ বা ফরাসি) বেছে নিন। ঘরগুলোর তথ্য দিয়ে মূল অংশ প্রস্তুত লেখায় ভরে যাবে।"],
      ["2. তথ্য দিন", "প্রাপক, প্রতিষ্ঠান, পদ ও তারিখ যোগ করুন। সিভি খসড়া থাকলে নাম ও যোগাযোগ সেখান থেকে নেওয়া হবে। যেকোনো অনুচ্ছেদ সম্পাদনা করুন।"],
      ["3. ডাউনলোড করুন", "নির্বাচনযোগ্য A4 PDF (বাংলার জন্য এমবেডেড বাংলা ফন্ট) বা সম্পাদনাযোগ্য Word .docx ফাইল সংরক্ষণ করুন।"],
    ],
    faqTitle: "সাধারণ প্রশ্ন",
    faqs: [
      ["কভার লেটার কি ফ্রি?", "হ্যাঁ — লেখা, প্রিভিউ ও PDF বা Word ডাউনলোড সম্পূর্ণ ফ্রি; সাইন-আপ বা ওয়াটারমার্ক নেই।"],
      ["কোন কোন ভাষা সমর্থিত?", "বাংলা, ইংরেজি, পর্তুগিজ, স্প্যানিশ ও ফরাসি — পাঁচটি ভাষাতেই প্রস্তুত টেমপ্লেট। বাংলা চিঠির PDF-এ বাংলা ফন্ট এমবেড হয়।"],
      ["এটি কি আমার সিভির সঙ্গে মিলবে?", "এই ব্রাউজারে সংরক্ষিত সিভি খসড়া থেকে নাম ও যোগাযোগ স্বয়ংক্রিয়ভাবে বসে। এখানে বদলালে সিভি বদলাবে না।"],
      ["টেমপ্লেটের লেখা সম্পাদনা করা যাবে?", "হ্যাঁ — মূল অংশসহ সব ঘর সম্পাদনাযোগ্য। টেমপ্লেট শুধু আপনার তথ্য দিয়ে ভরা একটি শুরুর বিন্দু।"],
    ],
  },
};


export const JOB_PACK_STRINGS = {
  en: {
    home: "Home",
    whatToInclude: "What to include",
    readyLines: "Ready-to-use lines — tap to copy",
    objective: "Career objective",
    duties: "Duty lines",
    copy: "Copy",
    copied: "Copied!",
    structure: "Sample CV structure",
    faq: "Frequently asked questions",
    ctaTitle: "Build your CV for this job",
    ctaBody: "Opens the builder with a ready sample and the right template — edit and download free.",
    ctaButton: "Open in builder",
    relatedExample: "CV example to adapt",
    relatedGuide: "Guide for this application",
    jobs: {
      "bank-job-cv": "Bank Job CV",
      "bcs-cv": "BCS CV",
      "primary-teacher-cv": "Primary Teacher CV",
      "nurse-cv": "Nurse CV",
      "garments-cv": "Garments CV",
      "sales-cv": "Sales CV",
      "accounts-cv": "Accounts CV",
      "engineer-cv": "Engineer CV",
      "fresher-cv": "Fresher CV",
      "student-cv": "Student CV",
      "driver-cv": "Driver CV",
      "data-entry-cv": "Data Entry CV",
      "ngo-cv": "NGO CV",
      "pharma-rep-cv": "Pharma Rep CV",
      "hr-cv": "HR CV",
      "graphic-designer-cv": "Graphic Designer CV",
      "digital-marketer-cv": "Digital Marketer CV",
      "electrician-cv": "Electrician CV",
      "call-center-cv": "Call Center CV",
      "admin-cv": "Admin Officer CV",
      "govt-job-cv": "Government Job CV",
    }
  },
  pt: {
    home: "Início",
    whatToInclude: "O que incluir",
    readyLines: "Frases prontas — toque para copiar",
    objective: "Objetivo profissional",
    duties: "Funções principais",
    copy: "Copiar",
    copied: "Copiado!",
    structure: "Estrutura de CV de exemplo",
    faq: "Perguntas frequentes",
    ctaTitle: "Crie o seu CV para esta função",
    ctaBody: "Abre o editor com um exemplo pronto e o modelo certo — edite e descarregue grátis.",
    ctaButton: "Abrir no editor",
    relatedExample: "Exemplo de CV para adaptar",
    relatedGuide: "Guia para esta candidatura",
    jobs: {
      "bank-job-cv": "CV para Banco",
      "bcs-cv": "CV BCS",
      "primary-teacher-cv": "CV Professor Primário",
      "nurse-cv": "CV Enfermeiro",
      "garments-cv": "CV Têxtil",
      "sales-cv": "CV Vendas",
      "accounts-cv": "CV Contabilidade",
      "engineer-cv": "CV Engenheiro",
      "fresher-cv": "CV Júnior",
      "student-cv": "CV Estudante",
      "driver-cv": "CV Conductor",
      "data-entry-cv": "CV Entrada de Datos",
      "ngo-cv": "CV ONG",
      "pharma-rep-cv": "CV Representante Farmacéutico",
      "hr-cv": "CV RRHH",
      "graphic-designer-cv": "CV Diseñador Gráfico",
      "digital-marketer-cv": "CV Marketing Digital",
      "electrician-cv": "CV Electricista",
      "call-center-cv": "CV Call Center",
      "admin-cv": "CV Administrativo",
      "govt-job-cv": "CV Emprego Público",
    }
  },
  es: {
    home: "Inicio",
    whatToInclude: "Qué incluir",
    readyLines: "Frases listas — toca para copiar",
    objective: "Objetivo profesional",
    duties: "Funciones principales",
    copy: "Copiar",
    copied: "¡Copiado!",
    structure: "Estructura de CV de ejemplo",
    faq: "Preguntas frecuentes",
    ctaTitle: "Crea tu CV para este puesto",
    ctaBody: "Abre el editor con un ejemplo listo y la plantilla adecuada: edita y descarga gratis.",
    ctaButton: "Abrir en el editor",
    relatedExample: "Ejemplo de CV para adaptar",
    relatedGuide: "Guía para esta candidatura",
    jobs: {
      "bank-job-cv": "CV para Banco",
      "bcs-cv": "CV BCS",
      "primary-teacher-cv": "CV Maestro Primaria",
      "nurse-cv": "CV Enfermero",
      "garments-cv": "CV Textil",
      "sales-cv": "CV Ventas",
      "accounts-cv": "CV Contabilidad",
      "engineer-cv": "CV Ingeniero",
      "fresher-cv": "CV Junior",
      "student-cv": "CV Estudiante",
      "driver-cv": "CV Chauffeur",
      "data-entry-cv": "CV Saisie de Données",
      "ngo-cv": "CV ONG",
      "pharma-rep-cv": "CV Délégué Pharma",
      "hr-cv": "CV RH",
      "graphic-designer-cv": "CV Graphiste",
      "digital-marketer-cv": "CV Marketing Digital",
      "electrician-cv": "CV Électricien",
      "call-center-cv": "CV Centre d'Appels",
      "admin-cv": "CV Administratif",
      "govt-job-cv": "CV Fonction Publique",
    }
  },
  fr: {
    home: "Accueil",
    whatToInclude: "Ce qu’il faut inclure",
    readyLines: "Phrases prêtes à l’emploi — touchez pour copier",
    objective: "Objectif professionnel",
    duties: "Missions principales",
    copy: "Copier",
    copied: "Copié !",
    structure: "Structure de CV type",
    faq: "Questions fréquentes",
    ctaTitle: "Créez votre CV pour ce poste",
    ctaBody: "Ouvre l’éditeur avec un exemple prêt et le bon modèle — modifiez et téléchargez gratuitement.",
    ctaButton: "Ouvrir dans l’éditeur",
    relatedExample: "Exemple de CV à adapter",
    relatedGuide: "Guide pour cette candidature",
    jobs: {
      "bank-job-cv": "CV Banque",
      "bcs-cv": "CV BCS",
      "primary-teacher-cv": "CV Professeur Primaire",
      "nurse-cv": "CV Infirmier",
      "garments-cv": "CV Textile",
      "sales-cv": "CV Vente",
      "accounts-cv": "CV Comptabilité",
      "engineer-cv": "CV Ingénieur",
      "fresher-cv": "CV Débutant",
      "student-cv": "CV Étudiant",
      "driver-cv": "ড্রাইভার CV",
      "data-entry-cv": "ডাটা এন্ট্রি CV",
      "ngo-cv": "এনজিও CV",
      "pharma-rep-cv": "ফার্মা রিপ্রেজেন্টেটিভ CV",
      "hr-cv": "এইচআর CV",
      "graphic-designer-cv": "গ্রাফিক ডিজাইনার CV",
      "digital-marketer-cv": "ডিজিটাল মার্কেটার CV",
      "electrician-cv": "ইলেকট্রিশিয়ান CV",
      "call-center-cv": "কল সেন্টার CV",
      "admin-cv": "অ্যাডমিন অফিসার CV",
      "govt-job-cv": "সরকারি চাকরির CV",
    }
  },
  bn: {
    home: "হোম",
    whatToInclude: "যা যা রাখবেন",
    readyLines: "প্রস্তুত বাক্য — কপি করতে ট্যাপ করুন",
    objective: "ক্যারিয়ার উদ্দেশ্য",
    duties: "দায়িত্বের বাক্য",
    copy: "কপি",
    copied: "কপি হয়েছে!",
    structure: "CV-এর নমুনা কাঠামো",
    faq: "সাধারণ জিজ্ঞাসা",
    ctaTitle: "এই চাকরির জন্য CV তৈরি করুন",
    ctaBody: "প্রস্তুত নমুনা ও উপযুক্ত টেমপ্লেটসহ বিল্ডার খুলবে — সম্পাদনা করে বিনামূল্যে ডাউনলোড করুন।",
    ctaButton: "বিল্ডারে খুলুন",
    relatedExample: "মানিয়ে নেওয়ার মতো CV নমুনা",
    relatedGuide: "এই আবেদনের গাইড",
    jobs: {
      "bank-job-cv": "ব্যাংক জব CV",
      "bcs-cv": "বিসিএস CV",
      "primary-teacher-cv": "প্রাথমিক শিক্ষক CV",
      "nurse-cv": "নার্স CV",
      "garments-cv": "গার্মেন্টস CV",
      "sales-cv": "বিক্রয় CV",
      "accounts-cv": "হিসাবরক্ষণ CV",
      "engineer-cv": "ইঞ্জিনিয়ার CV",
      "fresher-cv": "ফ্রেশার CV",
      "student-cv": "শিক্ষার্থী CV",
      "govt-job-cv": "সরকারি চাকরির CV"
    }
  },
} as const;


export interface AiWriterStrings {
  improve: string;
  writeSummary: string;
  improving: string;
  writing: string;
  modalTitle: string;
  original: string;
  suggestion: string;
  accept: string;
  reject: string;
  close: string;
  privacy: string;
  limitReached: string;
  unavailable: string;
  notConfigured: string;
  error: string;
  needText: string;
  needSummaryInput: string;
}

export const AI_WRITER_STRINGS: Record<UiLang, AiWriterStrings> = {
  en: {
    improve: "AI improve",
    writeSummary: "AI write summary",
    improving: "Improving…",
    writing: "Writing…",
    modalTitle: "AI suggestion",
    original: "Original",
    suggestion: "Suggestion",
    accept: "Apply suggestion",
    reject: "Discard",
    close: "Close",
    privacy: "Your text is sent to the AI provider to generate this suggestion. Don’t include sensitive personal data.",
    limitReached: "Daily AI limit reached. Please try again tomorrow.",
    unavailable: "AI is temporarily unavailable. Please try again.",
    notConfigured: "AI writer is not configured.",
    error: "Could not generate a suggestion. Please try again.",
    needText: "Add some text first so AI can improve it.",
    needSummaryInput: "Add a job title, skills, or experience first.",
  },
  pt: {
    improve: "Melhorar com IA",
    writeSummary: "Escrever resumo com IA",
    improving: "A melhorar…",
    writing: "A escrever…",
    modalTitle: "Sugestão da IA",
    original: "Original",
    suggestion: "Sugestão",
    accept: "Aplicar sugestão",
    reject: "Descartar",
    close: "Fechar",
    privacy: "O seu texto é enviado ao fornecedor de IA para gerar esta sugestão. Não inclua dados pessoais sensíveis.",
    limitReached: "Limite diário de IA atingido. Tente novamente amanhã.",
    unavailable: "A IA está temporariamente indisponível. Tente novamente.",
    notConfigured: "O escritor de IA não está configurado.",
    error: "Não foi possível gerar uma sugestão. Tente novamente.",
    needText: "Adicione algum texto primeiro para a IA o melhorar.",
    needSummaryInput: "Adicione primeiro um cargo, competências ou experiência.",
  },
  es: {
    improve: "Mejorar con IA",
    writeSummary: "Escribir resumen con IA",
    improving: "Mejorando…",
    writing: "Escribiendo…",
    modalTitle: "Sugerencia de IA",
    original: "Original",
    suggestion: "Sugerencia",
    accept: "Aplicar sugerencia",
    reject: "Descartar",
    close: "Cerrar",
    privacy: "Tu texto se envía al proveedor de IA para generar esta sugerencia. No incluyas datos personales sensibles.",
    limitReached: "Se alcanzó el límite diario de IA. Vuelve a intentarlo mañana.",
    unavailable: "La IA no está disponible temporalmente. Inténtalo de nuevo.",
    notConfigured: "El escritor de IA no está configurado.",
    error: "No se pudo generar una sugerencia. Inténtalo de nuevo.",
    needText: "Añade texto primero para que la IA pueda mejorarlo.",
    needSummaryInput: "Añade primero un puesto, habilidades o experiencia.",
  },
  fr: {
    improve: "Améliorer avec l’IA",
    writeSummary: "Rédiger le résumé avec l’IA",
    improving: "Amélioration…",
    writing: "Rédaction…",
    modalTitle: "Suggestion de l’IA",
    original: "Original",
    suggestion: "Suggestion",
    accept: "Appliquer la suggestion",
    reject: "Ignorer",
    close: "Fermer",
    privacy: "Votre texte est envoyé au fournisseur d’IA pour générer cette suggestion. N’incluez pas de données personnelles sensibles.",
    limitReached: "Limite quotidienne d’IA atteinte. Réessayez demain.",
    unavailable: "L’IA est temporairement indisponible. Réessayez.",
    notConfigured: "L’assistant IA n’est pas configuré.",
    error: "Impossible de générer une suggestion. Réessayez.",
    needText: "Ajoutez d’abord du texte pour que l’IA puisse l’améliorer.",
    needSummaryInput: "Ajoutez d’abord un poste, des compétences ou une expérience.",
  },
  bn: {
    improve: "AI দিয়ে উন্নত করুন",
    writeSummary: "AI দিয়ে সারাংশ লিখুন",
    improving: "উন্নত করা হচ্ছে…",
    writing: "লেখা হচ্ছে…",
    modalTitle: "AI পরামর্শ",
    original: "মূল লেখা",
    suggestion: "পরামর্শ",
    accept: "পরামর্শ ব্যবহার করুন",
    reject: "বাতিল",
    close: "বন্ধ করুন",
    privacy: "এই পরামর্শ তৈরি করতে আপনার লেখা AI সেবাদাতার কাছে পাঠানো হয়। সংবেদনশীল ব্যক্তিগত তথ্য দেবেন না।",
    limitReached: "আজকের AI সীমা শেষ। আগামীকাল আবার চেষ্টা করুন।",
    unavailable: "AI সাময়িকভাবে unavailable। আবার চেষ্টা করুন।",
    notConfigured: "AI লেখক সেট করা নেই।",
    error: "পরামর্শ তৈরি করা যায়নি। আবার চেষ্টা করুন।",
    needText: "AI উন্নত করতে আগে কিছু লেখা যোগ করুন।",
    needSummaryInput: "আগে চাকরির শিরোনাম, দক্ষতা বা অভিজ্ঞতা যোগ করুন।",
  },
};
export const CV_IMPORT_STRINGS = {
  en: {
    importCv: "Import CV",
    exportBackup: "Export backup",
    modalTitle: "Import CV",
    privacyNote: "Files are read in your browser only — nothing is uploaded.",
    fileHint: "Choose a PDF, DOCX, QuickCV JSON backup or TXT file.",
    chooseFile: "Choose file",
    parsing: "Reading file…",
    close: "Close",
    cancel: "Cancel",
    applySelected: "Apply selected fields",
    selectAll: "Select all",
    confirmTitle: "Apply imported fields?",
    confirmBody: "Selected fields will be merged into your current CV draft. Existing entries are kept and matching fields you selected will be updated. You can undo this after applying.",
    confirmApply: "Apply to draft",
    back: "Back",
    nothingSelected: "Select at least one field to apply.",
    appliedMessage: "Imported selected fields",
    fieldFullName: "Name",
    fieldTitle: "Job title",
    fieldEmail: "Email",
    fieldPhone: "Phone",
    fieldLocation: "Location",
    fieldWebsite: "Website",
    fieldSummary: "Summary",
    fieldExperience: "Experience",
    fieldEducation: "Education",
    fieldSkills: "Skills",
    fieldLanguages: "Languages",
    fieldProjects: "Projects",
    fieldReferences: "References",
    fieldBd: "Personal details",
    fieldDesign: "Template, accent & photo",
    fieldDeclaration: "Declaration",
    errBadPdf: "Could not read this PDF. Make sure it is a valid PDF file.",
    errPdfScanned: "This PDF has no selectable text — it may be scanned or image-only. Export a text PDF, or try DOCX, JSON backup or TXT.",
    errBadDocx: "Could not read this DOCX. Choose a .docx file exported from Word or QuickCV.",
    errBadJson: "This JSON file is not valid. Choose a QuickCV JSON backup.",
    errBadBackup: "This JSON does not look like a QuickCV CV backup.",
    errEmpty: "No readable text was found in this file.",
    errNoFields: "We couldn't detect any CV fields. Try a QuickCV PDF, DOCX, JSON backup or TXT file.",
    errUnsupported: "Unsupported file type. Choose PDF, DOCX, JSON or TXT.",
    errTooLarge: "This file is too large (max 15 MB).",
    errGeneric: "Could not import this file. Please try another file.",
  },
  pt: {
    importCv: "Importar CV",
    exportBackup: "Exportar cópia",
    modalTitle: "Importar CV",
    privacyNote: "Os ficheiros são lidos apenas no seu navegador — nada é enviado.",
    fileHint: "Escolha um ficheiro PDF, DOCX, cópia JSON do QuickCV ou TXT.",
    chooseFile: "Escolher ficheiro",
    parsing: "A ler o ficheiro…",
    close: "Fechar",
    cancel: "Cancelar",
    applySelected: "Aplicar campos selecionados",
    selectAll: "Selecionar tudo",
    confirmTitle: "Aplicar os campos importados?",
    confirmBody: "Os campos selecionados serão combinados com o seu rascunho atual. As entradas existentes mantêm-se e os campos selecionados serão atualizados. Pode desfazer depois de aplicar.",
    confirmApply: "Aplicar ao rascunho",
    back: "Voltar",
    nothingSelected: "Selecione pelo menos um campo para aplicar.",
    appliedMessage: "Campos importados aplicados",
    fieldFullName: "Nome",
    fieldTitle: "Cargo",
    fieldEmail: "E-mail",
    fieldPhone: "Telefone",
    fieldLocation: "Localização",
    fieldWebsite: "Website",
    fieldSummary: "Resumo",
    fieldExperience: "Experiência",
    fieldEducation: "Formação",
    fieldSkills: "Competências",
    fieldLanguages: "Idiomas",
    fieldProjects: "Projetos",
    fieldReferences: "Referências",
    fieldBd: "Dados pessoais",
    fieldDesign: "Modelo, cor e foto",
    fieldDeclaration: "Declaração",
    errBadPdf: "Não foi possível ler este PDF. Verifique se é um PDF válido.",
    errPdfScanned: "Este PDF não tem texto selecionável — pode ser digitalizado ou só imagem. Exporte um PDF com texto ou tente DOCX, cópia JSON ou TXT.",
    errBadDocx: "Não foi possível ler este DOCX. Escolha um ficheiro .docx exportado do Word ou QuickCV.",
    errBadJson: "Este ficheiro JSON não é válido. Escolha uma cópia JSON do QuickCV.",
    errBadBackup: "Este JSON não parece uma cópia de CV do QuickCV.",
    errEmpty: "Não foi encontrado texto legível neste ficheiro.",
    errNoFields: "Não foi possível detetar campos de CV. Tente um PDF, DOCX, cópia JSON ou TXT do QuickCV.",
    errUnsupported: "Tipo de ficheiro não suportado. Escolha PDF, DOCX, JSON ou TXT.",
    errTooLarge: "Este ficheiro é demasiado grande (máx. 15 MB).",
    errGeneric: "Não foi possível importar este ficheiro. Tente outro ficheiro.",
  },
  es: {
    importCv: "Importar CV",
    exportBackup: "Exportar copia",
    modalTitle: "Importar CV",
    privacyNote: "Los archivos se leen solo en tu navegador: no se sube nada.",
    fileHint: "Elige un archivo PDF, DOCX, copia JSON de QuickCV o TXT.",
    chooseFile: "Elegir archivo",
    parsing: "Leyendo archivo…",
    close: "Cerrar",
    cancel: "Cancelar",
    applySelected: "Aplicar campos seleccionados",
    selectAll: "Seleccionar todo",
    confirmTitle: "¿Aplicar los campos importados?",
    confirmBody: "Los campos seleccionados se combinarán con tu borrador actual. Las entradas existentes se conservan y los campos seleccionados se actualizarán. Puedes deshacerlo después de aplicar.",
    confirmApply: "Aplicar al borrador",
    back: "Volver",
    nothingSelected: "Selecciona al menos un campo para aplicar.",
    appliedMessage: "Campos importados aplicados",
    fieldFullName: "Nombre",
    fieldTitle: "Puesto",
    fieldEmail: "Correo",
    fieldPhone: "Teléfono",
    fieldLocation: "Ubicación",
    fieldWebsite: "Sitio web",
    fieldSummary: "Resumen",
    fieldExperience: "Experiencia",
    fieldEducation: "Formación",
    fieldSkills: "Habilidades",
    fieldLanguages: "Idiomas",
    fieldProjects: "Proyectos",
    fieldReferences: "Referencias",
    fieldBd: "Datos personales",
    fieldDesign: "Plantilla, color y foto",
    fieldDeclaration: "Declaración",
    errBadPdf: "No se pudo leer este PDF. Comprueba que sea un PDF válido.",
    errPdfScanned: "Este PDF no tiene texto seleccionable; puede ser escaneado o solo imagen. Exporta un PDF con texto o prueba DOCX, copia JSON o TXT.",
    errBadDocx: "No se pudo leer este DOCX. Elige un archivo .docx exportado de Word o QuickCV.",
    errBadJson: "Este archivo JSON no es válido. Elige una copia JSON de QuickCV.",
    errBadBackup: "Este JSON no parece una copia de CV de QuickCV.",
    errEmpty: "No se encontró texto legible en este archivo.",
    errNoFields: "No pudimos detectar campos de CV. Prueba un PDF, DOCX, copia JSON o TXT de QuickCV.",
    errUnsupported: "Tipo de archivo no compatible. Elige PDF, DOCX, JSON o TXT.",
    errTooLarge: "Este archivo es demasiado grande (máx. 15 MB).",
    errGeneric: "No se pudo importar este archivo. Prueba con otro.",
  },
  fr: {
    importCv: "Importer un CV",
    exportBackup: "Exporter une sauvegarde",
    modalTitle: "Importer un CV",
    privacyNote: "Les fichiers sont lus uniquement dans votre navigateur — rien n’est envoyé.",
    fileHint: "Choisissez un fichier PDF, DOCX, sauvegarde JSON QuickCV ou TXT.",
    chooseFile: "Choisir un fichier",
    parsing: "Lecture du fichier…",
    close: "Fermer",
    cancel: "Annuler",
    applySelected: "Appliquer les champs sélectionnés",
    selectAll: "Tout sélectionner",
    confirmTitle: "Appliquer les champs importés ?",
    confirmBody: "Les champs sélectionnés seront fusionnés dans votre brouillon actuel. Les entrées existantes sont conservées et les champs sélectionnés seront mis à jour. Vous pouvez annuler après l’application.",
    confirmApply: "Appliquer au brouillon",
    back: "Retour",
    nothingSelected: "Sélectionnez au moins un champ à appliquer.",
    appliedMessage: "Champs importés appliqués",
    fieldFullName: "Nom",
    fieldTitle: "Poste",
    fieldEmail: "E-mail",
    fieldPhone: "Téléphone",
    fieldLocation: "Localisation",
    fieldWebsite: "Site web",
    fieldSummary: "Résumé",
    fieldExperience: "Expérience",
    fieldEducation: "Formation",
    fieldSkills: "Compétences",
    fieldLanguages: "Langues",
    fieldProjects: "Projets",
    fieldReferences: "Références",
    fieldBd: "Informations personnelles",
    fieldDesign: "Modèle, couleur et photo",
    fieldDeclaration: "Déclaration",
    errBadPdf: "Impossible de lire ce PDF. Vérifiez qu’il s’agit d’un PDF valide.",
    errPdfScanned: "Ce PDF ne contient pas de texte sélectionnable — il est peut-être scanné ou composé d’images. Exportez un PDF texte ou essayez DOCX, sauvegarde JSON ou TXT.",
    errBadDocx: "Impossible de lire ce DOCX. Choisissez un fichier .docx exporté depuis Word ou QuickCV.",
    errBadJson: "Ce fichier JSON n’est pas valide. Choisissez une sauvegarde JSON QuickCV.",
    errBadBackup: "Ce JSON ne ressemble pas à une sauvegarde de CV QuickCV.",
    errEmpty: "Aucun texte lisible n’a été trouvé dans ce fichier.",
    errNoFields: "Aucun champ de CV détecté. Essayez un PDF, DOCX, sauvegarde JSON ou TXT QuickCV.",
    errUnsupported: "Type de fichier non pris en charge. Choisissez PDF, DOCX, JSON ou TXT.",
    errTooLarge: "Ce fichier est trop volumineux (max 15 Mo).",
    errGeneric: "Impossible d’importer ce fichier. Essayez-en un autre.",
  },
  bn: {
    importCv: "CV ইমপোর্ট",
    exportBackup: "ব্যাকআপ এক্সপোর্ট",
    modalTitle: "CV ইমপোর্ট",
    privacyNote: "ফাইল শুধু আপনার ব্রাউজারে পড়া হয় — কিছুই আপলোড হয় না।",
    fileHint: "PDF, DOCX, QuickCV JSON ব্যাকআপ বা TXT ফাইল বেছে নিন।",
    chooseFile: "ফাইল বাছুন",
    parsing: "ফাইল পড়া হচ্ছে…",
    close: "বন্ধ করুন",
    cancel: "বাতিল",
    applySelected: "নির্বাচিত ঘর প্রয়োগ করুন",
    selectAll: "সব নির্বাচন",
    confirmTitle: "ইমপোর্ট করা ঘর প্রয়োগ করবেন?",
    confirmBody: "নির্বাচিত ঘরগুলো আপনার বর্তমান CV খসড়ায় যোগ হবে। আগের তথ্য থাকবে এবং নির্বাচিত ঘর হালনাগাদ হবে। প্রয়োগের পর আনডু করতে পারবেন।",
    confirmApply: "খসড়ায় প্রয়োগ করুন",
    back: "পেছনে",
    nothingSelected: "প্রয়োগ করতে অন্তত একটি ঘর নির্বাচন করুন।",
    appliedMessage: "নির্বাচিত ঘর ইমপোর্ট হয়েছে",
    fieldFullName: "নাম",
    fieldTitle: "পদবি",
    fieldEmail: "ইমেইল",
    fieldPhone: "ফোন",
    fieldLocation: "অবস্থান",
    fieldWebsite: "ওয়েবসাইট",
    fieldSummary: "সারসংক্ষেপ",
    fieldExperience: "অভিজ্ঞতা",
    fieldEducation: "শিক্ষা",
    fieldSkills: "দক্ষতা",
    fieldLanguages: "ভাষা",
    fieldProjects: "প্রকল্প",
    fieldReferences: "রেফারেন্স",
    fieldBd: "ব্যক্তিগত তথ্য",
    fieldDesign: "টেমপ্লেট, রং ও ছবি",
    fieldDeclaration: "ঘোষণাপত্র",
    errBadPdf: "এই PDF পড়া যায়নি। সঠিক PDF ফাইল বেছে নিন।",
    errPdfScanned: "এই PDF-এ নির্বাচনযোগ্য লেখা নেই—এটি স্ক্যান করা বা শুধু ছবি হতে পারে। লেখাযুক্ত PDF এক্সপোর্ট করুন, অথবা DOCX, JSON ব্যাকআপ বা TXT চেষ্টা করুন।",
    errBadDocx: "এই DOCX পড়া যায়নি। Word বা QuickCV থেকে এক্সপোর্ট করা .docx ফাইল বাছুন।",
    errBadJson: "এই JSON ফাইলটি সঠিক নয়। QuickCV JSON ব্যাকআপ বেছে নিন।",
    errBadBackup: "এই JSON দেখে QuickCV CV ব্যাকআপ মনে হচ্ছে না।",
    errEmpty: "এই ফাইলে পড়ার মতো কোনো লেখা পাওয়া যায়নি।",
    errNoFields: "কোনো CV ঘর শনাক্ত করা যায়নি। QuickCV PDF, DOCX, JSON ব্যাকআপ বা TXT ব্যবহার করুন।",
    errUnsupported: "ফাইলের ধরন সমর্থিত নয়। PDF, DOCX, JSON বা TXT বাছুন।",
    errTooLarge: "ফাইলটি অনেক বড় (সর্বোচ্চ ১৫ MB)।",
    errGeneric: "ফাইলটি ইমপোর্ট করা যায়নি। অন্য ফাইল চেষ্টা করুন।",
  },
} as const;

export const TOOL_HEADING_STRINGS: Record<UiLang, {
  circulars: { eyebrow: string; title: string };
  resultAdmit: { eyebrow: string; title: string };
}> = {
  en: {
    circulars: { eyebrow: "Job circulars", title: "Bangladesh job circulars" },
    resultAdmit: { eyebrow: "Result & admit card", title: "Job result & admit card — official links" },
  },
  pt: {
    circulars: { eyebrow: "Circulares de emprego", title: "Circulares de emprego no Bangladesh" },
    resultAdmit: { eyebrow: "Resultado e cartão de admissão", title: "Resultado e cartão de admissão — ligações oficiais" },
  },
  es: {
    circulars: { eyebrow: "Circulares de empleo", title: "Circulares de empleo en Bangladesh" },
    resultAdmit: { eyebrow: "Resultado y tarjeta de admisión", title: "Resultado y tarjeta de admisión — enlaces oficiales" },
  },
  fr: {
    circulars: { eyebrow: "Circulaires d'emploi", title: "Circulaires d'emploi au Bangladesh" },
    resultAdmit: { eyebrow: "Résultat et carte d'admission", title: "Résultat et carte d'admission — liens officiels" },
  },
  bn: {
    circulars: { eyebrow: "চাকরির সার্কুলার", title: "বাংলাদেশের চাকরির সার্কুলার" },
    resultAdmit: { eyebrow: "রেজাল্ট ও অ্যাডমিট কার্ড", title: "চাকরির রেজাল্ট ও অ্যাডমিট কার্ড — অফিসিয়াল লিংক" },
  },
};
