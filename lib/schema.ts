import { profile } from "@/lib/content";

export const siteDescriptionEn =
  "Tsefack Calvin Klein (Calvin Klein Tsefack) is a fullstack developer and software engineering student in Douala, Cameroon. Core stack: TypeScript with Node.js, Express, React, Next.js and React Native; working knowledge of C#/.NET, Python, Rust, Flutter, PostgreSQL, Docker and Linux. Web, mobile and API projects, DevOps basics and tech in Cameroon.";

export const siteDescriptionFr =
  "Tsefack Calvin Klein (Calvin Klein Tsefack) est développeur fullstack et étudiant ingénieur à Douala, au Cameroun. Cœur de stack : TypeScript avec Node.js, Express, React, Next.js et React Native ; bases en C#/.NET, Python, Rust, Flutter, PostgreSQL, Docker et Linux. Applications web, mobiles et API, bases DevOps et regards sur la tech au Cameroun.";

const portraitImage = {
  "@type": "ImageObject",
  "@id": `${profile.siteUrl}/#portrait`,
  url: `${profile.siteUrl}/portrait.jpg`,
  contentUrl: `${profile.siteUrl}/portrait.jpg`,
  width: 999,
  height: 840,
  caption: "Calvin Klein Tsefack",
};

const personBase = {
  "@type": "Person",
  "@id": `${profile.siteUrl}/#person`,
  name: profile.name,
  alternateName: ["Tsefack Calvin Klein", "TSEFACKDEV", "TCK"],
  givenName: profile.firstName,
  familyName: profile.lastName,
  url: profile.siteUrl,
  mainEntityOfPage: `${profile.siteUrl}/`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  image: portraitImage,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Douala",
    addressRegion: "Littoral",
    addressCountry: "CM",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.school,
    url: "https://www.nhpsd.cm",
  },
  knowsLanguage: ["fr", "en"],
  sameAs: [profile.linkedin, profile.github],
};

export const personSchemaEn = {
  "@context": "https://schema.org",
  ...personBase,
  jobTitle: "Fullstack Developer & Software Engineering Student",
  description: siteDescriptionEn,
  award: [
    "National Phase — Huawei ICT Competition 2026 (Computing Track)",
    "SAFINUM Innovate Challenge 2026 — Team ARTEMIS 237",
    "Hackathon Genuka 2025 — LOKALINK",
  ],
  knowsAbout: [
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express",
    "React",
    "Next.js",
    "React Native",
    "REST APIs",
    "Socket.IO",
    "PostgreSQL",
    "Prisma ORM",
    "Tailwind CSS",
    "C#",
    "ASP.NET Core",
    "Python",
    "Rust",
    "Flutter",
    "Docker",
    "Linux",
    "DevOps",
    "Software Engineering",
    "Tech in Cameroon",
  ],
};

export const personSchemaFr = {
  "@context": "https://schema.org",
  ...personBase,
  jobTitle: "Développeur fullstack & ingénieur logiciel",
  description: siteDescriptionFr,
  award: [
    "Phase nationale — Huawei ICT Competition 2026 (parcours Computing)",
    "SAFINUM Innovate Challenge 2026 — équipe ARTEMIS 237",
    "Hackathon Genuka 2025 — LOKALINK",
  ],
  areaServed: {
    "@type": "Country",
    name: "Cameroun",
  },
  knowsAbout: [
    "Développement fullstack",
    "TypeScript",
    "Node.js",
    "Express",
    "React",
    "Next.js",
    "React Native",
    "PostgreSQL",
    "Prisma",
    "Docker",
    "Linux",
    "DevOps",
    "Tech au Cameroun",
    "Ingénierie logicielle",
    "C#",
    "ASP.NET Core",
    "Python",
    "Rust",
    "Flutter",
  ],
};

export const siteSchemaEn = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: "Tsefack Calvin Klein — Fullstack Developer & Tech in Cameroon",
      description: siteDescriptionEn,
      inLanguage: ["en", "fr"],
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    personSchemaEn,
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/#profile`,
      url: profile.siteUrl,
      name: "Tsefack Calvin Klein — Fullstack Developer & Tech in Cameroon",
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
      inLanguage: "en",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${profile.siteUrl}/og-image-en.png`,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export const siteSchemaFr = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${profile.siteUrl}/#website`,
      url: profile.siteUrl,
      name: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
      description: siteDescriptionFr,
      inLanguage: ["fr", "en"],
      publisher: { "@id": `${profile.siteUrl}/#person` },
    },
    personSchemaFr,
    {
      "@type": "ProfilePage",
      "@id": `${profile.siteUrl}/fr#profile`,
      url: `${profile.siteUrl}/fr`,
      name: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
      isPartOf: { "@id": `${profile.siteUrl}/#website` },
      mainEntity: { "@id": `${profile.siteUrl}/#person` },
      inLanguage: "fr-CM",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${profile.siteUrl}/og-image-fr.png`,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export const viewportTheme = "#f3f6f8" as const;
