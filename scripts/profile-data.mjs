// Everything hand-written about the profile lives here. Edit and re-run `node scripts/generate.mjs`.

export const NAME = "Emerson Perales";

export const PHRASES = ["Full Stack Developer", "Software Engineer", "AI-powered Development", "Building software end to end"];

// link: where the card goes when clicked. links: extra links shown under the cards.
// photo: a file in assets/generated/projects/ (800x400), or "incoming" for the work-in-progress art.
export const PROJECTS = [
  {
    id: "codead",
    status: "FLAGSHIP",
    name: "CODEAD",
    kind: "Code generation system",
    description: "An entity modeling language that generates Spring Boot backends with CRUD operations and advanced query construction.",
    chips: ["Java", "Spring Boot", "ANTLR4", "React", "Monaco Editor", "WebSocket"],
    photo: "codead.jpg",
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
  },
  {
    id: "corex",
    status: "INCOMING",
    name: "COREX ERP",
    kind: "Retail ERP",
    description: "ERP for a clothing retail business: inventory, sales, products and store operations.",
    progress: [["IAM backend", "done"], ["Frontend", "in progress"]],
    chips: ["Turborepo", "NestJS", "Prisma", "PostgreSQL", "JWT", "Next.js"],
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
    photo: "incoming",
  },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Adysa",
    type: "Freelance",
    dates: "Oct 2026 — Present",
    current: true,
    summary: "Multi-branch sales and inventory system (PWA and Android).",
    highlights: [
      "Real-time stock sales and an offline mode with automatic sync.",
      "Architecture: Feature-Sliced Design in React, hexagonal in NestJS.",
    ],
    tech: ["React", "NestJS", "TypeScript", "Capacitor", "Railway"],
  },
  {
    role: "Full Stack Developer",
    company: "Latidos Care",
    dates: "Oct 2025 — Sep 2026",
    summary: "Digital health platform (PWA).",
    highlights: [
      "Automated lab result reading with AI (OCR with OpenAI).",
      "Mercado Pago payments, real-time chat and telehealth consultations.",
    ],
    tech: ["Angular", "NestJS", "MySQL", "Socket.io", "OpenAI API", "Claude Code"],
  },
  {
    role: "Backend Developer",
    company: "Neele-Vat Peru",
    dates: "Sep 2024 — Sep 2025",
    summary: "Logistics platform to track cargo by sea, air and land.",
    highlights: [
      "Read-side REST API and write-side Event Sourcing backend features.",
      "Warehouse, dock, container and shipping route management.",
    ],
    tech: ["C#", "SQL Server", "Event Sourcing", "Event Modeling", "Docker"],
  },
  {
    role: "Full Stack Developer",
    company: "Central Time Developers",
    dates: "Dec 2022 — Jun 2024",
    summary: "Real-time logistics platform for US trucking companies.",
    highlights: [
      "Truck tracking, driver performance and periodic reports.",
      "Driver-to-dispatcher chat with Sendbird; AWS infrastructure as code.",
    ],
    tech: ["Vue", "React", "TypeScript", "Node.js", "GraphQL", "AWS", "Python"],
  },
  {
    role: "Frontend Web Instructor & earlier roles",
    company: "CETI · Invian International · UNPRG Graduate School",
    dates: "2021 — 2023",
    summary: "Taught Angular and React; earlier web development roles.",
    highlights: [],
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
