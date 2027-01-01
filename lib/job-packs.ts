import { sampleBDBN, sampleBDEN, sampleCV, type CVData, type Education, type TemplateId } from "./cv.ts";
import { getJobExample } from "./examples.ts";

export interface JobPackCopy {
  seoTitle: string;
  seoDescription: string;
  title: string;
  eyebrow: string;
  intro: string;
  include: string[];
  objective: string;
  duties: string[];
  structure: { label: string; detail: string }[];
  faqs: [string, string][];
}

export interface JobPack {
  slug: string;
  template: TemplateId;
  exampleSlug: string;
  guideSlug: string;
  sampleRole: { en: string; bn: string };
  sampleCompany?: { en: string; bn: string };
  sampleSkills?: { en: string[]; bn: string[] };
  preload: { kind: "bd" | "example" | "sample"; exampleSlug?: string; tailor?: boolean; education?: Education[] };
  en: JobPackCopy;
  bn: JobPackCopy;
}

const teacherEducation: Education[] = [
  { id: "tp-edu-1", school: "Teachers Training College, Dhaka", degree: "B.Ed.", field: "Primary Education", start: "2018", end: "2019", description: "CGPA 3.65/4.00", exam: "B.Ed.", board: "National University", group: "Education", year: "2019", result: "CGPA 3.65/4.00" },
  { id: "tp-edu-2", school: "Dhaka College", degree: "HSC", field: "Science", start: "2014", end: "2016", description: "GPA 5.00/5.00", exam: "HSC", board: "Dhaka Board", group: "Science", year: "2016", result: "GPA 5.00/5.00" },
];

export const JOB_PACKS: JobPack[] = [
  {
    slug: "bank-job-cv",
    template: "bd-govt",
    exampleSlug: "administrator",
    guideSlug: "ats-keywords",
    sampleRole: { en: "Management Trainee Officer", bn: "ম্যানেজমেন্ট ট্রেইনি অফিসার" },
    sampleSkills: { en: ["Banking Operations", "Cash Handling", "MS Excel", "Customer Service", "Report Writing", "Accounting Software"], bn: ["ব্যাংকিং কার্যক্রম", "নগদ ব্যবস্থাপনা", "MS Excel", "গ্রাহকসেবা", "প্রতিবেদন লেখা", "হিসাবরক্ষণ সফটওয়্যার"] },
    preload: { kind: "bd" },
    en: {
      seoTitle: "Bank Job CV in Bangladesh — Free BD Format PDF | QuickCV.cv",
      seoDescription: "Create a bank job CV for Bangladesh with the BD Govt format: personal details, education table, objective, experience and declaration. Free PDF in English or Bangla.",
      title: "Bank Job CV in Bangladesh (BD Format)",
      eyebrow: "Bank job CV guide",
      intro: "Bank recruitment in Bangladesh expects a formal BD CV: clear personal details, an education table with results, and a short objective tied to integrity and customer service. Build it once, then adapt the objective for each circular.",
      include: ["Career objective matched to the bank and post", "Personal details (father/mother name, DOB, address)", "SSC, HSC, Honours/Masters with board, year and result", "Experience in banking, cash or customer service", "Computer and MS Office skills", "Two professional references", "Declaration and signature", "Photo and NID only if the circular asks"],
      objective: "To build a career in a reputed bank where my finance knowledge, integrity and customer service skills can support accurate branch operations and responsible lending.",
      duties: ["Handled 50+ daily account and cash transactions with zero cash differences.", "Opened customer accounts and verified KYC documents according to bank policy.", "Prepared daily branch reports and reconciled entries within the deadline.", "Guided customers on mobile banking, remittance and deposit schemes."],
      structure: [{ label: "Personal details", detail: "Name, father/mother name, date of birth, nationality, marital status, present and permanent address." }, { label: "Career objective", detail: "Two lines linking your education and attitude to the bank's service and compliance standards." }, { label: "Education table", detail: "SSC, HSC, Honours and Masters with board/university, group, year and result." }, { label: "Experience and skills", detail: "Bank, cash or service experience plus MS Office and accounting software." }, { label: "References and declaration", detail: "Two references and a dated declaration with your signature." }],
      faqs: [["Which template should I use for a bank job CV?", "Use the BD Govt template for formal bank circulars. It includes personal details, the education table and declaration fields banks usually ask for."], ["Should a bank CV be in Bangla or English?", "Follow the circular. Many banks accept either; QuickCV supports both and embeds Bengali fonts in the PDF."], ["How long should a bank job CV be?", "One to two pages is enough for most officer and trainee posts. Keep education and experience easy to scan."]],
    },
    bn: {
      seoTitle: "ব্যাংক জব CV বাংলাদেশ — ফ্রি বিডি ফরম্যাট PDF | QuickCV.cv",
      seoDescription: "বাংলাদেশের ব্যাংক চাকরির জন্য বিডি সরকারি ফরম্যাটে CV তৈরি করুন: ব্যক্তিগত তথ্য, শিক্ষার ছক, উদ্দেশ্য, অভিজ্ঞতা ও ঘোষণাপত্র। ইংরেজি বা বাংলায় ফ্রি PDF।",
      title: "ব্যাংক জব CV (বাংলাদেশ সরকারি ফরম্যাট)",
      eyebrow: "ব্যাংক জব CV গাইড",
      intro: "বাংলাদেশে ব্যাংকের নিয়োগে আনুষ্ঠানিক বিডি ফরম্যাটের CV প্রত্যাশিত: ব্যক্তিগত তথ্য, ফলাফলসহ শিক্ষার ছক এবং সততা ও গ্রাহকসেবার সঙ্গে মিলিয়ে লেখা সংক্ষিপ্ত উদ্দেশ্য। একবার তৈরি করে প্রতিটি সার্কুলারের জন্য উদ্দেশ্যটুকু বদলে নিন।",
      include: ["ব্যাংক ও পদ অনুযায়ী ক্যারিয়ার উদ্দেশ্য", "ব্যক্তিগত তথ্য (পিতা-মাতার নাম, জন্ম তারিখ, ঠিকানা)", "SSC, HSC, স্নাতক/স্নাতকোত্তর—বোর্ড, সাল ও ফলাফল", "ব্যাংকিং, নগদ বা গ্রাহকসেবার অভিজ্ঞতা", "কম্পিউটার ও MS Office দক্ষতা", "দুইজন পেশাগত রেফারেন্স", "ঘোষণাপত্র ও স্বাক্ষর", "সার্কুলার চাইলে ছবি ও NID"],
      objective: "একটি সুনামধন্য ব্যাংকে কর্মজীবন গড়তে চাই, যেখানে আমার আর্থিক জ্ঞান, সততা ও গ্রাহকসেবার দক্ষতা শাখার নির্ভুল কার্যক্রম ও দায়িত্বশীল ঋণ ব্যবস্থাপনায় সহায়তা করবে।",
      duties: ["প্রতিদিন ৫০টির বেশি হিসাব ও নগদ লেনদেন নির্ভুলভাবে সম্পন্ন করেছি; নগদে কোনো পার্থক্য হয়নি।", "ব্যাংকের নীতি অনুযায়ী গ্রাহকের হিসাব খুলে KYC নথি যাচাই করেছি।", "সময়মতো দৈনিক শাখা প্রতিবেদন তৈরি ও এন্ট্রি মিলিয়েছি।", "মোবাইল ব্যাংকিং, রেমিট্যান্স ও আমানত প্রকল্প সম্পর্কে গ্রাহকদের পরামর্শ দিয়েছি।"],
      structure: [{ label: "ব্যক্তিগত তথ্য", detail: "নাম, পিতা-মাতার নাম, জন্ম তারিখ, জাতীয়তা, বৈবাহিক অবস্থা, বর্তমান ও স্থায়ী ঠিকানা।" }, { label: "ক্যারিয়ার উদ্দেশ্য", detail: "শিক্ষা ও মনোভাবকে ব্যাংকের সেবা ও নীতিমালার সঙ্গে যুক্ত করে দুই লাইন।" }, { label: "শিক্ষার ছক", detail: "SSC, HSC, স্নাতক ও স্নাতকোত্তর—বোর্ড/বিশ্ববিদ্যালয়, বিভাগ, সাল ও ফলাফল।" }, { label: "অভিজ্ঞতা ও দক্ষতা", detail: "ব্যাংক, নগদ বা সেবার অভিজ্ঞতা এবং MS Office ও হিসাবরক্ষণ সফটওয়্যার।" }, { label: "রেফারেন্স ও ঘোষণাপত্র", detail: "দুইজন রেফারেন্স এবং তারিখসহ স্বাক্ষরের ঘোষণাপত্র।" }],
      faqs: [["ব্যাংক জব CV-তে কোন টেমপ্লেট ব্যবহার করব?", "আনুষ্ঠানিক ব্যাংক সার্কুলারের জন্য BD Govt টেমপ্লেট নিন। এতে ব্যক্তিগত তথ্য, শিক্ষার ছক ও ঘোষণাপত্রের ঘর আছে।"], ["ব্যাংক CV বাংলায় হবে না ইংরেজিতে?", "সার্কুলার অনুসরণ করুন। অনেক ব্যাংক দুটোই গ্রহণ করে; QuickCV দুই ভাষাই সমর্থন করে এবং PDF-এ বাংলা ফন্ট এমবেড করে।"], ["ব্যাংক জব CV কত পৃষ্ঠার হওয়া উচিত?", "অফিসার ও ট্রেইনি পদের জন্য এক থেকে দুই পৃষ্ঠা যথেষ্ট। শিক্ষা ও অভিজ্ঞতা সহজে পড়ার মতো রাখুন।"]],
    },
  },
  {
    slug: "bcs-cv",
    template: "bd-classic",
    exampleSlug: "administrator",
    guideSlug: "ats-keywords",
    sampleRole: { en: "Assistant Commissioner (BCS)", bn: "সহকারী কমিশনার (বিসিএস)" },
    sampleCompany: { en: "Ministry of Public Administration", bn: "জনপ্রশাসন মন্ত্রণালয়" },
    sampleSkills: { en: ["Public Administration", "Report Writing", "MS Office", "Field Coordination", "Policy Analysis", "Bangla & English Drafting"], bn: ["জনপ্রশাসন", "প্রতিবেদন লেখা", "MS Office", "মাঠপর্যায় সমন্বয়", "নীতিমালা বিশ্লেষণ", "বাংলা ও ইংরেজি খসড়া"] },
    preload: { kind: "bd" },
    en: {
      seoTitle: "BCS CV Format — Free Bangladesh Civil Service CV Maker | QuickCV.cv",
      seoDescription: "Make a BCS CV in the Bangladesh government format with education table, cadres preference note, objective, experience and declaration. Free PDF in English or Bangla.",
      title: "BCS CV in Bangladesh Govt Format",
      eyebrow: "BCS CV guide",
      intro: "A BCS application calls for a clean, formal CV that proves your academic track and public-service motivation. Keep the layout traditional, put your education table early and write an objective that fits the cadre you are targeting.",
      include: ["Formal career objective for public service", "Personal details with permanent address", "Education table from SSC to Masters", "Training, experience and extracurricular roles", "Language and computer proficiency", "Two references", "Declaration with date and signature", "Only documents the circular requests"],
      objective: "To serve the people of Bangladesh through the BCS as a disciplined, honest and accountable officer, using my academic training and field-level problem-solving skills.",
      duties: ["Prepared official notes, letters and monthly progress reports for senior officials.", "Coordinated field visits and relief distribution with local offices.", "Reviewed applications and maintained accurate records for public service delivery.", "Supported awareness sessions on government services for local residents."],
      structure: [{ label: "Personal information", detail: "Name, parents' names, date of birth, nationality, religion, marital status and addresses." }, { label: "Objective", detail: "A concise public-service statement tailored to your preferred cadre." }, { label: "Education table", detail: "SSC, HSC, Honours and Masters with board, group, year and result." }, { label: "Experience and skills", detail: "Any office, teaching, volunteering or leadership work plus computer and language skills." }, { label: "Declaration", detail: "Accurate declaration, date and signature; attach documents only if requested." }],
      faqs: [["What CV format does BCS expect?", "A formal Bangladesh government CV with personal details, an education table, objective, experience and declaration. QuickCV's BD templates follow this structure."], ["Should I mention a cadre in my BCS CV?", "Only if the application form asks. In the CV objective you can mention public service and the cadre you prefer without overstating it."], ["Can I use a one-page BCS CV?", "Yes if your education and experience fit clearly. Two pages are fine if you need space for training and references."]],
    },
    bn: {
      seoTitle: "বিসিএস CV ফরম্যাট — ফ্রি বাংলাদেশ সরকারি CV তৈরি | QuickCV.cv",
      seoDescription: "বিসিএস আবেদনের জন্য বাংলাদেশ সরকারি ফরম্যাটে CV: শিক্ষার ছক, ক্যাডার পছন্দ, উদ্দেশ্য, অভিজ্ঞতা ও ঘোষণাপত্র। ইংরেজি বা বাংলায় ফ্রি PDF।",
      title: "বিসিএস CV (বাংলাদেশ সরকারি ফরম্যাট)",
      eyebrow: "বিসিএস CV গাইড",
      intro: "বিসিএস আবেদনে পরিষ্কার ও আনুষ্ঠানিক CV দরকার, যা আপনার একাডেমিক ফল ও জনসেবার মনোভাব তুলে ধরে। ঐতিহ্যবাহী লেআউট রাখুন, শিক্ষার ছক আগে দিন এবং লক্ষ্য ক্যাডারের সঙ্গে মিলিয়ে উদ্দেশ্য লিখুন।",
      include: ["জনসেবার জন্য আনুষ্ঠানিক ক্যারিয়ার উদ্দেশ্য", "স্থায়ী ঠিকানাসহ ব্যক্তিগত তথ্য", "SSC থেকে স্নাতকোত্তর পর্যন্ত শিক্ষার ছক", "প্রশিক্ষণ, অভিজ্ঞতা ও অতিরিক্ত কার্যক্রম", "ভাষা ও কম্পিউটার দক্ষতা", "দুইজন রেফারেন্স", "তারিখ ও স্বাক্ষরসহ ঘোষণাপত্র", "সার্কুলার যেসব নথি চায় শুধু সেগুলো"],
      objective: "বিসিএস-এর মাধ্যমে বাংলাদেশের জনগণের সেবায় একজন শৃঙ্খলাবদ্ধ, সৎ ও জবাবদিহিমূলক কর্মকর্তা হিসেবে নিজেকে নিয়োজিত করতে চাই, যেখানে আমার একাডেমিক শিক্ষা ও মাঠপর্যায়ের সমস্যা সমাধানের দক্ষতা কাজে লাগবে।",
      duties: ["জ্যেষ্ঠ কর্মকর্তাদের জন্য সরকারি নোট, পত্র ও মাসিক অগ্রগতি প্রতিবেদন তৈরি করেছি।", "স্থানীয় দপ্তরের সঙ্গে মাঠপর্যায়ের পরিদর্শন ও ত্রাণ বিতরণ সমন্বয় করেছি।", "জনসেবা নিশ্চিত করতে আবেদন যাচাই ও নির্ভুল রেকর্ড সংরক্ষণ করেছি।", "স্থানীয় বাসিন্দাদের জন্য সরকারি সেবা নিয়ে সচেতনতামূলক সভায় সহায়তা করেছি।"],
      structure: [{ label: "ব্যক্তিগত তথ্য", detail: "নাম, পিতা-মাতার নাম, জন্ম তারিখ, জাতীয়তা, ধর্ম, বৈবাহিক অবস্থা ও ঠিকানা।" }, { label: "উদ্দেশ্য", detail: "পছন্দের ক্যাডার অনুযায়ী সংক্ষিপ্ত জনসেবামূলক বাক্য।" }, { label: "শিক্ষার ছক", detail: "SSC, HSC, স্নাতক ও স্নাতকোত্তর—বোর্ড, বিভাগ, সাল ও ফলাফল।" }, { label: "অভিজ্ঞতা ও দক্ষতা", detail: "অফিস, শিক্ষকতা, স্বেচ্ছাসেবা বা নেতৃত্বের কাজ এবং কম্পিউটার ও ভাষা দক্ষতা।" }, { label: "ঘোষণাপত্র", detail: "সঠিক ঘোষণা, তারিখ ও স্বাক্ষর; চাইলে তবেই নথি সংযুক্ত করুন।" }],
      faqs: [["বিসিএস-এ কোন CV ফরম্যাট লাগে?", "ব্যক্তিগত তথ্য, শিক্ষার ছক, উদ্দেশ্য, অভিজ্ঞতা ও ঘোষণাপত্রসহ আনুষ্ঠানিক বাংলাদেশ সরকারি ফরম্যাট। QuickCV-এর বিডি টেমপ্লেট এই কাঠামো অনুসরণ করে।"], ["বিসিএস CV-তে ক্যাডার লিখব কি?", "আবেদন ফরমে চাইলে লিখুন। CV-এর উদ্দেশ্যে জনসেবা ও পছন্দের ক্যাডারের কথা সংক্ষেপে বলা যায়, তবে বাড়িয়ে বলা উচিত নয়।"], ["এক পৃষ্ঠার বিসিএস CV দেওয়া যাবে?", "শিক্ষা ও অভিজ্ঞতা স্পষ্টভাবে ধরলে হ্যাঁ। প্রশিক্ষণ ও রেফারেন্সের জায়গা দরকার হলে দুই পৃষ্ঠাও ঠিক আছে।"]],
    },
  },
  {
    slug: "primary-teacher-cv",
    template: "bd-modern",
    exampleSlug: "teacher",
    guideSlug: "cv-summary",
    sampleRole: { en: "Assistant Teacher (Primary)", bn: "সহকারী শিক্ষক (প্রাথমিক)" },
    sampleCompany: { en: "Govt. Primary School, Dhaka", bn: "সরকারি প্রাথমিক বিদ্যালয়, ঢাকা" },
    sampleSkills: { en: ["Lesson Planning", "Classroom Management", "Early Literacy", "Assessment", "Parent Communication", "MS Office"], bn: ["পাঠ পরিকল্পনা", "শ্রেণিকক্ষ ব্যবস্থাপনা", "প্রাথমিক সাক্ষরতা", "মূল্যায়ন", "অভিভাবক যোগাযোগ", "MS Office"] },
    preload: { kind: "bd", education: teacherEducation },
    en: {
      seoTitle: "Primary Teacher CV Bangladesh — Free BD Teacher CV Format | QuickCV.cv",
      seoDescription: "Make a primary teacher CV for Bangladesh government or private schools with B.Ed details, classroom achievements, objective and declaration. Free PDF in English or Bangla.",
      title: "Primary Teacher CV (Bangladesh)",
      eyebrow: "Primary teacher CV guide",
      intro: "Primary teacher recruitment looks for patience, classroom control and evidence that children actually improve. Show your teaching qualification, training and any measurable classroom results in a clean BD format.",
      include: ["Teaching objective for primary level", "Personal details and permanent address", "B.Ed./Honours and HSC/SSC results", "Teaching practice or school experience", "Classroom management and literacy skills", "Training and co-curricular activities", "References from a school or college", "Declaration and signature"],
      objective: "To support young learners in a government primary school with patient, structured lessons that build strong reading, writing and numeracy foundations.",
      duties: ["Taught Classes 1–3 and raised reading fluency through daily small-group practice.", "Prepared lesson plans and monthly progress records for 35 students.", "Held regular parent meetings to discuss attendance and learning progress.", "Organised classroom displays and co-curricular activities for school events."],
      structure: [{ label: "Personal details", detail: "Name, parents' names, date of birth, nationality, address and contact number." }, { label: "Career objective", detail: "Two lines about primary teaching, child-friendly lessons and student progress." }, { label: "Education table", detail: "B.Ed./Honours, HSC and SSC with institution, board, year and result." }, { label: "Teaching experience", detail: "Teaching practice, tutoring or school roles with class size and results." }, { label: "Declaration and references", detail: "School/college references and a signed, dated declaration." }],
      faqs: [["Which template is best for a primary teacher CV in Bangladesh?", "Use a BD template such as BD Modern or BD Govt so your personal details, education table and declaration fit local recruitment expectations."], ["Can a fresh B.Ed. graduate use this CV?", "Yes. Add teaching practice, tutoring and volunteer work under experience and keep the objective focused on primary learners."], ["Should I write the CV in Bangla?", "If the circular is in Bangla or asks for Bangla typing, a Bangla CV is appropriate. QuickCV supports both languages in the PDF."]],
    },
    bn: {
      seoTitle: "প্রাথমিক শিক্ষক CV বাংলাদেশ — ফ্রি বিডি শিক্ষক CV ফরম্যাট | QuickCV.cv",
      seoDescription: "বাংলাদেশের সরকারি বা বেসরকারি প্রাথমিক বিদ্যালয়ের জন্য CV: B.Ed তথ্য, শ্রেণিকক্ষের অর্জন, উদ্দেশ্য ও ঘোষণাপত্র। ইংরেজি বা বাংলায় ফ্রি PDF।",
      title: "প্রাথমিক শিক্ষক CV (বাংলাদেশ)",
      eyebrow: "প্রাথমিক শিক্ষক CV গাইড",
      intro: "প্রাথমিক শিক্ষক নিয়োগে ধৈর্য, শ্রেণিকক্ষ নিয়ন্ত্রণ এবং শিশুদের প্রকৃত অগ্রগতি গুরুত্বপূর্ণ। পরিষ্কার বিডি ফরম্যাটে আপনার শিক্ষাগত যোগ্যতা, প্রশিক্ষণ ও মাপযোগ্য শ্রেণিকক্ষের ফল তুলে ধরুন।",
      include: ["প্রাথমিক পর্যায়ের উদ্দেশ্য", "ব্যক্তিগত তথ্য ও স্থায়ী ঠিকানা", "B.Ed/স্নাতক এবং HSC/SSC ফলাফল", "শিক্ষণ অনুশীলন বা স্কুলের অভিজ্ঞতা", "শ্রেণিকক্ষ ব্যবস্থাপনা ও সাক্ষরতা দক্ষতা", "প্রশিক্ষণ ও সহশিক্ষা কার্যক্রম", "স্কুল বা কলেজের রেফারেন্স", "ঘোষণাপত্র ও স্বাক্ষর"],
      objective: "সরকারি প্রাথমিক বিদ্যালয়ে শিশুদের জন্য ধৈর্যশীল ও পরিকল্পিত পাঠদানের মাধ্যমে শক্তিশালী পড়া, লেখা ও গণিতের ভিত্তি গড়ে দিতে চাই।",
      duties: ["প্রথম থেকে তৃতীয় শ্রেণি পড়িয়েছি এবং প্রতিদিন ছোট দলে অনুশীলনে পড়ার সাবলীলতা বাড়িয়েছি।", "৩৫ জন শিক্ষার্থীর পাঠ পরিকল্পনা ও মাসিক অগ্রগতির রেকর্ড তৈরি করেছি।", "উপস্থিতি ও শেখার অগ্রগতি নিয়ে অভিভাবকদের সঙ্গে নিয়মিত বৈঠক করেছি।", "স্কুলের অনুষ্ঠানের জন্য শ্রেণিকক্ষ সাজানো ও সহশিক্ষা কার্যক্রম আয়োজন করেছি।"],
      structure: [{ label: "ব্যক্তিগত তথ্য", detail: "নাম, পিতা-মাতার নাম, জন্ম তারিখ, জাতীয়তা, ঠিকানা ও যোগাযোগ নম্বর।" }, { label: "ক্যারিয়ার উদ্দেশ্য", detail: "প্রাথমিক শিক্ষা, শিশুবান্ধব পাঠ ও শিক্ষার্থীর অগ্রগতি নিয়ে দুই লাইন।" }, { label: "শিক্ষার ছক", detail: "B.Ed/স্নাতক, HSC ও SSC—প্রতিষ্ঠান, বোর্ড, সাল ও ফলাফল।" }, { label: "শিক্ষণ অভিজ্ঞতা", detail: "শিক্ষণ অনুশীলন, টিউশন বা স্কুলের কাজ—শ্রেণির আকার ও ফলাফলসহ।" }, { label: "ঘোষণাপত্র ও রেফারেন্স", detail: "স্কুল/কলেজের রেফারেন্স এবং স্বাক্ষরিত, তারিখযুক্ত ঘোষণাপত্র।" }],
      faqs: [["বাংলাদেশে প্রাথমিক শিক্ষক CV-তে কোন টেমপ্লেট ভালো?", "BD Modern বা BD Govt-এর মতো বিডি টেমপ্লেট নিন, যাতে ব্যক্তিগত তথ্য, শিক্ষার ছক ও ঘোষণাপত্র স্থানীয় নিয়োগের সঙ্গে মেলে।"], ["নতুন B.Ed পাস করা শিক্ষার্থী এই CV ব্যবহার করতে পারবে?", "হ্যাঁ। শিক্ষণ অনুশীলন, টিউশন ও স্বেচ্ছাসেবাকে অভিজ্ঞতায় যোগ করুন এবং উদ্দেশ্য প্রাথমিক শিক্ষার্থীদের ওপর রাখুন।"], ["CV বাংলায় লেখা উচিত?", "সার্কুলার বাংলায় হলে বা বাংলা টাইপিং চাইলে বাংলা CV উপযুক্ত। QuickCV দুই ভাষাতেই PDF দেয়।"]],
    },
  },
  {
    slug: "nurse-cv",
    template: "professional",
    exampleSlug: "nurse",
    guideSlug: "cv-summary",
    sampleRole: { en: "Registered Nurse", bn: "রেজিস্টার্ড নার্স" },
    preload: { kind: "example", exampleSlug: "nurse" },
    en: {
      seoTitle: "Nurse CV Example & Free Maker — Clinical Skills, BLS | QuickCV.cv",
      seoDescription: "Write a nurse CV with clinical skills, patient load, medication safety and certifications. Free editable nurse CV with sample data and PDF download.",
      title: "Nurse CV (Registered Nurse)",
      eyebrow: "Nurse CV guide",
      intro: "Hospitals scan nurse CVs for safety, patient load and certifications before anything else. Lead with your registration, clinical areas and measurable proof of safe care.",
      include: ["Nursing registration and licence", "Clinical skills and ward experience", "Patient load per shift", "Medication safety and documentation", "BLS/ACLS or specialist training", "Languages for patient communication", "Shift flexibility", "Referee from a clinical supervisor"],
      objective: "Registered nurse with 5 years in medical-surgical and emergency care, calm under pressure and rigorous with medication and records, seeking a hospital role where patient safety comes first.",
      duties: ["Cared for 8–10 patients per shift including post-operative monitoring.", "Maintained zero medication errors over 3 years with double-check audits.", "Triaged 30+ patients a day during peak hours.", "Trained 4 newly qualified nurses on ward protocols."],
      structure: [{ label: "Registration and contact", detail: "Name, nursing council registration, phone, email and location." }, { label: "Clinical summary", detail: "Years, ward areas, patient load and safety record." }, { label: "Skills and certifications", detail: "Medication, IV therapy, triage, wound care, BLS/ACLS." }, { label: "Experience", detail: "Hospital, ward, shift duties and measurable outcomes." }, { label: "Education and referees", detail: "Nursing degree plus a clinical supervisor reference." }],
      faqs: [["What should a nurse CV highlight first?", "Registration, clinical areas and patient safety evidence such as medication accuracy, patient load and certifications like BLS."], ["Do I need a photo on a nurse CV?", "Not usually. Keep a professional photo optional and make sure qualifications and experience stay as readable text."], ["Can I use this CV for international nursing jobs?", "Yes. The Professional template and English sample work for international applications; add your licence details for each country."]],
    },
    bn: {
      seoTitle: "নার্স CV নমুনা ও ফ্রি নির্মাতা — ক্লিনিক্যাল দক্ষতা, BLS | QuickCV.cv",
      seoDescription: "ক্লিনিক্যাল দক্ষতা, রোগীর সংখ্যা, ঔষধের নিরাপত্তা ও সার্টিফিকেশনসহ নার্স CV লিখুন। নমুনা তথ্যসহ ফ্রি সম্পাদনাযোগ্য নার্স CV ও PDF ডাউনলোড।",
      title: "নার্স CV (রেজিস্টার্ড নার্স)",
      eyebrow: "নার্স CV গাইড",
      intro: "হাসপাতাল নার্সের CV-তে সবার আগে নিরাপত্তা, রোগীর চাপ ও সার্টিফিকেশন খোঁজে। রেজিস্ট্রেশন, ক্লিনিক্যাল বিভাগ ও নিরাপদ সেবার মাপযোগ্য প্রমাণ সামনে রাখুন।",
      include: ["নার্সিং রেজিস্ট্রেশন ও লাইসেন্স", "ক্লিনিক্যাল দক্ষতা ও ওয়ার্ড অভিজ্ঞতা", "প্রতি শিফটে রোগীর সংখ্যা", "ঔষধ নিরাপত্তা ও ডকুমেন্টেশন", "BLS/ACLS বা বিশেষ প্রশিক্ষণ", "রোগীর সঙ্গে যোগাযোগের ভাষা", "শিফটে কাজের নমনীয়তা", "ক্লিনিক্যাল সুপারভাইজার রেফারি"],
      objective: "মেডিকেল-সার্জিক্যাল ও ইমার্জেন্সি কেয়ারে ৫ বছরের অভিজ্ঞতাসম্পন্ন রেজিস্টার্ড নার্স; চাপের মধ্যেও শান্ত থাকি এবং ঔষধ ও রেকর্ডে কঠোরভাবে নির্ভুলতা রাখি। এমন হাসপাতালে কাজ চাই যেখানে রোগীর নিরাপত্তা প্রথম।",
      duties: ["প্রতি শিফটে ৮–১০ জন রোগীর সেবা দিয়েছি, অপারেশন-পরবর্তী নজরদারিসহ।", "দ্বৈত যাচাই ও অডিটের মাধ্যমে ৩ বছরে ঔষধে কোনো ভুল হয়নি।", "ব্যস্ত সময়ে দিনে ৩০ জনের বেশি রোগীর ট্রায়াজ করেছি।", "৪ জন নতুন নার্সকে ওয়ার্ড প্রোটোকল শিখিয়েছি।"],
      structure: [{ label: "রেজিস্ট্রেশন ও যোগাযোগ", detail: "নাম, নার্সিং কাউন্সিল রেজিস্ট্রেশন, ফোন, ইমেইল ও অবস্থান।" }, { label: "ক্লিনিক্যাল সারসংক্ষেপ", detail: "অভিজ্ঞতার বছর, ওয়ার্ড বিভাগ, রোগীর সংখ্যা ও নিরাপত্তার রেকর্ড।" }, { label: "দক্ষতা ও সার্টিফিকেশন", detail: "ঔষধ, IV থেরাপি, ট্রায়াজ, ক্ষত পরিচর্যা, BLS/ACLS।" }, { label: "অভিজ্ঞতা", detail: "হাসপাতাল, ওয়ার্ড, শিফটের দায়িত্ব ও মাপযোগ্য ফলাফল।" }, { label: "শিক্ষা ও রেফারি", detail: "নার্সিং ডিগ্রি এবং ক্লিনিক্যাল সুপারভাইজারের রেফারেন্স।" }],
      faqs: [["নার্স CV-তে প্রথমে কী দেখানো উচিত?", "রেজিস্ট্রেশন, ক্লিনিক্যাল বিভাগ এবং ঔষধের নির্ভুলতা, রোগীর সংখ্যা ও BLS-এর মতো নিরাপত্তার প্রমাণ।"], ["নার্স CV-তে ছবি লাগবে কি?", "সাধারণত না। পেশাগত ছবি ঐচ্ছিক রাখুন এবং যোগ্যতা ও অভিজ্ঞতা যেন পাঠযোগ্য লেখা থাকে।"], ["আন্তর্জাতিক নার্সিং চাকরিতে এই CV চলবে?", "হ্যাঁ। Professional টেমপ্লেট ও ইংরেজি নমুনা আন্তর্জাতিক আবেদনের জন্য উপযুক্ত; প্রতিটি দেশের লাইসেন্স তথ্য যোগ করুন।"]],
    },
  },
  {
    slug: "garments-cv",
    template: "professional",
    exampleSlug: "administrator",
    guideSlug: "one-page-cv",
    sampleRole: { en: "Garment Production Officer", bn: "গার্মেন্টস প্রোডাকশন অফিসার" },
    sampleCompany: { en: "Meghna Apparels Ltd.", bn: "মেঘনা অ্যাপারেলস লিমিটেড" },
    sampleSkills: { en: ["Garment Production", "Quality Control", "Line Supervision", "MS Excel", "Merchandising", "Workplace Safety"], bn: ["গার্মেন্টস উৎপাদন", "কোয়ালিটি কন্ট্রোল", "লাইন সুপারভিশন", "MS Excel", "মার্চেন্ডাইজিং", "কর্মক্ষেত্র নিরাপত্তা"] },
    preload: { kind: "sample" },
    en: {
      seoTitle: "Garments CV Bangladesh — Free RMG Production CV Maker | QuickCV.cv",
      seoDescription: "Build a garments CV for RMG production, quality or merchandising roles with line output, buyer compliance and skills. Free PDF with sample data.",
      title: "Garments CV (RMG & Apparel)",
      eyebrow: "Garments CV guide",
      intro: "RMG employers want proof that you can hit production targets without losing quality or safety. Put line size, daily output, buyer compliance and machine or merchandising skills up front.",
      include: ["Production or merchandising objective", "Factory and line experience", "Daily output and efficiency numbers", "Quality control and buyer compliance", "Machine, fabric or tech pack skills", "Workplace safety awareness", "Shift and location flexibility", "Supervisor reference"],
      objective: "Garment production officer with 4 years supervising sewing lines, meeting daily output targets and maintaining buyer quality and safety standards.",
      duties: ["Supervised 2 sewing lines producing 1,800 pieces per day.", "Reduced defects by 18% through inline quality checks and operator training.", "Prepared hourly output reports and balanced line capacity with the planner.", "Supported compliance audits and kept safety records up to date."],
      structure: [{ label: "Contact and title", detail: "Name, target role and phone/email; keep a professional photo optional." }, { label: "Production summary", detail: "Years, product type, line size and output or efficiency figures." }, { label: "Core skills", detail: "Line supervision, QC, tech packs, Excel, compliance and safety." }, { label: "Work experience", detail: "Factory, section, shift and measurable output or quality results." }, { label: "Education and reference", detail: "Relevant diploma/degree and a supervisor reference." }],
      faqs: [["What skills matter most on a garments CV?", "Line supervision, quality control, output numbers, buyer compliance and workplace safety. Mention specific machines or product types if you know them."], ["Should I use a one-page CV for RMG jobs?", "Yes. Factories screen quickly; a one-page CV with clear figures is easier to read and is enough for most production and QC roles."], ["Can I apply for merchandising with this CV?", "Yes. Swap the objective to merchandising, list buyer communication and tech pack experience, and use the same clean layout."]],
    },
    bn: {
      seoTitle: "গার্মেন্টস CV বাংলাদেশ — ফ্রি আরএমজি প্রোডাকশন CV | QuickCV.cv",
      seoDescription: "আরএমজি উৎপাদন, কোয়ালিটি বা মার্চেন্ডাইজিং পদের জন্য গার্মেন্টস CV: লাইন আউটপুট, বায়ার কমপ্লায়েন্স ও দক্ষতা। নমুনাসহ ফ্রি PDF।",
      title: "গার্মেন্টস CV (আরএমজি ও অ্যাপারেল)",
      eyebrow: "গার্মেন্টস CV গাইড",
      intro: "গার্মেন্টস কারখানা এমন প্রমাণ চায় যে আপনি গুণমান ও নিরাপত্তা না কমিয়ে উৎপাদন লক্ষ্য পূরণ করতে পারেন। লাইনের আকার, দৈনিক আউটপুট, বায়ার কমপ্লায়েন্স এবং দক্ষতা উপরে রাখুন।",
      include: ["উৎপাদন বা মার্চেন্ডাইজিং উদ্দেশ্য", "কারখানা ও লাইনের অভিজ্ঞতা", "দৈনিক আউটপুট ও দক্ষতার সংখ্যা", "কোয়ালিটি কন্ট্রোল ও বায়ার কমপ্লায়েন্স", "মেশিন, ফ্যাব্রিক বা টেক প্যাক দক্ষতা", "কর্মক্ষেত্র নিরাপত্তা সচেতনতা", "শিফট ও স্থান পরিবর্তনে নমনীয়তা", "সুপারভাইজার রেফারেন্স"],
      objective: "গার্মেন্টস প্রোডাকশন অফিসার হিসেবে ৪ বছর সেলাই লাইন দেখাশোনা করেছি, দৈনিক উৎপাদন লক্ষ্য পূরণ করে বায়ারের গুণমান ও নিরাপত্তা মান ধরে রেখেছি।",
      duties: ["২টি সেলাই লাইনে তদারকি করেছি, দৈনিক ১,৮০০ পিস উৎপাদন হয়েছে।", "ইনলাইন কোয়ালিটি চেক ও অপারেটর প্রশিক্ষণে ত্রুটি ১৮% কমিয়েছি।", "ঘণ্টাভিত্তিক আউটপুট প্রতিবেদন তৈরি করে প্ল্যানারের সঙ্গে লাইনের সক্ষমতা মিলিয়েছি।", "কমপ্লায়েন্স অডিটে সহায়তা করে নিরাপত্তার রেকর্ড হালনাগাদ রেখেছি।"],
      structure: [{ label: "যোগাযোগ ও পদবি", detail: "নাম, লক্ষ্য পদের নাম, ফোন ও ইমেইল; পেশাগত ছবি ঐচ্ছিক।" }, { label: "উৎপাদন সারসংক্ষেপ", detail: "অভিজ্ঞতার বছর, পণ্যের ধরন, লাইনের আকার ও আউটপুট বা দক্ষতার সংখ্যা।" }, { label: "মূল দক্ষতা", detail: "লাইন সুপারভিশন, QC, টেক প্যাক, Excel, কমপ্লায়েন্স ও নিরাপত্তা।" }, { label: "কাজের অভিজ্ঞতা", detail: "কারখানা, সেকশন, শিফট এবং মাপযোগ্য উৎপাদন বা গুণমানের ফল।" }, { label: "শিক্ষা ও রেফারেন্স", detail: "প্রাসঙ্গিক ডিপ্লোমা/ডিগ্রি এবং সুপারভাইজারের রেফারেন্স।" }],
      faqs: [["গার্মেন্টস CV-তে কোন দক্ষতা বেশি জরুরি?", "লাইন সুপারভিশন, কোয়ালিটি কন্ট্রোল, আউটপুটের সংখ্যা, বায়ার কমপ্লায়েন্স ও কর্মক্ষেত্র নিরাপত্তা। নির্দিষ্ট মেশিন বা পণ্যের ধরন জানলে উল্লেখ করুন।"], ["আরএমজি চাকরিতে এক পৃষ্ঠার CV ভালো?", "হ্যাঁ। কারখানা দ্রুত CV দেখে; স্পষ্ট সংখ্যাসহ এক পৃষ্ঠার CV পড়তে সহজ এবং বেশিরভাগ উৎপাদন ও QC পদের জন্য যথেষ্ট।"], ["এই CV দিয়ে মার্চেন্ডাইজিংয়ে আবেদন করা যাবে?", "হ্যাঁ। উদ্দেশ্য মার্চেন্ডাইজিং বানিয়ে বায়ার যোগাযোগ ও টেক প্যাক অভিজ্ঞতা যোগ করুন; একই পরিষ্কার লেআউট ব্যবহার করুন।"]],
    },
  },
  {
    slug: "sales-cv",
    template: "executive",
    exampleSlug: "sales",
    guideSlug: "cv-summary",
    sampleRole: { en: "Sales Representative", bn: "সেলস প্রতিনিধি" },
    preload: { kind: "example", exampleSlug: "sales" },
    en: {
      seoTitle: "Sales CV Example & Free Maker — Targets, Revenue, CRM | QuickCV.cv",
      seoDescription: "Create a sales CV led by targets hit, revenue growth and client wins. Free editable example with numbers, skills and PDF download.",
      title: "Sales CV (B2B & Retail)",
      eyebrow: "Sales CV guide",
      intro: "Sales hiring managers read for numbers first. Show quota attainment, revenue, account wins and the products you sold before listing duties.",
      include: ["Sales objective with target or revenue proof", "Quota attainment percentages by year", "Account types, deal size and territory", "CRM and sales tools (HubSpot, Salesforce)", "Negotiation and closing examples", "Languages for client markets", "Education or sales training", "Referee from a sales manager"],
      objective: "B2B sales representative with 5 years selling to hotels, retailers and offices, averaging 112% of target over three years and opening 40+ new accounts.",
      duties: ["Achieved 112% of annual sales target in 2023 and 2024.", "Opened 40+ new hotel and retail accounts across the region.", "Cut quote turnaround from 48 hours to same-day.", "Managed pipeline and follow-ups in HubSpot CRM."],
      structure: [{ label: "Headline and contact", detail: "Name, sales title, phone, email and LinkedIn if active." }, { label: "Sales summary", detail: "Years, market, average quota attainment and biggest win." }, { label: "Achievements", detail: "Revenue, target %, new accounts and deal sizes in bullets." }, { label: "Experience", detail: "Employer, territory, product and monthly or annual numbers." }, { label: "Skills and education", detail: "CRM, negotiation, languages and relevant qualification." }],
      faqs: [["How do I write a sales CV with no degree?", "Lead with targets, revenue and client wins. Put results above education and add any sales training or CRM skills you have."], ["Which numbers should I include?", "Quota attainment %, revenue or deal size, number of new accounts and conversion or retention rates if you know them."], ["Should a sales CV be one page?", "One page is ideal for up to 7 years of experience. Use the Executive template for a confident, readable B2B layout."]],
    },
    bn: {
      seoTitle: "সেলস CV নমুনা ও ফ্রি নির্মাতা — টার্গেট, বিক্রয়, CRM | QuickCV.cv",
      seoDescription: "টার্গেট পূরণ, বিক্রয় বৃদ্ধি ও নতুন ক্লায়েন্টসহ সেলস CV তৈরি করুন। সংখ্যা, দক্ষতা ও নমুনাসহ ফ্রি সম্পাদনাযোগ্য CV ও PDF।",
      title: "সেলস CV (বিটুবি ও রিটেইল)",
      eyebrow: "সেলস CV গাইড",
      intro: "সেলস নিয়োগকর্তা সবার আগে সংখ্যা দেখেন। দায়িত্বের তালিকার আগে টার্গেট পূরণ, বিক্রয়, নতুন অ্যাকাউন্ট ও বিক্রি করা পণ্যের তথ্য দিন।",
      include: ["টার্গেট বা বিক্রয়ের প্রমাণসহ উদ্দেশ্য", "বছরভিত্তিক টার্গেট অর্জনের শতাংশ", "অ্যাকাউন্টের ধরন, ডিলের আকার ও এলাকা", "CRM ও বিক্রয় টুল (HubSpot, Salesforce)", "দরকষাকষি ও ক্লোজিংয়ের উদাহরণ", "ক্লায়েন্টের বাজারের ভাষা", "শিক্ষা বা সেলস প্রশিক্ষণ", "সেলস ম্যানেজারের রেফারি"],
      objective: "বিটুবি সেলস প্রতিনিধি হিসেবে ৫ বছর হোটেল, রিটেইল ও অফিসে পণ্য বিক্রি করেছি; তিন বছরে গড়ে ১১২% টার্গেট পূরণ এবং ৪০টির বেশি নতুন অ্যাকাউন্ট খুলেছি।",
      duties: ["২০২৩ ও ২০২৪ সালে বার্ষিক বিক্রয় টার্গেটের ১১২% পূরণ করেছি।", "অঞ্চলে ৪০টির বেশি নতুন হোটেল ও রিটেইল অ্যাকাউন্ট খুলেছি।", "কোটেশন তৈরির সময় ৪৮ ঘণ্টা থেকে একই দিনে নেমেছে।", "HubSpot CRM-এ পাইপলাইন ও ফলোআপ পরিচালনা করেছি।"],
      structure: [{ label: "শিরোনাম ও যোগাযোগ", detail: "নাম, সেলস পদবি, ফোন, ইমেইল এবং সক্রিয় থাকলে LinkedIn।" }, { label: "সেলস সারসংক্ষেপ", detail: "অভিজ্ঞতার বছর, বাজার, গড় টার্গেট অর্জন ও সবচেয়ে বড় সাফল্য।" }, { label: "অর্জন", detail: "বিক্রয়, টার্গেট %, নতুন অ্যাকাউন্ট ও ডিলের আকার বুলেটে।" }, { label: "অভিজ্ঞতা", detail: "নিয়োগকর্তা, এলাকা, পণ্য এবং মাসিক বা বার্ষিক সংখ্যা।" }, { label: "দক্ষতা ও শিক্ষা", detail: "CRM, দরকষাকষি, ভাষা ও প্রাসঙ্গিক যোগ্যতা।" }],
      faqs: [["ডিগ্রি ছাড়া সেলস CV কীভাবে লিখব?", "টার্গেট, বিক্রয় ও ক্লায়েন্ট অর্জন সামনে আনুন। শিক্ষার আগে ফলাফল দিন এবং সেলস প্রশিক্ষণ বা CRM দক্ষতা যোগ করুন।"], ["কোন সংখ্যাগুলো রাখা উচিত?", "টার্গেট অর্জনের %, বিক্রয় বা ডিলের আকার, নতুন অ্যাকাউন্টের সংখ্যা এবং জানা থাকলে কনভার্সন বা রিটেনশন হার।"], ["সেলস CV কি এক পৃষ্ঠার হওয়া উচিত?", "৭ বছর পর্যন্ত অভিজ্ঞতার জন্য এক পৃষ্ঠাই আদর্শ। বিটুবিতে আত্মবিশ্বাসী ও পাঠযোগ্য লেআউটের জন্য Executive টেমপ্লেট নিন।"]],
    },
  },
  {
    slug: "accounts-cv",
    template: "compact",
    exampleSlug: "accountant",
    guideSlug: "ats-keywords",
    sampleRole: { en: "Accountant", bn: "হিসাবরক্ষক" },
    preload: { kind: "example", exampleSlug: "accountant" },
    en: {
      seoTitle: "Accounts CV Example & Free Maker — VAT, Payroll, Excel | QuickCV.cv",
      seoDescription: "Build an accounts CV with month-end closing, VAT, payroll, reconciliations and software skills. Free editable accountant CV with PDF download.",
      title: "Accounts CV (Accountant & Finance)",
      eyebrow: "Accounts CV guide",
      intro: "Finance employers check accuracy and software fit before anything else. Show close cycles, VAT or tax work, reconciliations, payroll and the accounting packages you know.",
      include: ["Accounting objective with years and sector", "Month-end and year-end closing experience", "VAT, tax and payroll exposure", "Reconciliations and audit support", "Accounting software and advanced Excel", "Qualifications (ACA, ACCA, BBA, MBA)", "Attention-to-detail proof with numbers", "Supervisor or auditor reference"],
      objective: "Accountant with 6 years in SME accounting and audit support, handling monthly closings, VAT and payroll for 40+ clients with deadline discipline.",
      duties: ["Completed monthly closings for 40+ SME clients within deadline.", "Reconciled VAT returns with no penalties in 2024.", "Cut month-end close from 12 to 7 days using checklists.", "Processed payroll and supplier invoices with full audit trails."],
      structure: [{ label: "Contact and title", detail: "Name, accounting title, phone, email and location." }, { label: "Finance summary", detail: "Years, client or company size, software and key strengths." }, { label: "Technical skills", detail: "VAT, payroll, reconciliations, audit support, Excel and accounting software." }, { label: "Experience", detail: "Closing cycles, deadlines, accuracy and process improvements." }, { label: "Education and certification", detail: "Degree or professional qualification plus referees." }],
      faqs: [["What should an accounts CV include?", "Closing cycles, VAT/tax, payroll, reconciliations, software and Excel, plus a qualification or degree. Numbers and deadlines prove accuracy better than adjectives."], ["Which template suits an accountant?", "The Compact template fits a full finance history on one ATS-friendly page; Professional is also a safe choice for formal applications."], ["Can I apply without a professional qualification?", "Yes. Lead with practical experience, software skills and measurable accuracy; mention your degree or ongoing qualification separately."]],
    },
    bn: {
      seoTitle: "হিসাবরক্ষণ CV নমুনা ও ফ্রি নির্মাতা — ভ্যাট, বেতন, Excel | QuickCV.cv",
      seoDescription: "মাসিক ক্লোজিং, ভ্যাট, বেতন, মিলাই ও সফটওয়্যার দক্ষতাসহ হিসাবরক্ষণ CV তৈরি করুন। নমুনাসহ ফ্রি সম্পাদনাযোগ্য CV ও PDF ডাউনলোড।",
      title: "হিসাবরক্ষণ CV (হিসাবরক্ষক ও ফিন্যান্স)",
      eyebrow: "হিসাবরক্ষণ CV গাইড",
      intro: "ফিন্যান্স নিয়োগকর্তা সবার আগে নির্ভুলতা ও সফটওয়্যারের মিল দেখেন। ক্লোজিং চক্র, ভ্যাট বা ট্যাক্স, মিলাই, বেতন এবং আপনার জানা হিসাবরক্ষণ সফটওয়্যার তুলে ধরুন।",
      include: ["বছর ও খাতসহ হিসাবরক্ষণ উদ্দেশ্য", "মাসিক ও বছরের শেষ ক্লোজিং অভিজ্ঞতা", "ভ্যাট, ট্যাক্স ও বেতন প্রক্রিয়াকরণ", "মিলাই ও অডিট সহায়তা", "হিসাবরক্ষণ সফটওয়্যার ও অ্যাডভান্সড Excel", "যোগ্যতা (ACA, ACCA, BBA, MBA)", "সংখ্যাদিয়ে নির্ভুলতার প্রমাণ", "সুপারভাইজার বা অডিটরের রেফারেন্স"],
      objective: "হিসাবরক্ষক হিসেবে ৬ বছর ক্ষুদ্র ও মাঝারি প্রতিষ্ঠানের হিসাব ও অডিট সহায়তায় কাজ করেছি; ৪০টির বেশি ক্লায়েন্টের মাসিক ক্লোজিং, ভ্যাট ও বেতন সময়মতো সম্পন্ন করি।",
      duties: ["৪০টির বেশি ক্ষুদ্র ও মাঝারি ক্লায়েন্টের মাসিক ক্লোজিং সময়মতো সম্পন্ন করেছি।", "২০২৪ সালে কোনো জরিমানা ছাড়াই ভ্যাট রিটার্ন মিলিয়েছি।", "চেকলিস্ট ব্যবহার করে মাসিক ক্লোজিং ১২ দিন থেকে ৭ দিনে নেমেছে।", "পূর্ণ অডিট ট্রেইলসহ বেতন ও সরবরাহকারীর বিল প্রক্রিয়া করেছি।"],
      structure: [{ label: "যোগাযোগ ও পদবি", detail: "নাম, হিসাবরক্ষণ পদবি, ফোন, ইমেইল ও অবস্থান।" }, { label: "ফিন্যান্স সারসংক্ষেপ", detail: "অভিজ্ঞতার বছর, ক্লায়েন্ট বা প্রতিষ্ঠানের আকার, সফটওয়্যার ও মূল শক্তি।" }, { label: "কৌশলগত দক্ষতা", detail: "ভ্যাট, বেতন, মিলাই, অডিট সহায়তা, Excel ও হিসাবরক্ষণ সফটওয়্যার।" }, { label: "অভিজ্ঞতা", detail: "ক্লোজিং চক্র, সময়সীমা, নির্ভুলতা ও প্রক্রিয়া উন্নয়ন।" }, { label: "শিক্ষা ও সার্টিফিকেশন", detail: "ডিগ্রি বা পেশাগত যোগ্যতা এবং রেফারেন্স।" }],
      faqs: [["হিসাবরক্ষণ CV-তে কী কী থাকা উচিত?", "ক্লোজিং চক্র, ভ্যাট/ট্যাক্স, বেতন, মিলাই, সফটওয়্যার ও Excel এবং ডিগ্রি বা যোগ্যতা। বিশেষণের চেয়ে সংখ্যা ও সময়সীমা নির্ভুলতা ভালোভাবে প্রমাণ করে।"], ["হিসাবরক্ষকের জন্য কোন টেমপ্লেট ভালো?", "Compact টেমপ্লেটে পূর্ণ ফিন্যান্স অভিজ্ঞতা এক ATS-বান্ধব পৃষ্ঠায় ধরে; আনুষ্ঠানিক আবেদনে Professional-ও নিরাপদ।"], ["পেশাগত যোগ্যতা ছাড়া আবেদন করা যাবে?", "হ্যাঁ। ব্যবহারিক অভিজ্ঞতা, সফটওয়্যার দক্ষতা ও মাপযোগ্য নির্ভুলতা সামনে আনুন; ডিগ্রি বা চলমান কোর্স আলাদা উল্লেখ করুন।"]],
    },
  },
  {
    slug: "engineer-cv",
    template: "modern",
    exampleSlug: "engineer",
    guideSlug: "cv-summary",
    sampleRole: { en: "Civil Engineer", bn: "সিভিল ইঞ্জিনিয়ার" },
    preload: { kind: "example", exampleSlug: "engineer" },
    en: {
      seoTitle: "Engineer CV Example & Free Maker — Projects, AutoCAD | QuickCV.cv",
      seoDescription: "Create an engineer CV with project value, site management, AutoCAD and safety results. Free editable civil engineer example and PDF download.",
      title: "Engineer CV (Civil & Site)",
      eyebrow: "Engineer CV guide",
      intro: "Engineering recruiters want project scale, technical tools and proof you can manage contractors, budgets and safety. Lead with delivered projects and the software you use daily.",
      include: ["Engineering objective with discipline and years", "Project types, value and duration", "Site supervision and contractor coordination", "Technical tools (AutoCAD, Primavera, Excel)", "Budget, BOQ and procurement exposure", "Health and safety record", "Degree and professional membership", "Referee from a project manager"],
      objective: "Civil engineer with 7 years delivering roads, water networks and buildings, managing site teams, budgets and contractors safely and on schedule.",
      duties: ["Completed a €2.4M road rehabilitation 6 weeks ahead of schedule.", "Coordinated a 45-person site team with zero lost-time accidents.", "Reduced material waste by 12% with new ordering plans.", "Prepared AutoCAD drawings for 20+ structures and checked BOQs."],
      structure: [{ label: "Contact and discipline", detail: "Name, engineering title, phone, email, location and membership." }, { label: "Technical summary", detail: "Discipline, years, project types, scale and software." }, { label: "Key projects", detail: "Project, value, role, duration and measurable result." }, { label: "Experience", detail: "Site management, contractors, budgets, safety and design work." }, { label: "Education and referees", detail: "Degree, chartership progress and project manager reference." }],
      faqs: [["What should an engineer CV emphasise?", "Delivered projects with value and timeline, technical software, budget or BOQ work and safety performance. Recruiters look for proof you can run a site or design package."], ["Should I list every software tool?", "List the tools you use confidently on real projects, such as AutoCAD, Primavera, Revit or Excel. Be ready to discuss them in an interview."], ["Which template works for engineering roles?", "Modern gives a clean skills-first layout; Professional is a conservative alternative for formal applications."]],
    },
    bn: {
      seoTitle: "ইঞ্জিনিয়ার CV নমুনা ও ফ্রি নির্মাতা — প্রকল্প, AutoCAD | QuickCV.cv",
      seoDescription: "প্রকল্পের মূল্য, সাইট ব্যবস্থাপনা, AutoCAD ও নিরাপত্তার ফলসহ ইঞ্জিনিয়ার CV তৈরি করুন। সিভিল ইঞ্জিনিয়ারের ফ্রি সম্পাদনাযোগ্য নমুনা ও PDF।",
      title: "ইঞ্জিনিয়ার CV (সিভিল ও সাইট)",
      eyebrow: "ইঞ্জিনিয়ার CV গাইড",
      intro: "ইঞ্জিনিয়ারিং নিয়োগকর্তা প্রকল্পের আকার, কারিগরি টুল এবং ঠিকাদার, বাজেট ও নিরাপত্তা সামলানোর প্রমাণ চান। সম্পন্ন প্রকল্প ও প্রতিদিন ব্যবহার করা সফটওয়্যার আগে দেখান।",
      include: ["বিভাগ ও বছরসহ ইঞ্জিনিয়ারিং উদ্দেশ্য", "প্রকল্পের ধরন, মূল্য ও সময়কাল", "সাইট তদারকি ও ঠিকাদার সমন্বয়", "কারিগরি টুল (AutoCAD, Primavera, Excel)", "বাজেট, BOQ ও ক্রয় অভিজ্ঞতা", "স্বাস্থ্য ও নিরাপত্তার রেকর্ড", "ডিগ্রি ও পেশাগত সদস্যপদ", "প্রকল্প ব্যবস্থাপকের রেফারি"],
      objective: "সিভিল ইঞ্জিনিয়ার হিসেবে ৭ বছর সড়ক, পানি সরবরাহ নেটওয়ার্ক ও ভবন নির্মাণে কাজ করেছি; সাইট দল, বাজেট ও ঠিকাদার নিরাপদে ও সময়মতো পরিচালনা করি।",
      duties: ["২.৪ মিলিয়ন ইউরোর সড়ক সংস্কার কাজ সময়ের ৬ সপ্তাহ আগে শেষ করেছি।", "৪৫ জনের সাইট দল সমন্বয় করেছি; কাজের সময় কোনো দুর্ঘটনা হয়নি।", "নতুন অর্ডার পরিকল্পনায় উপকরণ অপচয় ১২% কমিয়েছি।", "২০টির বেশি কাঠামোর AutoCAD নকশা তৈরি ও BOQ যাচাই করেছি।"],
      structure: [{ label: "যোগাযোগ ও বিভাগ", detail: "নাম, ইঞ্জিনিয়ারিং পদবি, ফোন, ইমেইল, অবস্থান ও সদস্যপদ।" }, { label: "কারিগরি সারসংক্ষেপ", detail: "বিভাগ, বছর, প্রকল্পের ধরন, আকার ও সফটওয়্যার।" }, { label: "মূল প্রকল্প", detail: "প্রকল্প, মূল্য, আপনার ভূমিকা, সময়কাল ও মাপযোগ্য ফল।" }, { label: "অভিজ্ঞতা", detail: "সাইট ব্যবস্থাপনা, ঠিকাদার, বাজেট, নিরাপত্তা ও নকশা কাজ।" }, { label: "শিক্ষা ও রেফারি", detail: "ডিগ্রি, চার্টারশিপ অগ্রগতি এবং প্রকল্প ব্যবস্থাপকের রেফারেন্স।" }],
      faqs: [["ইঞ্জিনিয়ার CV-তে কী বেশি গুরুত্ব দেব?", "মূল্য ও সময়সীমাসহ সম্পন্ন প্রকল্প, কারিগরি সফটওয়্যার, বাজেট বা BOQ কাজ এবং নিরাপত্তার ফল। সাইট বা ডিজাইন প্যাকেজ চালানোর প্রমাণ খোঁজে নিয়োগকর্তা।"], ["সব সফটওয়্যারের নাম লিখব?", "যেসব টুল প্রকৃত প্রকল্পে আত্মবিশ্বাসের সঙ্গে ব্যবহার করেন সেগুলোই লিখুন—AutoCAD, Primavera, Revit বা Excel। ইন্টারভিউতে ব্যাখ্যা করতে প্রস্তুত থাকুন।"], ["ইঞ্জিনিয়ারিং পদের জন্য কোন টেমপ্লেট ভালো?", "Modern দক্ষতা-প্রথম পরিষ্কার লেআউট দেয়; আনুষ্ঠানিক আবেদনে Professional রক্ষণশীল বিকল্প।"]],
    },
  },
  {
    slug: "fresher-cv",
    template: "minimal",
    exampleSlug: "student",
    guideSlug: "no-experience-cv",
    sampleRole: { en: "Graduate Trainee (Fresher)", bn: "গ্র্যাজুয়েট ট্রেইনি (ফ্রেশার)" },
    sampleCompany: { en: "Internship / Project Team", bn: "ইন্টার্নশিপ / প্রকল্প দল" },
    preload: { kind: "example", exampleSlug: "student", tailor: true },
    en: {
      seoTitle: "Fresher CV Example & Free Maker — No Experience | QuickCV.cv",
      seoDescription: "Make a fresher CV with education, projects, internships and skills when you have little work experience. Free editable sample and PDF download.",
      title: "Fresher CV (No Experience)",
      eyebrow: "Fresher CV guide",
      intro: "As a fresher, your CV should prove potential: education, projects, internships, volunteering and the skills you can use from week one. Keep it one page and make every line specific.",
      include: ["Target role and availability", "Education with results and relevant coursework", "Academic or personal projects", "Internship, part-time or volunteer work", "Tools and software you can use", "Languages and communication skills", "Certificates or training", "Academic or project referee"],
      objective: "Recent graduate seeking an entry-level trainee role where my coursework, projects and internship experience can contribute from the first month.",
      duties: ["Completed a 3-month internship supporting daily team reports and data entry.", "Led a 4-person university project and delivered it two days early.", "Built a small spreadsheet tracker that saved 5 hours of manual work weekly.", "Volunteered at 3 campus events handling registration and participant support."],
      structure: [{ label: "Contact and target role", detail: "Name, phone, email, location and the role you are applying for." }, { label: "Fresher objective", detail: "Two lines on your qualification, strongest project and availability." }, { label: "Education", detail: "Degree, institution, graduation year, result and relevant modules." }, { label: "Projects and experience", detail: "Academic projects, internships, part-time or volunteer work with results." }, { label: "Skills and referees", detail: "Software, languages, certificates and an academic or project referee." }],
      faqs: [["How do I write a CV with no experience?", "Use education, projects, internships, volunteering and skills to show what you can do. Give each item a concrete result instead of listing duties."], ["Should a fresher CV be one page?", "Yes. One clear page is the standard for freshers and keeps the reader focused on your strongest evidence."], ["Which template is best for a fresher?", "Minimal is clean and ATS-friendly; Professional works well for banks and corporates. Both let you add projects and education cleanly."]],
    },
    bn: {
      seoTitle: "ফ্রেশার CV নমুনা ও ফ্রি নির্মাতা — অভিজ্ঞতা ছাড়া | QuickCV.cv",
      seoDescription: "অভিজ্ঞতা কম থাকলেও শিক্ষা, প্রকল্প, ইন্টার্নশিপ ও দক্ষতাসহ ফ্রেশার CV তৈরি করুন। ফ্রি সম্পাদনাযোগ্য নমুনা ও PDF ডাউনলোড।",
      title: "ফ্রেশার CV (অভিজ্ঞতা ছাড়া)",
      eyebrow: "ফ্রেশার CV গাইড",
      intro: "ফ্রেশার হিসেবে CV-তে সম্ভাবনা প্রমাণ করুন: শিক্ষা, প্রকল্প, ইন্টার্নশিপ, স্বেচ্ছাসেবা এবং প্রথম দিন থেকেই ব্যবহারযোগ্য দক্ষতা। এক পৃষ্ঠায় রাখুন এবং প্রতিটি লাইন নির্দিষ্ট করুন।",
      include: ["লক্ষ্য পদ ও কাজ শুরুর সময়", "ফলাফল ও প্রাসঙ্গিক কোর্সসহ শিক্ষা", "একাডেমিক বা ব্যক্তিগত প্রকল্প", "ইন্টার্নশিপ, খণ্ডকালীন বা স্বেচ্ছাসেবা কাজ", "যে টুল ও সফটওয়্যার ব্যবহার করতে পারেন", "ভাষা ও যোগাযোগ দক্ষতা", "সার্টিফিকেট বা প্রশিক্ষণ", "শিক্ষক বা প্রকল্পের রেফারি"],
      objective: "সদ্য স্নাতক, এন্ট্রি-লেভেল ট্রেইনি পদ খুঁজছি যেখানে আমার কোর্স, প্রকল্প ও ইন্টার্নশিপের অভিজ্ঞতা প্রথম মাস থেকেই অবদান রাখতে পারবে।",
      duties: ["৩ মাসের ইন্টার্নশিপে দৈনিক দলীয় প্রতিবেদন ও ডেটা এন্ট্রিতে সহায়তা করেছি।", "৪ জনের বিশ্ববিদ্যালয় প্রকল্পে নেতৃত্ব দিয়ে দুই দিন আগে জমা দিয়েছি।", "ছোট স্প্রেডশিট ট্র্যাকার তৈরি করে সপ্তাহে ৫ ঘণ্টা ম্যানুয়াল কাজ বাঁচিয়েছি।", "৩টি ক্যাম্পাস অনুষ্ঠানে রেজিস্ট্রেশন ও অংশগ্রহণকারীদের সহায়তায় স্বেচ্ছাসেবা করেছি।"],
      structure: [{ label: "যোগাযোগ ও লক্ষ্য পদ", detail: "নাম, ফোন, ইমেইল, অবস্থান এবং যে পদে আবেদন করছেন।" }, { label: "ফ্রেশার উদ্দেশ্য", detail: "যোগ্যতা, সবচেয়ে শক্তিশালী প্রকল্প ও কাজ শুরুর সময় নিয়ে দুই লাইন।" }, { label: "শিক্ষা", detail: "ডিগ্রি, প্রতিষ্ঠান, পাসের সাল, ফলাফল ও প্রাসঙ্গিক বিষয়।" }, { label: "প্রকল্প ও অভিজ্ঞতা", detail: "একাডেমিক প্রকল্প, ইন্টার্নশিপ, খণ্ডকালীন বা স্বেচ্ছাসেবা কাজ ও ফলাফল।" }, { label: "দক্ষতা ও রেফারি", detail: "সফটওয়্যার, ভাষা, সার্টিফিকেট এবং শিক্ষক বা প্রকল্পের রেফারি।" }],
      faqs: [["অভিজ্ঞতা ছাড়া CV কীভাবে লিখব?", "শিক্ষা, প্রকল্প, ইন্টার্নশিপ, স্বেচ্ছাসেবা ও দক্ষতা দিয়ে আপনি কী করতে পারেন তা দেখান। শুধু দায়িত্বের তালিকার বদলে প্রতিটি কাজের নির্দিষ্ট ফল লিখুন।"], ["ফ্রেশার CV কি এক পৃষ্ঠার হওয়া উচিত?", "হ্যাঁ। এক পরিষ্কার পৃষ্ঠা ফ্রেশারদের জন্য মানসম্মত এবং পাঠকের মনোযোগ আপনার শক্তিশালী প্রমাণে রাখে।"], ["ফ্রেশারের জন্য কোন টেমপ্লেট ভালো?", "Minimal পরিষ্কার ও ATS-বান্ধব; ব্যাংক ও কর্পোরেট আবেদনে Professional ভালো। দুটোতেই প্রকল্প ও শিক্ষা সুন্দরভাবে বসে।"]],
    },
  },
  {
    slug: "student-cv",
    template: "minimal",
    exampleSlug: "student",
    guideSlug: "no-experience-cv",
    sampleRole: { en: "Student / First Job", bn: "শিক্ষার্থী / প্রথম চাকরি" },
    preload: { kind: "example", exampleSlug: "student" },
    en: {
      seoTitle: "Student CV Example & Free Maker — First Job & Internship | QuickCV.cv",
      seoDescription: "Create a student CV for internships, part-time or first jobs with projects, volunteering, activities and skills. Free editable example and PDF.",
      title: "Student CV (Internship & First Job)",
      eyebrow: "Student CV guide",
      intro: "A student CV should show what you have done beyond classes: projects, societies, volunteering, part-time work and the tools you use. Keep it short and honest.",
      include: ["Clear target (internship, part-time or first job)", "Degree, year and relevant modules", "Class projects and coursework", "Clubs, societies and volunteering", "Part-time, freelance or family business work", "Software and social media skills", "Languages and certificates", "Availability during term and holidays"],
      objective: "Third-year business student seeking a first internship where I can apply Excel, research and event coordination skills learned through coursework and volunteering.",
      duties: ["Helped organise 5 community events with 200+ attendees.", "Managed registration and participant lists in Excel.", "Led a 5-person team and delivered a campaign plan graded 18/20.", "Supported social media posting for a student society."],
      structure: [{ label: "Contact and availability", detail: "Name, phone, email, location and term/holiday availability." }, { label: "Student objective", detail: "What you study, what role you want and your strongest skill." }, { label: "Education", detail: "Degree, year, institution, expected graduation and relevant modules." }, { label: "Projects and activities", detail: "Course projects, societies, volunteering and part-time work with results." }, { label: "Skills and referees", detail: "Software, languages, certificates and a lecturer or supervisor reference." }],
      faqs: [["What should a student CV include?", "Education, projects, societies, volunteering, part-time work, skills and availability. Show what you contributed, not just that you attended."], ["Can I use a student CV for an internship?", "Yes. Tailor the objective to the internship, highlight relevant modules and projects, and mention your available dates."], ["How long should a student CV be?", "One page is enough. Minimal and Professional templates keep it clean and easy for recruiters to scan."]],
    },
    bn: {
      seoTitle: "শিক্ষার্থী CV নমুনা ও ফ্রি নির্মাতা — ইন্টার্নশিপ ও প্রথম চাকরি | QuickCV.cv",
      seoDescription: "ইন্টার্নশিপ, খণ্ডকালীন বা প্রথম চাকরির জন্য প্রকল্প, স্বেচ্ছাসেবা, কার্যক্রম ও দক্ষতাসহ শিক্ষার্থী CV তৈরি করুন। ফ্রি নমুনা ও PDF ডাউনলোড।",
      title: "শিক্ষার্থী CV (ইন্টার্নশিপ ও প্রথম চাকরি)",
      eyebrow: "শিক্ষার্থী CV গাইড",
      intro: "শিক্ষার্থীর CV-তে ক্লাসের বাইরে আপনি কী করেছেন তা দেখান: প্রকল্প, ক্লাব, স্বেচ্ছাসেবা, খণ্ডকালীন কাজ ও ব্যবহৃত টুল। সংক্ষিপ্ত ও সৎ রাখুন।",
      include: ["স্পষ্ট লক্ষ্য (ইন্টার্নশিপ, খণ্ডকালীন বা প্রথম চাকরি)", "ডিগ্রি, বর্ষ ও প্রাসঙ্গিক কোর্স", "ক্লাস প্রকল্প ও কোর্সওয়ার্ক", "ক্লাব, সংগঠন ও স্বেচ্ছাসেবা", "খণ্ডকালীন, ফ্রিল্যান্স বা পারিবারিক ব্যবসার কাজ", "সফটওয়্যার ও সোশ্যাল মিডিয়া দক্ষতা", "ভাষা ও সার্টিফিকেট", "শিক্ষাবর্ষ ও ছুটিতে কাজের সময়"],
      objective: "তৃতীয় বর্ষের ব্যবসায় শিক্ষা শিক্ষার্থী, প্রথম ইন্টার্নশিপ খুঁজছি যেখানে কোর্সওয়ার্ক ও স্বেচ্ছাসেবার মাধ্যমে শেখা Excel, গবেষণা ও অনুষ্ঠান সমন্বয়ের দক্ষতা কাজে লাগাতে পারব।",
      duties: ["২০০+ অংশগ্রহণকারীর ৫টি কমিউনিটি অনুষ্ঠান আয়োজনে সহায়তা করেছি।", "Excel-এ রেজিস্ট্রেশন ও অংশগ্রহণকারীর তালিকা পরিচালনা করেছি।", "৫ জনের দলে নেতৃত্ব দিয়ে ১৮/২০ নম্বর পাওয়া ক্যাম্পেইন পরিকল্পনা জমা দিয়েছি।", "শিক্ষার্থী সংগঠনের সোশ্যাল মিডিয়া পোস্টিংয়ে সহায়তা করেছি।"],
      structure: [{ label: "যোগাযোগ ও সময়", detail: "নাম, ফোন, ইমেইল, অবস্থান এবং শিক্ষাবর্ষ বা ছুটিতে প্রাপ্যতা।" }, { label: "শিক্ষার্থী উদ্দেশ্য", detail: "কী পড়ছেন, কোন পদ চান এবং আপনার সবচেয়ে শক্তিশালী দক্ষতা।" }, { label: "শিক্ষা", detail: "ডিগ্রি, বর্ষ, প্রতিষ্ঠান, সম্ভাব্য পাসের সাল ও প্রাসঙ্গিক কোর্স।" }, { label: "প্রকল্প ও কার্যক্রম", detail: "কোর্স প্রকল্প, সংগঠন, স্বেচ্ছাসেবা ও খণ্ডকালীন কাজের ফলাফল।" }, { label: "দক্ষতা ও রেফারি", detail: "সফটওয়্যার, ভাষা, সার্টিফিকেট এবং শিক্ষক বা সুপারভাইজারের রেফারেন্স।" }],
      faqs: [["শিক্ষার্থী CV-তে কী থাকা উচিত?", "শিক্ষা, প্রকল্প, সংগঠন, স্বেচ্ছাসেবা, খণ্ডকালীন কাজ, দক্ষতা ও প্রাপ্যতা। শুধু অংশ নেওয়ার কথা নয়, আপনি কী অবদান রেখেছেন তা দেখান।"], ["ইন্টার্নশিপের জন্য শিক্ষার্থী CV দেওয়া যাবে?", "হ্যাঁ। উদ্দেশ্য ইন্টার্নশিপ অনুযায়ী বানান, প্রাসঙ্গিক কোর্স ও প্রকল্প তুলে ধরুন এবং কাজের সম্ভাব্য তারিখ লিখুন।"], ["শিক্ষার্থী CV কত লম্বা হবে?", "এক পৃষ্ঠাই যথেষ্ট। Minimal ও Professional টেমপ্লেট পরিষ্কার রাখে, নিয়োগকর্তা সহজে দেখতে পারেন।"]],
    },
  },
];

export function getJobPack(slug: string): JobPack | undefined {
  return JOB_PACKS.find((p) => p.slug === slug);
}

export function getJobPackCopy(pack: JobPack, lang: string): JobPackCopy {
  return lang === "bn" ? pack.bn : pack.en;
}

export function jobPackMetadata(slug: string): { title: string; description: string; canonical: string } | undefined {
  const pack = getJobPack(slug);
  if (!pack) return undefined;
  return {
    title: pack.en.seoTitle,
    description: pack.en.seoDescription,
    canonical: `https://quickcv.cv/${pack.slug}`,
  };
}

export function jobPackJsonLd(slug: string) {
  const pack = getJobPack(slug);
  if (!pack) return null;
  const canonical = `https://quickcv.cv/${pack.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: pack.en.title,
        url: canonical,
        description: pack.en.seoDescription,
        inLanguage: ["en", "bn"],
      },
      {
        "@type": "FAQPage",
        mainEntity: pack.en.faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}

export function getJobPackSample(slug: string, lang: string): CVData | undefined {
  const pack = getJobPack(slug);
  if (!pack) return undefined;
  const copy = getJobPackCopy(pack, lang);
  const cvLang = (lang === "bn" ? "bn" : lang === "pt" || lang === "es" || lang === "fr" ? lang : "en") as CVData["language"];
  const role = lang === "bn" ? pack.sampleRole.bn : pack.sampleRole.en;
  const company = lang === "bn" ? (pack.sampleCompany?.bn ?? sampleBDEN.title) : (pack.sampleCompany?.en ?? "");
  const skills = lang === "bn" ? pack.sampleSkills?.bn : pack.sampleSkills?.en;

  if (pack.preload.kind === "bd") {
    const base = lang === "bn" ? sampleBDBN : sampleBDEN;
    return {
      ...base,
      title: role,
      summary: copy.objective,
      careerObjective: copy.objective,
      skills: skills ?? base.skills,
      experience: base.experience.map((item, index) =>
        index === 0
          ? { ...item, role, company: company || item.company, description: copy.duties.slice(0, 2).join("\n") }
          : item,
      ),
      education: pack.preload.education ?? base.education,
      template: pack.template,
      language: cvLang,
    };
  }

  const base = pack.preload.kind === "example"
    ? (getJobExample(pack.preload.exampleSlug ?? pack.exampleSlug, lang as CVData["language"])?.data ?? sampleCV)
    : sampleCV;

  const tailored = pack.preload.kind === "sample" || pack.preload.tailor
    ? {
        ...base,
        title: role,
        summary: copy.objective,
        skills: skills ?? base.skills,
        experience: base.experience.map((item, index) =>
          index === 0
            ? { ...item, role, company: company || item.company, description: copy.duties.slice(0, 2).join("\n") }
            : item,
        ),
      }
    : base;

  return { ...tailored, template: pack.template, language: cvLang };
}
