export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export type GuideLanguage = "en" | "pt" | "es" | "fr" | "bn";

export interface GuideBody { sections: GuideSection[]; faqs: [string, string][]; }

export interface Guide {
  slug: string;
  title: string;
  description: string;
  minutes: string;
  sections: GuideSection[];
  faqs: [string, string][];
  bodyTranslations?: Partial<Record<Exclude<GuideLanguage, "en">, GuideBody>>;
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "O que faz um resumo de CV", paragraphs: ["O resumo (também chamado perfil ou objetivo) aparece no início do CV, logo abaixo do seu nome. Os recrutadores dedicam apenas alguns segundos à primeira página: o resumo é a sua apresentação — quem é, qual é a sua prova mais forte e que função procura.", "Não é uma autobiografia nem uma lista dos seus objetivos profissionais. Responde a uma pergunta: «Porque devo continuar a ler?»"], bullets: ["Extensão: 2–4 frases, cerca de 40–60 palavras", "Tom: confiante e específico, nunca genérico", "Adapte-o: use o título da função e as palavras-chave do anúncio"] },
          { heading: "A fórmula que funciona", paragraphs: ["Use esta estrutura em três partes: (1) quem é e quantos anos de experiência tem; (2) a sua realização mais forte e mensurável; (3) o que pode oferecer a este empregador em particular."] , bullets: ["«Especialista de marketing com mais de 4 anos a desenvolver marcas locais através das redes sociais e do email.»", "«Aumentei o envolvimento no Instagram em 80% em 6 meses e geri campanhas pagas com um ROAS de 3×.»", "«Quero agora aplicar esta experiência numa marca de turismo em Sal.»"] },
          { heading: "Exemplos por profissão", paragraphs: ["Aproveite a estrutura e substitua os factos pelos seus:"] , bullets: ["Professor: «Professor do ensino básico com 6 anos de experiência a ajudar crianças a dominar a leitura e a matemática. Aumentei a taxa de aprovação na leitura do 3.º ano de 62% para 81% num ano. Reconhecido por aulas pacientes e estruturadas e pela comunicação semanal com os pais.»", "Programador: «Programador frontend (React/TypeScript) com mais de 3 anos a lançar aplicações web rápidas. Reconstruí um processo de pagamento que aumentou a conversão em 18% e reduziu o tempo de carregamento para 1,9 s. Valorizo o desempenho e componentes bem organizados.»", "Estudante: «Estudante de Gestão do 3.º ano à procura do primeiro estágio. Organizado, com bons conhecimentos de Excel e redes sociais, demonstrados em voluntariado e projetos de grupo. Disponível a tempo parcial durante o período letivo.»", "Motorista: «Motorista profissional (carta B/C) com 9 anos de experiência em carrinhas e miniautocarros. Sem acidentes nem reclamações de carga nos últimos 4 anos. Cuidadoso com a carga e fiável nos turnos.»"] },
          { heading: "Erros a evitar", paragraphs: ["Evite adjetivos vazios («trabalhador, dinâmico, espírito de equipa») se não os comprovar logo a seguir com um resultado. Não copie palavra por palavra a secção «Sobre» do LinkedIn se esta listar tarefas em vez de conquistas. E nunca envie o mesmo resumo em todas as candidaturas: adapte as palavras-chave ao empregador em cada candidatura."] }
        ],
        faqs: [["Qual deve ser o tamanho de um resumo de CV?", "2–4 frases (cerca de 40–60 palavras). O suficiente para demonstrar valor, mas curto para ser lido em cinco segundos."], ["Os estudantes devem escrever um resumo?", "Sim — destaque competências, projetos e voluntariado em vez do histórico profissional e indique o que procura (estágio ou primeiro emprego)."], ["Resumo ou objetivo — que título devo usar?", "Os CV modernos usam «Perfil» ou «Resumo». Os modelos QuickCV identificam esta secção como «Perfil» automaticamente em EN/PT/ES/FR."]]
      },
      es: {
        sections: [
          { heading: "Para qué sirve un resumen de CV", paragraphs: ["El resumen (también llamado perfil u objetivo) aparece al principio del CV, justo debajo de tu nombre. Los reclutadores dedican solo unos segundos a la primera pantalla: el resumen es tu presentación — quién eres, cuál es tu mejor prueba y qué puesto buscas.", "No es la historia de tu vida ni una lista de objetivos profesionales. Responde a una pregunta: «¿Por qué debería seguir leyendo?»"], bullets: ["Extensión: 2–4 frases, unas 40–60 palabras", "Tono: seguro y concreto, nunca genérico", "Adáptalo: refleja el nombre del puesto y las palabras clave de la oferta"] },
          { heading: "La fórmula que funciona", paragraphs: ["Utiliza esta estructura de tres partes: (1) quién eres y cuántos años de experiencia tienes; (2) tu logro más sólido y medible; (3) lo que puedes aportar a esa empresa en concreto."] , bullets: ["«Especialista en marketing con más de 4 años impulsando marcas locales mediante redes sociales y correo electrónico.»", "«Aumenté la interacción en Instagram un 80% en 6 meses y gestioné campañas de pago con un ROAS de 3×.»", "«Ahora quiero aportar esa experiencia a una marca turística de Sal.»"] },
          { heading: "Ejemplos por profesión", paragraphs: ["Toma la estructura y sustituye los datos por los tuyos:"] , bullets: ["Docente: «Maestro de primaria con 6 años ayudando a niños a dominar la lectura y las matemáticas. Elevé la tasa de aprobados de lectura de 3.º de 62% a 81% en un año. Destaco por mis clases pacientes y estructuradas y por informar semanalmente a las familias.»", "Desarrollador: «Desarrollador frontend (React/TypeScript) con más de 3 años creando aplicaciones web rápidas. Rediseñé un proceso de pago que elevó la conversión un 18% y redujo la carga a 1,9 s. Me centro en el rendimiento y los componentes claros.»", "Estudiante: «Estudiante de Empresa de 3.º curso que busca sus primeras prácticas. Organizado, ágil con Excel y redes sociales, con experiencia en voluntariado y proyectos en equipo. Disponible a tiempo parcial durante el curso.»", "Conductor: «Conductor profesional (permiso B/C) con 9 años de experiencia en furgonetas y minibuses. Cero accidentes o reclamaciones de carga en 4 años. Cuidadoso con la mercancía y fiable en los turnos.»"] },
          { heading: "Errores que debes evitar", paragraphs: ["Evita adjetivos vacíos («trabajador, dinámico, buen compañero») si no los demuestras con un dato a continuación. No copies literalmente el apartado «Acerca de» de LinkedIn si enumera tareas en lugar de logros. Y no envíes el mismo resumen a todas las candidaturas: incorpora las palabras clave de cada empresa."] }
        ],
        faqs: [["¿Cuánto debe ocupar un resumen de CV?", "2–4 frases (unas 40–60 palabras). Lo bastante largo para demostrar tu valor y lo bastante breve para leerse en cinco segundos."], ["¿Los estudiantes deben incluir un resumen?", "Sí: céntralo en habilidades, proyectos y voluntariado en lugar de experiencia laboral, e indica qué buscas (prácticas o primer empleo)."], ["¿Resumen u objetivo: qué encabezado conviene?", "Los CV actuales suelen usar «Perfil» o «Resumen». Las plantillas QuickCV muestran automáticamente «Perfil» en EN/PT/ES/FR."]]
      },
      fr: {
        sections: [
          { heading: "À quoi sert un résumé de CV", paragraphs: ["Le résumé (aussi appelé profil ou objectif) se trouve en haut de votre CV, juste sous votre nom. Les recruteurs ne consacrent que quelques secondes au premier écran : le résumé est votre poignée de main — qui vous êtes, votre preuve la plus convaincante et le poste visé.", "Ce n’est ni le récit de votre vie ni une liste d’objectifs professionnels. Il répond à une question : « Pourquoi devrais-je poursuivre ma lecture ? »"], bullets: ["Longueur : 2 à 4 phrases, environ 40 à 60 mots", "Ton : assuré et précis, jamais passe-partout", "Personnalisez-le : reprenez l’intitulé du poste et les mots-clés de l’offre"] },
          { heading: "La formule qui fonctionne", paragraphs: ["Suivez cette structure en trois parties : (1) votre profil et vos années d’expérience ; (2) votre réalisation la plus forte et mesurable ; (3) votre contribution à cet employeur en particulier."] , bullets: ["« Spécialiste marketing avec plus de 4 ans d’expérience dans le développement de marques locales via les réseaux sociaux et l’email. »", "« Engagement Instagram augmenté de 80 % en 6 mois et campagnes payantes gérées avec un ROAS de 3×. »", "« Je souhaite maintenant mettre cette méthode au service d’une marque touristique à Sal. »"] },
          { heading: "Exemples par métier", paragraphs: ["Reprenez la structure et remplacez les faits par les vôtres :"] , bullets: ["Enseignant : « Professeur des écoles avec 6 ans d’expérience pour accompagner les enfants en lecture et en mathématiques. Taux de réussite en lecture en CE2 passé de 62 % à 81 % en un an. Réputé pour des cours patients et structurés et des échanges hebdomadaires avec les parents. »", "Développeur : « Développeur frontend (React/TypeScript) avec plus de 3 ans d’expérience dans la livraison d’applications web rapides. Refonte du paiement ayant augmenté la conversion de 18 % et réduit le chargement à 1,9 s. Attaché à la performance et à des composants clairs. »", "Étudiant : « Étudiant en gestion (3e année) à la recherche d’un premier stage. Organisé, à l’aise avec Excel et les réseaux sociaux, compétences mises en pratique en bénévolat et en projets collectifs. Disponible à temps partiel pendant les cours. »", "Chauffeur : « Chauffeur professionnel (permis B/C) avec 9 ans d’expérience en fourgonnettes et minibus. Aucun accident ni litige de marchandises en 4 ans. Prudent avec les chargements et fiable dans les horaires. »"] },
          { heading: "Les erreurs à éviter", paragraphs: ["Évitez les adjectifs creux (« travailleur, dynamique, esprit d’équipe ») s’ils ne sont pas immédiatement étayés par un résultat chiffré. Ne copiez pas mot pour mot votre rubrique LinkedIn « Infos » si elle énumère des tâches plutôt que des réussites. Enfin, ne réutilisez jamais le même résumé pour chaque candidature : adaptez les mots-clés à chaque employeur."] }
        ],
        faqs: [["Quelle longueur donner à un résumé de CV ?", "2 à 4 phrases (environ 40 à 60 mots). Assez pour prouver votre valeur, assez court pour être lu en cinq secondes."], ["Les étudiants doivent-ils rédiger un résumé ?", "Oui : mettez en avant vos compétences, projets et engagements bénévoles plutôt que votre parcours professionnel, et précisez ce que vous recherchez (stage ou premier emploi)."], ["Résumé ou objectif : quel titre choisir ?", "Les CV modernes utilisent « Profil » ou « Résumé ». Les modèles QuickCV affichent automatiquement « Profil » en EN/PT/ES/FR."]]
      },
      bn: {
        sections: [
          { heading: "CV সামারি কী কাজে লাগে", paragraphs: ["সামারি (যাকে প্রোফাইল বা অবজেক্টিভও বলা হয়) আপনার নামের ঠিক নিচে CV-এর শুরুতে থাকে। নিয়োগকর্তারা প্রথম অংশটি দেখতে মাত্র কয়েক সেকেন্ড সময় দেন। তাই সামারিতে সংক্ষেপে তুলে ধরুন আপনি কে, আপনার সবচেয়ে শক্তিশালী অর্জন কী এবং কোন পদের জন্য আবেদন করছেন।", "এটি আপনার জীবনের গল্প বা চাকরির লক্ষ্যগুলোর তালিকা নয়। এটি একটি প্রশ্নের উত্তর দেয়: “কেন নিয়োগকর্তা আপনার CV পড়া চালিয়ে যাবেন?”"], bullets: ["দৈর্ঘ্য: ২–৪টি বাক্য, প্রায় ৪০–৬০ শব্দ", "ভঙ্গি: আত্মবিশ্বাসী ও নির্দিষ্ট, কখনোই গতানুগতিক নয়", "পদের সঙ্গে মিলিয়ে লিখুন: চাকরির বিজ্ঞপ্তির পদবী ও কীওয়ার্ড ব্যবহার করুন"] },
          { heading: "কার্যকর লেখার সূত্র", paragraphs: ["তিনটি অংশে লিখুন: (১) আপনি কে এবং কত বছরের অভিজ্ঞতা; (২) আপনার সবচেয়ে উল্লেখযোগ্য পরিমাপযোগ্য অর্জন; (৩) নির্দিষ্ট নিয়োগকর্তার জন্য আপনি কী অবদান রাখতে পারবেন।"] , bullets: ["“সোশ্যাল মিডিয়া ও ইমেইলের মাধ্যমে স্থানীয় ব্র্যান্ডের প্রসারে ৪ বছরের বেশি অভিজ্ঞতাসম্পন্ন মার্কেটিং বিশেষজ্ঞ।”", "“৬ মাসে Instagram-এ এনগেজমেন্ট ৮০% বাড়িয়েছি এবং ৩× ROAS-সহ পেইড ক্যাম্পেইন পরিচালনা করেছি।”", "“এখন সেই অভিজ্ঞতা Sal-এর একটি পর্যটন ব্র্যান্ডে কাজে লাগাতে চাই।”"] },
          { heading: "পেশাভিত্তিক উদাহরণ", paragraphs: ["এই কাঠামো অনুসরণ করুন, তবে তথ্যগুলো নিজের অভিজ্ঞতা দিয়ে বদলে নিন:"] , bullets: ["শিক্ষক: “৬ বছরের অভিজ্ঞতাসম্পন্ন প্রাথমিক শিক্ষক; শিশুদের পড়া ও গণিত শেখায় সহায়তা করি। এক বছরে তৃতীয় শ্রেণির পড়ার পরীক্ষায় পাসের হার ৬২% থেকে ৮১%-এ উন্নীত করেছি। ধৈর্যশীল, পরিকল্পিত পাঠদান ও অভিভাবকদের সাপ্তাহিক আপডেটের জন্য পরিচিত।”", "ডেভেলপার: “React/TypeScript-এ ৩ বছরের বেশি অভিজ্ঞতাসম্পন্ন ফ্রন্টএন্ড ডেভেলপার। চেকআউট নতুনভাবে তৈরি করে কনভার্সন ১৮% বাড়িয়েছি এবং লোডিং সময় ১.৯ সেকেন্ডে নামিয়েছি। পারফরম্যান্স ও পরিচ্ছন্ন কম্পোনেন্টে গুরুত্ব দিই।”", "শিক্ষার্থী: “প্রথম ইন্টার্নশিপের সন্ধানে তৃতীয় বর্ষের ব্যবসায় শিক্ষা শিক্ষার্থী। সংগঠিত, Excel ও সোশ্যাল মিডিয়ায় দক্ষ; স্বেচ্ছাসেবা ও দলীয় প্রকল্পে এসব দক্ষতা কাজে লাগিয়েছি। শিক্ষাবর্ষে খণ্ডকালীন কাজের জন্য উপলব্ধ।”", "চালক: “ভ্যান ও মিনিবাস চালনায় ৯ বছরের অভিজ্ঞতাসম্পন্ন পেশাদার চালক (লাইসেন্স B/C)। গত ৪ বছরে কোনো দুর্ঘটনা বা পণ্যসংক্রান্ত দাবি নেই। পণ্যের নিরাপত্তায় যত্নবান এবং শিফটে নির্ভরযোগ্য।”"] },
          { heading: "যেসব ভুল এড়িয়ে চলবেন", paragraphs: ["“পরিশ্রমী, উদ্যমী, দলবদ্ধভাবে কাজ করতে পারি”—এ ধরনের ফাঁপা বিশেষণ ব্যবহার করবেন না, যদি পরের অংশে সংখ্যাসহ প্রমাণ দিতে না পারেন। LinkedIn-এর “About” অংশ হুবহু কপি করবেন না, বিশেষ করে সেখানে যদি অর্জনের বদলে শুধু দায়িত্বের তালিকা থাকে। প্রতিটি চাকরির আবেদনে একই সামারি পাঠাবেন না; নিয়োগকর্তার বিজ্ঞপ্তি অনুযায়ী কীওয়ার্ড বদলান।"] }
        ],
        faqs: [["CV সামারি কত বড় হওয়া উচিত?", "২–৪টি বাক্য (প্রায় ৪০–৬০ শব্দ)। নিজের যোগ্যতা প্রমাণ করার মতো যথেষ্ট, আবার পাঁচ সেকেন্ডে পড়ে ফেলার মতো সংক্ষিপ্ত।"], ["শিক্ষার্থীদের কি সামারি লেখা উচিত?", "হ্যাঁ। চাকরির অভিজ্ঞতার বদলে দক্ষতা, প্রকল্প ও স্বেচ্ছাসেবার অভিজ্ঞতা তুলে ধরুন এবং কী খুঁজছেন (ইন্টার্নশিপ বা প্রথম চাকরি) তা লিখুন।"], ["Summary নাকি Objective—কোন শিরোনাম ব্যবহার করব?", "আধুনিক CV-তে সাধারণত “Profile” বা “Summary” ব্যবহার করা হয়। QuickCV টেমপ্লেটে EN/PT/ES/FR ভাষায় স্বয়ংক্রিয়ভাবে “Profile” দেখানো হয়।"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "Como funciona realmente a filtragem ATS", paragraphs: ["Um sistema de rastreamento de candidaturas (ATS) analisa o seu CV à procura de termos relacionados com a função — competências, ferramentas, certificações e cargos — e compara-o com os de outros candidatos. Se as palavras usadas pelo empregador não aparecerem no seu CV, pode ter qualificações e, ainda assim, ser excluído.", "A boa notícia: os ATS modernos leem perfeitamente texto simples e bem formatado, como os PDFs do QuickCV. O que importa é o vocabulário, não truques."] },
          { heading: "Passo 1: Analise o anúncio de emprego", paragraphs: ["Leia a oferta duas vezes. Na primeira, identifique os requisitos obrigatórios; na segunda, procure substantivos repetidos — essas repetições são palavras-chave."] , bullets: ["Cargo e sinónimos (por exemplo, «Rececionista», «Assistente de front office»)", "Ferramentas e programas mencionados (Excel, PMS, CRM, AutoCAD, Figma…)", "Certificações e licenças (BLS, carta C, Primavera)", "Competências mencionadas duas ou mais vezes no anúncio"] },
          { heading: "Passo 2: Integre as palavras-chave naturalmente", paragraphs: ["Coloque os termos mais importantes na linha do cargo, no resumo e na secção de competências; depois, repita-os nos pontos da experiência quando forem verdadeiros. Nunca inclua uma competência que não consiga explicar numa entrevista."] , bullets: ["Bom: «Reconciliei mais de 300 faturas por mês no Primavera» (palavra-chave + prova)", "Mau: uma lista de palavras-chave no fim que contradiz a sua experiência", "Mantenha a grafia e os termos: use «atendimento ao cliente» e «apoio ao cliente» se ambos aparecerem"] },
          { heading: "Passo 3: Formate para máquinas e pessoas", paragraphs: ["Use títulos convencionais (Experiência, Formação, Competências), evite tabelas ou imagens com texto essencial e exporte um PDF com texto selecionável. Os PDFs do QuickCV usam texto real e títulos convencionais em EN/PT/ES/FR, exatamente o que os leitores ATS esperam."] }
        ],
        faqs: [["O que é keyword stuffing?", "É repetir palavras de forma artificial para manipular o filtro. Os recrutadores percebem-no e pode levar à rejeição — associe sempre as palavras-chave a conquistas reais."], ["As fotografias prejudicam a leitura pelo ATS?", "Não. Os sistemas normalmente ignoram a imagem e leem o texto à sua volta. Mantenha toda a informação importante em texto, nunca dentro da fotografia."], ["Qual é o modelo QuickCV mais seguro para ATS?", "Compact é o layout mais denso e compatível com ATS; Professional e Minimal também são excelentes. Os seis modelos usam texto real e títulos convencionais."]]
      },
      es: {
        sections: [
          { heading: "Cómo funciona realmente el filtrado ATS", paragraphs: ["Un sistema de seguimiento de candidatos (ATS) analiza tu CV en busca de términos relacionados con el puesto — habilidades, herramientas, certificaciones y cargos — y te compara con otros candidatos. Si las palabras que utiliza la empresa no aparecen en tu CV, puedes estar cualificado y aun así quedar descartado.", "La buena noticia: los ATS modernos leen sin problemas el texto limpio, como los PDF de QuickCV. La clave es el vocabulario, no los trucos."] },
          { heading: "Paso 1: Analiza la oferta de empleo", paragraphs: ["Lee la oferta dos veces. Primero identifica los requisitos imprescindibles; después busca los sustantivos que se repiten: esas repeticiones son palabras clave."] , bullets: ["Nombre del puesto y sinónimos (por ejemplo, «Recepcionista», «Auxiliar de recepción»)", "Herramientas y programas mencionados (Excel, PMS, CRM, AutoCAD, Figma…)", "Certificaciones y permisos (BLS, permiso C, Primavera)", "Habilidades que aparecen dos o más veces en la oferta"] },
          { heading: "Paso 2: Integra las palabras clave con naturalidad", paragraphs: ["Incluye los términos más importantes en el título profesional, el resumen y la sección de habilidades; después, refléjalos en los puntos de experiencia cuando sea cierto. Nunca añadas una habilidad que no puedas explicar en una entrevista."] , bullets: ["Bien: «Concilié más de 300 facturas al mes en Primavera» (palabra clave + prueba)", "Mal: una lista de palabras clave al final que contradice tu experiencia", "Mantén términos y escritura: usa «atención al cliente» y «soporte al cliente» si aparecen ambos"] },
          { heading: "Paso 3: Da formato para máquinas y personas", paragraphs: ["Utiliza encabezados habituales (Experiencia, Formación, Habilidades), evita tablas o imágenes que contengan texto esencial y exporta un PDF con texto seleccionable. Los PDF de QuickCV contienen texto real y encabezados estándar en EN/PT/ES/FR, justo lo que esperan los lectores ATS."] }
        ],
        faqs: [["¿Qué es el keyword stuffing?", "Repetir palabras de forma artificial para manipular el filtro. Los reclutadores lo detectan y puede provocar un rechazo: acompaña siempre las palabras clave con logros reales."], ["¿Las fotos perjudican la lectura ATS?", "No. Los sistemas suelen ignorar la imagen y leer el texto que la rodea. Mantén toda la información importante como texto, nunca dentro de la foto."], ["¿Qué plantilla de QuickCV es más segura para ATS?", "Compact es el diseño más denso y compatible con ATS; Professional y Minimal también son excelentes. Las seis plantillas utilizan texto real y encabezados estándar."]]
      },
      fr: {
        sections: [
          { heading: "Comment fonctionne réellement le filtrage ATS", paragraphs: ["Un logiciel de suivi des candidatures (ATS) analyse votre CV pour repérer les termes liés au poste — compétences, outils, certifications et intitulés — puis le compare à ceux des autres candidats. Si les mots employés par l’entreprise ne figurent pas dans votre CV, vous pouvez être qualifié et tout de même être écarté.", "Bonne nouvelle : les ATS modernes lisent parfaitement le texte clair et structuré, comme les PDF QuickCV. Tout se joue sur le vocabulaire, pas sur des astuces."] },
          { heading: "Étape 1 : décortiquez l’offre d’emploi", paragraphs: ["Lisez l’annonce deux fois. Repérez d’abord les exigences indispensables, puis les noms qui reviennent souvent : ces répétitions sont vos mots-clés."] , bullets: ["Intitulé du poste et synonymes (par ex. « Réceptionniste », « Assistant d’accueil »)", "Outils et logiciels cités (Excel, PMS, CRM, AutoCAD, Figma…)", "Certifications et permis (BLS, permis C, Primavera)", "Compétences mentionnées au moins deux fois dans l’annonce"] },
          { heading: "Étape 2 : intégrez les mots-clés naturellement", paragraphs: ["Placez les termes essentiels dans l’intitulé, le résumé et la rubrique Compétences, puis reprenez-les dans vos expériences lorsqu’ils correspondent réellement à votre parcours. N’indiquez jamais une compétence que vous ne pourriez pas expliquer en entretien."] , bullets: ["Bon : « Rapprochement de plus de 300 factures par mois dans Primavera » (mot-clé + preuve)", "Mauvais : une accumulation de mots-clés en bas de page qui contredit votre expérience", "Respectez les variantes : utilisez « service client » et « assistance clientèle » si les deux figurent dans l’annonce"] },
          { heading: "Étape 3 : soignez la mise en page pour les logiciels et les humains", paragraphs: ["Utilisez des rubriques classiques (Expérience, Formation, Compétences), évitez les tableaux ou images contenant des informations essentielles et exportez un PDF dont le texte peut être sélectionné. Les PDF QuickCV contiennent du vrai texte et des titres standard en EN/PT/ES/FR, exactement ce qu’attendent les analyseurs ATS."] }
        ],
        faqs: [["Qu’est-ce que le bourrage de mots-clés ?", "Répéter artificiellement des termes pour tromper le filtre. Les recruteurs le repèrent et cela peut entraîner un refus : associez toujours les mots-clés à des réalisations réelles."], ["Les photos nuisent-elles à l’analyse ATS ?", "Non. Les logiciels ignorent généralement l’image et lisent le texte autour. Gardez toutes les informations importantes sous forme de texte, jamais dans la photo."], ["Quel modèle QuickCV est le plus adapté aux ATS ?", "Compact est la mise en page la plus dense et compatible ATS ; Professional et Minimal sont également excellents. Les six modèles utilisent du vrai texte et des rubriques standard."]]
      },
      bn: {
        sections: [
          { heading: "ATS ফিল্টারিং যেভাবে কাজ করে", paragraphs: ["Applicant Tracking System (ATS) আপনার CV-তে পদের সঙ্গে সম্পর্কিত শব্দ—দক্ষতা, টুল, সার্টিফিকেশন ও পদবী—খুঁজে দেখে এবং অন্য আবেদনকারীদের সঙ্গে তুলনা করে। নিয়োগকর্তার বিজ্ঞপ্তিতে ব্যবহৃত শব্দগুলো CV-তে না থাকলে যোগ্যতা থাকা সত্ত্বেও আপনি বাছাই থেকে বাদ পড়তে পারেন।", "ভালো খবর হলো, আধুনিক ATS পরিষ্কার ও সঠিকভাবে সাজানো টেক্সট—যেমন QuickCV-এর PDF—সহজেই পড়ে। এখানে কৌশল নয়, সঠিক শব্দচয়নই মূল বিষয়।"] },
          { heading: "ধাপ ১: চাকরির বিজ্ঞপ্তি থেকে কীওয়ার্ড খুঁজুন", paragraphs: ["বিজ্ঞপ্তিটি দুইবার পড়ুন। প্রথমবার আবশ্যিক যোগ্যতাগুলো চিহ্নিত করুন, দ্বিতীয়বার বারবার ব্যবহৃত বিশেষ্য বা পদগুলো খুঁজুন—পুনরাবৃত্ত শব্দগুলোই গুরুত্বপূর্ণ কীওয়ার্ড।"] , bullets: ["পদের নাম ও সমার্থক শব্দ (যেমন “Receptionist”, “Front-office Assistant”)", "উল্লেখিত টুল ও সফটওয়্যার (Excel, PMS, CRM, AutoCAD, Figma…)", "সার্টিফিকেশন ও লাইসেন্স (BLS, Licence C, Primavera)", "বিজ্ঞপ্তিতে দুই বা তার বেশি বার উল্লেখ করা দক্ষতা"] },
          { heading: "ধাপ ২: স্বাভাবিকভাবে কীওয়ার্ড যুক্ত করুন", paragraphs: ["গুরুত্বপূর্ণ শব্দগুলো পদের শিরোনাম, সামারি ও দক্ষতা অংশে রাখুন; এরপর সত্য হলে কাজের অভিজ্ঞতার বুলেটেও ব্যবহার করুন। এমন কোনো দক্ষতা লিখবেন না, যা ইন্টারভিউতে ব্যাখ্যা করতে পারবেন না।"] , bullets: ["ভালো: “Primavera-তে প্রতি মাসে ৩০০টির বেশি ইনভয়েস মিলিয়েছি” (কীওয়ার্ড + প্রমাণ)", "খারাপ: নিচে শুধু কীওয়ার্ডের তালিকা, যা আপনার অভিজ্ঞতার সঙ্গে মেলে না", "বানান ও শব্দের ভিন্নতা মিলিয়ে লিখুন: বিজ্ঞপ্তিতে দুটোই থাকলে “customer service” এবং “customer support” ব্যবহার করুন"] },
          { heading: "ধাপ ৩: সফটওয়্যার ও মানুষের উপযোগী ফরম্যাট দিন", paragraphs: ["প্রচলিত শিরোনাম ব্যবহার করুন (Experience, Education, Skills), গুরুত্বপূর্ণ লেখা টেবিল বা ছবির মধ্যে রাখবেন না এবং টেক্সট নির্বাচন করা যায় এমন PDF তৈরি করুন। QuickCV-এর PDF-তে আসল টেক্সট ও EN/PT/ES/FR ভাষায় প্রচলিত শিরোনাম থাকে—ATS পার্সার ঠিক এটাই আশা করে।"] }
        ],
        faqs: [["Keyword stuffing কী?", "ফিল্টারকে প্রভাবিত করতে অস্বাভাবিকভাবে একই শব্দ বারবার লেখা। নিয়োগকর্তারা এটি সহজেই ধরতে পারেন এবং এতে আবেদন বাতিল হতে পারে—প্রতিটি কীওয়ার্ডের সঙ্গে বাস্তব অর্জনের প্রমাণ দিন।"], ["ছবি কি ATS পড়তে সমস্যা করে?", "না। সাধারণত ATS ছবি উপেক্ষা করে আশপাশের টেক্সট পড়ে। গুরুত্বপূর্ণ তথ্য সবসময় টেক্সট হিসেবে লিখুন, ছবির ভেতরে নয়।"], ["ATS-এর জন্য কোন QuickCV টেমপ্লেট সবচেয়ে নিরাপদ?", "Compact সবচেয়ে ঘন ও ATS-উপযোগী লেআউট; Professional এবং Minimal-ও ভালো। ছয়টি টেমপ্লেটেই আসল টেক্সট ও প্রচলিত শিরোনাম ব্যবহৃত হয়।"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "Porque é que uma página funciona (sobretudo no início da carreira)", paragraphs: ["Os recrutadores decidem em segundos. Um CV conciso de uma página transmite clareza e respeito pelo tempo de quem o lê. Duas páginas são aceitáveis mais tarde, numa carreira sénior com décadas de experiência relevante — mas, se a segunda página só existe por causa de tarefas de 2012, elimine-as."] },
          { heading: "A regra da ordem de prioridade", paragraphs: ["Quando o espaço é limitado, proteja o conteúdo por esta ordem:"] , bullets: ["1. Cargo + resumo (a sua proposta de valor)", "2. Experiência mais recente e relevante — com números", "3. Competências alinhadas com o anúncio (para ATS)", "4. Formação e licenças", "5. Projetos, voluntariado e idiomas", "6. Tudo o resto — apenas se houver espaço"] },
          { heading: "O que cortar primeiro", paragraphs: ["Corte nesta ordem antes de reduzir o tamanho da letra:"] , bullets: ["Tarefas → conquistas («atendia telefones» → «mais de 80 hóspedes por dia, menos de 1% de erros no check-in»)", "Empregos com mais de cerca de 10 anos ou funções antigas sem relação (resuma numa linha)", "Passatempos e dados pessoais (data de nascimento, estado civil), salvo se forem esperados no mercado", "Referências («disponíveis mediante pedido» ocupa uma linha sem acrescentar valor)", "Qualquer ponto que não prove que consegue desempenhar esta função"] },
          { heading: "Inclua mais sem usar letras minúsculas", paragraphs: ["Junte pontos relacionados, use os rodapés em duas colunas para Competências/Idiomas e escolha um modelo pensado para aproveitar o espaço. O modelo Compact do QuickCV permite incluir visivelmente mais experiência numa página, mantendo o texto legível. O PDF fica numa página, a menos que o conteúdo realmente não caiba; nesse caso, a segunda página continua de forma organizada."] }
        ],
        faqs: [["Um CV de uma página é sempre obrigatório?", "Não. Profissionais séniores com mais de 15 anos de experiência relevante podem usar duas páginas. Para os restantes, uma página deve ser a opção padrão."], ["Que tamanho de letra é seguro?", "O texto principal deve equivaler a cerca de 9,5–11 pt. Se precisar de reduzir mais, corte conteúdo: letras minúsculas acabam por não ser lidas."], ["Que modelo permite incluir mais conteúdo?", "Compact (coluna única densa e competências em linha). Foi criado precisamente para históricos longos numa página."]]
      },
      es: {
        sections: [
          { heading: "Por qué funciona una página (sobre todo al principio de la carrera)", paragraphs: ["Los reclutadores deciden en segundos. Un CV claro de una página demuestra orden y respeto por su tiempo. Dos páginas son aceptables más adelante, en una trayectoria sénior con décadas de experiencia relevante; pero si la segunda página solo contiene tareas de 2012, elimínalas."] },
          { heading: "La regla del orden de prioridad", paragraphs: ["Cuando falta espacio, conserva el contenido en este orden:"] , bullets: ["1. Puesto + resumen (tu propuesta de valor)", "2. Experiencia más reciente y relevante, con cifras", "3. Habilidades que coinciden con la oferta (para ATS)", "4. Formación y permisos", "5. Proyectos, voluntariado e idiomas", "6. Todo lo demás, solo si queda espacio"] },
          { heading: "Qué debes recortar primero", paragraphs: ["Recorta en este orden antes de tocar el tamaño de letra:"] , bullets: ["Tareas → logros («contestaba llamadas» → «más de 80 huéspedes al día, menos del 1% de errores de registro»)", "Empleos de hace más de unos 10 años o trabajos antiguos no relacionados (resúmelos en una línea)", "Aficiones y datos personales (fecha de nacimiento, estado civil), salvo que el mercado los espere", "Referencias («disponibles a petición» ocupa una línea sin aportar valor)", "Cualquier punto que no demuestre que puedes hacer este trabajo"] },
          { heading: "Incluye más sin usar letra diminuta", paragraphs: ["Combina puntos relacionados, utiliza los pies de dos columnas para Habilidades/Idiomas y elige un diseño pensado para aprovechar el espacio. La plantilla Compact de QuickCV permite incluir bastante más trayectoria en una página sin perder legibilidad. El PDF seguirá teniendo una página salvo que el contenido realmente no quepa; en ese caso, la segunda continúa de forma ordenada."] }
        ],
        faqs: [["¿Un CV de una página es siempre obligatorio?", "No. Los profesionales sénior con más de 15 años de experiencia relevante pueden utilizar dos páginas. Para los demás, una página debería ser la opción predeterminada."], ["¿Qué tamaño de letra es adecuado?", "El texto principal debería equivaler aproximadamente a 9,5–11 pt. Si necesitas reducirlo más, recorta contenido: la letra diminuta se pasa por alto."], ["¿Qué plantilla permite incluir más contenido?", "Compact (columna única y densa, con habilidades en línea). Está diseñada precisamente para historiales largos en una página."]]
      },
      fr: {
        sections: [
          { heading: "Pourquoi une page suffit (surtout en début de carrière)", paragraphs: ["Les recruteurs se font une idée en quelques secondes. Un CV d’une page, bien resserré, montre votre clarté et votre respect du temps du lecteur. Deux pages conviennent plus tard à une carrière senior comptant des décennies d’expérience pertinente ; mais si la deuxième page ne contient que des tâches datant de 2012, supprimez-les."] },
          { heading: "La règle de l’ordre des priorités", paragraphs: ["Quand l’espace manque, conservez les éléments dans cet ordre :"] , bullets: ["1. Intitulé du poste + résumé (votre promesse)", "2. Expérience la plus récente et pertinente, avec des chiffres", "3. Compétences correspondant à l’annonce (pour l’ATS)", "4. Formation et permis", "5. Projets, bénévolat et langues", "6. Tout le reste, uniquement s’il reste de la place"] },
          { heading: "Que supprimer en premier", paragraphs: ["Suivez cet ordre avant de réduire la taille de police :"] , bullets: ["Tâches → réalisations (« répondais au téléphone » → « plus de 80 clients par jour, moins de 1 % d’erreurs d’enregistrement »)", "Emplois datant de plus d’environ 10 ans ou anciens postes sans rapport (résumez-les sur une ligne)", "Loisirs et informations personnelles (date de naissance, situation familiale), sauf si le marché les attend", "Références (« disponibles sur demande » prend une ligne inutilement)", "Tout point qui ne prouve pas votre capacité à occuper ce poste"] },
          { heading: "Faire tenir davantage sans réduire la police", paragraphs: ["Regroupez les points similaires, utilisez les pieds de page en deux colonnes pour les Compétences/Langues et choisissez une mise en page conçue pour être dense. Le modèle Compact de QuickCV permet de faire tenir nettement plus d’expérience sur une page tout en gardant un texte lisible. Le PDF reste sur une page sauf si le contenu ne peut réellement pas tenir ; dans ce cas, la deuxième page s’enchaîne proprement."] }
        ],
        faqs: [["Un CV d’une page est-il toujours obligatoire ?", "Non. Les profils seniors ayant plus de 15 ans d’expérience pertinente peuvent utiliser deux pages. Pour les autres, une page reste la règle par défaut."], ["Quelle taille de police choisir ?", "Le corps du texte doit correspondre à environ 9,5–11 pt. Si vous devez descendre en dessous, coupez du contenu : les caractères trop petits sont ignorés."], ["Quel modèle permet d’inclure le plus d’informations ?", "Compact (colonne unique dense, compétences intégrées). Il est précisément conçu pour les parcours longs sur une page."]]
      },
      bn: {
        sections: [
          { heading: "এক পৃষ্ঠার CV কেন কার্যকর (বিশেষ করে ক্যারিয়ারের শুরুতে)", paragraphs: ["নিয়োগকর্তারা কয়েক সেকেন্ডেই প্রাথমিক সিদ্ধান্ত নেন। পরিপাটি এক পৃষ্ঠার CV আপনার স্পষ্টতা এবং পাঠকের সময়ের প্রতি সম্মান প্রকাশ করে। দীর্ঘ ও প্রাসঙ্গিক অভিজ্ঞতাসম্পন্ন জ্যেষ্ঠ পেশাজীবীদের জন্য দুই পৃষ্ঠা গ্রহণযোগ্য; কিন্তু দ্বিতীয় পৃষ্ঠায় যদি শুধু ২০১২ সালের দায়িত্বের তালিকা থাকে, তা বাদ দিন।"] },
          { heading: "কোন তথ্য আগে রাখবেন", paragraphs: ["জায়গা কম হলে এই অগ্রাধিকার অনুযায়ী তথ্য রাখুন:"] , bullets: ["১. পদের নাম + সামারি (আপনার মূল যোগ্যতা)", "২. সবচেয়ে সাম্প্রতিক ও প্রাসঙ্গিক অভিজ্ঞতা—সংখ্যাসহ", "৩. বিজ্ঞপ্তির সঙ্গে মেলে এমন দক্ষতা (ATS-এর জন্য)", "৪. শিক্ষা ও লাইসেন্স", "৫. প্রকল্প, স্বেচ্ছাসেবা ও ভাষা", "৬. অন্যান্য তথ্য—জায়গা থাকলেই শুধু"] },
          { heading: "প্রথমে কী বাদ দেবেন", paragraphs: ["ফন্ট ছোট করার আগে এই ক্রমে বাদ দিন:"] , bullets: ["দায়িত্ব → অর্জন (“ফোন ধরতাম” → “প্রতিদিন ৮০ জনের বেশি অতিথি, চেক-ইনে ভুল ১%-এর কম”)", "প্রায় ১০ বছরের বেশি পুরোনো চাকরি বা অপ্রাসঙ্গিক আগের কাজ (এক লাইনে সংক্ষেপ করুন)", "শখ ও ব্যক্তিগত তথ্য (জন্মতারিখ, বৈবাহিক অবস্থা)—বাজারে প্রয়োজন না হলে", "রেফারেন্স (“চাহিদা অনুযায়ী দেওয়া হবে”)—এতে অকারণে এক লাইন যায়", "যে বুলেটটি এই কাজটি করতে পারবেন—এমন প্রমাণ দেয় না"] },
          { heading: "অক্ষর ছোট না করে আরও তথ্য রাখুন", paragraphs: ["সম্পর্কিত বুলেট একত্র করুন, দক্ষতা/ভাষার জন্য দুই কলামের ফুটার ব্যবহার করুন এবং ঘন কনটেন্টের উপযোগী লেআউট বেছে নিন। QuickCV-এর Compact টেমপ্লেটে পড়ার উপযোগী ফন্ট রেখেই এক পৃষ্ঠায় তুলনামূলক বেশি অভিজ্ঞতা রাখা যায়। কনটেন্ট সত্যিই না ধরলে তবেই দ্বিতীয় পৃষ্ঠা হবে; সে ক্ষেত্রে পরের পৃষ্ঠায় লেখা সুন্দরভাবে চলবে।"] }
        ],
        faqs: [["এক পৃষ্ঠার CV কি সবসময় বাধ্যতামূলক?", "না। ১৫ বছরের বেশি প্রাসঙ্গিক অভিজ্ঞতাসম্পন্ন জ্যেষ্ঠ পেশাজীবীরা দুই পৃষ্ঠা ব্যবহার করতে পারেন। অন্যদের জন্য এক পৃষ্ঠাই ডিফল্ট হওয়া উচিত।"], ["নিরাপদ ফন্ট সাইজ কত?", "মূল লেখার জন্য প্রায় ৯.৫–১১ pt সমমানের সাইজ রাখুন। এর চেয়ে ছোট করতে হলে লেখা কমান—খুব ছোট লেখা নিয়োগকর্তারা এড়িয়ে যেতে পারেন।"], ["কোন টেমপ্লেটে সবচেয়ে বেশি তথ্য রাখা যায়?", "Compact (ঘন এক কলাম, ইনলাইন দক্ষতা)। এক পৃষ্ঠায় দীর্ঘ অভিজ্ঞতা দেখানোর জন্যই এটি তৈরি।"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "A única estrutura de que precisa", paragraphs: ["Todas as boas cartas de apresentação respondem a três perguntas, por esta ordem:"] , bullets: ["Parágrafo 1 — Porque esta empresa e porquê agora: mostre que conhece algo específico sobre a organização", "Parágrafo 2 — Porque deve ser escolhido: apresente a sua prova mais relevante, com um número", "Parágrafo 3 — Adequação + próximo passo: explique porque faz sentido esta combinação e termine com confiança"] },
          { heading: "Frases de abertura que não aborrecem", paragraphs: ["«Venho por este meio candidatar-me…» não diz nada ao leitor. Comece com um gancho específico: um lançamento recente, um valor divulgado pela empresa ou um problema que a contratação pretende resolver."] , bullets: ["«A vossa nova rota para Sal precisa de alguém que consiga aumentar rapidamente as reservas — as minhas campanhas fizeram as marcações crescer 40% numa época.»", "«Li que estão a reforçar a equipa de cozinha para a época de eventos. Sou chef e já coordenei serviços para 200 pessoas sem perder um pedido.»", "Se o anúncio indicar o nome de alguém, dirija-se a essa pessoa pelo nome — nunca use «Exmo. Senhor/Exma. Senhora» sem necessidade."] },
          { heading: "O parágrafo de prova (onde a maioria das cartas falha)", paragraphs: ["Uma conquista vale mais do que cinco adjetivos. Escolha o ponto do seu CV com o maior resultado numérico e desenvolva-o em duas frases: qual era a dificuldade, o que fez e o que mudou. Depois pare — deixe o CV apresentar os detalhes."] , bullets: ["Fraco: «Sou trabalhador e gosto de trabalhar em equipa.»", "Forte: «Na minha última função reduzi os erros de check-in para menos de 1% ao reformular a folha de passagem de turno — os hóspedes notaram e mencionaram a melhoria nas avaliações.»"] },
          { heading: "Extensão e formato", paragraphs: ["Uma página, 250–350 palavras e as mesmas fontes do CV. Exporte para PDF com um nome de ficheiro claro (Firstname_Lastname_Cover_Letter.pdf). Se o anúncio disser «não enviar carta de apresentação», respeite: envie apenas o CV.", "Sugestão: reutilize o resumo do QuickCV como base do segundo parágrafo e adapte o primeiro a cada empregador. O nosso guia de ATS explica a parte das palavras-chave."] }
        ],
        faqs: [["Ainda é necessária uma carta de apresentação em 2026?", "Só quando for pedida — nesse caso, é importante porque poucos candidatos se dão ao trabalho. Quando é opcional, uma página concisa continua a distingui-lo."], ["Devo mencionar as expectativas salariais?", "Não, a menos que o anúncio o peça. Concentre a carta na adequação e nas provas; o salário pertence à negociação."], ["Posso reutilizar a mesma carta em todas as candidaturas?", "Não. O primeiro parágrafo deve mencionar algo específico de cada empregador. É precisamente esse parágrafo que os recrutadores verificam."]]
      },
      es: {
        sections: [
          { heading: "La única estructura que necesitas", paragraphs: ["Toda buena carta de presentación responde a tres preguntas, en este orden:"] , bullets: ["Párrafo 1 — Por qué esta empresa y por qué ahora: demuestra que conoces algo concreto de ella", "Párrafo 2 — Por qué tú: aporta tu prueba más relevante, con una cifra", "Párrafo 3 — Encaje + siguiente paso: explica por qué la combinación tiene sentido y termina con seguridad"] },
          { heading: "Frases iniciales que no aburren", paragraphs: ["«Me dirijo a ustedes para solicitar…» no aporta nada al lector. Empieza con un gancho concreto: un lanzamiento reciente, un valor que la empresa comunica o un problema que busca resolver con la contratación."] , bullets: ["«Vuestra nueva ruta a Sal necesita a alguien capaz de llenar plazas rápidamente: mis campañas aumentaron las reservas un 40% en una temporada.»", "«He leído que ampliáis el equipo de cocina para la temporada de eventos. Soy chef y he dirigido servicios de 200 comensales sin perder ninguna comanda.»", "Si la oferta nombra a una persona, dirígete a ella por su nombre; nunca uses «Estimado señor/señora» por defecto."] },
          { heading: "El párrafo de prueba (donde fallan la mayoría de las cartas)", paragraphs: ["Un logro vale más que cinco adjetivos. Elige el punto de tu CV con la cifra más importante y amplíalo en dos frases: qué era difícil, qué hiciste y qué cambió. Después, para; deja que el CV aporte los detalles."] , bullets: ["Débil: «Soy trabajador y sé trabajar en equipo.»", "Fuerte: «En mi último puesto reduje los errores de registro a menos del 1% al rediseñar la hoja de traspaso de turno; los huéspedes lo notaron y lo mencionaron en sus reseñas.»"] },
          { heading: "Extensión y formato", paragraphs: ["Una página, 250–350 palabras y las mismas fuentes que tu CV. Guárdala como PDF con un nombre claro (Firstname_Lastname_Cover_Letter.pdf). Si la oferta indica «no enviar carta de presentación», haz caso: envía solo el CV.", "Consejo: reutiliza tu resumen de QuickCV como base del segundo párrafo y adapta el primero a cada empresa. Nuestra guía ATS explica cómo trabajar las palabras clave."] }
        ],
        faqs: [["¿Sigue siendo necesaria una carta de presentación en 2026?", "Solo cuando la solicitan; entonces importa mucho porque pocos candidatos la preparan. Si es opcional, una página bien enfocada todavía te diferencia."], ["¿Debo mencionar mis expectativas salariales?", "No, salvo que la oferta lo pida. Centra la carta en el encaje y las pruebas; el salario se negocia después."], ["¿Puedo reutilizar la misma carta para todas las candidaturas?", "No. El primer párrafo debe mencionar algo concreto de cada empresa. Es el párrafo que los reclutadores comprueban de verdad."]]
      },
      fr: {
        sections: [
          { heading: "La seule structure dont vous avez besoin", paragraphs: ["Toute bonne lettre de motivation répond à trois questions, dans cet ordre :"] , bullets: ["Paragraphe 1 — Pourquoi cette entreprise, pourquoi maintenant : montrez que vous connaissez un élément précis de son activité", "Paragraphe 2 — Pourquoi vous : apportez votre preuve la plus pertinente, avec un chiffre", "Paragraphe 3 — Adéquation + suite : expliquez pourquoi cette collaboration a du sens et concluez avec assurance"] },
          { heading: "Des phrases d’ouverture qui ne lassent pas", paragraphs: ["« Je vous écris pour postuler… » n’apprend rien au lecteur. Commencez plutôt par un élément concret : un lancement récent, une valeur mise en avant par l’entreprise ou un problème qu’elle cherche à résoudre en recrutant."] , bullets: ["« Votre nouvelle liaison vers Sal a besoin d’une personne capable de remplir rapidement les places : mes campagnes ont augmenté les réservations de 40 % en une saison. »", "« J’ai lu que vous renforciez l’équipe de cuisine pour la saison des événements. Je suis chef et j’ai dirigé des services de 200 couverts sans oublier une commande. »", "Si l’annonce cite une personne, adressez-vous à elle par son nom — évitez le « Madame, Monsieur » générique."] },
          { heading: "Le paragraphe qui apporte la preuve (là où la plupart des lettres échouent)", paragraphs: ["Une réussite vaut mieux que cinq adjectifs. Choisissez la réalisation de votre CV qui comporte le chiffre le plus fort et développez-la en deux phrases : quelle était la difficulté, ce que vous avez fait et ce qui a changé. Puis arrêtez-vous — le CV donnera les détails."] , bullets: ["Faible : « Je suis travailleur et j’ai l’esprit d’équipe. »", "Fort : « Dans mon dernier poste, j’ai ramené les erreurs d’enregistrement sous 1 % en repensant la fiche de passation ; les clients l’ont remarqué et l’ont cité dans leurs avis. »"] },
          { heading: "Longueur et format", paragraphs: ["Une page, 250 à 350 mots et les mêmes polices que votre CV. Exportez en PDF avec un nom de fichier explicite (Firstname_Lastname_Cover_Letter.pdf). Si l’annonce précise « pas de lettre de motivation », respectez cette consigne et envoyez uniquement le CV.", "Conseil : reprenez votre résumé QuickCV comme base du deuxième paragraphe, puis adaptez le premier à chaque employeur. Notre guide ATS explique comment intégrer les mots-clés."] }
        ],
        faqs: [["Une lettre de motivation est-elle encore utile en 2026 ?", "Uniquement lorsqu’elle est demandée — elle compte alors beaucoup, car peu de candidats prennent le temps de la rédiger. Même facultative, une page concise peut vous démarquer."], ["Dois-je indiquer mes prétentions salariales ?", "Non, sauf si l’annonce le demande. Parlez de votre adéquation et de vos preuves ; le salaire se négocie ensuite."], ["Puis-je réutiliser la même lettre partout ?", "Non. Le premier paragraphe doit citer un élément propre à chaque employeur. C’est celui que les recruteurs vérifient réellement."]]
      },
      bn: {
        sections: [
          { heading: "প্রয়োজনীয় সহজ কাঠামো", paragraphs: ["ভালো কভার লেটার ধারাবাহিকভাবে তিনটি প্রশ্নের উত্তর দেয়:"] , bullets: ["প্রথম অনুচ্ছেদ—কেন এই প্রতিষ্ঠান, কেন এখন: প্রতিষ্ঠান সম্পর্কে নির্দিষ্ট কিছু জানেন তা দেখান", "দ্বিতীয় অনুচ্ছেদ—কেন আপনি: একটি সংখ্যা বা ফলাফলসহ সবচেয়ে প্রাসঙ্গিক যোগ্যতার প্রমাণ দিন", "তৃতীয় অনুচ্ছেদ—কাজের সঙ্গে সামঞ্জস্য ও পরবর্তী পদক্ষেপ: কেন এই নিয়োগটি উপযুক্ত তা ব্যাখ্যা করে আত্মবিশ্বাসের সঙ্গে শেষ করুন"] },
          { heading: "আকর্ষণীয় শুরুর বাক্য", paragraphs: ["“আমি এই পদের জন্য আবেদন করতে লিখছি”—এতে পাঠক নতুন কিছু জানতে পারেন না। বরং নির্দিষ্ট কোনো বিষয় দিয়ে শুরু করুন: সাম্প্রতিক কোনো উদ্যোগ, প্রতিষ্ঠানের ঘোষিত মূল্যবোধ অথবা নিয়োগের মাধ্যমে সমাধান করতে চাওয়া সমস্যা।"] , bullets: ["“Sal-এ আপনাদের নতুন রুটে দ্রুত আসন পূরণ করতে পারেন এমন কাউকে প্রয়োজন—আমার ক্যাম্পেইন এক মৌসুমে বুকিং ৪০% বাড়িয়েছে।”", "“জেনেছি, ইভেন্ট মৌসুমের জন্য আপনারা কিচেন টিম বড় করছেন। আমি একজন শেফ; ২০০ জনের খাবারের সার্ভিসে কোনো অর্ডার বাদ না দিয়ে কাজ পরিচালনা করেছি।”", "বিজ্ঞপ্তিতে নির্দিষ্ট ব্যক্তির নাম থাকলে তাঁকে নাম ধরে সম্বোধন করুন—অকারণে “Dear Sir/Madam” লিখবেন না।"] },
          { heading: "প্রমাণের অনুচ্ছেদ (যেখানে বেশিরভাগ কভার লেটার দুর্বল হয়)", paragraphs: ["পাঁচটি বিশেষণের চেয়ে একটি অর্জন বেশি কার্যকর। CV-এর সবচেয়ে বড় সংখ্যাসহ অর্জনটি বেছে নিয়ে দুই বাক্যে ব্যাখ্যা করুন: কী কঠিন ছিল, আপনি কী করেছেন এবং কী পরিবর্তন এসেছে। এরপর থামুন—বিস্তারিত তথ্য CV-তে থাকুক।"] , bullets: ["দুর্বল: “আমি পরিশ্রমী এবং দলবদ্ধভাবে কাজ করতে পারি।”", "শক্তিশালী: “আগের চাকরিতে শিফট হস্তান্তরের ফর্ম নতুনভাবে তৈরি করে চেক-ইন ভুল ১%-এর নিচে নামিয়েছি—অতিথিরা বিষয়টি লক্ষ্য করেছেন এবং রিভিউতে উল্লেখ করেছেন।”"] },
          { heading: "দৈর্ঘ্য ও ফরম্যাট", paragraphs: ["এক পৃষ্ঠা, ২৫০–৩৫০ শব্দ এবং CV-এর মতো একই ফন্ট ব্যবহার করুন। স্পষ্ট ফাইল নামে PDF তৈরি করুন (Firstname_Lastname_Cover_Letter.pdf)। বিজ্ঞপ্তিতে “কভার লেটার লাগবে না” বলা থাকলে সেটি মেনে শুধু CV পাঠান।", "পরামর্শ: দ্বিতীয় অনুচ্ছেদের ভিত্তি হিসেবে QuickCV সামারি ব্যবহার করুন এবং প্রথম অনুচ্ছেদটি প্রতিটি নিয়োগকর্তার জন্য আলাদা করে লিখুন। কীওয়ার্ড ব্যবহারের দিকটি আমাদের ATS গাইডে ব্যাখ্যা করা হয়েছে।"] }
        ],
        faqs: [["২০২৬ সালেও কি কভার লেটার প্রয়োজন?", "শুধু চাওয়া হলে—তখন এটি গুরুত্বপূর্ণ, কারণ অনেক আবেদনকারী কভার লেটার লেখেন না। ঐচ্ছিক হলেও সংক্ষিপ্ত ও ভালোভাবে লেখা এক পৃষ্ঠার চিঠি আপনাকে আলাদা করতে পারে।"], ["বেতন প্রত্যাশা কি উল্লেখ করব?", "বিজ্ঞপ্তিতে চাওয়া না হলে নয়। চিঠিতে কাজের উপযোগিতা ও প্রমাণ তুলে ধরুন; বেতন পরে আলোচনার বিষয়।"], ["সব আবেদনে কি একই কভার লেটার ব্যবহার করা যাবে?", "না। প্রথম অনুচ্ছেদে প্রতিটি প্রতিষ্ঠান সম্পর্কে নির্দিষ্ট কিছু উল্লেখ করতে হবে। নিয়োগকর্তারা মূলত এই অনুচ্ছেদটিই যাচাই করেন।"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "Os erros (e como corrigi-los)", paragraphs: ["Reveja o seu CV de cima a baixo com esta lista:"] , bullets: ["1. Tarefas em vez de conquistas — reescreva cada ponto como «fiz X, obtive Y», incluindo um número", "2. Resumo genérico («trabalhador e com espírito de equipa») — substitua por função + anos de experiência + prova mais forte", "3. Email errado — firstname.lastname@ é uma opção segura; evite alcunhas e domínios de antigos empregadores", "4. Falta de palavras-chave do anúncio — analise o CV com o verificador ATS Match", "5. Tudo com a mesma importância — coloque primeiro e em destaque o trabalho mais relevante", "6. Problemas com a fotografia — um rosto cortado, uma selfie de óculos de sol ou uma imagem pixelizada prejudicam a página", "7. Erros ortográficos — leia em voz alta e peça a alguém que reveja; um erro pode transmitir desleixo"] },
          { heading: "A verificação final de 10 minutos", paragraphs: ["Antes de enviar, siga esta sequência:"] , bullets: ["Leia apenas o terço superior: um desconhecido perceberia a sua função e melhor prova em 5 segundos?", "Conte os números na página. Menos de cinco? Acrescente resultados: %, quantidades, dinheiro ou tempo poupado", "Confirme que cada cargo corresponde à linguagem do anúncio (o ATS copia os títulos literalmente)", "Abra o PDF no telemóvel. Se precisar de ampliar com os dedos, o layout está demasiado denso"] },
          { heading: "O que os recrutadores perdoam (e o que não perdoam)", paragraphs: ["Lacunas profissionais explicadas com honestidade, começos modestos e mudanças de carreira são aceitáveis — fazem parte da vida. Descuido não: nome de outra empresa na carta, nome de outro empregador copiado num ponto ou um ficheiro chamado «CV final FINAL2.pdf». Dê nomes corretos aos ficheiros exportados (o QuickCV cria automaticamente o ficheiro Nome-CV.pdf)."] }
        ],
        faqs: [["Um único erro ortográfico pode eliminar a candidatura?", "Por si só, talvez não — mas os erros costumam surgir com pontos pouco cuidados. Reveja como se o emprego dependesse disso, porque em funções que exigem atenção ao detalhe depende."], ["Devo incluir passatempos?", "Só se demonstrarem uma competência relevante (maratona → resistência para turnos é forçado; capitão de equipa → liderança é pertinente)."], ["Quantos números deve ter um CV?", "Procure incluir pelo menos um por ponto de experiência. Se não houver número, pergunte: quanto, quantos, com que rapidez ou frequência?"]]
      },
      es: {
        sections: [
          { heading: "Los errores (y cómo corregirlos)", paragraphs: ["Revisa tu CV de arriba abajo con esta lista:"] , bullets: ["1. Tareas en lugar de logros: reescribe cada punto como «hice X y conseguí Y», con una cifra", "2. Resumen genérico («trabajador y buen compañero»): sustitúyelo por puesto + años + prueba más importante", "3. Correo incorrecto: firstname.lastname@ es una opción segura; evita apodos y dominios de antiguos empleadores", "4. Faltan palabras clave de la oferta: analiza tu CV con el comprobador ATS Match", "5. Todo tiene la misma importancia: destaca primero el trabajo más relevante", "6. Problemas con la foto: una cabeza cortada, un selfie con gafas de sol o una imagen pixelada perjudican toda la página", "7. Erratas: léelo en voz alta y pide a alguien que lo revise; un error puede transmitir descuido"] },
          { heading: "La revisión final de 10 minutos", paragraphs: ["Antes de enviarlo, sigue esta secuencia:"] , bullets: ["Lee solo el tercio superior: ¿una persona desconocida entendería tu puesto y tu mejor logro en 5 segundos?", "Cuenta las cifras de la página. ¿Menos de cinco? Añade resultados: %, cantidades, dinero o tiempo ahorrado", "Comprueba que cada puesto coincide con el lenguaje de la oferta (el ATS copia los títulos literalmente)", "Abre el PDF en el móvil. Si necesitas ampliarlo con los dedos, el diseño está demasiado cargado"] },
          { heading: "Qué perdonan los reclutadores (y qué no)", paragraphs: ["Las pausas laborales explicadas con sinceridad, los comienzos modestos y los cambios de carrera se pueden aceptar: son humanos. El descuido no: el nombre de otra empresa en la carta, el nombre de otro empleador copiado en un punto o un archivo llamado «CV final FINAL2.pdf». Pon nombres correctos a los archivos exportados (QuickCV crea automáticamente Nombre-CV.pdf)."] }
        ],
        faqs: [["¿Una sola errata puede arruinar la candidatura?", "Por sí sola, quizá no; pero las erratas suelen ir acompañadas de puntos poco cuidados. Revisa como si el empleo dependiera de ello, porque en puestos que exigen atención al detalle así es."], ["¿Debo incluir aficiones?", "Solo si demuestran una habilidad útil para el puesto (maratón → resistencia para turnos es exagerado; capitán de equipo → liderazgo sí tiene sentido)."], ["¿Cuántas cifras debería tener un CV?", "Intenta incluir al menos una por cada punto de experiencia. Si no hay ninguna, pregúntate: ¿cuánto, cuántos, a qué velocidad o con qué frecuencia?"]]
      },
      fr: {
        sections: [
          { heading: "Les erreurs (et leurs corrections)", paragraphs: ["Passez votre CV en revue du haut vers le bas à l’aide de cette liste :"] , bullets: ["1. Des tâches au lieu de réalisations — reformulez chaque point en « action X, résultat Y » avec un chiffre", "2. Un résumé passe-partout (« travailleur, esprit d’équipe ») — remplacez-le par le poste + les années d’expérience + votre meilleure preuve", "3. Une mauvaise adresse email — firstname.lastname@ est une valeur sûre ; évitez les surnoms et les domaines d’anciens employeurs", "4. Des mots-clés de l’annonce manquants — passez votre CV dans le vérificateur ATS Match", "5. Tout au même niveau — placez votre expérience la plus pertinente en premier et mettez-la en valeur", "6. Une photo inadaptée — visage coupé, selfie avec lunettes de soleil ou image pixellisée nuisent à l’ensemble de la page", "7. Des fautes — lisez à voix haute puis demandez une relecture ; une faute peut signaler un manque de soin"] },
          { heading: "La vérification finale en 10 minutes", paragraphs: ["Avant l’envoi, suivez cette séquence :"] , bullets: ["Ne lisez que le tiers supérieur : un inconnu comprendrait-il votre métier et votre meilleure preuve en 5 secondes ?", "Comptez les chiffres sur la page. Moins de cinq ? Ajoutez des résultats : %, volumes, montants ou temps gagné", "Vérifiez que chaque intitulé correspond au vocabulaire de l’annonce (l’ATS reprend les intitulés à l’identique)", "Ouvrez le PDF sur votre téléphone. S’il faut zoomer avec les doigts, la mise en page est trop dense"] },
          { heading: "Ce que les recruteurs pardonnent (et ce qu’ils ne pardonnent pas)", paragraphs: ["Les périodes sans emploi expliquées honnêtement, les débuts modestes et les reconversions sont acceptables : ce sont des parcours humains. La négligence ne l’est pas : mauvais nom d’entreprise dans la lettre, nom d’un autre employeur copié dans une puce ou fichier intitulé « CV final FINAL2.pdf ». Nommez correctement vos exports (QuickCV crée automatiquement Nom-CV.pdf)."] }
        ],
        faqs: [["Une seule faute peut-elle faire échouer une candidature ?", "Pas forcément à elle seule, mais les fautes vont souvent de pair avec des descriptions négligées. Relisez comme si l’emploi en dépendait : c’est le cas pour les postes exigeant de la précision."], ["Faut-il mentionner ses loisirs ?", "Uniquement s’ils prouvent une compétence utile au poste (marathon → endurance pour le travail posté, c’est tiré par les cheveux ; capitaine d’équipe → leadership, c’est pertinent)."], ["Combien de chiffres un CV doit-il contenir ?", "Visez au moins un chiffre par point d’expérience. S’il n’y en a pas, demandez-vous : combien, quelle quantité, à quelle vitesse, à quelle fréquence ?"]]
      },
      bn: {
        sections: [
          { heading: "সাধারণ ভুল ও তার সমাধান", paragraphs: ["এই তালিকা ধরে CV-এর শুরু থেকে শেষ পর্যন্ত পরীক্ষা করুন:"] , bullets: ["১. অর্জনের বদলে শুধু দায়িত্ব লেখা—প্রতিটি বুলেট “কী করেছি, কী ফল পেয়েছি” আকারে সংখ্যাসহ লিখুন", "২. গতানুগতিক সামারি (“পরিশ্রমী, দলবদ্ধভাবে কাজ করতে পারি”)—এর বদলে পদ + অভিজ্ঞতার বছর + সবচেয়ে বড় অর্জন লিখুন", "৩. ভুল ইমেইল—firstname.lastname@ ধরনের ঠিকানা ভালো; ডাকনাম ও আগের প্রতিষ্ঠানের ডোমেইন এড়িয়ে চলুন", "৪. বিজ্ঞপ্তির কীওয়ার্ড নেই—ATS Match চেকার দিয়ে CV পরীক্ষা করুন", "৫. সব তথ্যকে সমান গুরুত্ব দেওয়া—সবচেয়ে প্রাসঙ্গিক কাজ আগে ও বেশি গুরুত্ব দিয়ে দেখান", "৬. ছবির সমস্যা—মাথা কাটা ছবি, সানগ্লাস পরা সেলফি বা ঝাপসা ছবি পুরো CV-এর মান কমায়", "৭. বানান ভুল—জোরে পড়ে দেখুন এবং অন্য কাউকে প্রুফরিড করতে দিন; একটি ভুলও অসতর্কতার ইঙ্গিত দিতে পারে"] },
          { heading: "১০ মিনিটের চূড়ান্ত যাচাই", paragraphs: ["পাঠানোর আগে এই ধাপগুলো অনুসরণ করুন:"] , bullets: ["শুধু ওপরের এক-তৃতীয়াংশ পড়ুন—অপরিচিত কেউ কি ৫ সেকেন্ডে আপনার পদ ও সবচেয়ে বড় অর্জন বুঝতে পারবেন?", "পাতার সংখ্যাগুলো গুনুন। পাঁচটির কম? ফলাফল যোগ করুন: %, পরিমাণ, অর্থ বা সাশ্রয় হওয়া সময়", "প্রতিটি পদের নাম বিজ্ঞপ্তির ভাষার সঙ্গে মেলে কি না দেখুন (ATS সাধারণত পদবী হুবহু মিলিয়ে দেখে)", "মোবাইলে PDF খুলুন—জুম না করে পড়া না গেলে লেআউট অতিরিক্ত ঘন"] },
          { heading: "নিয়োগকর্তারা কোন বিষয় ক্ষমা করেন, কোনটি করেন না", paragraphs: ["সৎভাবে ব্যাখ্যা করা কর্মজীবনের বিরতি, সাধারণভাবে শুরু করা বা ক্যারিয়ার পরিবর্তন গ্রহণযোগ্য—এগুলো স্বাভাবিক। কিন্তু অসতর্কতা নয়: কভার লেটারে অন্য প্রতিষ্ঠানের নাম, বুলেটে ভুল নিয়োগকর্তার নাম, অথবা “CV final FINAL2.pdf” নামের ফাইল। এক্সপোর্ট করা ফাইলের সঠিক নাম দিন (QuickCV স্বয়ংক্রিয়ভাবে Name-CV.pdf নাম দেয়)।"] }
        ],
        faqs: [["একটি বানান ভুলেই কি আবেদন বাতিল হতে পারে?", "একটি ভুল একাই হয়তো নয়; তবে ভুলের সঙ্গে প্রায়ই অসতর্কভাবে লেখা বুলেট থাকে। চাকরিটি পাওয়ার ওপর নির্ভর করছে এমনভাবে প্রুফরিড করুন—বিশেষ করে সূক্ষ্ম মনোযোগ দরকার এমন পদের ক্ষেত্রে।"], ["শখ কি CV-তে রাখা উচিত?", "শুধু চাকরির জন্য প্রাসঙ্গিক দক্ষতার প্রমাণ হলে (ম্যারাথন → শিফটে কাজের সহনশীলতা কিছুটা দুর্বল উদাহরণ; দলের অধিনায়ক → নেতৃত্ব ভালো উদাহরণ)।"], ["CV-তে কতগুলো সংখ্যা থাকা উচিত?", "প্রতিটি অভিজ্ঞতার বুলেটে অন্তত একটি সংখ্যা রাখার চেষ্টা করুন। না থাকলে ভাবুন: কত, কতজন, কত দ্রুত বা কতবার?"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "Reformule, não peça desculpa", paragraphs: ["Os responsáveis pela contratação não receiam quem muda de carreira; receiam lacunas sem explicação e dúvidas. O seu resumo deve apresentar a mudança como uma decisão com uma razão sustentada por provas: «5 anos na gestão de retalho; agora quero aplicar as minhas competências operacionais e de liderança em logística.»"] },
          { heading: "Traduza os pontos da sua experiência anterior", paragraphs: ["Cada tarefa tem uma competência transferível equivalente. Reescreva-a com o vocabulário do novo setor:"] , bullets: ["Retalho → «geri uma equipa de 8 pessoas, escalas e stock no valor de 40 mil €/mês» = operações + orçamentação", "Professor → «planeei aulas para 28 alunos» = planeamento de projetos e comunicação com partes interessadas", "Motorista → «120 entregas por dia, zero reclamações» = otimização de rotas e fiabilidade", "Centro de atendimento → «96% de satisfação dos clientes» = sucesso do cliente, gestão de conflitos e disciplina de CRM"] },
          { heading: "Uma estrutura que transmite confiança", paragraphs: ["Comece com uma secção de Competências alinhada com o anúncio (compatível com ATS), seguida da Experiência reformulada e depois Formação/cursos. Acrescente uma secção de Projetos para tudo o que já construiu na nova área — um projeto de curso, trabalho freelance ou voluntariado. Isso preenche a lacuna de credibilidade melhor do que promessas."] },
          { heading: "Aborde a mudança diretamente (e sem se alongar)", paragraphs: ["Uma frase no resumo basta: explique o que motivou a mudança e o que fez desde então (curso, certificação ou portefólio). Não esconda o setor anterior — os empregadores acabarão por encontrá-lo no seu percurso, e a reformulação mostra que pensou bem na transição."] }
        ],
        faqs: [["Devo esconder empregos sem relação com a nova área?", "Não. Liste-os brevemente e destaque competências transferíveis. Lacunas sem explicação preocupam mais os recrutadores do que um percurso honesto."], ["CV funcional ou cronológico?", "Híbrido: Competências primeiro (alinhadas com o anúncio) e depois experiência cronológica reformulada. Um CV puramente funcional obriga os recrutadores a fazer demasiado trabalho."], ["E se não tiver experiência nenhuma na nova área?", "Projetos, voluntariado, trabalho freelance e cursos contam. Crie um resultado concreto (site, portefólio ou evento) antes de se candidatar."]]
      },
      es: {
        sections: [
          { heading: "Reformula, no te disculpes", paragraphs: ["Los responsables de selección no temen a quienes cambian de carrera; temen las lagunas sin explicar y la incertidumbre. Tu resumen debe presentar el cambio como una decisión con motivos respaldados por pruebas: «5 años en gestión minorista; ahora quiero trasladar mis habilidades operativas y de personas al sector logístico»."] },
          { heading: "Traduce tus antiguos puntos de experiencia", paragraphs: ["Cada tarea tiene una habilidad transferible equivalente. Reescríbela con el vocabulario del nuevo sector:"] , bullets: ["Comercio minorista → «gestioné un equipo de 8 personas, turnos y existencias por valor de 40.000 €/mes» = operaciones + presupuestos", "Docencia → «planifiqué clases para 28 alumnos» = planificación de proyectos y comunicación con partes interesadas", "Conducción → «120 entregas diarias, cero reclamaciones» = optimización de rutas y fiabilidad", "Centro de llamadas → «96% de satisfacción del cliente» = éxito del cliente, gestión de conflictos y disciplina CRM"] },
          { heading: "Una estructura que transmite confianza", paragraphs: ["Empieza con una sección de Habilidades adaptada a la oferta (compatible con ATS), continúa con la Experiencia reformulada y termina con Formación/cursos. Añade Proyectos para mostrar lo que has creado en el nuevo campo — un trabajo de curso, actividad freelance o voluntariado. Esto salva la brecha de credibilidad mejor que las promesas."] },
          { heading: "Aborda el cambio de frente (brevemente)", paragraphs: ["Una frase en el resumen basta: explica qué motivó el cambio y qué has hecho desde entonces (curso, certificación o portafolio). No ocultes tu sector anterior: los empleadores lo encontrarán en tu historial, y la reformulación demuestra que has pensado la transición."] }
        ],
        faqs: [["¿Debo ocultar los empleos que no están relacionados?", "No. Inclúyelos brevemente con habilidades transferibles. Las lagunas sin explicar preocupan más a los reclutadores que una trayectoria honesta."], ["¿CV funcional o cronológico?", "Híbrido: primero Habilidades (adaptadas a la oferta) y después experiencia cronológica reformulada. Un CV puramente funcional obliga al reclutador a hacer demasiado trabajo."], ["¿Y si no tengo ninguna experiencia en el nuevo sector?", "Los proyectos, el voluntariado, el trabajo freelance y los cursos cuentan. Antes de solicitar empleo, crea algo real (una web, un portafolio o un evento)."]]
      },
      fr: {
        sections: [
          { heading: "Reformulez, ne vous excusez pas", paragraphs: ["Les recruteurs ne craignent pas les personnes en reconversion ; ils craignent les périodes inexpliquées et les doutes. Votre résumé doit présenter ce changement comme une décision motivée et étayée : « 5 ans dans la gestion de magasin, et aujourd’hui je souhaite mettre mes compétences opérationnelles et managériales au service de la logistique. »"] },
          { heading: "Traduisez vos anciennes missions", paragraphs: ["Chaque mission possède un équivalent transférable. Reformulez-la avec le vocabulaire du nouveau secteur :"] , bullets: ["Commerce → « gestion d’une équipe de 8 personnes, des plannings et d’un stock de 40 k€/mois » = opérations + budgétisation", "Enseignement → « préparation de cours pour 28 élèves » = gestion de projet et communication avec les parties prenantes", "Chauffeur → « 120 livraisons par jour, aucune réclamation » = optimisation des itinéraires et fiabilité", "Centre d’appels → « 96 % de satisfaction client » = réussite client, désamorçage des conflits et rigueur CRM"] },
          { heading: "Une structure qui rassure", paragraphs: ["Commencez par une rubrique Compétences adaptée à l’annonce (compatible ATS), puis présentez votre Expérience reformulée et enfin votre Formation/cours. Ajoutez une rubrique Projets pour montrer ce que vous avez réalisé dans le nouveau domaine — projet de formation, mission freelance ou bénévolat. C’est plus convaincant qu’une simple promesse."] },
          { heading: "Expliquez la transition franchement (et brièvement)", paragraphs: ["Une phrase dans le résumé suffit : indiquez ce qui a motivé le changement et ce que vous avez fait depuis (formation, certification, portfolio). Ne cachez pas votre ancien secteur : les employeurs le retrouveront dans votre parcours, et cette reformulation montre que votre transition est réfléchie."] }
        ],
        faqs: [["Faut-il cacher les emplois sans rapport avec le nouveau métier ?", "Non. Mentionnez-les brièvement en mettant en avant les compétences transférables. Les périodes inexpliquées inquiètent davantage les recruteurs qu’un parcours assumé."], ["CV fonctionnel ou chronologique ?", "Hybride : Compétences en premier (adaptées à l’annonce), puis expérience chronologique reformulée. Un CV purement fonctionnel demande trop d’efforts au recruteur."], ["Et si je n’ai aucune expérience dans le nouveau domaine ?", "Les projets, le bénévolat, les missions freelance et les formations comptent. Réalisez une preuve concrète (site, portfolio, événement) avant de postuler."]]
      },
      bn: {
        sections: [
          { heading: "ক্ষমা না চেয়ে অভিজ্ঞতাকে নতুনভাবে তুলে ধরুন", paragraphs: ["নিয়োগকর্তারা ক্যারিয়ার পরিবর্তনকারীদের ভয় পান না; তাঁরা ব্যাখ্যাহীন বিরতি ও অনিশ্চয়তা নিয়ে চিন্তিত হন। সামারিতে প্রমাণসহ পরিবর্তনের কারণকে সচেতন সিদ্ধান্ত হিসেবে তুলে ধরুন: “রিটেইল ম্যানেজমেন্টে ৫ বছর কাজের পর অপারেশন ও জনবল ব্যবস্থাপনার দক্ষতা লজিস্টিকস খাতে কাজে লাগাতে চাই।”"] },
          { heading: "আগের কাজের দায়িত্বকে নতুন পেশার ভাষায় লিখুন", paragraphs: ["প্রতিটি দায়িত্বের মধ্যেই অন্য খাতে কাজে লাগানোর মতো দক্ষতা থাকে। নতুন শিল্পখাতের শব্দ ব্যবহার করে লিখুন:"] , bullets: ["রিটেইল → “৮ জনের দল, শিফট তালিকা এবং মাসে €৪০ হাজার মূল্যের স্টক পরিচালনা” = অপারেশন + বাজেট ব্যবস্থাপনা", "শিক্ষকতা → “২৮ জন শিক্ষার্থীর জন্য পাঠ পরিকল্পনা” = প্রকল্প পরিকল্পনা ও অংশীজনের সঙ্গে যোগাযোগ", "চালক → “প্রতিদিন ১২০টি ডেলিভারি, কোনো দাবি নেই” = রুট অপ্টিমাইজেশন ও নির্ভরযোগ্যতা", "কল সেন্টার → “৯৬% গ্রাহক সন্তুষ্টি” = গ্রাহক সাফল্য, বিরোধ সামলানো ও CRM ব্যবস্থাপনা"] },
          { heading: "আস্থা তৈরি করে এমন কাঠামো", paragraphs: ["বিজ্ঞপ্তির সঙ্গে মেলে এমন দক্ষতা অংশ দিয়ে শুরু করুন (ATS-উপযোগী), এরপর নতুনভাবে লেখা অভিজ্ঞতা এবং তারপর শিক্ষা/কোর্স দিন। নতুন ক্ষেত্রে যা তৈরি বা করেছেন—কোর্স প্রকল্প, ফ্রিল্যান্স কাজ বা স্বেচ্ছাসেবা—তার জন্য Projects অংশ যোগ করুন। প্রতিশ্রুতির চেয়ে বাস্তব কাজ বিশ্বাসযোগ্যতার ঘাটতি ভালোভাবে পূরণ করে।"] },
          { heading: "পরিবর্তনের কারণ সংক্ষেপে স্পষ্ট করুন", paragraphs: ["সামারিতে একটি বাক্যই যথেষ্ট: কী কারণে পরিবর্তন করছেন এবং এরপর কী করেছেন (কোর্স, সার্টিফিকেশন বা পোর্টফোলিও) তা লিখুন। আগের খাত লুকাবেন না—কর্মজীবনের ইতিহাসে নিয়োগকর্তারা তা দেখবেনই; নতুনভাবে উপস্থাপন করলে বোঝা যায় আপনি পরিবর্তনটি ভেবে নিয়েছেন।"] }
        ],
        faqs: [["অপ্রাসঙ্গিক চাকরি কি CV থেকে বাদ দেব?", "না। সংক্ষেপে লিখুন এবং স্থানান্তরযোগ্য দক্ষতা দেখান। সৎ কর্মজীবনের ইতিহাসের চেয়ে ব্যাখ্যাহীন বিরতি নিয়োগকর্তাদের বেশি চিন্তিত করে।"], ["Functional নাকি chronological CV?", "হাইব্রিড: আগে দক্ষতা (বিজ্ঞপ্তির সঙ্গে মিলিয়ে), এরপর সময়ক্রম অনুযায়ী নতুনভাবে লেখা অভিজ্ঞতা। পুরোপুরি functional CV নিয়োগকর্তাকে অতিরিক্ত কাজ করতে বাধ্য করে।"], ["নতুন খাতে একেবারেই অভিজ্ঞতা না থাকলে কী করব?", "প্রকল্প, স্বেচ্ছাসেবা, ফ্রিল্যান্স কাজ ও কোর্সও গণ্য হয়। আবেদন করার আগে বাস্তব কিছু তৈরি করুন—ওয়েবসাইট, পোর্টফোলিও বা ইভেন্ট।"]]
      }
    },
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

    bodyTranslations: {
      pt: {
        sections: [
          { heading: "O que significa «experiência» entre os 18 e os 25 anos", paragraphs: ["Os empregadores que contratam para o primeiro emprego não esperam uma década de percurso — procuram provas de que é pontual, aprende depressa e trata bem as pessoas. Projetos escolares, voluntariado, trabalho a tempo parcial, ajuda no negócio da família e clubes também contam quando são descritos corretamente."] },
          { heading: "A estrutura que funciona", paragraphs: ["Use esta ordem numa página (os modelos Minimal ou Professional são ideais):"] , bullets: ["1. Nome + cargo pretendido («Estudante de Gestão — à procura de estágio»)", "2. Resumo: curso, ano, principais competências e disponibilidade", "3. Formação primeiro — escola, curso, notas/projetos de destaque", "4. Projetos e voluntariado — descritos como experiências profissionais, com números", "5. Competências (ferramentas, idiomas, software) — aqui entram as palavras-chave ATS"] },
          { heading: "Descreva projetos como se fossem empregos", paragraphs: ["Um projeto de grupo pode ser descrito assim: «Liderei uma equipa de 5 pessoas; entregámos um plano de campanha avaliado em 18/20; fui responsável pelo orçamento e pela apresentação.» O voluntariado pode ser: «Apoio no registo de eventos para 200 pessoas; listas de participantes em Excel; zero inscrições perdidas.» Use os mesmos verbos, números e credibilidade."] },
          { heading: "Competências que os empregadores procuram nos estudantes", paragraphs: ["Seja específico e honesto — o nível importa menos do que a clareza:"] , bullets: ["Ferramentas: Excel/Sheets, Word, Canva, sistemas POS e ferramentas de agendamento para redes sociais", "Idiomas falados em casa — inclua todos (uma verdadeira vantagem em Cabo Verde)", "Provas de competências pessoais: pontualidade (prémio de assiduidade), responsabilidade (gestão de dinheiro ou chaves)"] }
        ],
        faqs: [["Devo deixar a secção Experiência vazia?", "Não. Mude o nome do conteúdo: use entradas de Projetos/Voluntariado descritas como experiência. Uma secção vazia parece inacabada; projetos bem apresentados mostram capacidade."], ["Uma fotografia é boa ideia para o primeiro CV?", "É opcional. Uma fotografia cuidada e bem cortada pode ajudar em hotelaria/retalho; pode omiti-la em funções administrativas ou técnicas."], ["Qual deve ser a extensão do CV de um estudante?", "Uma página, sempre. Com menos percurso, a organização do espaço é uma vantagem — os modelos Compact ou Minimal funcionam muito bem."]]
      },
      es: {
        sections: [
          { heading: "Qué significa «experiencia» entre los 18 y los 25 años", paragraphs: ["Las empresas que contratan para primeros empleos no esperan una década de trayectoria: buscan pruebas de que eres puntual, aprendes rápido y tratas bien a las personas. Los proyectos escolares, el voluntariado, los trabajos a tiempo parcial, la ayuda en el negocio familiar y las actividades de clubes también cuentan si se presentan correctamente."] },
          { heading: "La estructura que funciona", paragraphs: ["Utiliza este orden en una página (las plantillas Minimal o Professional encajan perfectamente):"] , bullets: ["1. Nombre + puesto objetivo («Estudiante de Empresa — busca prácticas»)", "2. Resumen: estudios, curso, habilidades principales y disponibilidad", "3. Formación primero: centro, estudios, notas/proyectos destacados", "4. Proyectos y voluntariado: descritos como empleos, con cifras", "5. Habilidades (herramientas, idiomas, programas): aquí van las palabras clave ATS"] },
          { heading: "Describe los proyectos como si fueran empleos", paragraphs: ["Un proyecto en grupo puede convertirse en: «Lideré un equipo de 5 personas; entregamos un plan de campaña calificado con 18/20; me encargué del presupuesto y las diapositivas». El voluntariado puede ser: «Mesa de registro en eventos de 200 personas; listas de participantes en Excel; cero registros perdidos». Utiliza los mismos verbos, cifras y credibilidad."] },
          { heading: "Habilidades que las empresas buscan en estudiantes", paragraphs: ["Sé concreto y honesto: el nivel importa menos que la claridad."] , bullets: ["Herramientas: Excel/Sheets, Word, Canva, sistemas TPV y programadores de redes sociales", "Idiomas que hablas en casa: inclúyelos todos (una ventaja real en Cabo Verde)", "Pruebas de habilidades personales: puntualidad (premio de asistencia), responsabilidad (manejo de efectivo o custodia de llaves)"] }
        ],
        faqs: [["¿Debo dejar vacía la sección Experiencia?", "No. Cambia el enfoque: utiliza entradas de Proyectos/Voluntariado redactadas como experiencia. Una sección vacía parece inacabada; los proyectos bien presentados demuestran capacidad."], ["¿Conviene poner una foto en el primer CV?", "Es opcional. Una foto cuidada y bien recortada ayuda en hostelería/comercio; puedes omitirla en puestos administrativos o técnicos."], ["¿Cuánto debe ocupar el CV de un estudiante?", "Una página, siempre. Con menos trayectoria, aprovechar el espacio es una ventaja: las plantillas Compact o Minimal funcionan muy bien."]]
      },
      fr: {
        sections: [
          { heading: "Que signifie « expérience » entre 18 et 25 ans ?", paragraphs: ["Les employeurs qui recrutent pour un premier poste ne recherchent pas dix ans de carrière : ils veulent savoir si vous êtes ponctuel, apprenez vite et savez traiter les gens. Projets scolaires, bénévolat, emplois à temps partiel, aide dans l’entreprise familiale et clubs sont aussi des preuves d’expérience lorsqu’ils sont bien présentés."] },
          { heading: "La structure qui fonctionne", paragraphs: ["Suivez cet ordre sur une page (les modèles Minimal ou Professional conviennent parfaitement) :"] , bullets: ["1. Nom + poste visé (« Étudiant en gestion — recherche un stage »)", "2. Résumé : formation, année, compétences principales et disponibilités", "3. Formation en premier — établissement, cursus, notes/projets remarquables", "4. Projets et bénévolat — présentés comme des expériences, avec des chiffres", "5. Compétences (outils, langues, logiciels) — les mots-clés ATS se trouvent ici"] },
          { heading: "Présentez les projets comme des emplois", paragraphs: ["Un projet de groupe peut devenir : « Encadrement d’une équipe de 5 personnes ; plan de campagne livré avec la note de 18/20 ; gestion du budget et des diapositives. » Le bénévolat peut être décrit ainsi : « Accueil et inscriptions lors d’événements de 200 personnes ; listes des participants dans Excel ; aucune inscription perdue. » Même verbes, mêmes chiffres, même crédibilité."] },
          { heading: "Les compétences que les employeurs recherchent chez les étudiants", paragraphs: ["Soyez précis et honnête : le niveau compte moins que la clarté."] , bullets: ["Outils : Excel/Sheets, Word, Canva, systèmes de caisse et outils de programmation des réseaux sociaux", "Langues parlées à la maison — mentionnez-les toutes (un véritable avantage au Cap-Vert)", "Preuves de savoir-être : ponctualité (récompense d’assiduité), responsabilité (gestion d’espèces ou de clés)"] }
        ],
        faqs: [["Dois-je laisser la rubrique Expérience vide ?", "Non. Présentez plutôt des entrées Projets/Bénévolat rédigées comme des expériences. Une rubrique vide semble inachevée ; des projets bien décrits montrent votre potentiel."], ["Une photo est-elle une bonne idée pour un premier CV ?", "C’est facultatif. Une photo soignée et bien cadrée peut aider dans l’hôtellerie ou le commerce ; vous pouvez l’omettre pour les postes administratifs ou techniques."], ["Quelle longueur donner au CV d’un étudiant ?", "Une page, toujours. Avec moins d’expérience, une bonne gestion de l’espace est un atout : les modèles Compact ou Minimal conviennent très bien."]]
      },
      bn: {
        sections: [
          { heading: "১৮–২৫ বছর বয়সে “অভিজ্ঞতা” বলতে কী বোঝায়", paragraphs: ["প্রথম চাকরির জন্য নিয়োগদাতারা দশ বছরের কর্মজীবন আশা করেন না। তাঁরা দেখতে চান আপনি সময়মতো আসেন কি না, দ্রুত শিখতে পারেন কি না এবং মানুষের সঙ্গে ভালো ব্যবহার করেন কি না। স্কুলের প্রকল্প, স্বেচ্ছাসেবা, খণ্ডকালীন কাজ, পারিবারিক ব্যবসায় সহায়তা ও ক্লাবের কাজও সঠিকভাবে লিখলে অভিজ্ঞতার প্রমাণ হয়।"] },
          { heading: "কার্যকর CV কাঠামো", paragraphs: ["এক পৃষ্ঠায় এই ক্রম অনুসরণ করুন (Minimal বা Professional টেমপ্লেট উপযুক্ত):"] , bullets: ["১. নাম + লক্ষ্য পদের নাম (“ব্যবসায় শিক্ষা শিক্ষার্থী—ইন্টার্নশিপ খুঁজছি”)", "২. সামারি: কোর্স, বর্ষ, প্রধান দক্ষতা ও কাজের প্রাপ্যতা", "৩. আগে শিক্ষা—প্রতিষ্ঠান, কোর্স, উল্লেখযোগ্য ফলাফল/প্রকল্প", "৪. প্রকল্প ও স্বেচ্ছাসেবা—চাকরির অভিজ্ঞতার মতো করে, সংখ্যাসহ লিখুন", "৫. দক্ষতা (টুল, ভাষা, সফটওয়্যার)—ATS কীওয়ার্ড এখানে থাকবে"] },
          { heading: "প্রকল্পকে চাকরির অভিজ্ঞতার মতো লিখুন", paragraphs: ["দলীয় প্রকল্প এভাবে লেখা যায়: “৫ জনের দল পরিচালনা করেছি; ২০-এর মধ্যে ১৮ নম্বর পাওয়া ক্যাম্পেইন পরিকল্পনা জমা দিয়েছি; বাজেট ও স্লাইডের দায়িত্বে ছিলাম।” স্বেচ্ছাসেবার উদাহরণ: “২০০ জনের অনুষ্ঠানে নিবন্ধন ডেস্ক পরিচালনা; Excel-এ অংশগ্রহণকারীর তালিকা; কোনো নিবন্ধন হারায়নি।” একই ধরনের কার্যকর ক্রিয়া, সংখ্যা ও বিশ্বাসযোগ্যতা ব্যবহার করুন।"] },
          { heading: "শিক্ষার্থীদের জন্য নিয়োগকর্তারা যে দক্ষতা খোঁজেন", paragraphs: ["নির্দিষ্ট ও সৎ থাকুন—দক্ষতার স্তরের চেয়ে স্পষ্টতা বেশি গুরুত্বপূর্ণ।"] , bullets: ["টুল: Excel/Sheets, Word, Canva, POS সিস্টেম ও সোশ্যাল মিডিয়া শিডিউলার", "বাড়িতে যে ভাষাগুলো বলেন—সবগুলো লিখুন (Cape Verde-তে এটি বাস্তব সুবিধা)", "ব্যক্তিগত দক্ষতার প্রমাণ: সময়ানুবর্তিতা (উপস্থিতির পুরস্কার), দায়িত্বশীলতা (নগদ অর্থ বা চাবির দায়িত্ব)"] }
        ],
        faqs: [["Experience অংশ কি খালি রাখব?", "না। Projects/Volunteering এন্ট্রি ব্যবহার করে সেগুলোকে অভিজ্ঞতার মতো লিখুন। খালি অংশ অসম্পূর্ণ দেখায়; সুন্দরভাবে লেখা প্রকল্প আপনার সক্ষমতা দেখায়।"], ["প্রথম CV-তে ছবি দেওয়া কি ভালো?", "ঐচ্ছিক। পরিপাটি ও সঠিকভাবে কাটা ছবি হসপিটালিটি/রিটেইল পদের ক্ষেত্রে সাহায্য করতে পারে; অফিস বা টেকনিক্যাল পদের ক্ষেত্রে চাইলে বাদ দিন।"], ["শিক্ষার্থীর CV কত বড় হওয়া উচিত?", "সবসময় এক পৃষ্ঠা। অভিজ্ঞতা কম হলে জায়গার সঠিক ব্যবহারই সুবিধা—Compact বা Minimal টেমপ্লেট ভালো কাজ করে।"]]
      }
    },
  },
  {
    slug: "cv-photo-rules-bd",
    title: "CV Photo Rules in Bangladesh (Govt & Private Jobs)",
    description: "When to add a photo to a Bangladesh CV, what size and dress to use, and the common photo mistakes that hurt govt and private job applications.",
    minutes: "4 min read",
    sections: [
      {
        heading: "When a CV photo is required in Bangladesh",
        paragraphs: ["In Bangladesh, many government, bank and NGO applications expect a formal passport-style photo on the CV. For private corporate roles, a photo is often optional unless the employer asks for it.", "When in doubt, follow the job circular. If the circular asks for a photo, include a professional one. If it does not mention a photo, a clean CV without a photo is also acceptable for many corporate roles."],
        bullets: ["Govt/bank/NGO circular asks for photo: include it", "Corporate/private role with no instruction: optional", "International/remote role: usually no photo needed"],
      },
      {
        heading: "Photo size, dress and background",
        paragraphs: ["Use a recent passport-style photo (usually 300x300 to 600x600 pixels). Your face should be clear, centered and well-lit.", "Wear formal or neat professional clothing. For men, a plain shirt or suit works; for women, modest formal attire. Avoid heavy filters, selfies, casual backgrounds and sunglasses."],
        bullets: ["Plain light background", "Neutral expression, look at camera", "No hats/sunglasses (unless religious)", "Recent photo (within 6 months)"],
      },
      {
        heading: "Common photo mistakes to avoid",
        paragraphs: ["A bad photo can make a good CV look unprofessional. Avoid blurry images, cropped group photos, party photos and casual selfies.", "Do not use an old photo that no longer looks like you. Also avoid large file sizes that make the PDF heavy; compress the image before uploading."],
      },
    ],
    faqs: [["Should I add a photo to a BD govt job CV?", "Yes, if the circular requires it. Use a formal passport-style photo with a plain background."], ["What size photo is best for a CV?", "A square passport-style image around 300x300 to 600x600 pixels is usually enough. Keep it clear and under 1 MB."], ["Can I use a selfie on my CV?", "Avoid selfies. Use a properly taken passport-style photo with good lighting and formal dress."]],
    bodyTranslations: { bn: {"sections": [{"heading": "বাংলাদেশে সিভিতে ছবি কখন দরকার", "paragraphs": ["বাংলাদেশে অনেক সরকারি, ব্যাংক ও এনজিও আবেদনে সিভিতে ফরমাল পাসপোর্ট সাইজ ছবি চাওয়া হয়। বেসরকারি কর্পোরেট চাকরিতে ছবি সাধারণত ঐচ্ছিক, যদি নিয়োগকর্তা না চান।", "সন্দেহ হলে চাকরির সার্কুলার দেখুন। সার্কুলারে ছবি চাইলে পেশাদার ছবি দিন। না চাইলে অনেক কর্পোরেট রোলে ছবি ছাড়াও পরিষ্কার সিভি গ্রহণযোগ্য।"], "bullets": ["সরকারি/ব্যাংক/এনজিও সার্কুলারে ছবি চাইলে: দিন", "কর্পোরেট/প্রাইভেট রোলে নির্দেশনা না থাকলে: ঐচ্ছিক", "আন্তর্জাতিক/রিমোট রোল: সাধারণত ছবি লাগে না"]}, {"heading": "ছবির সাইজ, পোশাক ও ব্যাকগ্রাউন্ড", "paragraphs": ["সাম্প্রতিক পাসপোর্ট স্টাইল ছবি ব্যবহার করুন (সাধারণত ৩০০x৩০০ থেকে ৬০০x৬০০ পিক্সেল)। মুখ পরিষ্কার, মাঝখানে এবং ভালো আলোতে হতে হবে।", "ফরমাল বা পরিচ্ছন্ন পেশাদার পোশাক পরুন। পুরুষদের জন্য সাদা/সাদামাটা শার্ট বা স্যুট; নারীদের জন্য শালীন ফরমাল পোশাক। সেলফি, ফিল্টার, ক্যাজুয়াল ব্যাকগ্রাউন্ড ও সানগ্লাস এড়িয়ে চলুন।"], "bullets": ["সাদা/হালকা ব্যাকগ্রাউন্ড", "নিউট্রাল এক্সপ্রেশন, ক্যামেরার দিকে তাকান", "টুপি/সানগ্লাস নয় (ধর্মীয় কারণ ছাড়া)", "সাম্প্রতিক ছবি (৬ মাসের মধ্যে)"]}, {"heading": "এড়িয়ে চলার সাধারণ ভুল", "paragraphs": ["খারাপ ছবি ভালো সিভিকেও অপরেশাদার দেখাতে পারে। ঝাপসা ছবি, গ্রুপ ছবি কেটে ব্যবহার, পার্টির ছবি ও ক্যাজুয়াল সেলফি এড়িয়ে চলুন।", "পুরনো ছবি ব্যবহার করবেন না। ছবির ফাইল সাইজ খুব বড় করবেন না; আপলোডের আগে কমপ্রেস করুন।"]}], "faqs": [["বিডি সরকারি চাকরির সিভিতে ছবি দেব?", "হ্যাঁ, সার্কুলারে চাইলে দিন। সাদা ব্যাকগ্রাউন্ডে ফরমাল পাসপোর্ট স্টাইল ছবি ব্যবহার করুন।"], ["সিভির জন্য ছবির সাইজ কত?", "৩০০x৩০০ থেকে ৬০০x৬০০ পিক্সেল স্কয়ার পাসপোর্ট স্টাইল ছবি যথেষ্ট। পরিষ্কার এবং ১ MB-এর নিচে রাখুন।"], ["সিভিতে সেলফি ব্যবহার করা যাবে?", "না। ভালো আলো ও ফরমাল পোশাকে তোলা পাসপোর্ট স্টাইল ছবি ব্যবহার করুন।"]]} }
  },
  {
    slug: "govt-job-cv-mistakes-bd",
    title: "Common Govt Job CV Mistakes in Bangladesh (and Fixes)",
    description: "Avoid the most common Bangladesh government job CV mistakes: missing personal details, wrong format, weak declaration and sloppy documents.",
    minutes: "5 min read",
    sections: [
      {
        heading: "Missing or inconsistent personal details",
        paragraphs: ["Govt CVs in Bangladesh often require father's/mother's name, date of birth, NID, address and nationality. Missing these details can delay or weaken your application.", "Make sure names and dates match your certificates and NID. Inconsistencies create doubt during verification."],
        bullets: ["Match NID and certificates exactly", "Include permanent/present address if asked", "Use correct date format"],
      },
      {
        heading: "Using the wrong format",
        paragraphs: ["A generic modern design is not always best for government jobs. Use a clean, formal format with clear sections: career objective, education, personal details, experience and references.", "Keep it readable and printable on A4. Avoid decorative fonts and crowded layouts."],
      },
      {
        heading: "Weak declaration and missing signature/date",
        paragraphs: ["Many BD govt CVs expect a declaration that information is true, plus signature and date. Leaving this out looks careless.", "Write a short, clear declaration and leave space for signature and date when printing."],
      },
      {
        heading: "Typos and unverified documents",
        paragraphs: ["Spelling mistakes, wrong phone numbers and missing documents are common reasons applications fail. Proofread carefully and keep photocopies/certificates ready."],
      },
    ],
    faqs: [["Which format is best for a Bangladesh govt job CV?", "A clean formal format with personal details, education, experience and declaration works best. QuickCV's BD Govt templates are designed for this."], ["Do I need a declaration on a govt CV?", "Usually yes. A short declaration confirming the information is true is standard in Bangladesh."], ["Should I include references?", "Yes, if you have them. Include name, designation, organization and contact details with permission."]],
    bodyTranslations: { bn: {"sections": [{"heading": "ব্যক্তিগত তথ্য বাদ পড়া বা অমিল", "paragraphs": ["বাংলাদেশের সরকারি সিভিতে প্রায়ই বাবার/মায়ের নাম, জন্মতারিখ, এনআইডি, ঠিকানা ও জাতীয়তা লাগে। এগুলো বাদ দিলে আবেদন দুর্বল হয়।", "নাম ও তারিখ যেন সার্টিফিকেট ও এনআইডির সাথে মেলে। অমিল থাকলে যাচাইয়ে সমস্যা হয়।"], "bullets": ["এনআইডি ও সার্টিফিকেটের সাথে মিল রাখুন", "চাইলে স্থায়ী/বর্তমান ঠিকানা দিন", "সঠিক তারিখ ফরম্যাট ব্যবহার করুন"]}, {"heading": "ভুল ফরম্যাট ব্যবহার", "paragraphs": ["সরকারি চাকরিতে খুব ডিজাইনি আধুনিক ফরম্যাট সবসময় ভালো নয়। পরিষ্কার ফরমাল ফরম্যাট ব্যবহার করুন: ক্যারিয়ার অবজেক্টিভ, শিক্ষা, ব্যক্তিগত তথ্য, অভিজ্ঞতা ও রেফারেন্স।", "A4-এ পড়া ও প্রিন্ট করা সহজ রাখুন। সাজানো ফন্ট ও ভিড় লেআউট এড়ান।"]}, {"heading": "দুর্বল ঘোষণা ও স্বাক্ষর/তারিখ না থাকা", "paragraphs": ["অনেক সরকারি সিভিতে তথ্য সত্য বলে ঘোষণা, স্বাক্ষর ও তারিখ থাকে। এগুলো না থাকলে অসতর্ক মনে হয়।", "সংক্ষিপ্ত ঘোষণা লিখুন এবং প্রিন্টের জন্য স্বাক্ষর ও তারিখের জায়গা রাখুন।"]}, {"heading": "বানান ভুল ও অযাচাইকৃত কাগজ", "paragraphs": ["বানান ভুল, ভুল ফোন নম্বর ও কাগজপত্র না থাকা আবেদনের বড় সমস্যা। ভালো করে প্রুফরিড করুন এবং সার্টিফিকেট প্রস্তুত রাখুন।"]}], "faqs": [["সরকারি চাকরির সিভির সেরা ফরম্যাট কোনটি?", "ব্যক্তিগত তথ্য, শিক্ষা, অভিজ্ঞতা ও ঘোষণাসহ পরিষ্কার ফরমাল ফরম্যাট ভালো। QuickCV-এর BD Govt টেমপ্লেট এজন্য তৈরি।"], ["সরকারি সিভিতে ঘোষণা দিতে হবে?", "সাধারণত হ্যাঁ। তথ্য সঠিক তা নিশ্চিত করে সংক্ষিপ্ত ঘোষণা স্ট্যান্ডার্ড।"], ["রেফারেন্স দিতে হবে?", "থাকলে দিন। নাম, পদবি, প্রতিষ্ঠান ও যোগাযোগ তথ্য অনুমতি নিয়ে লিখুন।"]]} }
  },
  {
    slug: "ats-keywords-bd",
    title: "ATS Keywords for Bangladesh Job CVs (Practical Guide)",
    description: "How to find and use the right keywords for Bangladesh job applications so your CV passes ATS and recruiter scans.",
    minutes: "5 min read",
    sections: [
      {
        heading: "What ATS keywords mean in BD jobs",
        paragraphs: ["Many banks, NGOs and large companies in Bangladesh use software to filter CVs. ATS looks for job-related words like skills, tools, job titles and qualifications.", "If the circular asks for 'MS Excel, reporting, field visit' and your CV never mentions them, it may be filtered out even if you have the experience."],
      },
      {
        heading: "How to find the right keywords",
        paragraphs: ["Read the job circular carefully. Highlight required skills, tools, education and responsibilities. Use the same plain words in your CV where they honestly apply."],
        bullets: ["Job title (e.g., Accounts Officer, Field Officer)", "Tools (Excel, Tally, SAP, KoboToolbox)", "Skills (reporting, negotiation, customer service)", "Qualifications (BBA, MBA, Diploma)"],
      },
      {
        heading: "Where to place keywords naturally",
        paragraphs: ["Put keywords in your summary, skills section and experience bullets. Do not stuff them in a hidden list. Use them inside real achievements.", "Example: 'Prepared monthly sales reports in MS Excel for 40+ clients' is better than just listing 'Excel'."],
      },
      {
        heading: "Mistakes to avoid",
        paragraphs: ["Do not copy the whole circular into your CV. Do not lie about skills. Keep formatting simple so ATS can read it."],
      },
    ],
    faqs: [["Do Bangladesh employers use ATS?", "Many large companies, banks and NGOs do, especially for high-volume roles. A keyword-matched, clean CV helps."], ["Should I use English or Bangla keywords?", "Match the job circular language. If the circular is in English, use English keywords; if mixed, include the common English term."], ["Can I use the same CV for every job?", "You should adjust keywords and summary for each role. Small edits can improve shortlisting chances."]],
    bodyTranslations: { bn: {"sections": [{"heading": "BD চাকরিতে ATS কীওয়ার্ড কী", "paragraphs": ["বাংলাদেশের অনেক ব্যাংক, এনজিও ও বড় কোম্পানি সিভি ফিল্টার করতে সফটওয়্যার ব্যবহার করে। ATS চাকরির সাথে সম্পর্কিত শব্দ যেমন স্কিল, টুল, পদবী ও যোগ্যতা খোঁজে।", "সার্কুলারে 'MS Excel, reporting, field visit' চাইলে আপনার সিভিতে এগুলো না থাকলে অভিজ্ঞতা থাকলেও ফিল্টার হয়ে যেতে পারে।"]}, {"heading": "সঠিক কীওয়ার্ড কোথা থেকে পাবেন", "paragraphs": ["চাকরির সার্কুলার মনোযোগ দিয়ে পড়ুন। দরকারি স্কিল, টুল, শিক্ষা ও দায়িত্ব হাইলাইট করুন। যেগুলো সত্যিই আপনার আছে সেগুলো সিভিতে ব্যবহার করুন।"], "bullets": ["পদবী (যেমন: Accounts Officer, Field Officer)", "টুলস (Excel, Tally, SAP, KoboToolbox)", "স্কিল (reporting, negotiation, customer service)", "যোগ্যতা (BBA, MBA, Diploma)"]}, {"heading": "কীওয়ার্ড কোথায় বসাবেন", "paragraphs": ["সামারি, স্কিল সেকশন ও অভিজ্ঞতার বুলেটে কীওয়ার্ড রাখুন। লুকানো তালিকা করবেন না। বাস্তব অর্জনের ভেতরে ব্যবহার করুন।", "উদাহরণ: '৪০+ ক্লায়েন্টের জন্য MS Excel-এ মাসিক সেলস রিপোর্ট প্রস্তুত' শুধু 'Excel' লেখার চেয়ে ভালো।"]}, {"heading": "যেসব ভুল এড়াবেন", "paragraphs": ["পুরো সার্কুলার কপি করবেন না। যেসব স্কিল নেই সেগুলো মিথ্যা লিখবেন না। ফরম্যাট সহজ রাখুন যাতে ATS পড়তে পারে।"]}], "faqs": [["বাংলাদেশের নিয়োগকর্তারা কি ATS ব্যবহার করে?", "অনেক বড় কোম্পানি, ব্যাংক ও এনজিও করে, বিশেষ করে বেশি আবেদন আসে এমন পদে। কীওয়ার্ড-ম্যাচড পরিষ্কার সিভি সাহায্য করে।"], ["ইংরেজি না বাংলা কীওয়ার্ড ব্যবহার করব?", "সার্কুলারের ভাষা অনুসরণ করুন। ইংরেজি হলে ইংরেজি কীওয়ার্ড ব্যবহার করুন।"], ["সব চাকরিতে একই সিভি দেব?", "প্রতিটি রোলের জন্য সামারি ও কীওয়ার্ড একটু বদলানো ভালো।"]]} }
  },
  {
    slug: "fresher-cv-bd",
    title: "Fresher CV in Bangladesh: How to Write Your First CV",
    description: "A step-by-step guide for fresh graduates in Bangladesh to write a strong first CV with no job experience.",
    minutes: "5 min read",
    sections: [
      {
        heading: "Start with a clear objective and contact info",
        paragraphs: ["As a fresher, use a short career objective that states your degree, key skills and the role you want. Keep contact details professional: phone, email, location and LinkedIn if available."],
      },
      {
        heading: "Highlight education and relevant coursework",
        paragraphs: ["Put education near the top. Include degree, institution, passing year and result/CGPA if good. Add relevant coursework, thesis or academic projects."],
        bullets: ["Degree and major", "University/college and year", "CGPA/result (if strong)", "Relevant projects or thesis"],
      },
      {
        heading: "Use internships, projects and extracurriculars",
        paragraphs: ["No job experience does not mean no experience. Include internships, volunteer work, club roles, university projects and freelancing. Show what you did and the result."],
      },
      {
        heading: "Skills and formatting",
        paragraphs: ["List real skills: MS Office, communication, teamwork, basic tools for your field. Keep the CV one page, clean and easy to scan."],
      },
    ],
    faqs: [["How long should a fresher CV be?", "One page is ideal for most freshers in Bangladesh."], ["Should I include CGPA?", "Include it if it is strong or required. If not strong, focus on projects, skills and coursework."], ["Can I apply without experience?", "Yes. Emphasize education, internships, projects, skills and willingness to learn."]],
    bodyTranslations: { bn: {"sections": [{"heading": "পরিষ্কার অবজেক্টিভ ও যোগাযোগ তথ্য দিয়ে শুরু", "paragraphs": ["ফ্রেশার হিসেবে সংক্ষিপ্ত ক্যারিয়ার অবজেক্টিভ লিখুন যেখানে আপনার ডিগ্রি, মূল স্কিল এবং কাঙ্ক্ষিত রোল থাকবে। যোগাযোগ তথ্য পেশাদার রাখুন: ফোন, ইমেইল, লোকেশন এবং থাকলে LinkedIn।"]}, {"heading": "শিক্ষা ও প্রাসঙ্গিক কোর্সওয়ার্ক তুলে ধরুন", "paragraphs": ["শিক্ষা সেকশন উপরে রাখুন। ডিগ্রি, প্রতিষ্ঠান, পাশের বছর এবং ভালো হলে CGPA/রেজাল্ট দিন। প্রাসঙ্গিক কোর্সওয়ার্ক, থিসিস বা একাডেমিক প্রজেক্ট যোগ করুন।"], "bullets": ["ডিগ্রি ও মেজর", "বিশ্ববিদ্যালয়/কলেজ ও বছর", "CGPA/রেজাল্ট (ভালো হলে)", "প্রাসঙ্গিক প্রজেক্ট বা থিসিস"]}, {"heading": "ইন্টার্নশিপ, প্রজেক্ট ও এক্সট্রাকারিকুলার ব্যবহার করুন", "paragraphs": ["চাকরির অভিজ্ঞতা নেই মানে কোনো অভিজ্ঞতা নেই না। ইন্টার্নশিপ, স্বেচ্ছাসেবা, ক্লাব রোল, বিশ্ববিদ্যালয় প্রজেক্ট ও ফ্রিল্যান্সিং যোগ করুন। আপনি কী করেছেন এবং ফল কী ছিল তা দেখান।"]}, {"heading": "স্কিল ও ফরম্যাটিং", "paragraphs": ["বাস্তব স্কিল লিখুন: MS Office, যোগাযোগ, টিমওয়ার্ক, আপনার ক্ষেত্রের বেসিক টুলস। সিভি এক পৃষ্ঠা, পরিষ্কার ও সহজে স্ক্যানযোগ্য রাখুন।"]}], "faqs": [["ফ্রেশার সিভি কত পৃষ্ঠা হবে?", "বাংলাদেশের অধিকাংশ ফ্রেশারের জন্য এক পৃষ্ঠা যথেষ্ট।"], ["CGPA লিখব?", "ভালো হলে বা চাইলে লিখুন। ভালো না হলে প্রজেক্ট, স্কিল ও কোর্সওয়ার্কে জোর দিন।"], ["অভিজ্ঞতা ছাড়া আবেদন করা যাবে?", "হ্যাঁ। শিক্ষা, ইন্টার্নশিপ, প্রজেক্ট, স্কিল ও শেখার আগ্রহ তুলে ধরুন।"]]} }
  },
  {
    slug: "career-objective-examples-bd",
    title: "Career Objective Examples for Bangladesh CVs",
    description: "Simple career objective examples for BD job seekers: fresher, govt job, bank, NGO, and career change.",
    minutes: "4 min read",
    sections: [
      {
        heading: "What makes a good career objective",
        paragraphs: ["A career objective is 2-3 lines at the top of your CV. It should mention who you are, your key skill/education, and what value you want to bring to the role.", "Avoid vague lines like 'seeking a challenging position'. Be specific and honest."],
      },
      {
        heading: "Examples you can adapt",
        paragraphs: ["Fresher: 'BBA graduate in Marketing with internship experience in social media and sales support. Seeking an entry-level marketing role to apply communication skills and grow with a results-driven team.'", "Bank/Govt: 'Detail-oriented BCom graduate with strong MS Excel and record-keeping skills. Looking for a bank officer position where I can support accurate operations and customer service.'", "NGO: 'Sociology graduate with field survey and community mobilization experience. Seeking a field officer role to support community development programs and accurate reporting.'"],
        bullets: ["Keep it 2-3 lines", "Mention degree/skill + target role", "Show value, not only what you want"],
      },
      {
        heading: "Mistakes to avoid",
        paragraphs: ["Do not make it too long. Do not copy generic objectives from the internet without editing. Match the objective to the job."],
      },
    ],
    faqs: [["Is a career objective required in Bangladesh?", "It is common and useful, especially for freshers and govt/bank CVs. Keep it short and specific."], ["How is an objective different from a summary?", "An objective focuses on your goal and fit for the role; a summary focuses more on your experience and achievements. Both should be short."], ["Can I use the same objective for every job?", "Better to adjust it slightly for each role or sector."]],
    bodyTranslations: { bn: {"sections": [{"heading": "ভালো ক্যারিয়ার অবজেক্টিভের বৈশিষ্ট্য", "paragraphs": ["ক্যারিয়ার অবজেক্টিভ সিভির উপরে ২-৩ লাইনের একটি অংশ। এতে আপনি কে, আপনার মূল স্কিল/শিক্ষা এবং রোলে কী মূল্য দিতে চান তা থাকবে।", "'Challenging position চাই' ধরনের অস্পষ্ট লাইন এড়ান। নির্দিষ্ট ও সৎ থাকুন।"]}, {"heading": "মানিয়ে নেওয়ার মতো উদাহরণ", "paragraphs": ["ফ্রেশার: 'মার্কেটিং-এ BBA গ্র্যাজুয়েট, সোশ্যাল মিডিয়া ও সেলস সাপোর্টে ইন্টার্নশিপ অভিজ্ঞতা আছে। এন্ট্রি-লেভেল মার্কেটিং রোলে যোগাযোগ দক্ষতা প্রয়োগ করে ফলাফলমুখী টিমের সাথে বাড়তে চাই।'", "ব্যাংক/সরকারি: 'বিবিএ গ্র্যাজুয়েট, MS Excel ও রেকর্ড-কিপিংয়ে দক্ষ। ব্যাংক অফিসার পদে নির্ভুল অপারেশন ও কাস্টমার সার্ভিসে সহায়তা করতে চাই।'", "এনজিও: 'সমাজবিজ্ঞান গ্র্যাজুয়েট, ফিল্ড সার্ভে ও কমিউনিটি মবিলাইজেশন অভিজ্ঞতা আছে। ফিল্ড অফিসার হিসেবে কমিউনিটি উন্নয়ন ও সঠিক রিপোর্টিংয়ে কাজ করতে চাই।'"], "bullets": ["২-৩ লাইন রাখুন", "ডিগ্রি/স্কিল + কাঙ্ক্ষিত রোল উল্লেখ করুন", "শুধু কী চান না, কী দিতে পারবেন তা দেখান"]}, {"heading": "এড়িয়ে চলার ভুল", "paragraphs": ["বেশি লম্বা করবেন না। ইন্টারনেট থেকে কপি করে হুবহু বসাবেন না। চাকরির সাথে মিলিয়ে লিখুন।"]}], "faqs": [["বাংলাদেশে ক্যারিয়ার অবজেক্টিভ কি দরকার?", "এটি সাধারণ এবং উপকারী, বিশেষ করে ফ্রেশার ও সরকারি/ব্যাংক সিভিতে। ছোট ও নির্দিষ্ট রাখুন।"], ["অবজেক্টিভ আর সামারির পার্থক্য কী?", "অবজেক্টিভ আপনার লক্ষ্য ও রোলের সাথে মানানসইতা দেখায়; সামারি আপনার অভিজ্ঞতা ও অর্জন দেখায়। দুটোই ছোট হওয়া উচিত।"], ["সব চাকরিতে একই অবজেক্টিভ ব্যবহার করব?", "প্রতিটি রোল বা সেক্টর অনুযায়ী একটু বদলানো ভালো।"]]} }
  },
  {
    slug: "reference-section-cv-bd",
    title: "How to Write a Reference Section in a BD CV",
    description: "Who to list as references on a Bangladesh CV, what details to include, and when to write 'available on request'.",
    minutes: "4 min read",
    sections: [
      {
        heading: "Who can be a reference",
        paragraphs: ["Choose people who know your work or character professionally: a former manager, teacher, supervisor, or senior colleague. Always ask their permission first.", "Avoid listing family members as professional references."],
        bullets: ["Former supervisor/manager", "University teacher (for freshers)", "Senior colleague or project lead"],
      },
      {
        heading: "What to include",
        paragraphs: ["Write full name, designation, organization, phone number and email. Make sure the contact details are current.", "If the employer does not require references now, you can write 'References available on request.'"],
      },
      {
        heading: "Common mistakes",
        paragraphs: ["Do not give wrong numbers. Do not list someone without asking. Do not add too many references; 1-2 is enough."],
      },
    ],
    faqs: [["How many references should I add?", "One or two professional references are enough."], ["Can I use my teacher as a reference?", "Yes, especially if you are a fresher with no work supervisor."], ["Is 'available on request' okay?", "Yes. It is common when the employer has not asked for references upfront."]],
    bodyTranslations: { bn: {"sections": [{"heading": "রেফারেন্স হিসেবে কাকে দেবেন", "paragraphs": ["যারা আপনার কাজ বা পেশাগত আচরণ জানেন তাদের বেছে নিন: সাবেক ম্যানেজার, শিক্ষক, সুপারভাইজার বা সিনিয়র সহকর্মী। আগে অবশ্যই অনুমতি নিন।", "পরিবারের সদস্যকে পেশাদার রেফারেন্স হিসেবে দেবেন না।"], "bullets": ["সাবেক সুপারভাইজার/ম্যানেজার", "বিশ্ববিদ্যালয়ের শিক্ষক (ফ্রেশারের জন্য)", "সিনিয়র সহকর্মী বা প্রজেক্ট লিড"]}, {"heading": "কী তথ্য লিখবেন", "paragraphs": ["পূর্ণ নাম, পদবি, প্রতিষ্ঠান, ফোন নম্বর ও ইমেইল লিখুন। যোগাযোগ তথ্য আপডেট আছে কিনা নিশ্চিত করুন।", "নিয়োগকর্তা এখন রেফারেন্স না চাইলে 'References available on request' লিখতে পারেন।"]}, {"heading": "সাধারণ ভুল", "paragraphs": ["ভুল নম্বর দেবেন না। অনুমতি ছাড়া কাউকে রেফারেন্স দেবেন না। অনেক রেফারেন্স দেবেন না; ১-২ জন যথেষ্ট।"]}], "faqs": [["কয়জন রেফারেন্স দেব?", "১-২ জন পেশাদার রেফারেন্স যথেষ্ট।"], ["শিক্ষককে রেফারেন্স দেওয়া যাবে?", "হ্যাঁ, বিশেষ করে ফ্রেশার হলে যখন কর্মস্থলের সুপারভাইজার নেই।"], ["‘Available on request’ লেখা কি ঠিক?", "হ্যাঁ। নিয়োগকর্তা আগে থেকে রেফারেন্স না চাইলে এটি সাধারণ।"]]} }
  },
  {
    slug: "email-cv-to-employer",
    title: "How to Email Your CV to an Employer (BD Guide)",
    description: "How to write a clear email when sending your CV: subject line, short message, file name and attachments.",
    minutes: "4 min read",
    sections: [
      {
        heading: "Use a clear subject line",
        paragraphs: ["Your subject should include the job title and your name. Example: 'Application for Accounts Officer - Rahim Uddin'.", "If the circular gives a subject format, follow it exactly."],
      },
      {
        heading: "Write a short professional message",
        paragraphs: ["Keep the email body short: who you are, which role you are applying for, and that your CV is attached. Add one line on your key fit.", "End with your phone number and email signature."],
        bullets: ["Greeting and role name", "1-2 lines on your fit", "Mention attached CV/documents", "Professional closing"],
      },
      {
        heading: "Attach the right file",
        paragraphs: ["Send PDF unless asked for Word. Name the file clearly, like 'Rahim-Uddin-CV.pdf'. Avoid names like 'finalcv2new.pdf'.", "Check attachments before sending. If certificates are requested, attach them in the format asked."],
      },
      {
        heading: "Before you send",
        paragraphs: ["Proofread the email, check the recipient address, and send a test to yourself if needed. Send during business hours."],
      },
    ],
    faqs: [["What should I write in the email body?", "A short 3-5 line message with the role, your key fit, and a note that your CV is attached."], ["Should I send CV as PDF or Word?", "PDF is usually safest unless the employer asks for Word/doc."], ["What is a good CV file name?", "Use your name and role/context, e.g., 'Name-CV.pdf' or 'Name-Accounts-Officer-CV.pdf'."]],
    bodyTranslations: { bn: {"sections": [{"heading": "পরিষ্কার সাবজেক্ট লাইন ব্যবহার করুন", "paragraphs": ["সাবজেক্টে পদের নাম ও আপনার নাম দিন। উদাহরণ: 'Application for Accounts Officer - Rahim Uddin'।", "সার্কুলারে নির্দিষ্ট সাবজেক্ট ফরম্যাট দিলে সেটাই অনুসরণ করুন।"]}, {"heading": "সংক্ষিপ্ত পেশাদার বার্তা লিখুন", "paragraphs": ["ইমেইল বডি ছোট রাখুন: আপনি কে, কোন পদে আবেদন করছেন, এবং সিভি সংযুক্ত আছে। আপনার মূল মানানসইতা এক লাইনে দিন।", "শেষে ফোন নম্বর ও ইমেইল সিগনেচার দিন।"], "bullets": ["সম্ভাষণ ও পদের নাম", "আপনার ফিট নিয়ে ১-২ লাইন", "সংযুক্ত সিভি/ডকুমেন্ট উল্লেখ", "পেশাদার সমাপ্তি"]}, {"heading": "সঠিক ফাইল সংযুক্ত করুন", "paragraphs": ["Word না চাইলে PDF পাঠান। ফাইলের নাম পরিষ্কার রাখুন, যেমন 'Rahim-Uddin-CV.pdf'। 'finalcv2new.pdf' ধরনের নাম এড়ান।", "পাঠানোর আগে অ্যাটাচমেন্ট চেক করুন। সার্টিফিকেট চাইলে নির্দিষ্ট ফরম্যাটে দিন।"]}, {"heading": "পাঠানোর আগে", "paragraphs": ["ইমেইল প্রুফরিড করুন, প্রাপকের ঠিকানা চেক করুন, দরকার হলে নিজেকে টেস্ট পাঠান। অফিস সময়ে পাঠান।"]}], "faqs": [["ইমেইল বডিতে কী লিখব?", "৩-৫ লাইনের ছোট বার্তা: পদ, আপনার উপযুক্ততা, এবং সিভি সংযুক্ত আছে বলে উল্লেখ।"], ["সিভি PDF না Word পাঠাব?", "নিয়োগকর্তা Word না চাইলে PDF নিরাপদ।"], ["সিভি ফাইলের নাম কী হওয়া উচিত?", "আপনার নাম ও রোল/কনটেক্সট দিন, যেমন 'Name-CV.pdf'।"]]} }
  },
  {
    slug: "interview-dress-bd",
    title: "Interview Dress Code in Bangladesh (Practical Tips)",
    description: "What to wear to a job interview in Bangladesh for corporate, bank, govt and factory roles, with simple do's and don'ts.",
    minutes: "4 min read",
    sections: [
      {
        heading: "General rule: clean, formal, comfortable",
        paragraphs: ["Dress neatly and professionally. Your clothes should be clean, ironed and comfortable. Avoid loud colors, heavy perfume and distracting accessories.", "When unsure, choose simple formal wear over casual clothes."],
      },
      {
        heading: "What to wear by role",
        paragraphs: ["Corporate/bank: formal shirt and trousers (and tie/suit where appropriate); women can wear formal salwar kameez, saree or business formal.", "Govt/interview board: conservative formal dress, light colors, minimal accessories.", "Factory/field roles: neat smart-casual or formal depending on role; clean shoes."],
        bullets: ["Men: light shirt, dark trousers, polished shoes", "Women: modest formal wear, simple accessories", "Carry documents in a clean folder"],
      },
      {
        heading: "Grooming and final checks",
        paragraphs: ["Keep hair neat, nails clean and shoes polished. Bring copies of your CV and certificates. Arrive early so you are not stressed or sweaty."],
      },
    ],
    faqs: [["Can I wear jeans to an interview in Bangladesh?", "It is safer to avoid jeans for most formal interviews. Choose formal trousers or appropriate formal wear."], ["What colors are best?", "Light/neutral colors like white, light blue, grey or navy are safe choices."], ["Do I need a suit for a bank interview?", "A suit is good but not always mandatory. A clean formal shirt, trousers and polished shoes are usually acceptable."]],
    bodyTranslations: { bn: {"sections": [{"heading": "মূল নিয়ম: পরিষ্কার, ফরমাল, আরামদায়ক", "paragraphs": ["পরিচ্ছন্ন ও পেশাদার পোশাক পরুন। কাপড় পরিষ্কার, ইস্ত্রি করা ও আরামদায়ক হতে হবে। উজ্জ্বল রং, ভারী পারফিউম ও মনোযোগ কেড়ে নেয় এমন এক্সেসরিজ এড়ান।", "সন্দেহ হলে ক্যাজুয়ালের বদলে সিম্পল ফরমাল বেছে নিন।"]}, {"heading": "রোল অনুযায়ী কী পরবেন", "paragraphs": ["কর্পোরেট/ব্যাংক: ফরমাল শার্ট ও ট্রাউজার (প্রয়োজনে টাই/স্যুট); নারীরা ফরমাল সালোয়ার কামিজ, শাড়ি বা বিজনেস ফরমাল পরতে পারেন।", "সরকারি/ইন্টারভিউ বোর্ড: রক্ষণশীল ফরমাল পোশাক, হালকা রং, কম এক্সেসরিজ।", "ফ্যাক্টরি/ফিল্ড রোল: ভূমিকা অনুযায়ী পরিচ্ছন্ন স্মার্ট-ক্যাজুয়াল বা ফরমাল; পরিষ্কার জুতা।"], "bullets": ["পুরুষ: হালকা শার্ট, গাঢ় ট্রাউজার, পালিশ করা জুতা", "নারী: শালীন ফরমাল পোশাক, সিম্পল এক্সেসরিজ", "ডকুমেন্টের জন্য পরিষ্কার ফোল্ডার নিন"]}, {"heading": "গ্রুমিং ও শেষ চেক", "paragraphs": ["চুল গুছানো, নখ পরিষ্কার ও জুতা পালিশ রাখুন। সিভি ও সার্টিফিকেটের কপি নিন। আগে পৌঁছান যাতে চাপ বা ঘাম না থাকে।"]}], "faqs": [["বাংলাদেশে ইন্টারভিউতে জিন্স পরা যাবে?", "বেশিরভাগ ফরমাল ইন্টারভিউতে জিন্স এড়ানো নিরাপদ। ফরমাল ট্রাউজার বা উপযুক্ত ফরমাল পোশাক বেছে নিন।"], ["কোন রং ভালো?", "সাদা, হালকা নীল, ধূসর বা নেভি যেমন নিউট্রাল রং নিরাপদ।"], ["ব্যাংক ইন্টারভিউতে কি স্যুট লাগবে?", "স্যুট ভালো কিন্তু সবসময় বাধ্যতামূলক নয়। পরিষ্কার ফরমাল শার্ট, ট্রাউজার ও পালিশ করা জুতা সাধারণত যথেষ্ট।"]]} }
  },

  {
    "slug": "govt-job-salary-bangladesh",
    "title": "Government Job Salary in Bangladesh (Pay Scale Guide)",
    "description": "How Bangladesh government salary works: national pay scale grades, basic pay, allowances and what to check in a circular before applying.",
    "minutes": "5 min read",
    "sections": [
      {
        "heading": "How govt pay is structured",
        "paragraphs": [
          "Bangladesh government salary follows the national pay scale. Each post has a grade; your monthly pay is basic pay for that grade plus allowances such as house rent, medical and transport, minus deductions. Always check the grade and basic stated in the circular — figures here are approximate and change when a new pay scale is announced."
        ],
        "bullets": [
          "Grade 9 (first-class officer entry, e.g. BCS cadre): basic around BDT 22,000",
          "Grade 10 (second-class / non-cadre officer): basic around BDT 16,000",
          "Grade 13-16 (many assistant/teacher/clerical posts): basic roughly BDT 9,300-11,000",
          "Allowances can add a large share on top of basic, varying by posting location"
        ]
      },
      {
        "heading": "What to check in the circular",
        "paragraphs": [
          "Note the grade, basic pay, age limit, education requirement and whether the post is permanent or project-based. Project posts may pay a consolidated salary instead of the pay scale."
        ]
      },
      {
        "heading": "Make your application match the grade",
        "paragraphs": [
          "Use the BD Govt CV format with the education table and declaration, and size your photo and signature to the circular."
        ]
      }
    ],
    "faqs": [
      [
        "What is the starting salary of a BCS cadre officer?",
        "Basic pay is around BDT 22,000 (grade 9) plus allowances; total monthly pay is higher and depends on posting. Check the latest circular."
      ],
      [
        "Is govt salary only the basic pay?",
        "No. House rent, medical, transport and other allowances are added to basic pay."
      ]
    ],
    "bodyTranslations": {
      "bn": {
        "sections": [
          {
            "heading": "সরকারি বেতন কীভাবে গঠিত",
            "paragraphs": [
              "বাংলাদেশে সরকারি বেতন জাতীয় বেতন স্কেল অনুযায়ী হয়। প্রতিটি পদের একটি গ্রেড থাকে; মাসিক বেতন হলো ওই গ্রেডের মূল বেতন ও বাড়ি ভাড়া, চিকিৎসা, যাতায়াতসহ ভাতা, কর্তনের পর। সার্কুলারে দেওয়া গ্রেড ও মূল বেতন যাচাই করুন—এখানকার অঙ্ক আনুমানিক এবং নতুন স্কেলে বদলাতে পারে।"
            ],
            "bullets": [
              "গ্রেড ৯ (বিসিএস ক্যাডারসহ প্রথম শ্রেণির প্রবেশ): মূল বেতন প্রায় ২২,০০০ টাকা",
              "গ্রেড ১০ (দ্বিতীয় শ্রেণি/নন-ক্যাডার অফিসার): মূল বেতন প্রায় ১৬,০০০ টাকা",
              "গ্রেড ১৩-১৬ (অনেক সহকারী/শিক্ষক/কেরানি পদ): মূল বেতন প্রায় ৯,৩০০-১১,০০০ টাকা",
              "কর্মস্থল অনুযায়ী ভাতা মূল বেতনের বড় অংশ যোগ করতে পারে"
            ]
          },
          {
            "heading": "সার্কুলারে যা দেখবেন",
            "paragraphs": [
              "গ্রেড, মূল বেতন, বয়সসীমা, শিক্ষাগত যোগ্যতা এবং পদটি স্থায়ী না প্রকল্পভিত্তিক তা দেখুন। প্রকল্পের পদে বেতন স্কেলের বদলে এককালীন বেতন থাকতে পারে।"
            ]
          },
          {
            "heading": "গ্রেড অনুযায়ী আবেদন সাজান",
            "paragraphs": [
              "শিক্ষার ছক ও ঘোষণাপত্রসহ বিডি সরকারি CV ফরম্যাট ব্যবহার করুন এবং সার্কুলার অনুযায়ী ছবি ও স্বাক্ষরের সাইজ করুন।"
            ]
          }
        ],
        "faqs": [
          [
            "বিসিএস ক্যাডার কর্মকর্তার শুরুর বেতন কত?",
            "মূল বেতন প্রায় ২২,০০০ টাকা (গ্রেড ৯) ও ভাতা; মোট মাসিক বেতন কর্মস্থল অনুযায়ী বেশি হয়। সর্বশেষ সার্কুলার দেখুন।"
          ],
          [
            "সরকারি বেতন কি শুধু মূল বেতন?",
            "না। মূল বেতনের সঙ্গে বাড়ি ভাড়া, চিকিৎসা, যাতায়াতসহ ভাতা যোগ হয়।"
          ]
        ]
      }
    }
  },
  {
    "slug": "bank-job-salary-bangladesh",
    "title": "Bank Job Salary in Bangladesh (Officer & Trainee Guide)",
    "description": "Typical entry salary ranges for bank jobs in Bangladesh — management trainee, officer, cash officer — and what affects pay.",
    "minutes": "5 min read",
    "sections": [
      {
        "heading": "Typical entry ranges (approximate)",
        "paragraphs": [
          "Private bank pay varies by bank, post and location, and circulars do not always state salary. Ranges below are approximate market figures for Dhaka-based entry roles; always confirm in the circular or interview."
        ],
        "bullets": [
          "Management Trainee Officer (MTO): roughly BDT 45,000-70,000/month total",
          "Officer / Junior Officer: roughly BDT 30,000-50,000/month",
          "Cash Officer / Teller: roughly BDT 22,000-35,000/month",
          "Government banks follow the national pay scale by grade, plus bank allowances"
        ]
      },
      {
        "heading": "What affects your offer",
        "paragraphs": [
          "University and CGPA, English and computer skills, prior banking experience, and posting location. Festival bonuses and provident fund are common in banks."
        ]
      },
      {
        "heading": "Apply with a bank-format CV",
        "paragraphs": [
          "Use the BD Govt format, highlight cash handling, KYC and customer service, and keep the objective matched to the bank."
        ]
      }
    ],
    "faqs": [
      [
        "What is an MTO salary in Bangladesh?",
        "Approximately BDT 45,000-70,000 per month in many private banks, depending on the bank. Check the circular."
      ],
      [
        "Do government banks pay by pay scale?",
        "Yes, government bank posts follow national pay scale grades plus applicable allowances."
      ]
    ],
    "bodyTranslations": {
      "bn": {
        "sections": [
          {
            "heading": "শুরুর বেতনের সাধারণ পরিসর (আনুমানিক)",
            "paragraphs": [
              "বেসরকারি ব্যাংকের বেতন ব্যাংক, পদ ও কর্মস্থল অনুযায়ী ভিন্ন হয় এবং সার্কুলারে সবসময় বেতন উল্লেখ থাকে না। নিচের পরিসর ঢাকাভিত্তিক প্রবেশ পদের আনুমানিক বাজার অঙ্ক; সার্কুলার বা ইন্টারভিউতে নিশ্চিত করুন।"
            ],
            "bullets": [
              "ম্যানেজমেন্ট ট্রেইনি অফিসার (MTO): মাসে প্রায় ৪৫,০০০-৭০,০০০ টাকা মোট",
              "অফিসার / জুনিয়র অফিসার: মাসে প্রায় ৩০,০০০-৫০,০০০ টাকা",
              "ক্যাশ অফিসার / টেলার: মাসে প্রায় ২২,০০০-৩৫,০০০ টাকা",
              "সরকারি ব্যাংকে জাতীয় বেতন স্কেলের গ্রেড ও ব্যাংক ভাতা প্রযোজ্য"
            ]
          },
          {
            "heading": "অফারে যা প্রভাব ফেলে",
            "paragraphs": [
              "বিশ্ববিদ্যালয় ও CGPA, ইংরেজি ও কম্পিউটার দক্ষতা, আগের ব্যাংকিং অভিজ্ঞতা এবং কর্মস্থল। ব্যাংকে উৎসব বোনাস ও প্রভিডেন্ট ফান্ড সাধারণ।"
            ]
          },
          {
            "heading": "ব্যাংক ফরম্যাটের CV দিয়ে আবেদন করুন",
            "paragraphs": [
              "বিডি সরকারি ফরম্যাট ব্যবহার করুন, নগদ ব্যবস্থাপনা, KYC ও গ্রাহকসেবা তুলে ধরুন এবং উদ্দেশ্য ব্যাংকের সঙ্গে মিলিয়ে লিখুন।"
            ]
          }
        ],
        "faqs": [
          [
            "বাংলাদেশে MTO-এর বেতন কত?",
            "অনেক বেসরকারি ব্যাংকে মাসে প্রায় ৪৫,০০০-৭০,০০০ টাকা, ব্যাংক অনুযায়ী ভিন্ন। সার্কুলার দেখুন।"
          ],
          [
            "সরকারি ব্যাংকে কি বেতন স্কেল অনুযায়ী বেতন হয়?",
            "হ্যাঁ, সরকারি ব্যাংকের পদে জাতীয় বেতন স্কেলের গ্রেড ও প্রযোজ্য ভাতা থাকে।"
          ]
        ]
      }
    }
  },
  {
    "slug": "primary-teacher-salary-bangladesh",
    "title": "Primary Teacher Salary in Bangladesh (Assistant Teacher Guide)",
    "description": "Primary assistant teacher salary in Bangladesh: pay scale grade, basic pay, allowances and how to apply with the right CV.",
    "minutes": "5 min read",
    "sections": [
      {
        "heading": "Grade and basic pay",
        "paragraphs": [
          "Government primary school assistant teachers are paid under the national pay scale (commonly grade 13 for trained assistant teachers, with basic pay around BDT 11,000), plus house rent, medical and other allowances. Head teachers are in a higher grade. Figures are approximate — check the Directorate of Primary Education circular for the exact grade and basic."
        ]
      },
      {
        "heading": "Total monthly pay",
        "paragraphs": [
          "With allowances, total monthly pay is noticeably higher than basic pay and varies by posting area (city vs rural house-rent rates). Festival allowance and annual increments apply as per government rules."
        ]
      },
      {
        "heading": "Apply well",
        "paragraphs": [
          "Use a Bangla or English BD-format CV highlighting classroom results, training (DPEd/PTI) and parent communication, and size photo/signature to the circular."
        ]
      }
    ],
    "faqs": [
      [
        "What grade is a primary assistant teacher?",
        "Commonly grade 13 (trained), basic around BDT 11,000 plus allowances. Verify in the current circular."
      ],
      [
        "Do primary teachers get festival allowance?",
        "Yes, government primary teachers receive festival allowance and increments under government rules."
      ]
    ],
    "bodyTranslations": {
      "bn": {
        "sections": [
          {
            "heading": "গ্রেড ও মূল বেতন",
            "paragraphs": [
              "সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক জাতীয় বেতন স্কেলে বেতন পান (প্রশিক্ষণপ্রাপ্ত সহকারী শিক্ষক সাধারণত গ্রেড ১৩, মূল বেতন প্রায় ১১,০০০ টাকা), সঙ্গে বাড়ি ভাড়া, চিকিৎসাসহ ভাতা। প্রধান শিক্ষক উচ্চতর গ্রেডে থাকেন। অঙ্ক আনুমানিক—সঠিক গ্রেড ও মূল বেতনের জন্য প্রাথমিক শিক্ষা অধিদপ্তরের সার্কুলার দেখুন।"
            ]
          },
          {
            "heading": "মোট মাসিক বেতন",
            "paragraphs": [
              "ভাতাসহ মোট মাসিক বেতন মূল বেতনের চেয়ে লক্ষণীয়ভাবে বেশি এবং কর্মস্থল (শহর বনাম গ্রামে বাড়ি ভাড়ার হার) অনুযায়ী ভিন্ন হয়। সরকারি নিয়মে উৎসব ভাতা ও বার্ষিক ইনক্রিমেন্ট প্রযোজ্য।"
            ]
          },
          {
            "heading": "ভালোভাবে আবেদন করুন",
            "paragraphs": [
              "শ্রেণিকক্ষের ফলাফল, প্রশিক্ষণ (ডিপিএড/পিটিআই) ও অভিভাবক যোগাযোগ তুলে ধরে বাংলা বা ইংরেজি বিডি ফরম্যাটের CV ব্যবহার করুন এবং সার্কুলার অনুযায়ী ছবি/স্বাক্ষরের সাইজ করুন।"
            ]
          }
        ],
        "faqs": [
          [
            "প্রাথমিক সহকারী শিক্ষক কোন গ্রেডে?",
            "সাধারণত গ্রেড ১৩ (প্রশিক্ষণপ্রাপ্ত), মূল বেতন প্রায় ১১,০০০ টাকা ও ভাতা। চলমান সার্কুলারে যাচাই করুন।"
          ],
          [
            "প্রাথমিক শিক্ষক কি উৎসব ভাতা পান?",
            "হ্যাঁ, সরকারি প্রাথমিক শিক্ষক সরকারি নিয়মে উৎসব ভাতা ও ইনক্রিমেন্ট পান।"
          ]
        ]
      }
    }
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
