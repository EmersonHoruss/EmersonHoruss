// Everything hand-written about the profile lives here, in English; translations/ has the other languages.
// Edit and re-run `node scripts/generate.mjs` (site) and `node scripts/readme.mjs` (README).

export const NAME = "Emerson Perales";
export const FULL_NAME = "David Emerson Perales Villanueva";
export const LOCATION = "Chiclayo, Peru";

// GitHub Pages URL of the web portfolio (site/). Served from this repo.
export const SITE_URL = "https://emersonhoruss.github.io/EmersonHoruss/";
// One per language of the site; a language without its own uses the English one.
export const CV_FILES = {
  en: "assets/cv/CV_David_Perales_FullStack_EN.pdf",
  es: "assets/cv/CV_David_Perales_FullStack_ES.pdf",
};

export const PHRASES = ["Full Stack Developer", "Software Engineer", "AI-powered Development", "Building software end to end"];

// `highlight`: the words of the statement drawn in color. `timeZone`: adds how far that place is from New York today.
export const ABOUT = {
  statement: "I build web products end to end, and I put AI where it saves people work.",
  highlight: "saves people work",
  paragraphs: [
    "Full Stack Developer with 4 years of experience. I have built software for health, logistics and retail, from the database to the screen people use.",
    "I'm studying a master's in Artificial Intelligence, and Claude Code is part of how I work every day.",
  ],
  facts: [
    { title: "4 years", detail: "building web software" },
    { title: "3 industries", detail: "health, logistics and retail" },
    { title: LOCATION, detail: "UTC−5", timeZone: "America/Lima" },
    { title: "Spanish and English", detail: "native and B2+" },
  ],
};

export const HERO = {
  role: "Full Stack Developer | Software Engineer | AI-powered Development",
  title: [
    "Real problems.",
    "Smart products."
  ],
  layers: [
    {
      id: "ai",
      name: "AI",
      purpose: "Thinks and automates",
      detail: "Claude, OpenAI API, computer vision"
    },
    {
      id: "interface",
      name: "Interface",
      purpose: "What people see",
      detail: "React, Angular, Vue"
    },
    {
      id: "api",
      name: "API",
      purpose: "The rules behind it",
      detail: "NestJS, Node.js, C#"
    },
    {
      id: "data",
      name: "Data",
      purpose: "What must not be lost",
      detail: "MySQL, SQL Server, MongoDB"
    },
    {
      id: "cloud",
      name: "Cloud",
      purpose: "Where it all runs",
      detail: "AWS, Azure, Docker"
    }
  ],
  stackCaption: "Cloud runs AI, AI improves cloud",
  aiJourney: [
    {
      when: "Since late 2025",
      title: "Hands-on with AI",
      detail: "Prompting and testing it on my own code"
    },
    {
      when: "Since late 2025",
      title: "Claude Opus at work",
      detail: "Consulting models on real company tasks"
    },
    {
      when: "Since September 2026",
      title: "Claude in my workflow",
      detail: "Part of how I build software every day"
    },
    {
      when: "Next",
      title: "Building an AI agent",
      detail: "My next challenge, from design to launch",
      next: true
    }
  ]
};

export const LINKS = {
  github: "https://github.com/EmersonHoruss",
  linkedin: "https://www.linkedin.com/in/david-emerson-perales-villanueva-7267231b5/",
  youtube: "https://www.youtube.com/@emerson-Labs",
  email: "peralesvillanuevaemerson@gmail.com",
  phone: "+51 913 564 453",
};

export const SKILLS = [
  ["Frontend", ["React", "Angular", "Vue", "Next.js", "TypeScript", "Tailwind", "MUI", "PWA", "Capacitor"]],
  ["Backend", ["NestJS", "Node.js", "C#", ".NET", "Java", "Spring Boot", "REST", "GraphQL", "WebSockets"]],
  ["Data & cloud", ["MySQL", "PostgreSQL", "SQL Server", "MongoDB", "Prisma", "AWS", "Azure", "Firebase", "Docker"]],
  ["AI & tooling", ["OpenAI API", "Computer vision", "Python", "Claude Code", "GitHub Actions", "Git", "Linux"]],
];

export const INTERESTS = ["Artificial Intelligence", "AI Agents", "Claude Code", "Computer Vision", "Software Architecture", "Automation"];

// link: where the card goes when clicked. links: extra links shown under the cards.
// photo: a file in assets/generated/projects/ (800x400), or "incoming" for the work-in-progress art.
// `architecture`: the parts of the system in order; `next` labels the arrow to the following part.
export const PROJECTS = [
  {
    id: "codead",
    status: "FLAGSHIP",
    name: "CODEAD",
    kind: "Code generation system",
    description: "An entity modeling language that generates Spring Boot backends with CRUD operations and advanced query construction.",
    chips: ["Java", "Spring Boot", "ANTLR4", "React", "Monaco Editor", "WebSocket"],
    photo: "codead.jpg",
    architecture: [
      { title: "Editor", tech: ["React", "Monaco Editor"], note: "You write the entities", next: "WebSocket" },
      { title: "Generator", tech: ["Java", "Spring Boot", "ANTLR4"], note: "Reads the model and writes the code", next: "packages", main: true },
      { title: "Output", tech: ["Spring Boot"], note: "Backend in a .zip, with CRUD and advanced queries" },
    ],
    link: "https://www.youtube.com/watch?v=HrXlCTno6TA&t=16s",
    links: [
      ["▶️ Demo", "https://www.youtube.com/watch?v=HrXlCTno6TA&t=16s"],
      ["⚙️ Backend", "https://github.com/EmersonHoruss/CODEAD-backend"],
      ["🖥️ Frontend", "https://github.com/EmersonHoruss/editor-with-web-pack"],
      ["📘 User manual", "https://github.com/EmersonHoruss/CODEAD-user-manual"],
    ],
  },
  {
    id: "adysa",
    status: "CLIENT · PRIVATE",
    name: "ADYSA",
    kind: "Sales & inventory platform",
    description: "Multi-branch sales and stock system with real-time sync and offline mode. Ships as a PWA and an Android app.",
    chips: ["NestJS", "React 19", "Prisma", "MySQL", "Socket.IO", "Capacitor"],
    photo: "adysa.jpg",
    architecture: [
      { title: "Clients", tech: ["React 19", "Capacitor"], note: "PWA and Android app, with offline mode", next: "Socket.IO" },
      { title: "API", tech: ["NestJS"], note: "Sales and stock for every branch", next: "Prisma", main: true },
      { title: "Data", tech: ["MySQL"], note: "Shared stock across branches" },
    ],
  },
  {
    id: "portfolio",
    status: "LIVE",
    name: "PORTFOLIO",
    kind: "Personal website",
    description: "This website, in English and Spanish. It shows my work and my GitHub activity, with stats that update every day.",
    chips: ["React 19", "TypeScript", "Mantine", "Vite", "Node.js", "GitHub Actions"],
    photo: "portfolio.jpg",
    architecture: [
      { title: "Data", tech: ["Node.js", "GraphQL"], note: "Reads my profile and the GitHub API", next: "JSON" },
      { title: "Website", tech: ["React 19", "TypeScript", "Mantine"], note: "Feature-Sliced Design, in two languages", next: "build", main: true },
      { title: "Deployment", tech: ["GitHub Actions"], note: "Published to GitHub Pages every day" },
    ],
    link: SITE_URL,
    links: [
      ["🌐 Website", SITE_URL],
      ["📦 Repository", "https://github.com/EmersonHoruss/EmersonHoruss"],
    ],
  },
  {
    id: "corex",
    status: "INCOMING",
    name: "COREX ERP",
    kind: "Retail ERP",
    description: "ERP for a clothing retail business: inventory, sales, products and store operations.",
    progress: [["IAM backend", "done"], ["Frontend", "in progress"]],
    chips: ["Turborepo", "NestJS", "Prisma", "PostgreSQL", "JWT", "Next.js"],
    architecture: [
      { title: "Frontend", tech: ["Next.js"], note: "In progress", next: "JWT" },
      { title: "IAM backend", tech: ["NestJS"], note: "Done", next: "Prisma", main: true },
      { title: "Data", tech: ["PostgreSQL"], note: "Inventory, sales and products" },
    ],
    photo: "incoming",
    link: "https://github.com/EmersonHoruss/erp",
    links: [["📦 Repository", "https://github.com/EmersonHoruss/erp"]],
  },
  {
    id: "agent",
    status: "INCOMING",
    name: "AI AGENT",
    kind: "Workforce re-engagement",
    description: "An agent that invites each worker back for the next campaign, based on their experience and availability.",
    chips: ["AI agents", "LLMs", "Automation"],
    architecture: [
      { title: "Inputs", tech: [], note: "Worker experience and availability", next: "feeds" },
      { title: "Agent", tech: ["AI agents", "LLMs"], note: "Decides who to invite", next: "sends", main: true },
      { title: "Outreach", tech: ["Automation"], note: "Invitation to the next campaign" },
    ],
    photo: "incoming",
  },
];

// `start` and `end` place the job on the career map: "YYYY-MM", or "YYYY" when the months are not known.
// Without `end`, the job runs until today.
export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Adysa",
    type: "Freelance",
    dates: "Oct 2026 — Present",
    start: "2026-10",
    current: true,
    summary: "Multi-branch sales and inventory system (PWA and Android).",
    highlights: [
      "Built sales with real-time stock and an offline mode with automatic sync.",
      "Implemented pre-sales, credit sales, a catalog with three price tiers, roles and permissions.",
      "Defined the architecture: Feature-Sliced Design in React and hexagonal in NestJS.",
    ],
    tech: ["React", "NestJS", "TypeScript", "Capacitor", "Railway"],
  },
  {
    role: "Full Stack Developer",
    company: "Latidos Care",
    dates: "Oct 2025 — Sep 2026",
    start: "2025-10",
    end: "2026-09",
    summary: "Digital health platform (PWA).",
    highlights: [
      "Automated lab result reading with AI (OCR with OpenAI).",
      "Integrated Mercado Pago payments, real-time chat and telehealth consultations.",
      "Built a Google Calendar-synced schedule, appointment booking and role-based login.",
    ],
    tech: ["Angular", "NestJS", "MySQL", "Socket.io", "OpenAI API", "Claude Code"],
  },
  {
    role: "Backend Developer",
    company: "Neele-Vat Peru",
    dates: "Sep 2024 — Sep 2025",
    start: "2024-09",
    end: "2025-09",
    summary: "Logistics platform where clients track their cargo by sea, air and land.",
    highlights: [
      "Built features for the read-side REST API and the write-side Event Sourcing backend.",
      "Worked on warehouse, dock, container, pallet and shipping route management.",
      "Contributed to port arrival and cargo registration, with real-time notifications to clients.",
      "Resolved production incidents and wrote unit and functional tests.",
    ],
    tech: ["C#", "SQL Server", "Event Sourcing", "Event Modeling", "Docker"],
  },
  {
    role: "Full Stack Developer",
    company: "Central Time Developers",
    dates: "Dec 2022 — Jun 2024",
    start: "2022-12",
    end: "2024-06",
    summary: "Real-time logistics platform for US trucking companies.",
    highlights: [
      "Delivered epics for the “Hera” project: truck tracking, driver performance and periodic reports.",
      "Built Vue and React components and improved application performance.",
      "Integrated driver-to-dispatcher chat with Sendbird.",
      "Wrote integration tests and maintenance scripts on AWS infrastructure as code.",
    ],
    tech: ["Vue", "React", "TypeScript", "Node.js", "GraphQL", "AWS", "Python"],
  },
  {
    role: "Frontend Web Instructor & earlier roles",
    company: "CETI · Invian International · UNPRG Graduate School",
    shortName: "Earlier roles",
    dates: "2021 — 2023",
    start: "2021",
    end: "2023",
    summary: "Taught Angular and React; earlier web development roles.",
    highlights: [
      "CETI, 2023: Frontend Web Instructor (Angular and React).",
      "Invian International, 2022.",
      "UNPRG Graduate School, 2021–2022.",
    ],
    tech: ["Angular", "React"],
  },
];

export const EDUCATION = [
  {
    title: "Master's in Artificial Intelligence",
    school: "Universidad César Vallejo",
    dates: "2026 — Present",
    current: true,
    note: "Thesis: computer vision applied to medical images submitted by patients.",
  },
  {
    title: "Computer and Informatics Engineering",
    school: "Universidad Nacional Pedro Ruiz Gallo",
    dates: "Graduated 2023",
    note: "Ranked 2nd in graduating class.",
    highlight: "2nd",
  },
];

// The first ones are always visible: put the most important first.
// `facts`: date, hours, grade… whatever the certificate says.
// `image`: a file in assets/certificates/; without it, the `icon` is shown (a name from site/src/shared/ui/techIcons.ts).
// `url`: where the certificate can be verified; with it, the title becomes a link.
export const CERTIFICATIONS = [
  {
    title: "AZ-900 Azure Fundamentals",
    issuer: "Microsoft",
    kind: "Certification",
    facts: ["Sep 2024", "Active"],
    image: "azure-fundamentals.jpg",
    icon: "Azure",
    url: "https://learn.microsoft.com/en-us/users/davidemersonperalesvillanueva-2904/credentials/d9bd5bf2d5f07f85",
  },
  {
    title: "Full Stack Open",
    issuer: "University of Helsinki",
    kind: "Course",
    facts: ["5 ECTS credits", "Grade 4"],
    image: "full-stack-open.jpg",
    icon: "Full stack",
    url: "https://studies.cs.helsinki.fi/stats/api/certificate/fullstackopen/en/5473826c23b8e30f855dfb71432672e8",
  },
  {
    title: "Oracle Next Education",
    issuer: "Oracle and Alura",
    kind: "Course",
    facts: ["Oct 2023", "331 hours", "6 programs"],
    image: "oracle-next-education.jpg",
    icon: "Oracle",
    url: "https://cursos.alura.com.br/program/certificate/6948676d-fb0e-11f1-a434-020017004323?lang=en",
  },
  {
    title: "English Speaking Level Test",
    issuer: "SmallTalk2Me",
    kind: "Test",
    facts: ["Jun 2025", "B2+", "Upper-intermediate"],
    image: "english-speaking.jpg",
    url: "https://app.smalltalk2.me/cert/59e444ef",
  },
  {
    title: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp and Microsoft",
    kind: "Certification",
    facts: ["May 2025", "Exam passed"],
    image: "foundational-csharp.jpg",
    icon: "C#",
    url: "https://www.freecodecamp.org/certification/fcc4512268f-1f08-41f6-b398-373a8c8dc869/foundational-c-sharp-with-microsoft",
  },
];
