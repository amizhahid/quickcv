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
  {
    slug: "cover-letter",
    title: "How to Write a Cover Letter (With a Template That Works)",
    description:
      "A cover letter is 3–4 short paragraphs: why this company, why you, proof you can do the job. Here’s the structure hiring managers actually read, with opening lines that avoid “Dear Sir/Madam”.",
    minutes: "5 min read",
    sections: [
      {
        heading: "The only structure you need",
        paragraphs: ["Every good cover letter answers three questions, in order:"],
        bullets: [
          "Paragraph 1 — Why this company, why now: show you know something specific about them",
          "Paragraph 2 — Why you: your strongest relevant proof, with one number",
          "Paragraph 3 — Fit + next step: why the pairing makes sense, and a confident close",
        ],
      },
      {
        heading: "Opening lines that don’t bore anyone",
        paragraphs: [
          "“I am writing to apply…” tells the reader nothing. Open with a specific hook instead: a recent launch, a value they publish, a problem they’re hiring to solve.",
        ],
        bullets: [
          "“Your new Sal route needs someone who can fill seats fast — my campaign work grew bookings 40% in a season.”",
          "“I read you’re expanding the kitchen team for events season. I’m a chef who has run 200‑cover services without missing a ticket.”",
          "If the advert names a person, address them by name — never “Dear Sir/Madam”.",
        ],
      },
      {
        heading: "The proof paragraph (where most letters fail)",
        paragraphs: [
          "One achievement beats five adjectives. Pick the bullet from your CV with the biggest number and expand it into two sentences: what was hard, what you did, what changed. Then stop — let the CV carry the detail.",
        ],
        bullets: [
          "Weak: “I am hardworking and a team player.”",
          "Strong: “In my last role I cut check‑in errors below 1% by redesigning the handover sheet — guests noticed, reviews mentioned it by name.”",
        ],
      },
      {
        heading: "Length and format",
        paragraphs: [
          "One page, 250–350 words, same fonts as your CV. PDF it with a sensible filename (Firstname_Lastname_Cover_Letter.pdf). If the advert says “no cover letter”, believe it — send only the CV.",
          "Tip: reuse your QuickCV summary as the spine of paragraph 2, then tailor paragraph 1 to each employer. Our ATS guide explains the keyword side.",
        ],
      },
    ],
    faqs: [
      ["Is a cover letter still needed in 2026?", "Only when asked — then it matters a lot, because few applicants bother. When optional, a tight one‑pager still differentiates you."],
      ["Should I mention salary expectations?", "Not unless the advert asks. Keep the letter about fit and proof; salary belongs in negotiation."],
      ["Can I reuse the same letter everywhere?", "No — paragraph 1 must name something specific about each employer. That’s the paragraph recruiters actually check."],
    ],
  },
  {
    slug: "cv-mistakes",
    title: "7 CV Mistakes That Cost You Interviews",
    description:
      "Vague bullets, missing numbers, a generic summary, typos in your email… these small errors quietly filter good candidates out. Here are the seven most common — and the 2‑minute fix for each.",
    minutes: "4 min read",
    sections: [
      {
        heading: "The mistakes (and fixes)",
        paragraphs: ["Work through your CV top to bottom with this list:"],
        bullets: [
          "1. Duties instead of achievements — rewrite every bullet as “did X, result Y” with a number",
          "2. Generic summary (“hardworking team player”) — replace with role + years + biggest proof",
          "3. Wrong email — firstname.lastname@ is safe; avoid nicknames and old employers’ domains",
          "4. Missing keywords from the advert — run your CV through the ATS Match checker",
          "5. Everything at the same importance — your best, most relevant work goes first and largest",
          "6. Photo problems — a cropped head, sunglasses selfie or pixelated image undermines the whole page",
          "7. Typos — read it aloud, then have a friend proofread; one typo can signal carelessness",
        ],
      },
      {
        heading: "The 10‑minute final check",
        paragraphs: ["Before you hit send, run this sequence:"],
        bullets: [
          "Read only the top third — would a stranger know your role and best proof in 5 seconds?",
          "Count the numbers on the page. Fewer than five? Add results: %, counts, money, time saved",
          "Check every job title matches the advert’s language (ATS copies titles verbatim)",
          "Open the PDF on your phone — if it needs pinch‑zooming, your layout is too dense",
        ],
      },
      {
        heading: "What recruiters forgive (and what they don’t)",
        paragraphs: [
          "Career gaps explained honestly, modest beginnings, and a career change are all forgivable — they’re human. Carelessness is not: wrong company name in the cover letter, the other employer’s name copied into a bullet, or a filename like “CV final FINAL2.pdf”. Rename exports properly (QuickCV names yours Name‑CV.pdf automatically).",
        ],
      },
    ],
    faqs: [
      ["Is one typo really a dealbreaker?", "Alone, maybe not — but typos cluster with careless bullets. Proofread like the job depends on it, because for detail‑heavy roles it does."],
      ["Should I include hobbies?", "Only if they prove a job‑relevant skill (marathon → endurance for shift work is a stretch; captain of a team → leadership is fair game)."],
      ["How many numbers should a CV have?", "Aim for at least one per experience bullet. If a bullet has no number, ask: how much, how many, how fast, how often?"],
    ],
  },
  {
    slug: "career-change-cv",
    title: "Career Change CV: Reframe Your Experience",
    description:
      "Changing careers? Your experience isn’t irrelevant — it’s mislabelled. This guide shows how to reframe duties as transferable skills, lead with a functional‑hybrid structure, and write a summary that makes the switch sound like a promotion.",
    minutes: "5 min read",
    sections: [
      {
        heading: "Reframe, don’t apologise",
        paragraphs: [
          "Hiring managers don’t fear career changers; they fear unexplained gaps and doubt. Your summary should state the switch as a decision with a reason rooted in proof: “5 years in retail management, now moving my ops and people skills into logistics.”",
        ],
      },
      {
        heading: "Translate your old bullets",
        paragraphs: ["Every duty has a transferable twin. Rewrite with the new industry’s vocabulary:"],
        bullets: [
          "Retail → “managed a team of 8, rotas and stock worth €40k/month” = operations + budgeting",
          "Teacher → “planned lessons for 28 pupils” = project planning, stakeholder communication",
          "Driver → “120 deliveries daily, zero claims” = route optimisation, reliability, cash handling",
          "Call centre → “96% CSAT” = client success, de‑escalation, CRM discipline",
        ],
      },
      {
        heading: "Structure that reassures",
        paragraphs: [
          "Lead with a Skills section matched to the target advert (ATS‑friendly), then Experience reframed as above, then Education/courses. Add a Projects section for anything you’ve built in the new field — a course project, freelance work, volunteering — it bridges the credibility gap better than promises.",
        ],
      },
      {
        heading: "Address the gap head‑on (briefly)",
        paragraphs: [
          "One sentence in the summary is enough: what prompted the move and what you’ve done since (course, certification, portfolio). Don’t hide your previous industry — employers in it will find it in your history anyway, and the reframing shows you’ve thought it through.",
        ],
      },
    ],
    faqs: [
      ["Should I hide unrelated jobs?", "No — list them briefly with transferable bullets. Unexplained gaps worry recruiters more than honest history."],
      ["Functional or chronological CV?", "Hybrid: Skills first (matched to the advert), then chronological experience reframed. Pure functional CVs make recruiters do too much work."],
      ["What if I have zero experience in the new field?", "Projects, volunteering, freelance and courses count. Build one real artefact (site, portfolio, event) before applying."],
    ],
  },
  {
    slug: "no-experience-cv",
    title: "CV With No Experience: Your First Job Guide",
    description:
      "No work history yet? Education, projects, volunteering and skills are a complete CV — if you present them like experience. Here’s the exact structure for students and first‑job seekers, with examples.",
    minutes: "5 min read",
    sections: [
      {
        heading: "What “experience” means at 18–25",
        paragraphs: [
          "Employers hiring for first jobs aren’t looking for a decade of history — they’re looking for evidence you show up, learn fast and treat people well. School projects, volunteering, part‑time work, family business help and clubs all count as evidence when written properly.",
        ],
      },
      {
        heading: "The structure that works",
        paragraphs: ["Use this order on one page (the Minimal or Professional template fits perfectly):"],
        bullets: [
          "1. Name + target title (“Business Student — Seeking Internship”)",
          "2. Summary: course, year, top skills, availability",
          "3. Education first — school, course, grades/projects that shine",
          "4. Projects & volunteering — written like jobs, with numbers",
          "5. Skills (tools, languages, software) — ATS keywords live here",
        ],
      },
      {
        heading: "Write projects like jobs",
        paragraphs: [
          "A group project becomes: “Led a 5‑person team; delivered campaign plan graded 18/20; owned budget and slides.” Volunteering becomes: “Registration desk for 200‑person events; participant lists in Excel; zero lost sign‑ins.” Same verbs, same numbers, same credibility.",
        ],
      },
      {
        heading: "Skills employers actually hire students for",
        paragraphs: ["Be specific and honest — level matters less than clarity:"],
        bullets: [
          "Tools: Excel/Sheets, Word, Canva, POS systems, social schedulers",
          "Languages spoken at home — list all of them (a real Cape Verdean advantage)",
          "Soft proof: punctuality (attendance award), responsibility (cash handling, keys held)",
        ],
      },
    ],
    faqs: [
      ["Should I leave the Experience section empty?", "No — rename its contents: use Projects/Volunteering entries written as experience. An empty section looks unfinished; reframed projects look capable."],
      ["Is a photo a good idea for a first CV?", "Optional. A neat, cropped photo helps in hospitality/retail; omit it for office/technical roles if you prefer."],
      ["How long should a student CV be?", "One page, always. With less history, density is your friend — Compact or Minimal templates work beautifully."],
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
