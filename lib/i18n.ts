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
