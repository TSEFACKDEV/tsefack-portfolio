import { faqPillarEn } from "@/lib/content";
import { faqPillar } from "@/lib/content-fr";
import { FrFaq } from "./fr/fr-faq";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type FaqSectionProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    eyebrow: "Frequently asked",
    title: (
      <>
        What people ask me <span className="text-accent">most often</span>.
      </>
    ),
    description:
      "Profile, technologies, collaboration and tech in Cameroon.",
  },
  fr: {
    eyebrow: "Questions fréquentes",
    title: (
      <>
        Ce que l’on me demande{" "}
        <span className="text-accent">le plus souvent</span>.
      </>
    ),
    description:
      "Profil, technologies, collaboration et informatique au Cameroun.",
  },
} as const;

export function FaqSection({ locale = "en" }: FaqSectionProps) {
  const t = copy[locale];
  const items = locale === "fr" ? faqPillar : faqPillarEn;

  return (
    <section
      id="faq"
      className="border-y border-line bg-bg-soft/40 py-20 sm:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />
        <Reveal>
          <FrFaq items={items} />
        </Reveal>
      </div>
    </section>
  );
}
