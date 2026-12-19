import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/content";
import { liveHref } from "@/lib/content";
import { GithubIcon } from "./brand-icons";
import { ProjectCover } from "./project-cover";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className = "" }: ProjectCardProps) {
  const live = liveHref(project);

  return (
    <article
      className={`card-lift group relative flex h-full flex-col overflow-hidden border border-line bg-surface ${className}`}
    >
      <div className="p-2.5 pb-0">
        <Link
          href={`/work/${project.slug}`}
          aria-hidden="true"
          className="block"
          tabIndex={-1}
        >
          <ProjectCover project={project} />
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-4 pt-5 sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex min-h-[44px] items-center"
              aria-label={`Read the ${project.title} case study`}
            >
              <h3 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.01em] text-ink transition-colors duration-150 group-hover:text-accent">
                {project.title}
              </h3>
            </Link>
            <p className="mt-1 text-[15px] leading-snug text-muted">
              {project.subtitle}
            </p>
          </div>
          <span className="label tabular mt-1.5 shrink-0 text-faint">
            {project.year}
          </span>
        </div>

        {project.featured && (
          <p className="mt-4 text-[15.5px] leading-[1.65] text-muted">
            {project.description}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, project.featured ? 6 : 4).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
          {project.stack.length > (project.featured ? 6 : 4) && (
            <span className="chip border-dashed">
              +{project.stack.length - (project.featured ? 6 : 4)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line pt-2">
            <Link
              href={`/work/${project.slug}`}
              className="label inline-flex min-h-[44px] items-center text-faint transition-colors duration-150 hover:text-accent"
            >
              {project.role}
            </Link>
            <span className="flex items-center gap-4">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="label inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-muted transition-colors duration-150 hover:text-accent"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Code
                </a>
              )}
              {live ? (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink transition-colors duration-150 hover:text-accent"
                >
                  Live site
                  <ExternalLink
                    className="h-3.5 w-3.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              ) : !project.repo ? (
                <Link
                  href={`/work/${project.slug}`}
                  className="label inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink transition-colors duration-150 hover:text-accent"
                >
                  Case study
                  <ExternalLink
                    className="h-3.5 w-3.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
