import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink, Layers, Mail } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { ProjectCover } from "@/components/project-cover";
import { Reveal } from "@/components/reveal";
import { liveHref, profile } from "@/lib/content";
import { frProfile, frProjectOverrides } from "@/lib/content-fr";
import { getProjects } from "@/lib/projects";

export const revalidate = 60;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

async function findProject(slug: string) {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return null;
  const base = projects[index];
  const override = frProjectOverrides[base.slug];
  const project = override
    ? {
        ...base,
        subtitle: override.subtitle,
        role: override.role,
        description: override.description,
        highlights: override.highlights,
        imageAlt: override.imageAlt ?? base.imageAlt,
      }
    : base;
  const nextBase = projects[(index + 1) % projects.length];
  const nextOverride = frProjectOverrides[nextBase.slug];
  const next = nextOverride
    ? {
        ...nextBase,
        subtitle: nextOverride.subtitle,
        role: nextOverride.role,
        description: nextOverride.description,
        highlights: nextOverride.highlights,
        imageAlt: nextOverride.imageAlt ?? nextBase.imageAlt,
      }
    : nextBase;
  return { project, next, index, total: projects.length };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await findProject(slug);
  if (!result) return { title: "Projet introuvable" };

  const { project } = result;
  const image = project.image
    ? project.image.startsWith("http")
      ? project.image
      : `${frProfile.siteUrl}${project.image}`
    : undefined;

  return {
    title: project.title,
    description: project.description,
    keywords: [...project.stack, project.title, "Calvin Klein Tsefack", "Tsefack"],
    alternates: {
      canonical: `/fr/work/${project.slug}`,
      languages: {
        fr: `/fr/work/${project.slug}`,
        en: `/work/${project.slug}`,
        "x-default": `/work/${project.slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: "fr_FR",
      title: `${project.title} — ${project.subtitle}`,
      description: project.description,
      url: `/fr/work/${project.slug}`,
      images: image
        ? [{ url: image, alt: project.imageAlt ?? project.title }]
        : [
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
      title: `${project.title} — ${project.subtitle}`,
      description: project.description,
      images: image ? [image] : ["/og-image-fr.png"],
    },
  };
}

export default async function FrProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const result = await findProject(slug);
  if (!result) notFound();

  const { project, next, index, total } = result;
  const live = liveHref(project);
  const status = live
    ? "En ligne"
    : project.category === "Ongoing"
      ? "En développement"
      : "Étude de cas";
  const statusTone = live
    ? "bg-accent"
    : project.category === "Ongoing"
      ? "bg-warn"
      : "bg-muted";
  const categoryLabel =
    project.category === "Academic"
      ? "Académique"
      : project.category === "Ongoing"
        ? "En cours"
        : "Commercial";
  const highlights = project.highlights ?? [];
  const stack = project.stack ?? [];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.description,
    url: `${frProfile.siteUrl}/fr/work/${project.slug}`,
    inLanguage: "fr-FR",
    author: {
      "@type": "Person",
      name: profile.name,
      url: frProfile.siteUrl,
    },
    keywords: stack.join(", "),
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pt-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent_58%)]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/fr#work"
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            Projets sélectionnés
          </Link>
          <span className="label tabular text-faint">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label text-accent">{categoryLabel}</span>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              <span className="label tabular text-faint">{project.year}</span>
            </div>
            <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-ink">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-[1.7] text-muted sm:text-[18px]">
              {project.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-px border border-line bg-line">
              <div className="bg-surface px-4 py-3.5">
                <span className="label block text-faint">Année</span>
                <span className="mt-1.5 block text-[15px] text-ink">
                  {project.year}
                </span>
              </div>
              <div className="bg-surface px-4 py-3.5">
                <span className="label block text-faint">Rôle</span>
                <span className="mt-1.5 block text-[15px] leading-snug text-ink">
                  {project.role}
                </span>
              </div>
              <div className="bg-surface px-4 py-3.5">
                <span className="label block text-faint">Type</span>
                <span className="mt-1.5 block text-[15px] text-ink">
                  {categoryLabel}
                </span>
              </div>
              <div className="bg-surface px-4 py-3.5">
                <span className="label block text-faint">Statut</span>
                <span className="mt-1.5 inline-flex items-center gap-2 text-[15px] text-ink">
                  <span className={`h-1.5 w-1.5 ${statusTone}`} />
                  {status}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-sm"
                >
                  Voir le site
                  <ExternalLink
                    className="h-3.5 w-3.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost btn-sm"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Code source
                </a>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-12">
          <ProjectCover project={project} ratio="wide" priority locale="fr" />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label text-accent">Aperçu</p>
              <p className="mt-4 text-[17px] leading-[1.8] text-ink/90 sm:text-[19px]">
                {project.description}
              </p>
            </Reveal>

            {highlights.length > 0 && (
              <Reveal delay={0.06} className="mt-10">
                <p className="label text-accent">Ce que fait le projet</p>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {highlights.map((highlight, highlightIndex) => (
                    <li
                      key={highlight}
                      className="flex items-baseline gap-5 py-4"
                    >
                      <span className="label tabular shrink-0 text-faint">
                        {String(highlightIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base leading-[1.7] text-ink">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-line bg-surface p-6">
                <div className="flex items-center gap-2.5">
                  <Layers
                    className="h-4 w-4 text-accent"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-[19px] font-semibold leading-none tracking-[-0.01em] text-ink">
                    Stack
                  </h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-[15px] leading-[1.65] text-muted">
                    Curieux de l’architecture ou des choix derrière ce projet ?
                    Je peux vous les détailler avec plaisir.
                  </p>
                  <a
                    href={`mailto:${frProfile.email}?subject=${encodeURIComponent(
                      `Question sur ${project.title}`,
                    )}`}
                    className="group mt-2 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-accent"
                  >
                    <Mail
                      className="h-4 w-4"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    Poser une question sur ce projet
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {next && next.slug !== project.slug && (
          <Reveal delay={0.08}>
            <Link
              href={`/fr/work/${next.slug}`}
              className="group mt-16 flex flex-col justify-between gap-5 border border-line bg-surface px-6 py-7 transition-colors duration-150 hover:border-line-strong hover:bg-surface-strong sm:flex-row sm:items-center sm:px-8"
            >
              <div>
                <span className="label text-faint">Projet suivant</span>
                <p className="mt-2 font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink transition-colors duration-150 group-hover:text-accent sm:text-[34px]">
                  {next.title}
                </p>
                <p className="mt-2 text-[15px] text-muted">{next.subtitle}</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center border border-line-strong text-ink transition-colors duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
