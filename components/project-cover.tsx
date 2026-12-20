import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";
import { liveHref } from "@/lib/content";

type Locale = "en" | "fr";

type ProjectCoverProps = {
  project: Project;
  ratio?: "card" | "wide";
  priority?: boolean;
  locale?: Locale;
};

const labels = {
  en: {
    project: "Project",
    categories: { Commercial: "Commercial", Academic: "Academic", Ongoing: "Ongoing" },
    iotPlatform: "IoT tracking platform",
    mqttLink: "MQTT link",
    mapScreen: "map screen",
    homeScreen: "home screen",
    live: "Live",
    academicCase: "Academic case study",
    inDevelopment: "In development",
  },
  fr: {
    project: "Projet",
    categories: { Commercial: "Commercial", Academic: "Académique", Ongoing: "En cours" },
    iotPlatform: "Plateforme de suivi IoT",
    mqttLink: "Lien MQTT",
    mapScreen: "écran carte",
    homeScreen: "écran d’accueil",
    live: "En ligne",
    academicCase: "Étude de cas académique",
    inDevelopment: "En développement",
  },
} as const;

function RadarVisual({ project, locale }: { project: Project; locale: Locale }) {
  const t = labels[locale];
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 cover-fade" />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/2 aspect-square w-[72%] -translate-y-1/2"
      >
        <span className="absolute inset-0 rounded-full border border-accent/20" />
        <span className="absolute inset-[16%] rounded-full border border-dashed border-accent/25" />
        <span className="absolute inset-[32%] rounded-full border border-accent/20" />
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-accent/10" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-accent/10" />
        <span className="absolute left-[54%] top-[41%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-accent shadow-[0_0_14px_var(--accent-glow)]" />
        <span className="absolute left-[54%] top-[41%] h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/25" />
      </div>

      <div className="absolute left-[38%] top-[64px] hidden flex-col gap-1.5 sm:flex">
        <span className="label text-faint">04°03′N / 09°42′E</span>
        <span className="label text-faint">Mode · move</span>
        <span className="label inline-flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 bg-accent" />
          {t.mqttLink}
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-0 flex items-end justify-between pb-4">
        <div>
          <span className="block font-display text-[24px] font-semibold leading-none tracking-[-0.02em] text-ink">
            {project.title}
          </span>
          <span className="label mt-2 block text-muted">{t.iotPlatform}</span>
        </div>
        <span className="grid h-10 w-10 place-items-center border border-accent-line bg-accent-soft text-accent">
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>
    </>
  );
}

function MobileVisual({ project, locale }: { project: Project; locale: Locale }) {
  const shots = project.images ?? [];
  const t = labels[locale];

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_80%_at_55%_20%,var(--accent-soft),transparent_65%)]"
      />
      <div className="absolute inset-x-0 bottom-0 top-[48px]">
        {shots[0] && (
          <div className="absolute left-[18%] top-[24px] w-[28%] -rotate-[7deg] overflow-hidden rounded-[10px] border border-line-strong bg-bg shadow-[0_25px_45px_-18px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[9/19]">
              <Image
                src={shots[0]}
                alt={`${project.title} ${t.mapScreen}`}
                fill
                sizes="(max-width: 1024px) 30vw, 200px"
                className="object-cover object-top"
              />
            </div>
          </div>
        )}
        {shots[1] && (
          <div className="absolute left-[44%] top-[6px] w-[32%] rotate-[3deg] overflow-hidden rounded-[10px] border border-accent-line bg-bg shadow-[0_30px_55px_-18px_rgba(0,0,0,0.9)] transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-1">
            <div className="relative aspect-[9/19]">
              <Image
                src={shots[1]}
                alt={`${project.title} ${t.homeScreen}`}
                fill
                sizes="(max-width: 1024px) 34vw, 220px"
                className="object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function ProjectCover({
  project,
  ratio = "card",
  priority = false,
  locale = "en",
}: ProjectCoverProps) {
  const live = liveHref(project);
  const t = labels[locale];
  const categoryLabel = t.categories[project.category] ?? project.category;
  const imageAlt =
    locale === "fr" && project.slug === "faucon"
      ? "Page d’accueil Faucon de télémétrie de conteneurs avec scène 3D de port"
      : project.imageAlt ?? `${project.title} screenshot`;

  return (
    <div
      className={`project-cover relative overflow-hidden border border-line bg-[#07111a] ${
        ratio === "wide" ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/10]"
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0 cover-fade" />
      <div aria-hidden="true" className="absolute inset-0 cover-grid opacity-70" />

      <div className="relative z-20 flex items-start justify-between gap-3 p-4">
        <span className="label text-muted">
          {t.project} / {project.index}
        </span>
        <span className="chip border-accent-line bg-bg/70 text-ink backdrop-blur-sm">
          {categoryLabel}
        </span>
      </div>

      {project.visual === "radar" ? (
        <RadarVisual project={project} locale={locale} />
      ) : project.visual === "mobile" ? (
        <MobileVisual project={project} locale={locale} />
      ) : project.image ? (
        <div className="absolute inset-x-4 bottom-0 top-[54px] z-10 overflow-hidden border border-line-strong border-b-0 bg-[#050b12] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
          <div className="flex h-8 items-center border-b border-line bg-surface px-3">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-faint/50" />
              <span className="h-1.5 w-1.5 bg-faint/50" />
              <span className="h-1.5 w-1.5 bg-faint/50" />
            </span>
            <span className="label mx-auto truncate border border-line bg-bg px-3 py-0.5 text-faint">
              {project.domain ?? `${project.slug}.app`}
            </span>
            <span aria-hidden="true" className="w-6" />
          </div>
          <div className="relative h-[calc(100%-2rem)] overflow-hidden">
            <Image
              src={project.image}
              alt={imageAlt}
              fill
              priority={priority}
              unoptimized={project.image.startsWith("http")}
              sizes="(max-width: 1024px) 100vw, 1100px"
              className="object-cover object-top transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.02]"
            />
            {live && (
              <span className="label absolute bottom-3 left-3 inline-flex items-center gap-1.5 border border-accent-line bg-bg/85 px-2.5 py-1.5 text-accent backdrop-blur-sm">
                <span className="h-1.5 w-1.5 bg-accent" />
                {t.live}
              </span>
            )}
          </div>
        </div>
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute right-8 top-16 h-36 w-36 border border-accent/15"
          />
          <span
            aria-hidden="true"
            className="absolute right-[68px] top-[72px] h-1.5 w-1.5 bg-accent/70"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 -right-2 select-none font-display text-[13rem] font-semibold leading-none text-accent/[0.07] transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-2"
          >
            {project.glyph}
          </div>
          <div className="absolute inset-x-4 bottom-0 z-10 flex items-end justify-between pb-4">
            <div>
              <span className="block font-display text-[24px] font-semibold leading-none tracking-[-0.02em] text-ink">
                {project.title}
              </span>
              <span className="label mt-2 block text-muted">
                {project.category === "Academic"
                  ? t.academicCase
                  : t.inDevelopment}
              </span>
            </div>
            {ratio === "card" && (
              <span className="grid h-10 w-10 place-items-center border border-accent-line bg-accent-soft text-accent">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}
