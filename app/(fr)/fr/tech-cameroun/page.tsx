import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Cpu, GraduationCap, Rocket } from "lucide-react";
import { FrCta } from "@/components/fr/fr-cta";
import { FrFaq } from "@/components/fr/fr-faq";
import { FrHero } from "@/components/fr/fr-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  faqPillar,
  frContact,
  frProfile,
  techCameroonParagraphsFr,
} from "@/lib/content-fr";
import { siteDescriptionFr } from "@/lib/schema";

const title = "Tech au Cameroun — écoles, startups et ingénieurs";

export const metadata: Metadata = {
  title: { absolute: `${title} | Tsefack Calvin Klein` },
  description:
    "Tech au Cameroun : écoles d'ingénieurs (ENSPD, ENSPY), startups à Douala et Yaoundé, développement web et mobile, API, DevOps et cybersécurité. Regard de Calvin Klein Tsefack, développeur fullstack.",
  keywords: [
    "tech cameroun",
    "Tech Cameroun",
    "informatique Cameroun",
    "écoles d'ingénieurs Cameroun",
    "ENSPD",
    "ENSPY",
    "startups Douala",
    "startups Yaoundé",
    "développeur Cameroun",
    "devops cameroun",
    "ingénieur logiciel Cameroun",
    "Calvin Klein Tsefack",
    "Tsefack Calvin Klein",
    "Douala",
  ],
  alternates: {
    canonical: "/fr/tech-cameroun",
    languages: {
      fr: "/fr/tech-cameroun",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    locale: "fr_FR",
    url: "/fr/tech-cameroun",
    title,
    description: siteDescriptionFr,
    images: [
      {
        url: "/og-image-fr.png",
        width: 1200,
        height: 630,
        alt: "Calvin Klein Tsefack — développeur fullstack à Douala, Cameroun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescriptionFr,
    images: ["/og-image-fr.png"],
  },
};

const pillars = [
  {
    icon: GraduationCap,
    title: "Écoles d'ingénieurs",
    points: ["ENSPD et ENSPY à Douala et Yaoundé", "Algorithmique, bases de données, architecture", "Projets académiques et compétitions (Huawei ICT, SAFINUM)"],
  },
  {
    icon: Rocket,
    title: "Startups & produits",
    points: ["Fintech, e-commerce, logement étudiant, santé", "Web, mobile et API en TypeScript", "Déploiement Vercel, VPS Linux et Docker"],
  },
  {
    icon: Cpu,
    title: "Besoins du terrain",
    points: ["Connectivité variable et matériel modeste", "Paiement mobile et données locales", "DevOps, cybersécurité et maintenance"],
  },
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${frProfile.siteUrl}/fr/tech-cameroun#webpage`,
      url: `${frProfile.siteUrl}/fr/tech-cameroun`,
      name: title,
      description:
        "Panorama de la tech au Cameroun : formation d'ingénieurs, startups, besoins du terrain et opportunités à l'international.",
      inLanguage: "fr-CM",
      isPartOf: { "@id": `${frProfile.siteUrl}/#website` },
      about: { "@id": `${frProfile.siteUrl}/#person` },
      primaryImageOfPage: `${frProfile.siteUrl}/og-image-fr.png`,
    },
    {
      "@type": "FAQPage",
      "@id": `${frProfile.siteUrl}/fr/tech-cameroun#faq`,
      inLanguage: "fr-CM",
      mainEntity: faqPillar.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${frProfile.siteUrl}/fr/tech-cameroun#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: frProfile.siteUrl },
        { "@type": "ListItem", position: 2, name: "Version française", item: `${frProfile.siteUrl}/fr` },
        { "@type": "ListItem", position: 3, name: "Tech au Cameroun", item: `${frProfile.siteUrl}/fr/tech-cameroun` },
      ],
    },
  ],
};

export default function TechCamerounPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <FrHero
        eyebrow="Tech · Cameroun"
        meta="Douala · Yaoundé · à distance"
        title={
          <>
            La tech au Cameroun,{" "}
            <span className="text-accent">vue du terrain</span>.
          </>
        }
        lead="Un panorama du secteur : écoles d'ingénieurs, startups du numérique, besoins des entreprises et opportunités à l'international depuis Douala."
      >
        <a href="#panorama" className="btn-primary btn-lg">
          Lire le panorama
          <ArrowDownRight className="arrow h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </a>
        <Link href="/fr/devops-cameroun" className="btn-ghost btn-lg">
          DevOps au Cameroun
          <ArrowUpRight className="arrow h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      </FrHero>

      <section id="panorama" className="border-y border-line bg-bg-soft/40 py-20 sm:py-28">
        <div className="shell">
          <SectionHeading
            index="01"
            eyebrow="Panorama"
            title={
              <>
                Un secteur qui structure{" "}
                <span className="text-accent">ses pôles</span>.
              </>
            }
            description="Des écoles aux produits déployés, ce qui caractérise l'informatique camerounaise aujourd'hui."
          />

          <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={index * 0.06} className="bg-surface">
                  <article className="flex h-full flex-col p-6 sm:p-7">
                    <span className="icon-box">
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 font-display text-[21px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                      {pillar.title}
                    </h2>
                    <ul className="mt-5 space-y-2 border-t border-line pt-4">
                      {pillar.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-[15px] leading-snug text-muted">
                          <span aria-hidden="true" className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-14 max-w-3xl space-y-5 text-base leading-[1.85] text-muted">
            {techCameroonParagraphsFr.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/fr/developpeur-fullstack-cameroun" className="btn-ghost btn-sm">
              Développeur fullstack au Cameroun
              <ArrowUpRight className="arrow h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </Link>
            <Link href="/fr/devops-cameroun" className="btn-ghost btn-sm">
              DevOps et infrastructure au Cameroun
              <ArrowUpRight className="arrow h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </Link>
            <Link href="/fr#work" className="btn-primary btn-sm">
              Voir les projets
              <ArrowUpRight className="arrow h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-28">
        <div className="shell">
          <SectionHeading
            index="02"
            eyebrow="Questions fréquentes"
            title={
              <>
                Tech au Cameroun :{" "}
                <span className="text-accent">les questions clés</span>.
              </>
            }
            description="Profil, technologies, collaboration et informatique au Cameroun."
          />
          <Reveal>
            <FrFaq items={faqPillar} />
          </Reveal>
        </div>
      </section>

      <FrCta
        heading={frContact.heading}
        body={frContact.body}
        email={frProfile.email}
        phone={frProfile.phone}
        phoneHref={frProfile.phoneHref}
        linkedin={frProfile.linkedin}
        github={frProfile.github}
      />
    </>
  );
}
