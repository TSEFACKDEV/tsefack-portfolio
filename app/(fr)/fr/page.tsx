import type { Metadata } from "next";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Expertise } from "@/components/expertise";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { TechContext } from "@/components/tech-context";
import {
  faqPillar,
  frProfile,
  frProjectOverrides,
} from "@/lib/content-fr";
import { getProjects } from "@/lib/projects";
import { siteDescriptionFr } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
  },
  description:
    "Calvin Klein Tsefack (Tsefack Calvin Klein), développeur fullstack à Douala : TypeScript, Node.js, Express, React, Next.js et React Native. Projets, parcours, DevOps, tech au Cameroun, FAQ et contact.",
  alternates: {
    canonical: "/fr",
    languages: {
      fr: "/fr",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    locale: "fr_FR",
    url: "/fr",
    title: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
    description: siteDescriptionFr,
    images: [
      {
        url: "/og-image-fr.png",
        width: 1200,
        height: 630,
        alt: "Calvin Klein Tsefack — développeur fullstack et ingénieur logiciel à Douala, Cameroun",
      },
    ],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${frProfile.siteUrl}/fr#webpage`,
      url: `${frProfile.siteUrl}/fr`,
      name: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
      description:
        "Portfolio et profil de Calvin Klein Tsefack, développeur fullstack basé à Douala, Cameroun.",
      inLanguage: "fr-CM",
      isPartOf: { "@id": `${frProfile.siteUrl}/#website` },
      mainEntity: { "@id": `${frProfile.siteUrl}/#person` },
      primaryImageOfPage: `${frProfile.siteUrl}/og-image-fr.png`,
      dateModified: "2026-12-20",
    },
    {
      "@type": "FAQPage",
      "@id": `${frProfile.siteUrl}/fr#faq`,
      inLanguage: "fr-CM",
      mainEntity: faqPillar.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${frProfile.siteUrl}/fr#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: frProfile.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Version française",
          item: `${frProfile.siteUrl}/fr`,
        },
      ],
    },
  ],
};

export default async function FrHomePage() {
  const projects = await getProjects();
  const localized = projects.map((project) => {
    const override = frProjectOverrides[project.slug];
    if (!override) return project;
    return {
      ...project,
      subtitle: override.subtitle,
      role: override.role,
      description: override.description,
      highlights: override.highlights,
      imageAlt: override.imageAlt ?? project.imageAlt,
    };
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <Hero locale="fr" />
      <Marquee locale="fr" />
      <About locale="fr" />
      <Projects projects={localized} locale="fr" />
      <Expertise locale="fr" />
      <Experience locale="fr" />
      <Skills locale="fr" />
      <TechContext locale="fr" />
      <FaqSection locale="fr" />
      <Contact locale="fr" />
    </>
  );
}
