import { ArrowUpRight } from "lucide-react";
import { profile, techCameroonParagraphs } from "@/lib/content";
import { frProfile, techCameroonParagraphsFr } from "@/lib/content-fr";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type TechContextProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    eyebrow: "Context",
    title: (
      <>
        Tech in Cameroon, <span className="text-accent">seen from the field</span>.
      </>
    ),
    description:
      "A look at the sector, from engineering school to products shipped in Douala and Yaoundé.",
    more: "More projects on GitHub",
  },
  fr: {
    eyebrow: "Contexte",
    title: (
      <>
        L’informatique au Cameroun,{" "}
        <span className="text-accent">vue du terrain</span>.
      </>
    ),
    description:
      "Un aperçu du secteur, de la formation d’ingénieur aux produits déployés à Douala et Yaoundé.",
    more: "Plus de projets sur GitHub",
  },
} as const;

export function TechContext({ locale = "en" }: TechContextProps) {
  const t = copy[locale];
  const paragraphs =
    locale === "fr" ? techCameroonParagraphsFr : techCameroonParagraphs;
  const account = locale === "fr" ? frProfile : profile;

  return (
    <section id="tech-cameroon" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <Reveal delay={0.08} className="mt-12 max-w-3xl">
          <div className="space-y-5 text-base leading-[1.85] text-muted">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
            <a
              href={account.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent"
            >
              {t.more}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
