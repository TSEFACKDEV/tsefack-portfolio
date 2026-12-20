import type { CoverPreset } from "./covers";

export const profile = {
  name: "Calvin Klein Tsefack",
  firstName: "Calvin Klein",
  lastName: "Tsefack",
  monogram: "TCK",
  role: "Fullstack Developer",
  degree: "Software Engineering Student · Final Year (Level 5)",
  school: "National Higher Polytechnic School of Douala",
  email: "tsefackcalvinklein@gmail.com",
  phone: "+237 653 360 437",
  phoneHref: "+237653360437",
  phoneAlt: "+237 688 632 690",
  location: "Douala, Cameroon",
  timezone: "GMT+1",
  linkedin: "https://www.linkedin.com/in/calvin-klein-tsefack-a30a5632b/",
  github: "https://github.com/TSEFACKDEV",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://tsefack.online",
  availability: "Open to internships & collaborations",
  summary:
    "Final-year software engineering student (Level 5) at NHPSD and fullstack developer focused on the TypeScript ecosystem: Node.js, Express, React, Next.js and React Native. I also have working knowledge of C#/.NET, Python, Rust, Flutter, PostgreSQL and Linux.",
  bio: [
    "I am in my final year of software engineering at the National Higher Polytechnic School of Douala (Level 5), ranked first in my class for the 2024–2025 academic year. My work sits at the intersection of rigorous engineering and careful interface design: clean architecture underneath, quiet clarity on the surface.",
    "My core stack is TypeScript, end to end: Node.js and Express on the server, React and Next.js on the web, React Native for mobile, with PostgreSQL, Prisma and Socket.IO alongside. That is where I am most confident and where I ship: Faucon (ESP32-C3 firmware, MQTT pipeline, Next.js control tower and Expo app), Check! Games! (a real-time multiplayer card game) and FiscCam (a fiscal PWA built with a team of four). With Team ARTEMIS 237 I also co-built NkapLingua, a browser extension that makes financial interfaces readable in Fulfulde, Ewondo and Duala. Beyond that I have working knowledge of C#/.NET, Python, Rust, Flutter/Dart, Docker and Linux, and I am learning more about systems, CI/CD and the Huawei enterprise ecosystem (openEuler, openGauss). In 2026 I qualified for the national phase of the Huawei ICT Competition, Computing Track.",
    "Outside of code, I sing in a choir, read technical literature and follow football. I care about software that respects the people using it: fast, accessible, and built to last.",
  ],
} as const;

export const navigation = [
  { id: "about", label: "About", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "expertise", label: "Expertise", index: "03" },
  { id: "experience", label: "Experience", index: "04" },
  { id: "skills", label: "Skills", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export const stats = [
  { value: "1st", label: "of class, Software Engineering 3", detail: "2024 – 2025" },
  {
    value: "80+",
    label: "public repositories on GitHub",
    detail: "TypeScript-first · Node · React",
  },
  {
    value: "12+",
    label: "products & deployments shipped",
    detail: "Web, mobile & API",
  },
  { value: "2026", label: "Huawei ICT national phase", detail: "Computing Track" },
] as const;

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  category: "Commercial" | "Academic" | "Ongoing";
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
  featured: boolean;
  glyph: string;
  cover: CoverPreset;
  published?: boolean;
  createdAt?: string;
  updatedAt?: string;
  image?: string;
  imageAlt?: string;
  domain?: string;
  visual?: "radar" | "mobile";
  images?: string[];
  highlights: string[];
};

/**
 * A linked demo is only presented as live when it is actually reachable.
 * Faucon's demo host is offline, so its case study is the destination.
 */
export function liveHref(
  project: Pick<Project, "slug" | "href">,
): string | undefined {
  if (!project.href) return undefined;
  return project.slug === "faucon" ? undefined : project.href;
}

export type GithubExtra = {
  name: string;
  description: string;
  language: string;
  year: string;
  href: string;
  live?: string;
};

export const githubExtras: GithubExtra[] = [
  {
    name: "DataPipe",
    description:
      "A command-line ETL tool in Rust: CSV, JSON and delimited sources, TOML transforms, schema validation and a test suite.",
    language: "Rust",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/DATAPIPE",
  },
  {
    name: "EDEN Payments",
    description:
      "Mobile-money checkout built on Next.js, Prisma and the PawaPay API — live payment flow.",
    language: "TypeScript",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/pawapay",
    live: "https://eden-payment.vercel.app",
  },
  {
    name: "Soutenance ENSPD",
    description:
      "Defence scheduling and document management for ENSPD, built with NextAuth, Prisma and Cloudinary.",
    language: "TypeScript",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/SOUTENANCE-ENSPD",
    live: "https://soutenance-silk.vercel.app",
  },
  {
    name: "Jojo Céramique",
    description:
      "A commercial catalogue and showcase for an Italian tile retailer in Cameroon.",
    language: "Next.js",
    year: "2026",
    href: "https://github.com/TSEFACKDEV/jojo-ceramique",
  },
  {
    name: "LOKALINK",
    description:
      "The hackathon-born circular-economy platform: rental of under-used professional equipment, Express API and web client.",
    language: "JavaScript",
    year: "2025",
    href: "https://github.com/TSEFACKDEV/lokalin_server",
  },
];

export const expertises = [
  {
    title: "Fullstack development",
    icon: "layers",
    description:
      "Clear interfaces and solid APIs, from prototype to production, with TypeScript as the daily driver.",
    points: [
      "React, Next.js, React Native, Tailwind CSS",
      "Node.js, Express, REST APIs, Socket.IO",
      "PostgreSQL, Prisma ORM, and working knowledge of ASP.NET Core / EF Core",
    ],
  },
  {
    title: "DevOps & infrastructure",
    icon: "terminal",
    description:
      "Practical automation: containerise services, ship with CI/CD and keep production observable.",
    points: [
      "Docker and Linux (Ubuntu, OpenEuler) basics",
      "GitHub Actions, Vercel and VPS deployments",
      "MQTT, WebSocket, logs and supervision",
    ],
  },
  {
    title: "Software engineering",
    icon: "compass",
    description:
      "Readable, tested and documented architecture — designed to last and to be picked up by a team.",
    points: [
      "Architecture, UML and modular boundaries",
      "Testing, code review and technical documentation",
      "Web accessibility and performance",
    ],
  },
] as const;

export const experience = [
  {
    year: "2026",
    title: "Competitor — SAFINUM Innovate Challenge",
    org: "NkapLingua · Team ARTEMIS 237",
    type: "Competition",
    description:
      "Built a browser extension that translates financial interfaces into Fulfulde, Ewondo and Duala, with a strict mode that protects PIN, OTP and balance until a human-validated pack exists. Prepared with Team ARTEMIS 237 for the Yaoundé challenge, 26–28 November 2026.",
    tags: ["Accessibility", "Web extensions", "Python", "Cameroonian languages"],
  },
  {
    year: "2026",
    title: "National Phase — Huawei ICT Competition",
    org: "Huawei · Computing Track",
    type: "Distinction",
    description:
      "Qualified for the national phase. Hands-on introduction to the Huawei enterprise ecosystem: OpenEuler, openGauss and the Kunpeng hardware architecture.",
    tags: ["OpenEuler", "openGauss", "System administration", "Cloud"],
  },
  {
    year: "2026",
    title: "Faucon — Fleet Telemetry Platform",
    org: "Fullstack & IoT project",
    type: "Project",
    description:
      "Built a complete fleet-telemetry chain: ESP32-C3 tracker firmware publishing over MQTT, an Express and Prisma API with geofences and HMAC-signed commands, a real-time Next.js control tower and an Expo mobile app.",
    tags: ["TypeScript", "Next.js", "Express", "MQTT", "ESP32-C3"],
  },
  {
    year: "2025",
    title: "Academic Intern — Software Design",
    org: "Maisoft",
    type: "Experience",
    description:
      "Immersed in a professional development team. Applied Agile/Scrum practices, collaborated through Trello and Git/GitHub, and authored a full technical engineering internship report.",
    tags: ["Agile / Scrum", "Trello", "Git / GitHub", "Technical writing"],
  },
  {
    year: "2025",
    title: "Competitor — Hackathon Genuka",
    org: "LOKALINK · Team of 5",
    type: "Distinction",
    description:
      "Designed and pitched LOKALINK, a circular-economy web platform that lets Cameroonian entrepreneurs rent under-used high-end equipment — lowering the barrier to professional tools.",
    tags: ["Product design", "Pitch", "Circular economy"],
  },
  {
    year: "2024 – 2025",
    title: "Web & Mobile Development Certificate",
    org: "GetSmarter Training Center",
    type: "Education",
    description:
      "Intensive fullstack bootcamp focused on TypeScript and modern, scalable software architecture.",
    tags: ["TypeScript", "Application architecture", "Fullstack"],
  },
  {
    year: "2022 – Present",
    title: "Engineering Degree — Software Engineering",
    org: "National Higher Polytechnic School of Douala",
    type: "Education",
    description:
      "Final year (Level 5). Ranked first of class in Software Engineering 3 for 2024–2025. High academic excellence track.",
    tags: ["Software engineering", "UML", "Algorithms"],
  },
] as const;

export const skills = [
  {
    title: "TypeScript core",
    icon: "code",
    level: "Core expertise",
    items: [
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express",
      "React",
      "Next.js",
      "React Native",
      "REST APIs",
      "Socket.IO",
    ],
  },
  {
    title: "UI & state",
    icon: "layout",
    level: "Core expertise",
    items: [
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "HTML5",
      "CSS3",
      "Web accessibility",
    ],
  },
  {
    title: "Data",
    icon: "database",
    level: "Working knowledge",
    items: ["PostgreSQL", "Prisma ORM", "MySQL", "MongoDB", "EF Core"],
  },
  {
    title: "Working knowledge",
    icon: "server",
    level: "Foundations",
    items: ["C#", ".NET", "ASP.NET Core", "Python", "FastAPI", "Rust", "Dart", "Flutter"],
  },
  {
    title: "DevOps & systems",
    icon: "terminal",
    level: "Working knowledge",
    items: [
      "Linux (Ubuntu, OpenEuler)",
      "Docker",
      "Git / GitHub",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Nginx",
      "MQTT",
      "WebRTC",
    ],
  },
  {
    title: "Practice",
    icon: "compass",
    level: "Foundations",
    items: [
      "Agile / Scrum",
      "UML",
      "Unit testing (Vitest, pytest, xUnit)",
      "Technical writing",
    ],
  },
] as const;

export const languages = [
  { name: "French", level: "Native", value: 100, note: "Native" },
  { name: "English", level: "Professional — in training", value: 55, note: "A2 → B2" },
] as const;

export const currently = [
  { label: "Shipping", value: "Check! Games! and FiscCam" },
  { label: "Building", value: "Faucon — fleet telemetry platform" },
  { label: "Finishing", value: "Engineering degree, final year (Level 5)" },
  { label: "Learning", value: "Rust, .NET & distributed systems" },
] as const;

export const references = [
  {
    name: "Dr Maka Maka Ebenezer",
    role: "Head of Computer Engineering Department, NHPSD",
    phone: "+237 697 457 789",
  },
  {
    name: "Dr Totto Philippe",
    role: "Web Development Professor, NHPSD",
    phone: "+237 698 914 734",
  },
  {
    name: "Mr Takougang Meranda",
    role: "Red Team Expert & Cybersecurity Instructor",
    phone: "+237 691 80 66 17",
  },
] as const;

export const marqueeItems = [
  "TypeScript",
  "Node.js",
  "Express",
  "React",
  "Next.js",
  "React Native",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Socket.IO",
  "C#",
  ".NET",
  "Python",
  "Rust",
  "Flutter",
  "Docker",
  "Linux",
  "GitHub Actions",
  "MQTT",
  "WebRTC",
] as const;

export type Expertise = {
  title: string;
  icon: "layers" | "server" | "terminal" | "compass" | "database" | "shield";
  description: string;
  points: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const techCameroonParagraphs = [
  "Cameroon's tech sector is structured around a few solid hubs: engineering schools in Douala and Yaoundé, digital startups, corporate IT departments and public digitalisation projects. The sector does not lack talent; what it needs most is well-designed products that are deployed and maintained over time.",
  "Engineering training at NHPSD covers algorithms, databases, software architecture and project management. In the field, that foundation meets other realities: variable connectivity, modest hardware and very concrete business needs. That is where the job gets interesting — software that actually works, on the available network, with real users.",
  "The most visible needs are web and mobile development, mobile-money APIs, data management, cybersecurity and infrastructure operations. Companies look for software engineers who can cover several layers: a clear interface, a reliable backend and an automated deployment. That is precisely the role of a fullstack developer, and the position I have chosen as a software engineer.",
  "Working from Douala is no longer a limitation. With Git, GitHub Actions, Docker and platforms such as Vercel or a Linux VPS, a team can ship from anywhere. The GMT+1 time zone makes collaboration with Europe and West Africa easier, and French-English bilingualism opens Central and Anglophone African markets.",
  "This portfolio is a demonstration of that: a Next.js site, a content studio to publish projects, detailed case studies and a fleet-telemetry platform. More projects are available on GitHub.",
] as const;

export const faqPillarEn: FaqItem[] = [
  {
    question: "Who is Calvin Klein Tsefack?",
    answer:
      "Calvin Klein Tsefack is a Cameroonian fullstack developer and software engineer based in Douala. He is in his final year of software engineering at the National Higher Polytechnic School of Douala (NHPSD) and was ranked first of his class in 2024–2025. He builds web, mobile and API products, with a focus on TypeScript across Node.js, Express, React, Next.js and React Native, and also works on deployment and infrastructure.",
  },
  {
    question: "Which technologies does he master?",
    answer:
      "His core expertise is TypeScript: Node.js, Express, React, Next.js and React Native, with PostgreSQL, Prisma, Tailwind CSS and Socket.IO. He also has working knowledge of C#/.NET (ASP.NET Core, EF Core), Python/FastAPI, Rust, Flutter/Dart, Docker and Linux, plus MQTT and WebRTC for real-time systems.",
  },
  {
    question: "Does he work with companies in Cameroon and abroad?",
    answer:
      "Yes. He collaborates with companies, schools and product teams in Cameroon, and works remotely with French- and English-speaking teams. Cameroon's GMT+1 time zone makes collaboration with Europe and West Africa easier.",
  },
  {
    question: "How can he be contacted for a project or internship?",
    answer:
      "By email at tsefackcalvinklein@gmail.com, by phone at +237 653 360 437, or on LinkedIn. The portfolio also presents selected projects and a downloadable CV in English and French.",
  },
  {
    question: "What does tech in Cameroon look like today?",
    answer:
      "Cameroon's tech sector is structured around engineering schools such as NHPSD and ENSPY, startups in Douala and Yaoundé, public digitalisation projects and companies building in-house technical teams. Demand is strongest in web and mobile development, APIs, data, cybersecurity and infrastructure operations.",
  },
];
