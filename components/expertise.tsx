import {
  Compass,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { expertises as expertisesEn } from "@/lib/content";
import { expertises as expertisesFr } from "@/lib/content-fr";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type ExpertiseProps = {
  locale?: "en" | "fr";
};

const iconMap: Record<string, LucideIcon> = {
  layers: Layers,
  server: Server,
  terminal: Terminal,
  compass: Compass,
  database: Database,
  shield: ShieldCheck,
};

const copy = {
  en: {
    eyebrow: "Expertise",
    title: (
      <>
        Three ways to <span className="text-accent">build</span>.
      </>
    ),
    description:
      "From architecture sketch to production, with the same demand for clarity and reliability.",
  },
  fr: {
    eyebrow: "Expertises",
    title: (
      <>
        Trois façons de <span className="text-accent">construire</span>.
      </>
    ),
    description:
      "Du schéma d’architecture à la mise en production, avec la même exigence de clarté et de fiabilité.",
  },
} as const;

export function Expertise({ locale = "en" }: ExpertiseProps) {
  const t = copy[locale];
  const items = locale === "fr" ? expertisesFr : expertisesEn;

  return (
    <section id="expertise" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Layers;
            return (
              <Reveal
                key={item.title}
                delay={index * 0.08}
                className="bg-surface"
              >
                <article className="flex h-full flex-col p-6 sm:p-7">
                  <span className="icon-box">
                    <Icon
                      className="h-4 w-4"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-5 font-display text-[21px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-[1.7] text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-line pt-4">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2.5 text-[15px] leading-snug text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-accent"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
