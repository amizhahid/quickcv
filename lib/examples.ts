import { sampleCV, type CVData } from "./cv.ts";
import { localizedExampleData, localizedExampleLabel } from "./example-translations.ts";
import { EXAMPLE_CARD_STRINGS, type UiLang } from "./i18n.ts";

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
  {
    slug: "nurse",
    heading: "Nurse CV Example",
    jobLabel: "Registered Nurse",
    description:
      "A nurse CV example for hospital and clinic roles — clinical skills, certifications and patient outcomes up front, in a calm professional layout.",
    highlights: [
      "Licences, certifications and clinical skills listed first",
      "Patient‑load and outcome numbers hiring managers look for",
      "Professional template that prints cleanly for HR files",
    ],
    data: {
      ...sampleCV,
      fullName: "Edna Monteiro",
      title: "Registered Nurse",
      email: "edna.monteiro@email.com",
      phone: "+238 991 33 44",
      location: "Praia, Cabo Verde",
      website: "",
      template: "professional",
      accent: "#047857",
      summary:
        "Registered nurse with 5 years in medical‑surgical and emergency care. Calm under pressure, meticulous with medication and records, and trusted by patients and families.",
      skills: ["Patient Care", "Medication Administration", "IV Therapy", "Triage", "Wound Care", "Patient Records", "BLS Certified"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)", "English (Conversational)"],
      experience: [
        exp("n-exp-1", "Registered Nurse — Medical/Surgical", "Hospital Dr. Agostinho Neto", "2022", "", true, "Care for 8–10 patients per shift, including post‑operative monitoring\nZero medication errors in 3 years (double‑check audits)\nPrecepted 4 new graduate nurses"),
        exp("n-exp-2", "Nurse — Emergency Department", "Hospital Dr. Agostinho Neto", "2020", "2022", false, "Triaged 30+ patients daily during peak periods\nSupported trauma and cardiac emergency protocols"),
      ],
      education: [
        { id: "n-edu-1", school: "Universidade de Cabo Verde", degree: "Bachelor", field: "Nursing", start: "2015", end: "2019", description: "Licensed by the Ordem dos Enfermeiros. BLS/ACLS certified." },
      ],
      projects: [],
    },
  },
  {
    slug: "accountant",
    heading: "Accountant CV Example",
    jobLabel: "Accountant",
    description:
      "An accountant CV example built on accuracy and software — reconciliations, VAT, payroll and audit support in the Compact ATS‑safe layout.",
    highlights: [
      "Reconciliation, VAT and payroll keywords for ATS matching",
      "Software stack (Excel, Primavera/Sage‑style tools) up front",
      "Compact one‑page layout suits long, precise histories",
    ],
    data: {
      ...sampleCV,
      fullName: "Pedro Tavares",
      title: "Accountant",
      email: "pedro.tavares@email.com",
      phone: "+238 991 55 66",
      location: "Praia, Cabo Verde",
      website: "",
      template: "compact",
      accent: "#1e3a5f",
      summary:
        "Accountant with 6 years in SMEs and audit support — monthly closings, VAT and payroll for 40+ companies. Accurate to the centavo, calm at deadlines.",
      skills: ["Financial Reporting", "VAT & Tax", "Payroll", "Reconciliations", "Excel (Advanced)", "Primavera", "Audit Support"],
      languages: ["Portuguese (Native)", "English (Professional)"],
      experience: [
        exp("ac-exp-1", "Accountant", "Contabilidade Atlântico Lda", "2021", "", true, "Monthly closing for 40+ SME clients, always on deadline\nVAT filings reconciled with zero penalties in 2024\nReduced closing time from 12 to 7 days with checklists"),
        exp("ac-exp-2", "Accounting Assistant", "Hotel Group — Finance Dept.", "2018", "2021", false, "Daily cash‑up and bank reconciliations (3 properties)\nAccounts payable: 200+ invoices monthly"),
      ],
      education: [
        { id: "ac-edu-1", school: "Universidade de Cabo Verde", degree: "Bachelor", field: "Accounting & Finance", start: "2014", end: "2018", description: "Member‑track training in national GAAP (SNCR)." },
      ],
      projects: [],
    },
  },
  {
    slug: "engineer",
    heading: "Engineer CV Example",
    jobLabel: "Civil Engineer",
    description:
      "An engineer CV example for construction and infrastructure roles — projects, sites and certifications quantified, in the Modern layout engineers recognise.",
    highlights: [
      "Project sizes, budgets and deadlines in every bullet",
      "Licences and site certifications easy to find",
      "Modern sidebar keeps skills scannable for recruiters",
    ],
    data: {
      ...sampleCV,
      fullName: "Miguel Duarte",
      title: "Civil Engineer",
      email: "miguel.duarte@email.com",
      phone: "+238 991 77 88",
      location: "Praia, Cabo Verde",
      website: "linkedin.com/in/miguelduarte",
      template: "modern",
      accent: "#1d4ed8",
      summary:
        "Civil engineer with 7 years delivering roads, water networks and buildings across Santiago and Sal. I manage sites, budgets and contractors — safely and on schedule.",
      skills: ["Project Management", "AutoCAD", "Site Supervision", "Budgeting", "Water Networks", "Health & Safety", "Tendering"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Basic)"],
      experience: [
        exp("e-exp-1", "Civil Engineer — Site Manager", "Construtora Atlântico", "2021", "", true, "Delivered €2.4M road rehabilitation, 6 weeks early\nCoordinated 45‑person site team, zero lost‑time accidents\nCut material waste 12% via revised ordering"),
        exp("e-exp-2", "Design Engineer", "Engenharia Municipal", "2017", "2021", false, "Designed drainage for 3 municipal zones (8 km network)\nAutoCAD shop drawings for 20+ structures"),
      ],
      education: [
        { id: "e-edu-1", school: "Instituto Superior de Engenharia de Lisboa", degree: "Master", field: "Civil Engineering", start: "2012", end: "2017", description: "Specialisation in hydraulics. Ordem dos Engenheiros member." },
      ],
      projects: [],
    },
  },
  {
    slug: "customer-service",
    heading: "Customer Service CV Example",
    jobLabel: "Customer Service Representative",
    description:
      "A customer service CV example focused on satisfaction scores, first‑contact resolution and languages — in the friendly Professional template.",
    highlights: [
      "CSAT, response‑time and resolution numbers up front",
      "Languages and channels (phone, chat, email) made explicit",
      "Warm Professional layout that suits service brands",
    ],
    data: {
      ...sampleCV,
      fullName: "Sandra Lopes",
      title: "Customer Service Representative",
      email: "sandra.lopes@email.com",
      phone: "+238 991 99 00",
      location: "Sal, Cabo Verde (Remote)",
      website: "",
      template: "professional",
      accent: "#0f766e",
      summary:
        "Customer service representative with 4 years in travel and telecom support. 96% CSAT, calm on difficult calls, fluent in PT/EN/FR — customers ask for me by name.",
      skills: ["Customer Support", "Complaint Handling", "Live Chat", "CRM Systems", "Active Listening", "De‑escalation"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Fluent)", "German (Basic)"],
      experience: [
        exp("cs-exp-1", "Customer Service Representative", "Tour Operator — Remote", "2022", "", true, "96% CSAT across 3,000+ contacts (phone/chat/email)\n88% first‑contact resolution\nTrained 6 new agents on de‑escalation scripts"),
        exp("cs-exp-2", "Support Agent", "Telecom Retail", "2020", "2022", false, "Handled billing queries: 60+ per day, <2% escalations\nPromoted from shop floor to phone support in 8 months"),
      ],
      education: [
        { id: "cs-edu-1", school: "Escola Secundária do Sal", degree: "Secondary", field: "Humanities", start: "2016", end: "2019", description: "Customer‑service excellence award, final year." },
      ],
      projects: [],
    },
  },
  {
    slug: "student",
    heading: "Student CV Example (First Job)",
    jobLabel: "Student / First Job",
    description:
      "A student CV example with no work history yet — education, projects, volunteering and skills presented so a first employer can say yes with confidence.",
    highlights: [
      "Projects and volunteering instead of missing experience",
      "Skills and languages employers hire students for",
      "Minimal template that looks polished with little history",
    ],
    data: {
      ...sampleCV,
      fullName: "Aline Barros",
      title: "Business Student — Seeking Internship",
      email: "aline.barros@email.com",
      phone: "+238 991 11 22",
      location: "Praia, Cabo Verde",
      website: "linkedin.com/in/alinebarros",
      template: "minimal",
      accent: "#6d28d9",
      summary:
        "Business student (Year 3) looking for a first internship. Organised, quick with Excel and social media, and already tested through volunteering and group projects.",
      skills: ["Microsoft Excel", "Social Media", "Research", "Teamwork", "Canva", "Event Support", "Data Entry"],
      languages: ["Portuguese (Native)", "English (Fluent)"],
      experience: [
        exp("st-exp-1", "Volunteer — Events Team", "Câmara Municipal da Praia", "2023", "2024", false, "Helped run 5 community events (200+ attendees)\nRegistration desk and participant lists in Excel"),
        exp("st-exp-2", "Group Project Lead — Marketing", "Universidade de Cabo Verde", "2024", "", true, "Led 5‑person team; delivered campaign plan graded 18/20\nSplit research, budget and presentation roles"),
      ],
      education: [
        { id: "st-edu-1", school: "Universidade de Cabo Verde", degree: "Bachelor (in progress)", field: "Business Administration", start: "2022", end: "2026", description: "GPA 15/20. Marketing and entrepreneurship focus." },
      ],
      projects: [
        { id: "st-proj-1", name: "Student Market Day", link: "", description: "Organised a student‑run market stall event; recruited 12 vendors." },
      ],
    },
  },
  {
    slug: "receptionist",
    heading: "Receptionist CV Example",
    jobLabel: "Receptionist",
    description:
      "A receptionist CV example highlighting first impressions, switchboard and booking systems, and languages — in a tidy Minimal layout hotels love.",
    highlights: [
      "Front‑desk systems (PMS, switchboard, bookings) named",
      "Grooming‑appropriate, concise one‑page presentation",
      "Languages front and centre for guest‑facing roles",
    ],
    data: {
      ...sampleCV,
      fullName: "Jessica Fortes",
      title: "Receptionist",
      email: "jessica.fortes@email.com",
      phone: "+238 991 44 33",
      location: "Santa Maria, Sal",
      website: "",
      template: "minimal",
      accent: "#334155",
      summary:
        "Receptionist with 3 years in hotels and clinics — the calm first voice of the business. Fast check‑ins, accurate bookings, guests who remember my name.",
      skills: ["Front Desk", "PMS / Booking Systems", "Switchboard", "Check‑in/out", "Cash Handling", "Guest Relations"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Conversational)", "German (Basic)"],
      experience: [
        exp("r-exp-1", "Receptionist", "Hotel Residencial Atlântico", "2022", "", true, "First contact for 80+ guests daily across PT/EN/FR\nCheck‑in errors under 1% (audit counts)\nNight audit support and cash balancing"),
        exp("r-exp-2", "Clinic Receptionist", "Clínica Santa Maria", "2021", "2022", false, "Scheduled 40+ appointments daily, reminder calls cut no‑shows 30%"),
      ],
      education: [
        { id: "r-edu-1", school: "Escola Profissional do Sal", degree: "Professional Course", field: "Tourism & Hospitality", start: "2019", end: "2021", description: "Front‑office operations specialisation." },
      ],
      projects: [],
    },
  },
  {
    slug: "manager",
    heading: "Manager CV Example",
    jobLabel: "Operations Manager",
    description:
      "A manager CV example for operations and team leads — budgets owned, teams grown and processes improved, in the Executive template.",
    highlights: [
      "Budget size, team size and savings quantified",
      "Leadership scope clear in the first two lines",
      "Executive layout for credibility with directors",
    ],
    data: {
      ...sampleCV,
      fullName: "António Delgado",
      title: "Operations Manager",
      email: "antonio.delgado@email.com",
      phone: "+238 991 66 55",
      location: "Praia, Cabo Verde",
      website: "linkedin.com/in/antoniodelgado",
      template: "executive",
      accent: "#7f1d1d",
      summary:
        "Operations manager with 8 years running logistics and service teams (up to 35 people, €1.2M budgets). I find the bottleneck, fix the process, and bring the numbers with me.",
      skills: ["Team Leadership", "Budget Management", "Process Improvement", "KPI Reporting", "Suppliers & Procurement", "Change Management"],
      languages: ["Portuguese (Native)", "English (Professional)"],
      experience: [
        exp("mg-exp-1", "Operations Manager", "Logística Atlântico Lda", "2021", "", true, "Manage 32 staff and €1.2M annual operating budget\nCut delivery costs 14% by renegotiating carrier contracts\nLaunched weekly KPI dashboard for directors"),
        exp("mg-exp-2", "Team Supervisor", "Distribuidora Santiago", "2017", "2021", false, "Supervised 12‑person picking/packing team\nAbsenteeism halved via fairer rostering"),
      ],
      education: [
        { id: "mg-edu-1", school: "Universidade de Cabo Verde", degree: "Master", field: "Business Administration (MBA)", start: "2016", end: "2018", description: "Operations and supply‑chain modules with distinction." },
      ],
      projects: [],
    },
  },
  {
    slug: "driver",
    heading: "Driver CV Example",
    jobLabel: "Professional Driver",
    description:
      "A driver CV example with licence categories, clean record and route experience — compact, ATS‑friendly, and ready for transport employers.",
    highlights: [
      "Licence categories and clean driving record up front",
      "Routes, vehicles and years of experience quantified",
      "Compact one‑pager for agency and fleet applications",
    ],
    data: {
      ...sampleCV,
      fullName: "Manuel Cardoso",
      title: "Professional Driver (Licence B/C)",
      email: "manuel.cardoso@email.com",
      phone: "+238 991 22 11",
      location: "Assomada, Santiago",
      website: "",
      template: "compact",
      accent: "#166534",
      summary:
        "Professional driver with 9 years — vans, minibuses and light trucks across Santiago and inter‑island ferries. Clean record, careful with cargo, available for shifts.",
      skills: ["Defensive Driving", "Route Planning", "Vehicle Checks", "Cargo Handling", "GPS Navigation", "Basic Mechanics"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)"],
      experience: [
        exp("dr-exp-1", "Driver / Courier", "Transporte Rápido CV", "2020", "", true, "120+ deliveries daily across Praia–Assomada corridor\nZero accidents or cargo claims in 4 years\nVehicle daily checks: tyres, fluids, lights"),
        exp("dr-exp-2", "Minibus Driver", "Transporte Interurbano", "2015", "2020", false, "Scheduled passenger routes, 40+ passengers/day\nFares reconciliation and cash handling"),
      ],
      education: [
        { id: "dr-edu-1", school: "Escola de Condução Atlântico", degree: "Licence B + C", field: "Professional Driving", start: "2014", end: "2015", description: "Clean licence, no points or infractions to date." },
      ],
      projects: [],
    },
  },
  {
    slug: "chef",
    heading: "Chef CV Example",
    jobLabel: "Chef / Cook",
    description:
      "A chef CV example for hotel and restaurant kitchens — covers served, cuisine specialities and hygiene certifications, in a warm Professional layout.",
    highlights: [
      "Covers per service and kitchen size quantified",
      "HACCP/food‑safety certification front and centre",
      "Cuisine specialities matched to the venue’s menu",
    ],
    data: {
      ...sampleCV,
      fullName: "Dinis Pereira",
      title: "Chef de Partie",
      email: "dinis.pereira@email.com",
      phone: "+238 991 77 66",
      location: "Santa Maria, Sal",
      website: "",
      template: "professional",
      accent: "#be123c",
      summary:
        "Chef de partie with 6 years in resort kitchens — 200‑cover services, fresh fish and Cape Verdean classics alongside international menus. HACCP certified, calm at peak.",
      skills: ["Cape Verdean Cuisine", "Seafood", "Grill & à la Carte", "HACCP / Food Safety", "Stock Control", "Menu Costing", "Team Training"],
      languages: ["Portuguese (Native)", "English (Fluent)", "French (Basic)"],
      experience: [
        exp("ch-exp-1", "Chef de Partie", "Hotel Maré Azul", "2022", "", true, "Run grill section for 200‑cover dinner services nightly\nCut food waste 18% with daily specials from surplus stock\nTrained 3 junior commis to independent section standard"),
        exp("ch-exp-2", "Cook", "Restaurante Sabor Crioulo", "2019", "2022", false, "Prep and à la minute cooking for 120‑cover lunches\nOwn HACCP logs and supplier deliveries"),
      ],
      education: [
        { id: "ch-edu-1", school: "Escola Profissional de Hotelaria do Sal", degree: "Professional Course", field: "Culinary Arts", start: "2017", end: "2019", description: "HACCP certification; best practical grade in cohort." },
      ],
      projects: [],
    },
  },
  {
    slug: "electrician",
    heading: "Electrician CV Example",
    jobLabel: "Electrician",
    description:
      "An electrician CV example with certifications, voltage experience and safety record — compact layout that fits licences and sites employers screen for.",
    highlights: [
      "Certifications and voltage levels listed up front",
      "Installations completed and fault‑response times quantified",
      "Compact ATS layout for agency and contractor applications",
    ],
    data: {
      ...sampleCV,
      fullName: "Nuno Cardoso",
      title: "Electrician (Licensed)",
      email: "nuno.cardoso@email.com",
      phone: "+238 991 55 44",
      location: "Praia, Cabo Verde",
      website: "",
      template: "compact",
      accent: "#1d4ed8",
      summary:
        "Licensed electrician with 7 years — domestic, commercial and hotel installations up to 400V. Clean safety record, fast fault‑finding, tidy paperwork.",
      skills: ["Residential Wiring", "Commercial Installations", "Fault Diagnosis", "Panel Boards", "Solar PV Basics", "Safety Regulations", "Reading Schematics"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)"],
      experience: [
        exp("el-exp-1", "Electrician", "Electra Serviços", "2020", "", true, "Installations for 60+ homes and 8 commercial sites yearly\nAverage fault response under 4 hours\nZero safety incidents in 4 years"),
        exp("el-exp-2", "Electrician Assistant", "Construtora Atlântico", "2017", "2020", false, "First‑fix and second‑fix on a 120‑unit housing project\nCable pulling and containment for hotel wings"),
      ],
      education: [
        { id: "el-edu-1", school: "Centro de Formação Profissional da Praia", degree: "Professional Certificate", field: "Electrical Installation", start: "2015", end: "2017", description: "Licensed installer; low‑voltage certification." },
      ],
      projects: [],
    },
  },
  {
    slug: "cashier",
    heading: "Cashier CV Example",
    jobLabel: "Cashier",
    description:
      "A cashier CV example led by accuracy — till reconciliation, queue speed and loss prevention — in a clean Professional layout retail managers trust.",
    highlights: [
      "Till accuracy and cash‑up record quantified",
      "POS systems and payment types named for ATS",
      "Professional template suited to retail chains",
    ],
    data: {
      ...sampleCV,
      fullName: "Beatriz Mendes",
      title: "Cashier",
      email: "beatriz.mendes@email.com",
      phone: "+238 991 88 77",
      location: "Praia, Cabo Verde",
      website: "",
      template: "professional",
      accent: "#0f766e",
      summary:
        "Cashier with 3 years in busy supermarkets and fuel stations. Balances to the centavo, keeps queues moving, and spots refund fraud before it clears.",
      skills: ["POS Systems", "Cash Handling", "Card Payments", "Reconciliation", "Loss Prevention", "Customer Service"],
      languages: ["Portuguese (Native)", "English (Conversational)"],
      experience: [
        exp("ca-exp-1", "Cashier", "Supermercado Atlântico", "2022", "", true, "1,000+ transactions weekly, till variances under 0.1%\nTrained 5 new cashiers on POS and cash‑up\nPromoted to lead cashier on weekend shifts"),
        exp("ca-exp-2", "Shop Assistant", "Praia Shopping Centre", "2021", "2022", false, "Assisted at till during peaks; restocking and facing"),
      ],
      education: [
        { id: "ca-edu-1", school: "Escola Secundária Platô", degree: "Secondary", field: "Humanities", start: "2018", end: "2021", description: "Maths distinction; cash‑handling coursework." },
      ],
      projects: [],
    },
  },
  {
    slug: "security-guard",
    heading: "Security Guard CV Example",
    jobLabel: "Security Guard",
    description:
      "A security guard CV example with licence, incident record and post experience — concise Professional layout for agencies and venues.",
    highlights: [
      "Licence and clean‑record statements up front",
      "Posts, hours and incidents handled quantified",
      "Professional layout that reads trustworthy to HR",
    ],
    data: {
      ...sampleCV,
      fullName: "Hélder Rocha",
      title: "Security Guard",
      email: "helder.rocha@email.com",
      phone: "+238 991 33 22",
      location: "Praia, Cabo Verde",
      website: "",
      template: "professional",
      accent: "#334155",
      summary:
        "Security guard with 5 years — hotels, events and industrial sites, days and nights. Licensed, calm in incidents, immaculate incident logs.",
      skills: ["Access Control", "Patrols & CCTV", "Incident Reporting", "Crowd Safety", "First Aid Basics", "Conflict Resolution"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)", "English (Basic)"],
      experience: [
        exp("sg-exp-1", "Security Guard", "SecureCV Lda", "2021", "", true, "Night post at logistics depot: 40‑vehicle movements nightly\nAll incidents logged and handed over in writing\nZero shrinkage attributed to post in 3 years"),
        exp("sg-exp-2", "Event Security", "Festival Atlântico (Seasonal)", "2019", "2021", false, "Crowd control for audiences up to 3,000\nBag checks and entry lanes at peak ingress"),
      ],
      education: [
        { id: "sg-edu-1", school: "Centro de Formação Segurança", degree: "Professional Certificate", field: "Private Security", start: "2019", end: "2020", description: "Licensed guard; first‑aid certified." },
      ],
      projects: [],
    },
  },
  {
    slug: "hairdresser",
    heading: "Hairdresser CV Example",
    jobLabel: "Hairdresser / Barber",
    description:
      "A hairdresser CV example with clients per day, services and chair experience — Creative layout that shows style while staying readable for salon owners.",
    highlights: [
      "Clients/day and rebooking rate quantified",
      "Services (cuts, colour, braids, barbering) listed plainly",
      "Creative header that fits a style‑led profession",
    ],
    data: {
      ...sampleCV,
      fullName: "Micaela Semedo",
      title: "Hairdresser",
      email: "micaela.semedo@email.com",
      phone: "+238 991 66 44",
      location: "Mindelo, São Vicente",
      website: "instagram.com/micaela.hair.cv",
      template: "creative",
      accent: "#86198f",
      summary:
        "Hairdresser with 5 years — cuts, colour, braids and barbering in busy Mindelo salons. 70% rebooking rate, clients who book a month ahead.",
      skills: ["Haircuts (Women & Men)", "Colour & Balayage", "Braiding", "Barbering", "Client Consultation", "Retail Sales"],
      languages: ["Portuguese (Native)", "Cape Verdean Creole (Native)", "English (Basic)"],
      experience: [
        exp("hd-exp-1", "Hairdresser", "Salão Beleza Crioula", "2021", "", true, "14–18 clients daily; 70% rebook before leaving\nColour specialist: balayage, treatments, extensions\nRetail sales up 25% after product training"),
        exp("hd-exp-2", "Junior Hairdresser", "Studio Look", "2019", "2021", false, "Assisted senior stylists; shampoo, blow‑dry, treatments\nWalk‑in Saturdays solo (waiting list formed)"),
      ],
      education: [
        { id: "hd-edu-1", school: "Escola de Beleza de Mindelo", degree: "Professional Certificate", field: "Hairdressing", start: "2018", end: "2019", description: "Top practical marks; colour theory distinction." },
      ],
      projects: [],
    },
  },
  {
    slug: "project-manager",
    heading: "Project Manager CV Example",
    jobLabel: "Project Manager",
    description:
      "A project manager CV example led by budgets, deadlines and team sizes delivered — Executive layout for programme and operations roles.",
    highlights: [
      "Budget, scope and on‑time delivery quantified per project",
      "Methodologies (Agile/Waterfall) named for HR screening",
      "Executive layout suited to steering‑committee readers",
    ],
    data: {
      ...sampleCV,
      fullName: "Renato Tavares",
      title: "Project Manager",
      email: "renato.tavares@email.com",
      phone: "+238 991 44 88",
      location: "Praia, Cabo Verde (Hybrid)",
      website: "linkedin.com/in/renatotavares",
      template: "executive",
      accent: "#1e3a5f",
      summary:
        "Project manager with 8 years delivering IT and operations projects (€200k–€1.5M). 90% on‑time record across 25+ launches, fluent with both boardrooms and backlogs.",
      skills: ["Agile / Scrum", "Budgets & Forecasting", "Stakeholder Management", "Risk Management", "Jira / MS Project", "Vendor Selection"],
      languages: ["Portuguese (Native)", "English (Professional)", "French (Basic)"],
      experience: [
        exp("pm-exp-1", "Senior Project Manager", "Telecom CV (Vendor)", "2021", "", true, "Delivered billing‑system migration (€900k) 2 weeks early\nLed 18‑person cross‑functional team across 3 vendors\nSteering‑committee reporting monthly to C‑level"),
        exp("pm-exp-2", "Project Coordinator", "Agência Digital Atlântico", "2017", "2021", false, "Coordinated 30+ client launches (web, app, campaigns)\nCut change‑request delays by introducing weekly planning"),
      ],
      education: [
        { id: "pm-edu-1", school: "Universidade de Cabo Verde", degree: "Master", field: "Project Management", start: "2015", end: "2017", description: "PMP‑aligned curriculum; capstone scored 19/20." },
      ],
      projects: [
        { id: "pm-proj-1", name: "Island Rollout Programme", link: "", description: "Coordinated rollout across 5 islands; trained 200+ local users." },
      ],
    },
  },
  {
    slug: "data-entry",
    heading: "Data Entry Operator CV Example",
    jobLabel: "Data Entry Operator",
    description: "A data entry CV example showing speed, accuracy and software skills for office and freelance roles in Bangladesh and beyond.",
    highlights: [
      "Accuracy and typing speed shown with numbers",
      "Excel/Google Sheets and data tools highlighted",
      "Clean ATS-friendly layout recruiters scan fast",
    ],
    data: {
      ...sampleCV,
      template: "compact",
      accent: "#0f766e",
      summary: "Detail-oriented data entry operator with 3+ years entering, cleaning and verifying records in Excel and Google Sheets. Known for 99.8% accuracy, fast typing (55 WPM) and meeting daily targets without errors.",
      skills: ["MS Excel", "Google Sheets", "Typing (55 WPM)", "Data Cleaning", "CRM Entry", "Bangla/English Typing", "Attention to Detail", "Scanning & Filing"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("deo-exp-1", "Data Entry Operator", "Rahman Trading Ltd, Dhaka", "2022", "", true, "Entered 500+ invoices weekly into Excel with 99.8% accuracy\\nCleaned and deduplicated a 20,000-row customer database\\nPrepared daily reports for the accounts team"),
        exp("deo-exp-2", "Junior Data Entry Clerk", "City Office Services", "2020", "2022", false, "Typed and verified 200+ forms per day in Bangla and English\\nScanned and filed documents, reducing retrieval time by 30%"),
      ],
      education: [
        {"id": "deo-edu-1", "school": "Dhaka City College", "degree": "HSC", "field": "Business Studies", "start": "2018", "end": "2020", "description": "GPA 4.50/5.00. Computer applications course."},
      ],
      projects: [],
    },
  },
  {
    slug: "ngo-officer",
    heading: "NGO Field Officer CV Example",
    jobLabel: "NGO Field Officer",
    description: "An NGO CV example for field and program roles, highlighting community work, reporting and donor-funded project experience.",
    highlights: [
      "Field impact and beneficiary numbers quantified",
      "Reporting and donor compliance skills visible",
      "Professional format trusted by NGOs",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#166534",
      summary: "NGO field officer with 4+ years implementing community development and health projects in rural Bangladesh. Experienced in beneficiary mobilization, field reporting and working with donor compliance requirements.",
      skills: ["Community Mobilization", "Field Reporting", "Monitoring & Evaluation", "MS Office", "Data Collection (Kobo)", "Stakeholder Coordination", "Training Facilitation"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("ngo-exp-1", "Field Officer", "BRAC, Khulna", "2022", "", true, "Mobilized 1,200+ beneficiaries across 15 villages for a health program\\nCollected field data via KoboToolbox and submitted weekly donor reports\\nFacilitated 40+ community awareness sessions on sanitation"),
        exp("ngo-exp-2", "Project Assistant", "Local NGO Network", "2019", "2022", false, "Supported a livelihoods project reaching 500 households\\nMaintained beneficiary records and assisted M&E officer with surveys"),
      ],
      education: [
        {"id": "ngo-edu-1", "school": "Khulna University", "degree": "Bachelor", "field": "Sociology", "start": "2015", "end": "2019", "description": "Field research on rural health access."},
      ],
      projects: [],
    },
  },
  {
    slug: "pharma-sales",
    heading: "Pharmaceutical Sales Rep CV Example",
    jobLabel: "Pharmaceutical Sales Representative",
    description: "A pharma sales CV example showing doctor coverage, sales growth and product knowledge for pharmaceutical companies.",
    highlights: [
      "Sales growth and doctor-call targets quantified",
      "Territory and product knowledge clear",
      "Clean professional layout for pharma HR",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#1d4ed8",
      summary: "Pharmaceutical sales representative with 5+ years promoting prescription medicines to doctors and hospitals in Dhaka. Consistent 115% target achievement with strong relationships across 120+ physicians.",
      skills: ["Doctor Detailing", "Territory Management", "Sales Target Achievement", "Product Knowledge", "MS Excel", "CRM Reporting", "Negotiation"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("pharma-exp-1", "Medical Promotion Officer", "Square Pharmaceuticals Ltd", "2021", "", true, "Achieved 118% of annual sales target in 2024 across Dhaka North territory\\nCovered 120+ doctors and 40 pharmacies with regular detailing visits\\nLaunched 2 new products, gaining 15% market share in assigned area"),
        exp("pharma-exp-2", "Sales Representative", "Healthcare Pharma", "2018", "2021", false, "Grew territory sales by 22% year-on-year\\nOrganized 10+ CME programs with key opinion leaders"),
      ],
      education: [
        {"id": "pharma-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "Pharmacy", "start": "2014", "end": "2018", "description": "Major in pharmaceutical marketing."},
      ],
      projects: [],
    },
  },
  {
    slug: "waiter",
    heading: "Waiter CV Example",
    jobLabel: "Waiter / Service Staff",
    description: "A waiter CV example for restaurants and hotels, highlighting customer service, order accuracy and busy-shift experience.",
    highlights: [
      "Guest service and table volume quantified",
      "Food safety and POS skills included",
      "Simple one-page format for quick hiring",
    ],
    data: {
      ...sampleCV,
      template: "minimal",
      accent: "#92400e",
      summary: "Friendly waiter with 4 years serving guests in busy restaurants and hotel dining in Dhaka. Known for accurate orders, calm service during rush hours and a 95% positive guest feedback score.",
      skills: ["Customer Service", "Order Taking (POS)", "Food Safety & Hygiene", "Table Service", "Cash Handling", "Teamwork", "Menu Knowledge"],
      languages: ["Bangla (Native)", "English (Conversational)"],
      experience: [
        exp("waiter-exp-1", "Senior Waiter", "Hotel Sarina, Dhaka", "2022", "", true, "Served 80+ guests per shift with 95% positive feedback ratings\\nHandled POS orders and cash/card payments accurately\\nTrained 4 new waiters on menu and service standards"),
        exp("waiter-exp-2", "Waiter", "Food Garden Restaurant", "2019", "2022", false, "Took orders and served tables of up to 20 guests during peak hours\\nMaintained hygiene standards and assisted with banquet setups"),
      ],
      education: [
        {"id": "waiter-edu-1", "school": "Dhaka College", "degree": "HSC", "field": "Humanities", "start": "2017", "end": "2019", "description": "Hospitality basics training."},
      ],
      projects: [],
    },
  },
  {
    slug: "call-center",
    heading: "Call Center Agent CV Example",
    jobLabel: "Call Center Agent",
    description: "A call center CV example focused on call handling, customer satisfaction and issue resolution for BPO and telecom roles.",
    highlights: [
      "Call volume and CSAT scores quantified",
      "CRM and conflict-handling skills clear",
      "Professional layout for BPO recruiters",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#7c3aed",
      summary: "Call center agent with 3+ years handling inbound and outbound calls for telecom and e-commerce clients. Maintained 94% CSAT and resolved 85% of issues on first contact in Bangla and English.",
      skills: ["Inbound/Outbound Calls", "Customer Support", "CRM (Zendesk)", "Issue Resolution", "CSAT Focus", "Bangla & English Support", "Data Entry"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("cc-exp-1", "Customer Service Executive", "Grameenphone (BPO Partner)", "2023", "", true, "Handled 80+ inbound calls daily with 94% CSAT score\\nResolved 85% of billing and service issues on first contact\\nLogged cases accurately in CRM and escalated complex issues"),
        exp("cc-exp-2", "Call Center Agent", "Daraz Bangladesh (Vendor)", "2021", "2023", false, "Managed order and return queries for e-commerce customers\\nMet daily call and quality targets for 18 consecutive months"),
      ],
      education: [
        {"id": "cc-edu-1", "school": "National University", "degree": "Bachelor", "field": "English", "start": "2017", "end": "2021", "description": "Communication and customer service coursework."},
      ],
      projects: [],
    },
  },
  {
    slug: "hr-officer",
    heading: "HR Officer CV Example",
    jobLabel: "HR Officer",
    description: "An HR CV example showing recruitment, payroll support and employee relations for corporate and factory HR roles.",
    highlights: [
      "Hiring numbers and HR processes quantified",
      "Recruitment and payroll skills highlighted",
      "Executive-friendly professional layout",
    ],
    data: {
      ...sampleCV,
      template: "executive",
      accent: "#334e68",
      summary: "HR officer with 5 years managing recruitment, attendance and employee relations for a 300+ staff manufacturing company. Reduced time-to-hire by 30% and maintained accurate payroll and compliance records.",
      skills: ["Recruitment & Selection", "Payroll Support", "Attendance Management", "Employee Relations", "HRIS", "Labor Law Basics", "MS Excel"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("hr-exp-1", "HR Officer", "Akij Group, Dhaka", "2022", "", true, "Managed end-to-end recruitment for 120+ hires per year\\nProcessed monthly attendance and payroll inputs for 300+ employees\\nHandled employee grievances and reduced turnover by 15%"),
        exp("hr-exp-2", "HR Assistant", "Pran-RFL Group", "2019", "2022", false, "Screened CVs and scheduled interviews for factory and office roles\\nMaintained personnel files and supported compliance audits"),
      ],
      education: [
        {"id": "hr-edu-1", "school": "Jahangirnagar University", "degree": "BBA", "field": "Human Resource Management", "start": "2015", "end": "2019", "description": "HRM major; internship at a local NGO."},
      ],
      projects: [],
    },
  },
  {
    slug: "admin-officer",
    heading: "Admin Officer CV Example",
    jobLabel: "Admin Officer",
    description: "An admin officer CV example for office administration roles, showing coordination, records and vendor management skills.",
    highlights: [
      "Office operations and cost savings quantified",
      "Vendor and document control skills clear",
      "Compact ATS-safe format",
    ],
    data: {
      ...sampleCV,
      template: "compact",
      accent: "#475569",
      summary: "Admin officer with 6 years running office operations, procurement and records for corporate teams in Dhaka. Reliable at vendor management, scheduling and keeping documentation audit-ready.",
      skills: ["Office Administration", "Procurement", "Vendor Management", "Record Keeping", "Scheduling", "MS Office", "Inventory Control"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("admin-exp-1", "Admin Officer", "Bashundhara Group", "2021", "", true, "Coordinated office operations for a 50-person head office\\nManaged vendor contracts and cut supply costs by 12%\\nMaintained document control system with zero audit findings"),
        exp("admin-exp-2", "Administrative Assistant", "Navana Limited", "2018", "2021", false, "Handled meeting logistics, travel bookings and correspondence\\nManaged stationery inventory and purchase requests"),
      ],
      education: [
        {"id": "admin-edu-1", "school": "National University", "degree": "Bachelor", "field": "Management", "start": "2014", "end": "2018", "description": "Office management coursework."},
      ],
      projects: [],
    },
  },
  {
    slug: "pharmacist",
    heading: "Pharmacist CV Example",
    jobLabel: "Pharmacist",
    description: "A pharmacist CV example for retail and hospital pharmacy roles, highlighting dispensing, counseling and inventory control.",
    highlights: [
      "Dispensing volume and accuracy highlighted",
      "Patient counseling and drug knowledge clear",
      "Professional format for hospital/retail pharmacy",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#0f766e",
      summary: "Licensed pharmacist (A-grade) with 4 years in retail and hospital pharmacy. Experienced in accurate dispensing, patient counseling and inventory management with zero dispensing errors.",
      skills: ["Prescription Dispensing", "Patient Counseling", "Inventory Management", "Drug Interaction Checks", "Hospital Pharmacy", "MS Excel", "Customer Service"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("pharm-exp-1", "Pharmacist", "Lazz Pharma, Dhaka", "2022", "", true, "Dispensed 150+ prescriptions daily with zero dispensing errors\\nCounseled patients on dosage, side effects and storage\\nManaged stock and reduced expiry waste by 20%"),
        exp("pharm-exp-2", "Hospital Pharmacist (Intern)", "Dhaka Medical College Hospital", "2020", "2022", false, "Supported ward dispensing and IV preparation under supervision\\nMaintained narcotics register and inventory records"),
      ],
      education: [
        {"id": "pharm-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "Pharmacy (B.Pharm)", "start": "2016", "end": "2020", "description": "A-grade registered pharmacist (Bangladesh Pharmacy Council)."},
      ],
      projects: [],
    },
  },
  {
    slug: "lab-technician",
    heading: "Lab Technician CV Example",
    jobLabel: "Laboratory Technician",
    description: "A lab technician CV example for diagnostic and industrial labs, showing sample handling, testing and safety compliance.",
    highlights: [
      "Sample volumes and test accuracy shown",
      "Lab equipment and safety skills listed",
      "Clean format for hospitals and labs",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#0369a1",
      summary: "Laboratory technician with 4+ years performing diagnostic tests and sample handling in a busy pathology lab. Accurate, safety-focused and experienced with hematology and biochemistry analyzers.",
      skills: ["Sample Collection", "Hematology & Biochemistry", "Lab Safety", "Microscopy", "Analyzer Operation", "Record Keeping", "Quality Control"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("lab-exp-1", "Medical Laboratory Technician", "Popular Diagnostic Centre", "2022", "", true, "Processed 100+ blood and urine samples daily with accurate reporting\\nOperated hematology and biochemistry analyzers and ran QC checks\\nMaintained lab safety and infection-control standards"),
        exp("lab-exp-2", "Lab Assistant", "Community Clinic Lab", "2019", "2022", false, "Collected samples and prepared slides for microscopy\\nRecorded results and maintained reagent inventory"),
      ],
      education: [
        {"id": "lab-edu-1", "school": "Dhaka Institute of Health Technology", "degree": "Diploma", "field": "Medical Laboratory Technology", "start": "2016", "end": "2019", "description": "Clinical lab practicum completed."},
      ],
      projects: [],
    },
  },
  {
    slug: "digital-marketer",
    heading: "Digital Marketer CV Example",
    jobLabel: "Digital Marketer",
    description: "A digital marketing CV example showing campaign results, SEO and paid ads skills for agencies and in-house roles.",
    highlights: [
      "ROAS, traffic and lead numbers quantified",
      "SEO/ads/tools keywords recruiters search for",
      "Modern layout for marketing roles",
    ],
    data: {
      ...sampleCV,
      template: "creative",
      accent: "#b45309",
      summary: "Digital marketer with 4 years driving leads and sales through SEO, Meta ads and content. Managed monthly ad budgets up to BDT 5 lakh and delivered an average 4.2x ROAS for e-commerce and service brands.",
      skills: ["Meta Ads", "Google Ads", "SEO", "Google Analytics", "Content Marketing", "Facebook Pixel", "Copywriting", "Canva"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("dm-exp-1", "Digital Marketing Executive", "ShopUp, Dhaka", "2022", "", true, "Managed Meta/Google ad spend of BDT 5 lakh/month at 4.2x ROAS\\nGrew organic traffic by 60% in 6 months through SEO content\\nBuilt weekly performance reports in Google Analytics"),
        exp("dm-exp-2", "Junior Digital Marketer", "Creative IT Agency", "2020", "2022", false, "Ran Facebook ad campaigns for 10+ local business clients\\nCreated social content calendars and grew pages by 25k followers"),
      ],
      education: [
        {"id": "dm-edu-1", "school": "North South University", "degree": "Bachelor", "field": "Marketing", "start": "2016", "end": "2020", "description": "Digital marketing certification (Google)."},
      ],
      projects: [],
    },
  },
  {
    slug: "content-writer",
    heading: "Content Writer CV Example",
    jobLabel: "Content Writer",
    description: "A content writer CV example showing published work, SEO writing and clear communication for media and marketing teams.",
    highlights: [
      "Writing samples and output volume shown",
      "SEO/content tools and niches clear",
      "Minimal layout that keeps focus on words",
    ],
    data: {
      ...sampleCV,
      template: "minimal",
      accent: "#7c3aed",
      summary: "Content writer with 3+ years producing SEO blogs, web copy and social content for tech and lifestyle brands. Published 300+ articles and grew client blog traffic by up to 70%.",
      skills: ["SEO Writing", "Blog & Article Writing", "Copywriting", "WordPress", "Keyword Research", "Editing", "Grammarly", "Content Strategy"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("cw-exp-1", "Content Writer", "Bdjobs.com (Content Team)", "2022", "", true, "Wrote 20+ SEO articles per month on career and HR topics\\nIncreased blog organic traffic by 70% in 8 months\\nEdited and proofread content for clarity and brand tone"),
        exp("cw-exp-2", "Freelance Writer", "Upwork / Local Clients", "2020", "2022", false, "Delivered 150+ web copy and blog projects with 5-star ratings\\nResearched keywords and wrote product descriptions for e-commerce"),
      ],
      education: [
        {"id": "cw-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "English Literature", "start": "2016", "end": "2020", "description": "Editor, university magazine."},
      ],
      projects: [],
    },
  },
  {
    slug: "mechanical-engineer",
    heading: "Mechanical Engineer CV Example",
    jobLabel: "Mechanical Engineer",
    description: "A mechanical engineer CV example for factory and project roles, highlighting maintenance, design and safety achievements.",
    highlights: [
      "Project and uptime numbers quantified",
      "CAD/maintenance tools listed",
      "Professional engineering layout",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#1e3a5f",
      summary: "Mechanical engineer with 6 years in factory maintenance and production equipment. Improved line uptime to 96% and led installation of new machinery worth BDT 2 crore on schedule.",
      skills: ["Preventive Maintenance", "AutoCAD/SolidWorks", "Production Machinery", "Root Cause Analysis", "HSE", "Project Installation", "Spare Parts Planning"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("me-exp-1", "Mechanical Engineer", "Walton Hi-Tech Industries", "2021", "", true, "Maintained production lines achieving 96% equipment uptime\\nLed installation and commissioning of machinery worth BDT 2 crore\\nReduced breakdown incidents by 25% through preventive maintenance"),
        exp("me-exp-2", "Junior Mechanical Engineer", "Beximco Engineering", "2018", "2021", false, "Assisted in HVAC and piping installation for factory projects\\nPrepared maintenance logs and spare-parts requisitions"),
      ],
      education: [
        {"id": "me-edu-1", "school": "BUET", "degree": "BSc", "field": "Mechanical Engineering", "start": "2014", "end": "2018", "description": "Thesis on industrial maintenance optimization."},
      ],
      projects: [],
    },
  },
  {
    slug: "garment-merchandiser",
    heading: "Garment Merchandiser CV Example",
    jobLabel: "Garment Merchandiser",
    description: "A garment merchandiser CV example for RMG buying and production roles, showing order handling, T&A and buyer communication.",
    highlights: [
      "Order value and buyer accounts quantified",
      "T&A, costing and sampling skills visible",
      "Professional format for RMG industry",
    ],
    data: {
      ...sampleCV,
      template: "executive",
      accent: "#9a3412",
      summary: "Garment merchandiser with 5 years managing knitwear orders for European buyers. Handled FOB orders up to $500k, controlled T&A and reduced shipment delays through proactive follow-up.",
      skills: ["Order Management", "T&A Planning", "Costing & Consumption", "Buyer Communication", "Sampling", "Production Follow-up", "MS Excel"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("gm-exp-1", "Senior Merchandiser", "Ha-Meem Group", "2022", "", true, "Managed knitwear orders worth $500k/season for EU buyers\\nControlled time-and-action plans, achieving 98% on-time shipment\\nNegotiated fabric and trim costs saving 5% per order"),
        exp("gm-exp-2", "Assistant Merchandiser", "DBL Group", "2019", "2022", false, "Prepared costing sheets and consumption for woven products\\nCoordinated sampling and lab dips with buyers and factory"),
      ],
      education: [
        {"id": "gm-edu-1", "school": "BGMEA University of Fashion & Technology", "degree": "Bachelor", "field": "Apparel Merchandising", "start": "2015", "end": "2019", "description": "Internship at a knit composite factory."},
      ],
      projects: [],
    },
  },
  {
    slug: "quality-inspector",
    heading: "Quality Inspector CV Example",
    jobLabel: "Quality Inspector (QC)",
    description: "A QC inspector CV example for factory and production roles, showing defect control, AQL and inspection reporting.",
    highlights: [
      "Defect reduction and inspection counts quantified",
      "AQL/QA tools and standards listed",
      "Clean format for factory HR",
    ],
    data: {
      ...sampleCV,
      template: "compact",
      accent: "#166534",
      summary: "Quality inspector with 4 years in garment and manufacturing QC. Skilled in inline/final inspection, AQL checks and defect reporting that reduced rejection rates by 18%.",
      skills: ["Inline & Final Inspection", "AQL Standards", "Defect Reporting", "Measurement Check", "Quality Control", "MS Excel", "5S"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("qc-exp-1", "Quality Inspector", "Square Fashions Ltd", "2022", "", true, "Performed inline and final AQL inspections on 5,000+ pcs/day\\nReduced defect rejection rate by 18% through root-cause feedback\\nPrepared daily QC reports for production and management"),
        exp("qc-exp-2", "QC Assistant", "Youngone Corporation", "2020", "2022", false, "Checked measurements and workmanship against buyer specs\\nLogged defects and supported corrective action follow-up"),
      ],
      education: [
        {"id": "qc-edu-1", "school": "Govt. Textile Institute", "degree": "Diploma", "field": "Textile Technology", "start": "2016", "end": "2020", "description": "Quality control coursework."},
      ],
      projects: [],
    },
  },
  {
    slug: "store-keeper",
    heading: "Store Keeper CV Example",
    jobLabel: "Store Keeper",
    description: "A store keeper CV example for warehouse and factory store roles, showing inventory control, receiving and record keeping.",
    highlights: [
      "Stock accuracy and inventory counts shown",
      "ERP/Excel and receiving skills clear",
      "Simple compact format for factory roles",
    ],
    data: {
      ...sampleCV,
      template: "compact",
      accent: "#475569",
      summary: "Store keeper with 5 years managing raw materials and finished goods inventory for a manufacturing plant. Maintained 99% stock accuracy and improved receiving/dispatch documentation.",
      skills: ["Inventory Management", "Stock Control", "GRN & Dispatch", "ERP/Excel", "Material Receiving", "Record Keeping", "FIFO/FEFO"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("sk-exp-1", "Store Keeper", "Meghna Group of Industries", "2021", "", true, "Managed inventory of 2,000+ SKUs with 99% stock accuracy\\nHandled GRN, issue slips and dispatch records daily\\nReduced stock variance by implementing monthly cycle counts"),
        exp("sk-exp-2", "Assistant Store Keeper", "Apex Footwear Ltd", "2018", "2021", false, "Received and verified incoming materials against purchase orders\\nOrganized store layout for faster picking and FIFO compliance"),
      ],
      education: [
        {"id": "sk-edu-1", "school": "National University", "degree": "Bachelor", "field": "Management", "start": "2014", "end": "2018", "description": "Supply basics coursework."},
      ],
      projects: [],
    },
  },
  {
    slug: "delivery-rider",
    heading: "Delivery Rider CV Example",
    jobLabel: "Delivery Rider",
    description: "A delivery rider CV example for courier and food delivery roles, showing safe riding, on-time delivery and customer handling.",
    highlights: [
      "Delivery volume and on-time rate quantified",
      "Route knowledge and safety highlighted",
      "Simple one-page format",
    ],
    data: {
      ...sampleCV,
      template: "minimal",
      accent: "#b91c1c",
      summary: "Reliable delivery rider with 3+ years completing food and parcel deliveries across Dhaka. Clean driving record, 98% on-time delivery rate and strong knowledge of local routes.",
      skills: ["Safe Riding", "Route Planning", "On-time Delivery", "Customer Handling", "Cash Collection", "Mobile Apps (Pathao/Foodpanda)", "Basic Bike Maintenance"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("dr-exp-1", "Delivery Rider", "Foodpanda Bangladesh", "2022", "", true, "Completed 40+ deliveries per day with 98% on-time rate\\nHandled cash and digital payments accurately\\nMaintained 4.8/5 customer rating over 12 months"),
        exp("dr-exp-2", "Courier Rider", "Pathao Courier", "2020", "2022", false, "Delivered parcels across Dhaka city following optimized routes\\nVerified recipient IDs and obtained proof of delivery"),
      ],
      education: [
        {"id": "dr-edu-1", "school": "Tejgaon College", "degree": "HSC", "field": "Humanities", "start": "2018", "end": "2020", "description": "Valid motorcycle driving license."},
      ],
      projects: [],
    },
  },
  {
    slug: "tutor",
    heading: "Private Tutor CV Example",
    jobLabel: "Private Tutor / Teacher",
    description: "A tutor CV example for home and coaching-center teaching, showing subjects, student results and teaching style.",
    highlights: [
      "Student results and subject range shown",
      "Lesson planning and communication skills clear",
      "Friendly professional format",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#0f766e",
      summary: "Private tutor with 4 years teaching SSC/HSC students in Math and English. Helped 30+ students improve grades by one to two letter grades through structured lessons and regular tests.",
      skills: ["Lesson Planning", "Math & English Teaching", "Student Assessment", "Communication with Parents", "Online Teaching (Zoom)", "Exam Preparation"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("tutor-exp-1", "Private Tutor", "Self-employed, Dhaka", "2021", "", true, "Taught Math and English to 15+ SSC/HSC students weekly\\nImproved average student grades by 1-2 letter grades within 6 months\\nPrepared mock tests and progress reports for parents"),
        exp("tutor-exp-2", "Assistant Teacher", "Coaching Center, Mirpur", "2019", "2021", false, "Conducted classes for groups of 25+ students\\nChecked scripts and provided feedback on weak areas"),
      ],
      education: [
        {"id": "tutor-edu-1", "school": "National University", "degree": "Bachelor", "field": "Mathematics", "start": "2015", "end": "2019", "description": "Tutoring since university years."},
      ],
      projects: [],
    },
  },
  {
    slug: "madrasa-teacher",
    heading: "Madrasa Teacher CV Example",
    jobLabel: "Madrasa / Imam Teacher",
    description: "A madrasa teacher CV example highlighting Islamic studies teaching, Hifz supervision and community leadership.",
    highlights: [
      "Teaching and student outcomes shown",
      "Islamic qualifications clearly listed",
      "Respectful professional format",
    ],
    data: {
      ...sampleCV,
      template: "bd-classic",
      accent: "#166534",
      summary: "Madrasa teacher with 6 years teaching Quran, Hadith and Fiqh to students aged 8-18. Experienced in Hifz supervision and organizing Islamic programs with strong community trust.",
      skills: ["Quran & Tajweed Teaching", "Hifz Supervision", "Hadith & Fiqh", "Classroom Management", "Student Counseling", "Community Programs", "Arabic"],
      languages: ["Bangla (Native)", "Arabic (Proficient)", "English (Basic)"],
      experience: [
        exp("mt-exp-1", "Madrasa Teacher", "Al-Amin Madrasa, Cumilla", "2021", "", true, "Taught Quran, Tajweed and Fiqh to 60+ students across 3 classes\\nSupervised 12 Hifz students with structured memorization plans\\nOrganized annual Islamic competition and parent meetings"),
        exp("mt-exp-2", "Assistant Teacher", "Jamia Islamia, Chattogram", "2018", "2021", false, "Assisted senior teachers in Hadith and Arabic grammar classes\\nPrepared lesson plans and evaluated student progress"),
      ],
      education: [
        {"id": "mt-edu-1", "school": "Islamic University, Kushtia", "degree": "Kamil (MA Equivalent)", "field": "Hadith Studies", "start": "2014", "end": "2018", "description": "Dawrah-e-Hadith completed."},
      ],
      projects: [],
    },
  },
  {
    slug: "agricultural-officer",
    heading: "Agricultural Officer CV Example",
    jobLabel: "Agricultural Officer",
    description: "An agriculture CV example for extension and field officer roles, showing farmer support, crop yield and training work.",
    highlights: [
      "Farmer reach and yield improvements quantified",
      "Extension and reporting skills clear",
      "Professional public-sector friendly format",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#166534",
      summary: "Agricultural officer with 5 years supporting smallholder farmers in rice and vegetable production. Trained 800+ farmers on modern practices and contributed to 15% average yield improvement.",
      skills: ["Farmer Training", "Crop Management", "Field Demonstration", "Data Collection", "Report Writing", "Pest Management", "MS Office"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("ag-exp-1", "Agriculture Extension Officer", "DAE (Project-based), Rangpur", "2022", "", true, "Trained 800+ farmers on improved rice and vegetable cultivation\\nSet up 20 field demonstrations increasing yield by 15%\\nCollected field data and submitted monthly progress reports"),
        exp("ag-exp-2", "Field Officer", "Local Agri NGO", "2019", "2022", false, "Supported input distribution and farmer group formation\\nConducted household surveys and monitored crop performance"),
      ],
      education: [
        {"id": "ag-edu-1", "school": "Bangladesh Agricultural University", "degree": "BSc", "field": "Agriculture", "start": "2015", "end": "2019", "description": "Major in agronomy."},
      ],
      projects: [],
    },
  },
  {
    slug: "fisheries-officer",
    heading: "Fisheries Officer CV Example",
    jobLabel: "Fisheries Officer",
    description: "A fisheries CV example for aquaculture and extension roles, showing pond management, farmer training and production gains.",
    highlights: [
      "Production and farmer-support numbers shown",
      "Aquaculture technical skills listed",
      "Professional format for govt/NGO roles",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#0369a1",
      summary: "Fisheries officer with 4 years supporting fish farmers in pond aquaculture and hatchery management. Improved average pond yield by 20% through training and on-site technical support.",
      skills: ["Pond Aquaculture", "Hatchery Management", "Farmer Training", "Water Quality Testing", "Feed Management", "Field Reporting", "MS Office"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("fish-exp-1", "Fisheries Extension Officer", "WorldFish (Project), Jashore", "2022", "", true, "Provided technical support to 300+ fish farmers on pond management\\nImproved average pond yield by 20% through training sessions\\nMonitored water quality and feeding practices on-site"),
        exp("fish-exp-2", "Hatchery Assistant", "Local Hatchery", "2020", "2022", false, "Assisted in fry production and brood stock management\\nMaintained hatchery records and water quality logs"),
      ],
      education: [
        {"id": "fish-edu-1", "school": "Bangladesh Agricultural University", "degree": "BSc", "field": "Fisheries", "start": "2016", "end": "2020", "description": "Aquaculture major."},
      ],
      projects: [],
    },
  },
  {
    slug: "midwife",
    heading: "Midwife CV Example",
    jobLabel: "Midwife",
    description: "A midwife CV example for hospital and community roles, highlighting maternal care, deliveries and patient counseling.",
    highlights: [
      "Delivery and ANC visit numbers shown",
      "Maternal health certifications clear",
      "Professional clinical format",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#be123c",
      summary: "Registered midwife with 5 years providing antenatal, delivery and postnatal care in hospital and community settings. Supported 500+ safe deliveries and counseled mothers on newborn care.",
      skills: ["Antenatal Care (ANC)", "Safe Delivery", "Postnatal Care", "Newborn Care", "Patient Counseling", "Emergency Obstetric Care", "Record Keeping"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("mw-exp-1", "Midwife", "Upazila Health Complex, Tangail", "2022", "", true, "Assisted 200+ normal deliveries with zero maternal mortality cases\\nProvided ANC checkups to 40+ mothers per week\\nCounseled mothers on breastfeeding and newborn care"),
        exp("mw-exp-2", "Community Midwife", "BRAC Health Program", "2019", "2022", false, "Conducted home visits and referred high-risk pregnancies\\nMaintained maternal health registers and reports"),
      ],
      education: [
        {"id": "mw-edu-1", "school": "Nursing & Midwifery College, Dhaka", "degree": "Diploma", "field": "Midwifery", "start": "2016", "end": "2019", "description": "Registered with Bangladesh Nursing and Midwifery Council."},
      ],
      projects: [],
    },
  },
  {
    slug: "physiotherapist",
    heading: "Physiotherapist CV Example",
    jobLabel: "Physiotherapist",
    description: "A physiotherapist CV example for clinic and hospital roles, showing treatment plans, patient recovery and therapy skills.",
    highlights: [
      "Patient caseload and recovery outcomes shown",
      "Therapy techniques and certifications listed",
      "Clean clinical layout",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#0f766e",
      summary: "Physiotherapist with 4 years treating musculoskeletal and post-stroke patients in clinic and hospital settings. Created personalized rehab plans that improved patient mobility scores by 35% on average.",
      skills: ["Manual Therapy", "Exercise Therapy", "Post-stroke Rehab", "Musculoskeletal Assessment", "Electrotherapy", "Patient Education", "Documentation"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("pt-exp-1", "Physiotherapist", "CRP (Centre for the Rehabilitation of the Paralysed)", "2022", "", true, "Treated 20+ patients daily with musculoskeletal and neuro conditions\\nDesigned rehab plans improving mobility scores by 35% on average\\nEducated patients and families on home exercise programs"),
        exp("pt-exp-2", "Intern Physiotherapist", "Dhaka Medical College Hospital", "2020", "2022", false, "Assisted in post-operative and stroke rehabilitation sessions\\nMaintained treatment notes and progress records"),
      ],
      education: [
        {"id": "pt-edu-1", "school": "Bangladesh Health Professions Institute", "degree": "BSc", "field": "Physiotherapy", "start": "2016", "end": "2020", "description": "Clinical placements in neuro and ortho."},
      ],
      projects: [],
    },
  },
  {
    slug: "bank-cashier",
    heading: "Bank Cashier CV Example",
    jobLabel: "Bank Cashier / Teller",
    description: "A bank cashier CV example for bank teller roles, showing cash handling, customer service and compliance accuracy.",
    highlights: [
      "Cash handling volume and zero-error record shown",
      "Banking software and KYC skills clear",
      "Formal professional format for banks",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#1e3a5f",
      summary: "Bank cashier with 4 years handling cash transactions, customer service and KYC compliance at a private commercial bank. Processed 100+ daily transactions with zero cash discrepancies.",
      skills: ["Cash Handling", "Customer Service", "KYC/AML Basics", "Teller Operations", "Core Banking Software", "Remittance", "Attention to Detail"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("bc-exp-1", "Bank Cashier (Teller)", "Dutch-Bangla Bank Ltd", "2022", "", true, "Processed 100+ cash deposits/withdrawals daily with zero discrepancies\\nVerified KYC documents and supported AML compliance checks\\nHandled remittance disbursement and customer queries professionally"),
        exp("bc-exp-2", "Junior Officer (Cash)", "Mutual Trust Bank", "2020", "2022", false, "Balanced cash drawer daily and prepared end-of-day reports\\nAssisted customers with account opening forms and documentation"),
      ],
      education: [
        {"id": "bc-edu-1", "school": "University of Chittagong", "degree": "BBA", "field": "Finance", "start": "2016", "end": "2020", "description": "Banking and finance major."},
      ],
      projects: [],
    },
  },
  {
    slug: "it-support",
    heading: "IT Support Officer CV Example",
    jobLabel: "IT Support Officer",
    description: "An IT support CV example for helpdesk and desktop support roles, showing troubleshooting, ticket resolution and uptime.",
    highlights: [
      "Ticket volume and resolution time quantified",
      "Hardware/network/software skills listed",
      "Modern technical layout",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#1d4ed8",
      summary: "IT support officer with 4 years providing desktop, network and helpdesk support for 200+ users. Resolved 95% of tickets within SLA and maintained 99% workstation uptime.",
      skills: ["Desktop Support", "Networking (LAN/Wi-Fi)", "Windows & Office 365", "Troubleshooting", "Ticketing Systems", "Printer & Hardware", "Active Directory"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("it-exp-1", "IT Support Officer", "BRAC IT Services", "2022", "", true, "Provided helpdesk support for 200+ users, resolving 95% tickets within SLA\\nInstalled and configured Windows, Office 365 and printers\\nMaintained network uptime and documented common fixes"),
        exp("it-exp-2", "Junior IT Support", "Local ISP/Office", "2020", "2022", false, "Troubleshot hardware, software and connectivity issues\\nSet up new user accounts and email configurations"),
      ],
      education: [
        {"id": "it-edu-1", "school": "Daffodil International University", "degree": "BSc", "field": "Computer Science", "start": "2016", "end": "2020", "description": "Networking and support coursework."},
      ],
      projects: [],
    },
  },
  {
    slug: "plumber",
    heading: "Plumber CV Example",
    jobLabel: "Plumber",
    description: "A plumber CV example for construction and maintenance roles, showing installation, repair and safety skills.",
    highlights: [
      "Jobs completed and response time quantified",
      "Pipe-fitting and safety skills clear",
      "Simple practical format",
    ],
    data: {
      ...sampleCV,
      template: "bd-classic",
      accent: "#0f766e",
      summary: "Skilled plumber with 7 years installing and repairing water supply, drainage and sanitary systems in residential and commercial buildings. Known for fast fault diagnosis and neat workmanship.",
      skills: ["Pipe Installation", "Leak Repair", "Drainage Systems", "Sanitary Fitting", "Blueprint Reading", "Safety Compliance", "Cost Estimation"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("pl-exp-1", "Plumber", "Building Maintenance Services, Dhaka", "2021", "", true, "Installed and repaired plumbing for 50+ residential units per year\\nResponded to emergency leaks within 2 hours on average\\nRead blueprints and coordinated with electricians on site"),
        exp("pl-exp-2", "Assistant Plumber", "Rahman Construction", "2018", "2021", false, "Assisted in pipe fitting and sanitary installation for new buildings\\nMaintained tools and followed site safety procedures"),
      ],
      education: [
        {"id": "pl-edu-1", "school": "BTEB Technical Training Center", "degree": "Trade Certificate", "field": "Plumbing & Pipe Fitting", "start": "2016", "end": "2018", "description": "Vocational certification."},
      ],
      projects: [],
    },
  },
  {
    slug: "social-worker",
    heading: "Social Worker CV Example",
    jobLabel: "Social Worker",
    description: "A social worker CV example for NGO and community roles, showing case management, counseling and program delivery.",
    highlights: [
      "Cases handled and community impact quantified",
      "Counseling and reporting skills shown",
      "Professional NGO-ready format",
    ],
    data: {
      ...sampleCV,
      template: "professional",
      accent: "#7c3aed",
      summary: "Social worker with 5 years supporting vulnerable children and families through case management, counseling and community programs. Managed 80+ active cases and linked clients to health and legal services.",
      skills: ["Case Management", "Counseling", "Community Outreach", "Child Protection", "Report Writing", "Referral Coordination", "MS Office"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("sw-exp-1", "Social Worker", "Save the Children (Project)", "2022", "", true, "Managed 80+ child protection cases with documented follow-ups\\nProvided counseling and referred families to health/legal services\\nFacilitated community awareness sessions on child rights"),
        exp("sw-exp-2", "Field Social Worker", "Local NGO", "2019", "2022", false, "Conducted household visits and vulnerability assessments\\nMaintained case files and prepared donor reports"),
      ],
      education: [
        {"id": "sw-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "Social Work", "start": "2015", "end": "2019", "description": "Field practicum in child protection."},
      ],
      projects: [],
    },
  },
  {
    slug: "hotel-housekeeping",
    heading: "Housekeeping Staff CV Example",
    jobLabel: "Hotel Housekeeping Staff",
    description: "A housekeeping CV example for hotel and facility roles, showing room standards, speed and guest satisfaction.",
    highlights: [
      "Rooms cleaned per shift and inspection scores shown",
      "Hygiene and safety skills listed",
      "Simple clean format",
    ],
    data: {
      ...sampleCV,
      template: "minimal",
      accent: "#475569",
      summary: "Hotel housekeeping staff with 4 years maintaining guest rooms and public areas in 4-star hotels. Consistently passed room inspections with 98% score and praised for speed and attention to detail.",
      skills: ["Room Cleaning", "Housekeeping Standards", "Laundry Handling", "Guest Service", "Hygiene & Safety", "Time Management", "Inventory of Supplies"],
      languages: ["Bangla (Native)", "English (Basic)"],
      experience: [
        exp("hk-exp-1", "Housekeeping Attendant", "Pan Pacific Sonargaon, Dhaka", "2022", "", true, "Cleaned and prepared 16+ guest rooms per shift to 4-star standards\\nAchieved 98% room inspection score over 12 months\\nResponded to guest requests promptly and professionally"),
        exp("hk-exp-2", "Housekeeping Assistant", "Hotel Sea Crown, Cox's Bazar", "2020", "2022", false, "Maintained cleanliness of rooms and public areas\\nManaged linen and amenity supplies"),
      ],
      education: [
        {"id": "hk-edu-1", "school": "Cox's Bazar Govt. College", "degree": "SSC", "field": "General", "start": "2016", "end": "2018", "description": "Hospitality housekeeping training."},
      ],
      projects: [],
    },
  },
  {
    slug: "travel-agent",
    heading: "Travel Agent CV Example",
    jobLabel: "Travel Agent / Ticketing Officer",
    description: "A travel agent CV example for ticketing and visa support roles, showing bookings, GDS tools and customer service.",
    highlights: [
      "Booking volume and customer satisfaction shown",
      "GDS/visa/ticketing skills listed",
      "Professional format for travel agencies",
    ],
    data: {
      ...sampleCV,
      template: "modern",
      accent: "#0369a1",
      summary: "Travel agent with 4 years handling air ticketing, hotel bookings and visa support for corporate and leisure clients. Managed 200+ monthly bookings with high customer satisfaction and accurate fare quoting.",
      skills: ["Air Ticketing", "GDS (Sabre/Amadeus)", "Visa Processing Support", "Hotel Booking", "Customer Service", "Fare Quoting", "MS Office"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("ta-exp-1", "Ticketing Officer", "ShareTrip, Dhaka", "2022", "", true, "Issued 200+ air tickets monthly using GDS with accurate fare construction\\nHandled visa documentation support and hotel reservations\\nResolved reissue/refund requests within same day"),
        exp("ta-exp-2", "Travel Executive", "Local Travel Agency", "2020", "2022", false, "Managed corporate travel bookings and itineraries\\nMaintained client records and payment follow-ups"),
      ],
      education: [
        {"id": "ta-edu-1", "school": "National University", "degree": "Bachelor", "field": "Tourism & Hospitality Management", "start": "2016", "end": "2020", "description": "IATA foundation course."},
      ],
      projects: [],
    },
  },
  {
    slug: "journalist",
    heading: "Journalist CV Example",
    jobLabel: "Journalist / Reporter",
    description: "A journalist CV example for newsroom and digital media roles, showing beats, published stories and reporting skills.",
    highlights: [
      "Published stories and beats highlighted",
      "Research and multimedia skills listed",
      "Clean editorial layout",
    ],
    data: {
      ...sampleCV,
      template: "minimal",
      accent: "#1e3a5f",
      summary: "Journalist with 4 years reporting on local government, education and community issues for print and online media. Published 400+ stories and known for accurate, fast-breaking reporting.",
      skills: ["News Reporting", "Interviewing", "Fact-checking", "SEO for News", "Copy Editing", "Social Media", "Photography Basics"],
      languages: ["Bangla (Native)", "English (Fluent)"],
      experience: [
        exp("jr-exp-1", "Staff Reporter", "Prothom Alo (Online)", "2022", "", true, "Reported 200+ stories on education and local government beats\\nBroke 10+ exclusive stories picked up by national outlets\\nWrote SEO headlines and used CMS for fast publishing"),
        exp("jr-exp-2", "Junior Reporter", "The Daily Star", "2020", "2022", false, "Covered community events and produced daily news copy\\nFact-checked sources and assisted senior editors"),
      ],
      education: [
        {"id": "jr-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "Mass Communication & Journalism", "start": "2016", "end": "2020", "description": "Campus reporter and editor."},
      ],
      projects: [],
    },
  },
  {
    slug: "garments-worker",
    heading: "Garments Worker CV Example",
    jobLabel: "Garment Machine Operator",
    description: "A garment worker CV example for sewing operator and factory floor roles, showing production targets and quality.",
    highlights: [
      "Production output and efficiency quantified",
      "Machine and quality skills listed",
      "Simple clear format for factory hiring",
    ],
    data: {
      ...sampleCV,
      template: "compact",
      accent: "#475569",
      summary: "Garment sewing operator with 5 years in knit and woven production lines. Consistently met 100% hourly production targets while maintaining quality standards and low defect rates.",
      skills: ["Sewing Machine Operation", "Overlock/Flatlock", "Production Target Achievement", "Quality Awareness", "5S & Workplace Safety", "Teamwork"],
      languages: ["Bangla (Native)"],
      experience: [
        exp("gw-exp-1", "Sewing Machine Operator", "Epyllion Group", "2021", "", true, "Operated overlock machine achieving 100% hourly production target\\nMaintained defect rate below 2% through careful workmanship\\nFollowed 5S and factory safety rules consistently"),
        exp("gw-exp-2", "Helper/Operator", "Small Garments Factory", "2019", "2021", false, "Assisted in sewing line operations and thread trimming\\nLearned flatlock and single-needle machine operation"),
      ],
      education: [
        {"id": "gw-edu-1", "school": "Local High School", "degree": "SSC", "field": "General", "start": "2016", "end": "2018", "description": "Vocational sewing training."},
      ],
      projects: [],
    },
  },
  {
    slug: "librarian",
    heading: "Librarian CV Example",
    jobLabel: "Librarian",
    description: "A librarian CV example for school and university library roles, showing cataloging, digital resources and student support.",
    highlights: [
      "Collection size and service improvements shown",
      "Cataloging and library systems listed",
      "Clean academic format",
    ],
    data: {
      ...sampleCV,
      template: "bd-classic",
      accent: "#334e68",
      summary: "Librarian with 5 years managing school and college library services. Organized 10,000+ books with cataloging system, introduced digital lending records and increased student library use by 40%.",
      skills: ["Cataloging (DDC)", "Library Management", "Digital Records", "Student Support", "Book Acquisition", "Inventory Management", "MS Office"],
      languages: ["Bangla (Native)", "English (Professional)"],
      experience: [
        exp("lib-exp-1", "Librarian", "Dhaka College Library", "2022", "", true, "Managed collection of 10,000+ books and journals\\nIntroduced digital lending register, reducing loss by 25%\\nRan reading programs increasing student visits by 40%"),
        exp("lib-exp-2", "Assistant Librarian", "School Library", "2019", "2022", false, "Cataloged new books and assisted students with research\\nMaintained quiet study environment and circulation desk"),
      ],
      education: [
        {"id": "lib-edu-1", "school": "University of Dhaka", "degree": "Bachelor", "field": "Information Science & Library Management", "start": "2015", "end": "2019", "description": "Library automation project."},
      ],
      projects: [],
    },
  },
  {
    slug: "welder",
    heading: "Welder CV Example",
    jobLabel: "Welder",
    description: "A welder CV example for fabrication and construction roles, showing welding types, safety and project work.",
    highlights: [
      "Welding certifications and project work shown",
      "Safety and blueprint reading skills listed",
      "Practical format for trades hiring",
    ],
    data: {
      ...sampleCV,
      template: "bd-classic",
      accent: "#92400e",
      summary: "Certified welder with 6 years in structural and pipe welding for construction and factory fabrication. Skilled in MIG, TIG and arc welding with a strong safety record.",
      skills: ["MIG/TIG/Arc Welding", "Pipe & Structural Welding", "Blueprint Reading", "Fabrication", "Grinding & Cutting", "Safety Compliance", "Measurement"],
      languages: ["Bangla (Native)"],
      experience: [
        exp("wel-exp-1", "Welder", "Steel Fabrication Workshop, Chattogram", "2021", "", true, "Performed MIG and arc welding on structural steel for 20+ projects\\nRead fabrication drawings and completed jobs within deadlines\\nMaintained zero workplace accident record"),
        exp("wel-exp-2", "Assistant Welder", "Shipyard Contractor", "2018", "2021", false, "Assisted in pipe welding and metal cutting tasks\\nPrepared materials and maintained welding equipment"),
      ],
      education: [
        {"id": "wel-edu-1", "school": "BTEB Technical Training Center", "degree": "Trade Certificate", "field": "Welding & Fabrication", "start": "2016", "end": "2018", "description": "6G pipe welding certification."},
      ],
      projects: [],
    },
  },
  {
    slug: "govt-officer-bd",
    heading: "Government Officer CV Example (Bangla)",
    jobLabel: "সরকারি কর্মকর্তা",
    description: "বাংলা সরকারি চাকরির CV-এর নমুনা — ব্যক্তিগত তথ্য, শিক্ষার ছক ও ঘোষণাপত্রসহ বিডি সরকারি ফরম্যাটে। নিজের তথ্য দিয়ে বদলে নিন।",
    highlights: ["বিডি সরকারি ফরম্যাট ও শিক্ষার ছক", "বাংলা সারসংক্ষেপ ও দক্ষতা", "সার্কুলার অনুযায়ী বদলানো সহজ"],
    data: {
      ...sampleCV,
      fullName: "মো. রাহিম উদ্দিন",
      title: "সহকারী অফিসার",
      email: "example@email.com",
      phone: "+880 1XXX-XXXXXX",
      location: "Dhaka, Bangladesh",
      website: "",
      template: "bd-govt",
      accent: "#14532d",
      language: "bn",
      summary: "সরকারি দপ্তরে ৪ বছরের অভিজ্ঞতাসম্পন্ন কর্মকর্তা। নথি ব্যবস্থাপনা, বাংলা-ইংরেজি খসড়া ও জনসেবায় দক্ষ; নির্ভুল রেকর্ড ও সময়মতো প্রতিবেদন তৈরিতে অভ্যস্ত।",
      skills: ["নথি ব্যবস্থাপনা", "MS Office", "বাংলা ও ইংরেজি খসড়া", "প্রতিবেদন লেখা", "জনসেবা", "রেকর্ড সংরক্ষণ"],
      languages: ["বাংলা (মাতৃভাষা)", "ইংরেজি (সাবলীল)"],
      experience: [
        exp("govt-officer-bd-exp-1", "সহকারী অফিসার", "জেলা প্রশাসকের কার্যালয়", "2021", "", true, "সরকারি নথি ও রেজিস্টার নির্ভুলভাবে সংরক্ষণ করেছি\nবাংলা ও ইংরেজিতে পত্র ও মাসিক প্রতিবেদন তৈরি করেছি"),
        exp("govt-officer-bd-exp-2", "অফিস সহকারী", "উপজেলা নির্বাহী অফিসারের কার্যালয়", "2019", "2021", false, "আবেদনকারীদের তথ্য দিয়ে সহায়তা করেছি\nডাটা এন্ট্রি ও যাচাই সময়মতো সম্পন্ন করেছি"),
      ],
      education: [
        {"id": "govt-officer-bd-edu-1", "school": "ঢাকা বিশ্ববিদ্যালয়", "degree": "স্নাতক (সম্মান)", "field": "রাষ্ট্রবিজ্ঞান", "start": "2014", "end": "2018", "description": "CGPA 3.55/4.00"},
      ],
      projects: [],
    },
  },
  {
    slug: "bank-officer-bd",
    heading: "Bank Officer CV Example (Bangla)",
    jobLabel: "ব্যাংক অফিসার",
    description: "বাংলা ব্যাংক জব CV-এর নমুনা — অফিসার/ট্রেইনি পদের জন্য বিডি ফরম্যাটে উদ্দেশ্য, শিক্ষা ও ব্যাংকিং দক্ষতাসহ।",
    highlights: ["ব্যাংক সার্কুলারের উপযোগী ফরম্যাট", "নগদ ও গ্রাহকসেবার প্রমাণ", "বাংলা ও ইংরেজি দুইভাবেই ব্যবহারযোগ্য"],
    data: {
      ...sampleCV,
      fullName: "ফাতেমা আক্তার",
      title: "ম্যানেজমেন্ট ট্রেইনি অফিসার",
      email: "example@email.com",
      phone: "+880 1XXX-XXXXXX",
      location: "Dhaka, Bangladesh",
      website: "",
      template: "bd-govt",
      accent: "#1e3a8a",
      language: "bn",
      summary: "অর্থনীতিতে স্নাতক ও ব্যাংকিং কার্যক্রমে আগ্রহী। নগদ ব্যবস্থাপনা, KYC যাচাই ও গ্রাহকসেবায় অভিজ্ঞ; সততা ও নির্ভুলতাকে সর্বোচ্চ গুরুত্ব দিই।",
      skills: ["ব্যাংকিং কার্যক্রম", "নগদ ব্যবস্থাপনা", "MS Excel", "গ্রাহকসেবা", "KYC যাচাই", "প্রতিবেদন লেখা"],
      languages: ["বাংলা (মাতৃভাষা)", "ইংরেজি (সাবলীল)"],
      experience: [
        exp("bank-officer-bd-exp-1", "জুনিয়র অফিসার", "একটি বেসরকারি ব্যাংক, ঢাকা শাখা", "2022", "", true, "প্রতিদিন ৫০টির বেশি লেনদেন নির্ভুলভাবে সম্পন্ন করেছি\nগ্রাহকের হিসাব খুলে KYC নথি যাচাই করেছি"),
        exp("bank-officer-bd-exp-2", "ইন্টার্ন", "ব্যাংক শাখা, চট্টগ্রাম", "2021", "2022", false, "মোবাইল ব্যাংকিং সম্পর্কে গ্রাহকদের পরামর্শ দিয়েছি"),
      ],
      education: [
        {"id": "bank-officer-bd-edu-1", "school": "চট্টগ্রাম বিশ্ববিদ্যালয়", "degree": "বিবিএ", "field": "ফিন্যান্স", "start": "2017", "end": "2021", "description": "CGPA 3.70/4.00"},
      ],
      projects: [],
    },
  },
  {
    slug: "primary-teacher-bd",
    heading: "Primary Teacher CV Example (Bangla)",
    jobLabel: "সহকারী শিক্ষক (প্রাথমিক)",
    description: "বাংলা প্রাথমিক শিক্ষক CV-এর নমুনা — পাঠদান, শ্রেণিকক্ষ ব্যবস্থাপনা ও অভিভাবক যোগাযোগসহ।",
    highlights: ["শ্রেণিকক্ষের ফলাফল স্পষ্টভাবে তুলে ধরা", "প্রাথমিক শিক্ষা অধিদপ্তরের ফরম্যাটের উপযোগী", "বাংলা ভাষায় সম্পূর্ণ নমুনা"],
    data: {
      ...sampleCV,
      fullName: "শারমিন সুলতানা",
      title: "সহকারী শিক্ষক",
      email: "example@email.com",
      phone: "+880 1XXX-XXXXXX",
      location: "Dhaka, Bangladesh",
      website: "",
      template: "bd-classic",
      accent: "#047857",
      language: "bn",
      summary: "প্রাথমিক বিদ্যালয়ে ৫ বছরের পাঠদানের অভিজ্ঞতা। শিশুদের বাংলা, গণিত ও ইংরেজিতে ভিত্তি মজবুত করতে ধৈর্যশীল ও পরিকল্পিত পাঠদানে বিশ্বাসী।",
      skills: ["পাঠ পরিকল্পনা", "শ্রেণিকক্ষ ব্যবস্থাপনা", "শিশু শিক্ষা", "মূল্যায়ন", "অভিভাবক যোগাযোগ", "MS Office"],
      languages: ["বাংলা (মাতৃভাষা)", "ইংরেজি (সাবলীল)"],
      experience: [
        exp("primary-teacher-bd-exp-1", "সহকারী শিক্ষক", "সরকারি প্রাথমিক বিদ্যালয়, কুমিল্লা", "2020", "", true, "তৃতীয় শ্রেণির বাংলা পঠনে পাসের হার ৬৫% থেকে ৮৫%-এ উন্নীত করেছি\nপ্রতিদিনের পাঠ পরিকল্পনা ও অভিভাবক সভা পরিচালনা করেছি"),
        exp("primary-teacher-bd-exp-2", "শিক্ষক (খণ্ডকালীন)", "কিন্ডারগার্টেন, কুমিল্লা", "2018", "2020", false, "শিশুদের প্রাক-প্রাথমিক পাঠদান করেছি"),
      ],
      education: [
        {"id": "primary-teacher-bd-edu-1", "school": "জাতীয় বিশ্ববিদ্যালয়", "degree": "স্নাতক (সম্মান)", "field": "বাংলা", "start": "2013", "end": "2017", "description": "CGPA 3.45/4.00"},
        {"id": "primary-teacher-bd-edu-2", "school": "প্রাইমারি টিচার্স ট্রেনিং ইনস্টিটিউট", "degree": "ডিপিএড", "field": "প্রাথমিক শিক্ষা", "start": "2018", "end": "2019", "description": "সফলভাবে সম্পন্ন"},
      ],
      projects: [],
    },
  },
  {
    slug: "garments-merchandiser-bd",
    heading: "Garments Merchandiser CV Example (Bangla)",
    jobLabel: "গার্মেন্টস মার্চেন্ডাইজার",
    description: "বাংলা গার্মেন্টস মার্চেন্ডাইজার CV-এর নমুনা — অর্ডার ফলো-আপ, বায়ার যোগাযোগ ও প্রোডাকশন সমন্বয়সহ।",
    highlights: ["বায়ার ও অর্ডার ব্যবস্থাপনার প্রমাণ", "RMG খাতের কীওয়ার্ড", "বাংলা সারসংক্ষেপসহ নমুনা"],
    data: {
      ...sampleCV,
      fullName: "তানভীর হাসান",
      title: "মার্চেন্ডাইজার",
      email: "example@email.com",
      phone: "+880 1XXX-XXXXXX",
      location: "Dhaka, Bangladesh",
      website: "",
      template: "professional",
      accent: "#7c2d12",
      language: "bn",
      summary: "RMG খাতে ৬ বছরের অভিজ্ঞতাসম্পন্ন মার্চেন্ডাইজার। বায়ার যোগাযোগ, T&A ফলো-আপ ও সময়মতো শিপমেন্ট নিশ্চিত করতে দক্ষ।",
      skills: ["মার্চেন্ডাইজিং", "বায়ার যোগাযোগ", "T&A পরিকল্পনা", "কস্টিং", "MS Excel", "প্রোডাকশন সমন্বয়"],
      languages: ["বাংলা (মাতৃভাষা)", "ইংরেজি (সাবলীল)"],
      experience: [
        exp("garments-merchandiser-bd-exp-1", "মার্চেন্ডাইজার", "রপ্তানিমুখী গার্মেন্টস কারখানা, গাজীপুর", "2020", "", true, "প্রতি মৌসুমে ২০টির বেশি অর্ডার সময়মতো শিপমেন্ট নিশ্চিত করেছি\nবায়ারের সঙ্গে ইমেইল ও স্যাম্পল অনুমোদন সমন্বয় করেছি"),
        exp("garments-merchandiser-bd-exp-2", "সহকারী মার্চেন্ডাইজার", "গার্মেন্টস কারখানা, নারায়ণগঞ্জ", "2018", "2020", false, "ফ্যাব্রিক ও অ্যাক্সেসরিজের ফলো-আপ করেছি"),
      ],
      education: [
        {"id": "garments-merchandiser-bd-edu-1", "school": "বাংলাদেশ টেক্সটাইল বিশ্ববিদ্যালয়", "degree": "বিএসসি", "field": "টেক্সটাইল ইঞ্জিনিয়ারিং", "start": "2013", "end": "2017", "description": "CGPA 3.40/4.00"},
      ],
      projects: [],
    },
  },
];

export function getJobExample(slug: string, lang: UiLang = "en"): JobExample | undefined {
  const example = JOB_EXAMPLES.find((e) => e.slug === slug);
  if (!example || lang === "en") return example;
  const job = localizedExampleLabel(slug, lang) || example.jobLabel;
  const data = localizedExampleData(slug, lang, example.data);
  const card = (EXAMPLE_CARD_STRINGS as any)[lang]?.[slug] as {title:string;description:string}|undefined;
  const copy = {
    pt: { suffix: " — Exemplo de CV", description: "Exemplo de CV para {job}, com experiência, competências e resultados apresentados de forma clara. Adapte os detalhes à sua trajetória.", highlights: ["Experiência e resultados mensuráveis em destaque", "Competências profissionais alinhadas com a função", "Estrutura clara e adequada à leitura ATS"] },
    es: { suffix: " — Ejemplo de CV", description: "Ejemplo de CV para {job}, con experiencia, habilidades y resultados presentados con claridad. Adapta los detalles a tu trayectoria.", highlights: ["Experiencia y resultados medibles destacados", "Habilidades profesionales alineadas con el puesto", "Estructura clara y compatible con sistemas ATS"] },
    fr: { suffix: " — Exemple de CV", description: "Exemple de CV pour {job}, présentant clairement l’expérience, les compétences et les résultats. Adaptez les détails à votre parcours.", highlights: ["Expérience et résultats mesurables mis en avant", "Compétences professionnelles adaptées au poste", "Structure claire et compatible avec les systèmes ATS"] },
    bn: { suffix: " — CV-এর উদাহরণ", description: "{job} পদের জন্য CV-এর নমুনা; এখানে অভিজ্ঞতা, দক্ষতা ও অর্জন স্পষ্টভাবে তুলে ধরা হয়েছে। নিজের কর্মজীবনের তথ্য অনুযায়ী পরিবর্তন করুন।", highlights: ["পরিমাপযোগ্য অভিজ্ঞতা ও অর্জন স্পষ্টভাবে তুলে ধরা", "পদের সঙ্গে সামঞ্জস্যপূর্ণ পেশাগত দক্ষতা", "পরিষ্কার ও ATS-উপযোগী কাঠামো"] },
  }[lang];
  const highlights = card ? example.highlights : [
    `${copy.highlights[0]}: ${data.experience[0]?.description.split("\n")[0] ?? ""}`,
    `${copy.highlights[1]}: ${data.skills.slice(0, 3).join(" · ")}`,
    copy.highlights[2],
  ];
  const heading = card?.title ?? `${job}${copy.suffix}`;
  const description = card?.description ?? copy.description.replace("{job}", job);
  return { ...example, heading, jobLabel: job, description, highlights, data };
}
