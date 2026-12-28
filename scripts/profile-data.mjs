// Everything hand-written about the profile lives here. Edit and re-run `node scripts/generate.mjs`.

export const NAME = "Emerson Perales";
export const FULL_NAME = "David Emerson Perales Villanueva";
export const LOCATION = "Chiclayo, Peru";

// GitHub Pages URL of the web portfolio (site/). Served from this repo.
export const SITE_URL = "https://emersonhoruss.github.io/EmersonHoruss/";
export const CV_FILE = "assets/cv/CV_David_Perales_FullStack_EN.pdf";

export const PHRASES = ["Full Stack Developer", "Software Engineer", "AI-powered Development", "Building software end to end"];

export const ABOUT = [
  "I'm a Computer Science and Informatics Engineer with 4 years of experience in web software development, working as a Full Stack Developer.",
  "I enjoy designing, building, and delivering software solutions, from backend architecture and APIs to intuitive and scalable user interfaces. Beyond my professional experience, I actively work on personal projects where I explore new technologies, experiment with ideas, and challenge myself to build meaningful software.",
  "Recently, I've been integrating Artificial Intelligence into my development workflow, leveraging tools like Claude Code to improve productivity, automate development tasks, and explore new ways of building software.",
];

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
  },
];

export const CERTIFICATIONS = [
  "AZ-900 Azure Fundamentals (Microsoft)",
  "Full Stack Open (University of Helsinki)",
  "Oracle Next Education (Oracle + Alura)",
];
