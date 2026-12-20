import {
  ArrowUpRight,
  ChevronDown,
  Download,
  FileText,
  Phone,
} from "lucide-react";
import { experience, profile, references } from "@/lib/content";
import {
  frExperience,
  frProfile,
  frReferences,
} from "@/lib/content-fr";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type ExperienceProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    eyebrow: "Experience",
    title: (
      <>
        A path built on <span className="text-accent">practice</span>.
      </>
    ),
    description:
      "Internships, competitions and continuous training — the experiences that shaped how I build.",
    cvTitle: "The full story, ATS-ready.",
    cvBody:
      "A concise, print-ready CV covering education, projects and technical skills.",
    cvPrimary: "Download CV",
    cvSecondary: "CV français",
    education: "Education",
    references: "References",
    based: `Based in ${profile.location} · ${profile.timezone}. Open to remote and on-site opportunities.`,
    educationItems: [
      {
        title: "Engineering Degree, Software Engineering",
        detail: "NHPSD · 2022 – present (final year, Level 5)",
      },
      {
        title: "Professional English Training",
        detail: "Smart Corp · 2025 – present",
      },
      {
        title: "Scientific Baccalauréat C",
        detail: "Lycée Classique de Dschang · 2022, honours",
      },
    ],
  },
  fr: {
    eyebrow: "Parcours",
    title: (
      <>
        Un parcours construit sur la <span className="text-accent">pratique</span>.
      </>
    ),
    description:
      "Stages, compétitions et formation continue — les expériences qui ont façonné ma façon de construire.",
    cvTitle: "Le parcours complet, prêt ATS.",
    cvBody:
      "Un CV concis et imprimable couvrant formation, projets et compétences techniques.",
    cvPrimary: "Télécharger le CV",
    cvSecondary: "English CV",
    education: "Formation",
    references: "Références",
    based: `Basé à ${frProfile.location} · ${frProfile.timezone}. Ouvert aux opportunités en remote et sur site.`,
    educationItems: [
      {
        title: "Diplôme d’ingénieur, Génie logiciel",
        detail: "ENSPD · 2022 – aujourd’hui (dernière année, niveau 5)",
      },
      {
        title: "Formation professionnelle en anglais",
        detail: "Smart Corp · 2025 – aujourd’hui",
      },
      {
        title: "Baccalauréat scientifique C",
        detail: "Lycée Classique de Dschang · 2022, mention Assez Bien",
      },
    ],
  },
} as const;

function typeTone(type: string) {
  if (type === "Distinction") return "border-accent-line text-accent";
  if (type === "Education" || type === "Formation") return "text-muted";
  return "text-muted";
}

export function Experience({ locale = "en" }: ExperienceProps) {
  const t = copy[locale];
  const items = locale === "fr" ? frExperience : experience;
  const refs = locale === "fr" ? frReferences : references;

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="relative">
              {items.map((item, index) => (
                <Reveal key={`${item.year}-${item.title}`} delay={index * 0.05}>
                  <article className="relative border-l border-line pb-12 pl-6 last:pb-0 md:grid md:grid-cols-[6rem_1fr] md:gap-8 md:pl-8">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[4.5px] top-[7px] h-2 w-2 rotate-45 border border-bg bg-accent"
                    />
                    <div className="mb-3 flex items-center justify-between gap-3 md:mb-0 md:block md:pt-0.5">
                      <span className="label tabular text-[13px] text-faint">
                        {item.year}
                      </span>
                      <span
                        className={`chip mt-0 md:mt-3 ${typeTone(item.type)}`}
                      >
                        {item.type}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-[21px] font-semibold leading-snug tracking-[-0.015em] text-ink sm:text-[23px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] font-medium text-accent">
                        {item.org}
                      </p>
                      <p className="mt-3 max-w-2xl text-base leading-[1.7] text-muted">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="hud-frame">
                  <div className="hud-frame-inner p-6">
                    <FileText
                      className="h-5 w-5 text-accent"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-display text-[24px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                      {t.cvTitle}
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                      {t.cvBody}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={locale === "fr" ? "/cv-fr.pdf" : "/cv.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary btn-sm"
                      >
                        <Download
                          className="h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        {t.cvPrimary}
                        <ArrowUpRight
                          className="arrow h-3.5 w-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </a>
                      <a
                        href={locale === "fr" ? "/cv.pdf" : "/cv-fr.pdf"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost btn-sm"
                      >
                        {t.cvSecondary}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-5 border border-line bg-surface p-6">
                  <p className="label text-faint">{t.education}</p>
                  <div className="mt-4 space-y-4">
                    {t.educationItems.map((item, index) => (
                      <div key={item.title}>
                        {index > 0 && <div className="mb-4 h-px w-full bg-line" />}
                        <p className="text-[15px] font-semibold leading-snug text-ink">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <details className="group mt-5 border border-line bg-surface">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                    <span className="label text-muted">
                      {t.references} · {refs.length}
                    </span>
                    <ChevronDown
                      className="h-4 w-4 text-muted transition-transform duration-150 ease-[var(--ease-out)] group-open:rotate-180"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="space-y-5 border-t border-line px-5 py-5">
                    {refs.map((reference) => (
                      <div key={reference.name}>
                        <p className="text-[15px] font-semibold text-ink">
                          {reference.name}
                        </p>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">
                          {reference.role}
                        </p>
                        <a
                          href={`tel:${reference.phone.replace(/\s/g, "")}`}
                          className="label mt-1 inline-flex min-h-[44px] items-center gap-2 text-faint transition-colors duration-150 hover:text-accent"
                        >
                          <Phone
                            className="h-3.5 w-3.5"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          {reference.phone}
                        </a>
                      </div>
                    ))}
                  </div>
                </details>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 text-[14px] leading-relaxed text-faint">
                  {t.based}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
