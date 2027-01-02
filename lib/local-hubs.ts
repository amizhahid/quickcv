export type LocalHubKind = "concurso" | "oposiciones" | "concours";

export interface HubStrings {
  lang: string; nav: string; eyebrow: string; title: string; intro: string; metaDesc: string;
  officialLabel: string; officialUrl: string; officialCta: string;
  prepareHeading: string; prepare: { label: string; href: string }[];
  tipsHeading: string; tips: string[];
  verifyNote: string;
}

export const LOCAL_HUBS: Record<LocalHubKind, HubStrings> = {
  concurso: {
    lang: "pt", nav: "Concursos públicos", eyebrow: "Brasil · Concursos públicos",
    title: "Concurso Público: prepare o seu currículo e documentos",
    intro: "O hub brasileiro para quem vai prestar concurso público: modelo de currículo, foto 3×4 nos padrões do edital, calculadora de salário líquido e ligação para os canais oficiais.",
    metaDesc: "Guia de concurso público no Brasil: currículo para concurso, foto 3×4, salário líquido (INSS/IRRF) e canais oficiais. Grátis, sem registo.",
    officialLabel: "Portal do Servidor — concursos (gov.br)", officialUrl: "https://www.gov.br/servidor/pt-br", officialCta: "Ver editais oficiais",
    prepareHeading: "Prepare-se",
    prepare: [
      { label: "Currículo para concurso", href: "/templates" },
      { label: "Foto 3×4 no padrão do edital", href: "/photo-resizer" },
      { label: "Salário líquido (INSS/IRRF)", href: "/salary-calculator" },
      { label: "Carta de apresentação", href: "/cover-letter" },
      { label: "Verificar o currículo (ATS)", href: "/cv-score-checker" },
    ],
    tipsHeading: "Antes de se inscrever",
    tips: ["Leia o edital completo: foto, documentos e prazos variam por banca e órgão.", "Use foto 3×4 recente, fundo claro e sem óculos escuros nem chapéu.", "Guarde o comprovante de inscrição e confirme o local da prova no canal oficial."],
    verifyNote: "Os prazos e requisitos mudam a cada edital. Confirme sempre no site oficial do órgão ou da banca organizadora.",
  },
  oposiciones: {
    lang: "es", nav: "Oposiciones", eyebrow: "España · Empleo público",
    title: "Oposiciones: prepara tu currículum y documentos",
    intro: "El hub español para preparar oposiciones: modelo de currículum, foto carnet, cálculo de sueldo neto y acceso a los canales oficiales de empleo público.",
    metaDesc: "Guía de oposiciones en España: currículum para oposiciones, foto carnet, sueldo neto (IRPF) y canales oficiales de empleo público. Gratis.",
    officialLabel: "Empleo público — administración.gob.es", officialUrl: "https://www.administracion.gob.es", officialCta: "Ver convocatorias oficiales",
    prepareHeading: "Prepárate",
    prepare: [
      { label: "Currículum para oposiciones", href: "/templates" },
      { label: "Foto carnet en tamaño oficial", href: "/photo-resizer" },
      { label: "Sueldo neto (IRPF)", href: "/salary-calculator" },
      { label: "Carta de presentación", href: "/cover-letter" },
      { label: "Revisar el currículum (ATS)", href: "/cv-score-checker" },
    ],
    tipsHeading: "Antes de inscribirte",
    tips: ["Lee la convocatoria completa: foto, documentos y plazos varían por cuerpo y administración.", "Usa una foto carnet reciente, con fondo claro y sin gafas de sol ni gorras.", "Guarda el resguardo de inscripción y confirma el lugar del examen en el canal oficial."],
    verifyNote: "Los plazos y requisitos cambian en cada convocatoria. Confírmalos siempre en la sede oficial del órgano convocante.",
  },
  concours: {
    lang: "fr", nav: "Concours publics", eyebrow: "France · Fonction publique",
    title: "Concours de la fonction publique : préparez CV et documents",
    intro: "Le hub français pour préparer un concours : modèle de CV, photo d'identité aux normes, simulateur de salaire net et accès aux portails officiels.",
    metaDesc: "Guide des concours de la fonction publique en France : CV pour concours, photo d'identité 35×45 mm, salaire net et portails officiels. Gratuit.",
    officialLabel: "Portail de la fonction publique", officialUrl: "https://www.fonction-publique.gouv.fr", officialCta: "Voir les concours officiels",
    prepareHeading: "Préparez-vous",
    prepare: [
      { label: "CV pour concours", href: "/templates" },
      { label: "Photo d'identité 35×45 mm", href: "/photo-resizer" },
      { label: "Salaire net à partir du brut", href: "/salary-calculator" },
      { label: "Lettre de motivation", href: "/cover-letter" },
      { label: "Vérifier le CV (ATS)", href: "/cv-score-checker" },
    ],
    tipsHeading: "Avant l'inscription",
    tips: ["Lisez l'avis de concours complet : photo, documents et délais varient selon le concours.", "Utilisez une photo d'identité récente, fond clair, sans lunettes de soleil ni chapeau.", "Gardez votre accusé d'inscription et vérifiez le lieu d'examen sur le portail officiel."],
    verifyNote: "Les délais et conditions changent à chaque concours. Vérifiez toujours sur le site officiel de l'administration organisatrice.",
  },
};
