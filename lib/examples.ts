import { sampleCV, type CVData } from "@/lib/cv";
import { localizedExampleData, localizedExampleLabel } from "@/lib/example-translations";
import { EXAMPLE_CARD_STRINGS, type UiLang } from "@/lib/i18n";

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
];

export function getJobExample(slug: string, lang: UiLang = "en"): JobExample | undefined {
  const example = JOB_EXAMPLES.find((e) => e.slug === slug);
  if (!example || lang === "en") return example;
  const job = localizedExampleLabel(slug, lang);
  const data = localizedExampleData(slug, lang, example.data);
  const card = EXAMPLE_CARD_STRINGS[lang][slug as keyof typeof EXAMPLE_CARD_STRINGS.en];
  const copy = {
    pt: { suffix: " — Exemplo de CV", description: "Exemplo de CV para {job}, com experiência, competências e resultados apresentados de forma clara. Adapte os detalhes à sua trajetória.", highlights: ["Experiência e resultados mensuráveis em destaque", "Competências profissionais alinhadas com a função", "Estrutura clara e adequada à leitura ATS"] },
    es: { suffix: " — Ejemplo de CV", description: "Ejemplo de CV para {job}, con experiencia, habilidades y resultados presentados con claridad. Adapta los detalles a tu trayectoria.", highlights: ["Experiencia y resultados medibles destacados", "Habilidades profesionales alineadas con el puesto", "Estructura clara y compatible con sistemas ATS"] },
    fr: { suffix: " — Exemple de CV", description: "Exemple de CV pour {job}, présentant clairement l’expérience, les compétences et les résultats. Adaptez les détails à votre parcours.", highlights: ["Expérience et résultats mesurables mis en avant", "Compétences professionnelles adaptées au poste", "Structure claire et compatible avec les systèmes ATS"] },
    bn: { suffix: " — CV-এর উদাহরণ", description: "{job} পদের জন্য CV-এর নমুনা; এখানে অভিজ্ঞতা, দক্ষতা ও অর্জন স্পষ্টভাবে তুলে ধরা হয়েছে। নিজের কর্মজীবনের তথ্য অনুযায়ী পরিবর্তন করুন।", highlights: ["পরিমাপযোগ্য অভিজ্ঞতা ও অর্জন স্পষ্টভাবে তুলে ধরা", "পদের সঙ্গে সামঞ্জস্যপূর্ণ পেশাগত দক্ষতা", "পরিষ্কার ও ATS-উপযোগী কাঠামো"] },
  }[lang];
  const highlights = [
    `${copy.highlights[0]}: ${data.experience[0]?.description.split("\\n")[0] ?? ""}`,
    `${copy.highlights[1]}: ${data.skills.slice(0, 3).join(" · ")}`,
    copy.highlights[2],
  ];
  return { ...example, heading: card.title, jobLabel: job, description: card.description, highlights, data };
}
