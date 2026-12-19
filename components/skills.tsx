import {
  BookOpen,
  Code2,
  Compass,
  Database,
  Languages as LanguagesIcon,
  LayoutTemplate,
  Music,
  Server,
  Terminal,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { languages, skills } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  terminal: Terminal,
  compass: Compass,
};

const interests = [
  { icon: Music, label: "Choral singing" },
  { icon: BookOpen, label: "Technical reading" },
  { icon: Trophy, label: "Football" },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-y border-line bg-bg-soft/30 py-20 sm:py-28"
    >
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="Skills"
          title={
            <>
              A toolkit, <span className="text-accent">sharpened</span>.
            </>
          }
          description="The languages, frameworks and systems I work with — and the human skills that keep the work grounded."
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon] ?? Code2;
            return (
              <Reveal
                key={group.title}
                delay={index * 0.05}
                className="bg-surface"
              >
                <div className="group relative h-full p-6 transition-colors duration-150 hover:bg-surface-strong sm:p-7">
                  <span className="label tabular absolute right-5 top-5 text-faint">
                    0{index + 1}
                  </span>
                  <span className="icon-box">
                    <Icon
                      className="h-4 w-4"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-5 font-display text-[21px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                    {group.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <LanguagesIcon
                    className="h-4 w-4 text-accent"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[21px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                    Languages
                  </h3>
                </div>
                <span className="label text-faint">Spoken</span>
              </div>

              <div className="mt-6 space-y-6">
                {languages.map((language) => (
                  <div key={language.name}>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-base font-medium text-ink">
                        {language.name}
                      </p>
                      <p className="label text-muted">{language.note}</p>
                    </div>
                    <div className="mt-2.5 h-1 w-full overflow-hidden bg-bg-soft">
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${language.value}%` }}
                      />
                    </div>
                    <p className="label mt-2 text-faint">{language.level}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 border-t border-line pt-4 text-[14.5px] leading-relaxed text-faint">
                English is improving through weekly corporate training at Smart
                Corp — currently working towards B2.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-line bg-surface p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="dot-paper pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Compass
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[21px] font-semibold leading-tight tracking-[-0.015em] text-ink">
                      Beyond the screen
                    </h3>
                  </div>
                  <span className="label text-faint">Human</span>
                </div>
                <p className="mt-5 max-w-md font-display text-[24px] font-medium leading-snug tracking-[-0.015em] text-ink">
                  Good software starts with listening — to people, to context,
                  to the problem underneath.
                </p>
              </div>
              <div className="relative mt-6 grid gap-2 sm:grid-cols-3">
                {interests.map((interest) => (
                  <div
                    key={interest.label}
                    className="flex min-h-[44px] items-center gap-2 border border-line bg-bg/50 px-3 py-2.5"
                  >
                    <interest.icon
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] leading-tight text-muted">
                      {interest.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
