export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  minutes: string;
  sections: GuideSection[];
  faqs: [string, string][];
}

export const GUIDES: Guide[] = [
  {
    slug: "cv-summary",
    title: "How to Write a CV Summary (With Examples)",
    description:
      "A CV summary is 2–4 lines that tell a recruiter who you are, what you've achieved, and why you're right for the role. Here’s how to write one in 10 minutes — with copy‑paste formulas and examples for different jobs.",
    minutes: "4 min read",
    sections: [
      {
        heading: "What a CV summary does",
        paragraphs: [
          "The summary (also called a profile or objective) sits at the top of your CV, right under your name. Recruiters spend seconds on the first screen — the summary is your handshake: who you are, your strongest proof, and the role you want.",
          "It is not a life story and it is not your job goals. It answers one question: “Why should I keep reading?”",
        ],
        bullets: [
          "Length: 2–4 sentences, roughly 40–60 words",
          "Tone: confident and specific, never generic",
          "Tailor it: mirror the job title and keywords from the vacancy",
        ],
      },
      {
        heading: "The formula that works",
        paragraphs: [
          "Use this three‑part structure: (1) who you are + years of experience, (2) your strongest measurable achievement, (3) what you bring to this specific employer.",
        ],
        bullets: [
          "“Marketing specialist with 4+ years growing local brands through social media and email.”",
          "“Grew Instagram engagement 80% in 6 months and ran paid campaigns at 3× ROAS.”",
          "“Now looking to bring that playbook to a tourism brand in Sal.”",
        ],
      },
      {
        heading: "Examples by job",
        paragraphs: ["Steal the structure, replace the facts with yours:"],
        bullets: [
          "Teacher: “Primary teacher with 6 years helping children master reading and maths. Raised Grade‑3 reading pass rates from 62% to 81% in one year. Known for patient, structured lessons and weekly parent updates.”",
          "Developer: “Frontend developer (React/TypeScript) with 3+ years shipping fast web apps. Rebuilt a checkout that lifted conversion 18% and cut load time to 1.9s. I care about performance budgets and clean components.”",
          "Student: “Business student (Year 3) seeking a first internship. Organised, quick with Excel and social media, tested through volunteering and group projects. Available part‑time during term.”",
          "Driver: “Professional driver (Licence B/C) with 9 years across vans and minibuses. Zero accidents or cargo claims in 4 years. Careful with cargo, reliable on shifts.”",
        ],
      },
      {
        heading: "Mistakes to avoid",
        paragraphs: [
          "Avoid empty adjectives (“hardworking, dynamic, team player”) unless you prove them with a number in the next clause. Avoid copying your LinkedIn “About” word‑for‑word if it lists duties instead of achievements. And never paste the same summary to every application — swap in the employer’s keywords each time.",
        ],
      },
    ],
    faqs: [
      ["How long should a CV summary be?", "2–4 sentences (about 40–60 words). Long enough to prove value, short enough to read in five seconds."],
      ["Should students write a summary?", "Yes — frame it around skills, projects and volunteering instead of work history, and state what you’re looking for (internship, first job)."],
      ["Summary or objective — which heading?", "Modern CVs use “Profile” or “Summary”. QuickCV templates label it “Profile” automatically in EN/PT/ES/FR."],
    ],
  },
  {
    slug: "ats-keywords",
    title: "ATS Keywords: Words That Get You Interviews",
    description:
      "Most large employers filter CVs with software (ATS) before a human reads them. This guide shows how to find the keywords in a job advert and weave them naturally into your CV — without stuffing.",
    minutes: "5 min read",
    sections: [
      {
        heading: "How ATS filtering actually works",
        paragraphs: [
          "An applicant tracking system scans your CV for terms related to the role — skills, tools, certifications and job titles — and ranks you against other applicants. If the words the employer used aren’t in your CV, you can be qualified and still get filtered out.",
          "The good news: modern ATS systems read clean text (like QuickCV PDFs) perfectly well. The game is vocabulary, not tricks.",
        ],
      },
      {
        heading: "Step 1: Mine the job advert",
        paragraphs: ["Read the vacancy twice. First for the must‑haves, then for repeated nouns — those repetitions are the keywords."],
        bullets: [
          "Job title and synonyms (e.g. “Receptionist”, “Front‑office Assistant”)",
          "Tools and software named (Excel, PMS, CRM, AutoCAD, Figma…)",
          "Certifications and licences (BLS, Licence C, Primavera)",
          "Skills repeated 2+ times in the advert",
        ],
      },
      {
        heading: "Step 2: Place keywords naturally",
        paragraphs: [
          "Put the most important terms in your job title line, summary and skills section — then echo them in your experience bullets where they’re true. Never list a skill you can’t discuss in an interview.",
        ],
        bullets: [
          "Good: “Reconciled 300+ invoices monthly in Primavera” (keyword + proof)",
          "Bad: a keyword dump at the bottom that contradicts your experience",
          "Match tense and spelling: use both “customer service” and “customer support” if both appear",
        ],
      },
      {
        heading: "Step 3: Format for machines and humans",
        paragraphs: [
          "Use standard headings (Experience, Education, Skills), avoid tables/images holding critical text, and export a text‑based PDF. QuickCV’s generated PDFs are selectable text with standard headings in EN/PT/ES/FR, which is exactly what ATS parsers expect.",
        ],
      },
    ],
    faqs: [
      ["What is keyword stuffing?", "Repeating words unnaturally to game the filter. Recruiters spot it instantly and it can get you rejected — always pair keywords with real achievements."],
      ["Do photos hurt ATS parsing?", "No — parsers simply ignore the image and read the text around it. Keep all important information as text, never inside the photo."],
      ["Which QuickCV template is safest for ATS?", "Compact is the densest ATS‑safe layout; Professional and Minimal are also excellent. All six use real text and standard headings."],
    ],
  },
  {
    slug: "one-page-cv",
    title: "One‑Page CV: What to Cut (and What to Keep)",
    description:
      "One page forces choices — and choices are what make a CV readable. Here’s the exact priority order recruiters use, what to cut first, and how to fit more experience without shrinking your font into oblivion.",
    minutes: "4 min read",
    sections: [
      {
        heading: "Why one page wins (especially early‑career)",
        paragraphs: [
          "Recruiters decide in seconds. A tight one‑page CV signals clarity and respect for their time. Two pages are acceptable later in a senior career with decades of relevant history — but if the second page exists only because of duties from 2012, cut it.",
        ],
      },
      {
        heading: "The keep‑in‑this‑order rule",
        paragraphs: ["When space is tight, protect content in this priority:"],
        bullets: [
          "1. Job title + summary (your promise)",
          "2. Most recent, most relevant experience — with numbers",
          "3. Skills that match the advert (for ATS)",
          "4. Education and licences",
          "5. Projects, volunteering, languages",
          "6. Everything else — only if space remains",
        ],
      },
      {
        heading: "What to cut first",
        paragraphs: ["Cut in this order before you touch font size:"],
        bullets: [
          "Duties → achievements (“answered phones” → “80+ guests daily, <1% check‑in errors”)",
          "Old jobs older than ~10 years, or unrelated early jobs (summarise in one line)",
          "Hobbies and personal details (birthdate, marital status) unless the market expects them",
          "References (“available on request” wastes a line)",
          "Any bullet that doesn’t prove you can do this job",
        ],
      },
      {
        heading: "Fit more without tiny text",
        paragraphs: [
          "Merge related bullets, use the Skills/Languages two‑column footers, and pick a layout designed for density. QuickCV’s Compact template fits noticeably more history on one page while keeping readable type — and the generated PDF stays exactly one page unless your content genuinely doesn’t fit, in which case page 2 flows cleanly.",
        ],
      },
    ],
    faqs: [
      ["Is a one‑page CV always required?", "No — senior professionals with 15+ years of relevant history may use two pages. Everyone else should default to one."],
      ["What font size is safe?", "Body text around 9.5–11pt equivalent. If you must squeeze below that, cut content instead — tiny text gets skipped."],
      ["Which template fits the most?", "Compact (dense single column, inline skills). It’s built exactly for long histories on one page."],
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
