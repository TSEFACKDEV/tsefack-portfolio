import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { Project } from "@/lib/content";
import { githubExtras, profile, type GithubExtra } from "@/lib/content";
import { frGithubExtras, frProfile } from "@/lib/content-fr";
import { GithubIcon } from "./brand-icons";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type ProjectsProps = {
  projects: Project[];
  locale?: "en" | "fr";
};

const copy = {
  en: {
    eyebrow: "Selected work",
    title: (
      <>
        Products, not <span className="text-accent">promises</span>.
      </>
    ),
    description:
      "A selection of commercial platforms, academic projects and personal builds — designed, engineered and shipped from Douala.",
    moreGithub: "More on GitHub",
    emptyTitle: "New work is on the way.",
    emptyText: "Projects published from the studio will appear here.",
    githubIndex: "GitHub index",
    alsoGithub: "Also on GitHub.",
    githubIntro:
      "Systems programming, payment flows and experiments that live outside the case studies — all public.",
    browse: "Browse all repositories",
    live: "Live",
    more: "And many more",
    moreText:
      "Experiments, coursework and prototypes — the whole workshop, in the open.",
    githubHandle: "github.com/TSEFACKDEV",
  },
  fr: {
    eyebrow: "Projets sélectionnés",
    title: (
      <>
        Des produits livrés, <span className="text-accent">pas des promesses</span>.
      </>
    ),
    description:
      "Plateformes commerciales, projets académiques et constructions personnelles — conçus, développés et déployés depuis Douala.",
    moreGithub: "Plus sur GitHub",
    emptyTitle: "De nouveaux projets arrivent.",
    emptyText: "Les projets publiés depuis le studio apparaîtront ici.",
    githubIndex: "Index GitHub",
    alsoGithub: "Aussi sur GitHub.",
    githubIntro:
      "Programmation système, paiements et expérimentations hors études de cas — tout est public.",
    browse: "Parcourir les dépôts",
    live: "En ligne",
    more: "Et bien plus",
    moreText:
      "Expérimentations, travaux de cours et prototypes — tout l’atelier, en open source.",
    githubHandle: "github.com/TSEFACKDEV",
  },
} as const;

export function Projects({ projects, locale = "en" }: ProjectsProps) {
  const t = copy[locale];
  const extras: GithubExtra[] =
    locale === "fr"
      ? frGithubExtras.map((extra) => ({ ...extra }))
      : githubExtras.map((extra) => ({ ...extra }));
  const account = locale === "fr" ? frProfile : profile;
  const featured = projects.filter((project) => project.featured);
  const secondary = projects.filter((project) => !project.featured);

  return (
    <section
      id="work"
      className="relative overflow-hidden border-y border-line bg-bg-soft/40 py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]" />
      </div>

      <div className="shell relative">
        <SectionHeading
          index="02"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        >
          <a
            href={account.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost btn-sm mt-6"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            {t.moreGithub}
            <ArrowUpRight
              className="arrow h-3.5 w-3.5"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </a>
        </SectionHeading>

        {projects.length === 0 ? (
          <div className="mt-14 border border-dashed border-line-strong px-6 py-16 text-center">
            <FolderGit2
              className="mx-auto h-5 w-5 text-faint"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="mt-4 font-display text-2xl font-semibold text-ink">
              {t.emptyTitle}
            </p>
            <p className="mt-2 text-base text-muted">{t.emptyText}</p>
          </div>
        ) : (
          <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:gap-6">
            {featured.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={index * 0.08}
                className={
                  index === 0
                    ? "lg:col-span-7"
                    : index === 1
                      ? "lg:col-span-5"
                      : "lg:col-span-6"
                }
              >
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            ))}

            {secondary.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={0.05 + index * 0.07}
                className="lg:col-span-6"
              >
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-20 border-t border-line pt-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="label text-accent">{t.githubIndex}</span>
              <h3 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-[1] tracking-[-0.02em] text-ink">
                {t.alsoGithub}
              </h3>
              <p className="mt-3 max-w-md text-base leading-[1.7] text-muted">
                {t.githubIntro}
              </p>
            </div>
            <a
              href={account.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent"
            >
              {t.browse}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-7 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {extras.map((extra) => (
              <a
                key={extra.name}
                href={extra.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-5 bg-surface p-5 transition-colors duration-150 hover:bg-surface-strong sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-[17px] font-semibold leading-tight tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-accent">
                      {extra.name}
                    </h4>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-faint transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                    {extra.description}
                  </p>
                </div>
                <div className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-faint">
                  <span>{extra.language}</span>
                  <span aria-hidden="true" className="text-accent/70">
                    /
                  </span>
                  <span className="tabular">{extra.year}</span>
                  {extra.live && (
                    <span className="ml-auto inline-flex items-center gap-1.5 text-accent">
                      <span className="h-1.5 w-1.5 bg-accent" />
                      {t.live}
                    </span>
                  )}
                </div>
              </a>
            ))}

            <a
              href={account.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between gap-5 bg-surface p-5 transition-colors duration-150 hover:bg-surface-strong sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-[17px] font-semibold leading-tight tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-accent">
                    {t.more}
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                    {t.moreText}
                  </p>
                </div>
                <GithubIcon className="mt-1 h-4 w-4 shrink-0 text-faint" />
              </div>
              <span className="label text-accent">{t.githubHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
