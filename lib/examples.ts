import { sampleCV, type CVData } from "@/lib/cv";

export interface JobExample {
  slug: string;
  heading: string;
  jobLabel: string;
  description: string;
  highlights: string[];
  data: CVData;
}

function exp(id: string, role: string, company: string, start: string, end: string, current: boolean, description: string) {
  return { id, role, company, start, end, current, description };
}

export const JOB_EXAMPLES: JobExample[] = [
  {
    slug: "marketing",
    heading: "Marketing CV Example",
    jobLabel: "Marketing Specialist",
    description:
      "A marketing CV example focused on measurable results — social growth, paid campaigns and content that drove traffic. Adapt the numbers to your own experience.",
    highlights: [
      "Quantified wins up front (engagement %, ROAS, subscribers)",
      "Skills matched to tools employers search for (SEO, Analytics, Canva)",
      "Creative template that still reads cleanly in ATS systems",
    ],
    data: {
      ...sampleCV,
      template: "creative",
      accent: "#7f1d1d",
      summary:
        "Marketing specialist with 4+ years growing local brands through social media, content and email. I turn small budgets into measurable engagement and sales — creatively, consistently, on deadline.",
      skills: ["Social Media", "Content Marketing", "SEO", "Google Analytics", "Canva", "Copywriting", "Meta Ads", "Email Marketing"],
      experience: [
        exp("m-exp-1", "Marketing Specialist", "CV Digital Agency", "2022", "", true, "Grew Instagram engagement by 80% in 6 months\nRan paid campaigns averaging 3× ROAS\nWeekly blog content lifted organic traffic 45%"),
        exp("m-exp-2", "Marketing Assistant", "Praia Shopping Centre", "2020", "2022", false, "Supported seasonal promotions and in‑store events\nBuilt the mailing list to 2,000+ subscribers"),
      ],
      projects: [
        { id: "m-proj-1", name: "Local Business Bootcamp", link: "", description: "Volunteer trainer helping 30+ small businesses with Instagram basics." },
      ],
    },
  },
  {
    slug: "teacher",
    heading: "Teacher CV Example",
    jobLabel: "School Teacher",
    description:
      "A teacher CV example for primary and secondary educators — highlighting classroom results, curriculum skills and parent communication, in a calm professional layout.",
    highlights: [
      "Classroom outcomes and exam improvements front and centre",
      "Certifications and languages schools ask for listed clearly",
      "Professional template that prints beautifully for applications",
    ],
    data: {
      ...sampleCV,
      fullName: "Maria Fernanda Lopes",
      title: "Primary School Teacher",
      email: "maria.lopes@email.com",
      phone: "+238 991 22 33",
      location: "Mindelo, Cabo Verde",
      website: "",
      template: "professional",
      accent: "#047857",
      summary:
        "Primary teacher with 6 years of experience helping children master reading, writing and mathematics. Known for patient, structured lessons and strong parent communication.",
      skills: ["Lesson Planning", "Classroom Management", "Early Literacy", "Assessment", "Parent Communication", "Inclusive Education"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)", "English (Fluent)", "French (Basic)"],
      experience: [
        exp("t-exp-1", "Primary Teacher (Grades 1–4)", "Escola Primária de Mindelo", "2021", "", true, "Raised Grade‑3 reading scores from 62% to 81% pass rate\nIntroduced daily phonics groups — lowest attainers caught up within a term\nWeekly parent updates via class notebook and meetings"),
        exp("t-exp-2", "Teaching Assistant", "Colégio Alfa", "2018", "2021", false, "Supported lessons for classes of 28 pupils\nRan small‑group maths intervention (proved very effective)"),
      ],
      education: [
        { id: "t-edu-1", school: "Universidade de Cabo Verde", degree: "Bachelor", field: "Basic Education", start: "2014", end: "2018", description: "Final thesis: early reading fluency in multilingual classrooms." },
      ],
      projects: [],
    },
  },
  {
    slug: "developer",
    heading: "Developer CV Example",
    jobLabel: "Frontend Developer",
    description:
      "A developer CV example for frontend and full‑stack roles — skills first, shipped projects with links, and the Modern sidebar layout tech recruiters expect.",
    highlights: [
      "Tech stack as scannable skills chips at the top",
      "Projects with live links recruiters can open",
      "Modern sidebar template popular with tech teams",
    ],
    data: {
      ...sampleCV,
      fullName: "João Carlos Mendes",
      title: "Frontend Developer",
      email: "joao.mendes@email.com",
      phone: "+238 991 44 55",
      location: "Praia, Cabo Verde (Remote)",
      website: "github.com/joaocmendes",
      template: "modern",
      accent: "#1d4ed8",
      summary:
        "Frontend developer with 3+ years building fast, accessible web apps with React and TypeScript. I care about performance budgets, clean components and shipping weekly.",
      skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "REST APIs", "Git", "Testing", "Accessibility"],
      languages: ["Portuguese (Native)", "English (Professional)"],
      experience: [
        exp("d-exp-1", "Frontend Developer", "Island Tech Labs", "2023", "", true, "Rebuilt checkout in Next.js — conversion up 18%, LCP down to 1.9s\nIntroduced shared component library used by 4 developers\nMentored 2 junior developers through code reviews"),
        exp("d-exp-2", "Web Developer (Freelance)", "Self‑employed", "2021", "2023", false, "Delivered 12 client sites (e‑commerce, bookings, portfolios)\nAverage Lighthouse score 95+ across projects"),
      ],
      education: [
        { id: "d-edu-1", school: "Universidade de Cabo Verde", degree: "Bachelor", field: "Computer Science", start: "2017", end: "2021", description: "Specialisation in web technologies." },
      ],
      projects: [
        { id: "d-proj-1", name: "QuickCV.cv", link: "quickcv.cv", description: "CV builder with live preview, generated PDFs and share links. Built with Next.js + Supabase." },
        { id: "d-proj-2", name: "Todo API", link: "github.com/joaocmendes/todo-api", description: "REST API with auth, rate limiting and OpenAPI docs." },
      ],
    },
  },
  {
    slug: "administrator",
    heading: "Administrator CV Example",
    jobLabel: "Administrative Assistant",
    description:
      "An administrator CV example emphasising organisation, accuracy and software skills — in the Compact template that fits a full work history on one ATS‑safe page.",
    highlights: [
      "Organisation, scheduling and accuracy front and centre",
      "Office software skills listed for ATS matching",
      "Compact layout fits years of experience on one page",
    ],
    data: {
      ...sampleCV,
      fullName: "Luísa Andrade",
      title: "Administrative Assistant",
      email: "luisa.andrade@email.com",
      phone: "+238 991 66 77",
      location: "Praia, Cabo Verde",
      website: "",
      template: "compact",
      accent: "#334155",
      summary:
        "Administrative assistant with 5 years keeping busy offices running smoothly — calendars, documents, suppliers and data. Accurate, discreet and famously hard to fluster.",
      skills: ["Microsoft Office", "Google Workspace", "Scheduling", "Data Entry", "Invoicing", "Records Management", "Customer Service"],
      languages: ["Portuguese (Native)", "English (Fluent)"],
      experience: [
        exp("a-exp-1", "Administrative Assistant", "Ministério das Finanças (Vendor)", "2022", "", true, "Manage calendars and meeting logistics for a 14‑person team\nProcess 300+ documents monthly with zero audit findings\nOwn supplier invoice tracking in spreadsheets"),
        exp("a-exp-2", "Receptionist", "Hotel Atlântico", "2019", "2022", false, "First point of contact for 100+ guests daily\nCash‑up and nightly audit support, always balanced"),
      ],
      education: [
        { id: "a-edu-1", school: "Escola Secundária Platô", degree: "Secondary", field: "Humanities", start: "2015", end: "2018", description: "Office administration coursework alongside final year." },
      ],
      projects: [],
    },
  },
  {
    slug: "designer",
    heading: "Designer CV Example",
    jobLabel: "Graphic Designer",
    description:
      "A designer CV example with a bold Creative header, portfolio links and tool skills (Figma, Adobe) presented the way design hiring managers actually read them.",
    highlights: [
      "Portfolio link right in the contact line",
      "Tools (Figma, Photoshop, Illustrator) as instant‑scan skills",
      "Bold Creative header that shows taste without hurting ATS reading",
    ],
    data: {
      ...sampleCV,
      fullName: "Kiara Fortes",
      title: "Graphic Designer",
      email: "kiara.fortes@email.com",
      phone: "+238 991 88 99",
      location: "Santa Catarina, Cabo Verde",
      website: "kiarafortes.design",
      template: "creative",
      accent: "#6d28d9",
      summary:
        "Graphic designer with 4 years crafting brand identities, packaging and social content for Cape Verdean and European clients. I design systems, not one‑offs.",
      skills: ["Figma", "Photoshop", "Illustrator", "Brand Identity", "Typography", "Social Media Design", "Print Design"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Conversational)"],
      experience: [
        exp("de-exp-1", "Graphic Designer", "Studio Crioulo", "2022", "", true, "Designed identity systems for 15+ brands (logo to packaging)\nSocial templates lifted client engagement 2×\nArt‑directed product shoots for e‑commerce launches"),
        exp("de-exp-2", "Junior Designer", "Agência Atlântico", "2020", "2022", false, "Produced daily social content in 3 languages\nPre‑press checks for large‑format print"),
      ],
      education: [
        { id: "de-edu-1", school: "Escola de Artes Visuais", degree: "Certificate", field: "Graphic Design", start: "2019", end: "2020", description: "Portfolio voted best in cohort." },
      ],
      projects: [
        { id: "de-proj-1", name: "Café Maré Rebrand", link: "kiarafortes.design/cafemare", description: "Full rebrand: identity, cups, signage and menu design." },
      ],
    },
  },
  {
    slug: "sales",
    heading: "Sales CV Example",
    jobLabel: "Sales Representative",
    description:
      "A sales CV example led by numbers — targets hit, revenue grown, clients won — in an Executive layout that suits B2B and account‑management roles.",
    highlights: [
      "Revenue and target numbers in every bullet",
      "Named client types and deal sizes recruiters can gauge",
      "Executive template for B2B credibility",
    ],
    data: {
      ...sampleCV,
      fullName: "Carlos Semedo",
      title: "Sales Representative",
      email: "carlos.semedo@email.com",
      phone: "+238 991 00 11",
      location: "Praia, Cabo Verde",
      website: "linkedin.com/in/carlossemedo",
      template: "executive",
      accent: "#b45309",
      summary:
        "B2B sales representative with 5 years selling services to hotels, retailers and offices across Santiago. Consistent over‑achiever: 112% of target on average over 3 years.",
      skills: ["B2B Sales", "Negotiation", "CRM (HubSpot)", "Account Management", "Quotations", "Product Training"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Basic)"],
      experience: [
        exp("s-exp-1", "Sales Representative", "Atlantic Supplies Lda", "2021", "", true, "112% of annual target 2023 and 2024\nOpened 40+ new hotel & retail accounts\nCut quote turnaround from 48h to same‑day"),
        exp("s-exp-2", "Sales Assistant", "Praia Shopping Centre", "2019", "2021", false, "Top seller in department two quarters running\nHelped launch loyalty programme (2,000 members in 6 months)"),
      ],
      education: [
        { id: "s-edu-1", school: "Instituto Universitário da Praia", degree: "Bachelor", field: "Business Management", start: "2015", end: "2019", description: "Thesis on retail sales techniques in island markets." },
      ],
      projects: [],
    },
  },
];

export function getJobExample(slug: string): JobExample | undefined {
  return JOB_EXAMPLES.find((e) => e.slug === slug);
}
