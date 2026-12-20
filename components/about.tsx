import Image from "next/image";
import { ArrowUpRight, Circle } from "lucide-react";
import { currently, profile, stats } from "@/lib/content";
import { frBio, frCurrently, frProfile, frStats } from "@/lib/content-fr";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type AboutProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    eyebrow: "About",
    title: (
      <>
        Engineering with <span className="text-accent">intent</span>.
      </>
    ),
    description:
      "A rigorous academic foundation, a builder's instinct, and a strong preference for software that feels calm to use.",
    role: "Fullstack Developer",
    location: "Douala, Cameroon",
    alt: "Portrait of Calvin Klein Tsefack",
    onStation: "On station",
    tagline: "Fullstack Developer · Software Engineering Student",
    currently: "Currently",
    active: "Active",
    principle: "A working principle",
    quote: "“Build it clean. Make it feel effortless.”",
  },
  fr: {
    eyebrow: "À propos",
    title: (
      <>
        Concevoir avec <span className="text-accent">intention</span>.
      </>
    ),
    description:
      "Une formation rigoureuse, une culture de constructeur et une préférence nette pour les logiciels agréables à utiliser.",
    role: "Développeur fullstack",
    location: "Douala, Cameroun",
    alt: "Portrait de Calvin Klein Tsefack",
    onStation: "En poste",
    tagline: "Développeur fullstack · Étudiant ingénieur en génie logiciel",
    currently: "En ce moment",
    active: "Actif",
    principle: "Principe de travail",
    quote: "« Construire propre. Rendre l’usage évident. »",
  },
} as const;

export function About({ locale = "en" }: AboutProps) {
  const t = copy[locale];
  const bio = locale === "fr" ? frBio : profile.bio;
  const statItems = locale === "fr" ? frStats : stats;
  const currentItems = locale === "fr" ? frCurrently : currently;
  const account = locale === "fr" ? frProfile : profile;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {bio.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                <p
                  className={
                    index === 0
                      ? "mb-6 text-base leading-[1.85] text-ink first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[3.4rem] first-letter:font-semibold first-letter:leading-[0.78] first-letter:text-accent sm:text-[17px]"
                      : "mb-6 text-base leading-[1.85] text-muted sm:text-[17px]"
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.15}>
              <div className="mt-8 flex items-center gap-4 border-t border-line pt-7">
                <span className="font-display text-3xl font-semibold tracking-[-0.02em] text-ink">
                  Calvin
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
                <span className="text-right">
                  <span className="label block text-ink">{t.role}</span>
                  <span className="label mt-1 block text-faint">
                    {t.location}
                  </span>
                </span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="hud-frame">
                <div className="hud-frame-inner overflow-hidden">
                  <div className="relative aspect-[5/4] w-full">
                    <Image
                      src="/portrait.jpg"
                      alt={t.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-[50%_28%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-5">
                      <span className="label text-accent">TCK / Douala</span>
                      <span className="label inline-flex items-center gap-2 border border-accent-line bg-bg/70 px-2.5 py-1.5 text-ink backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 bg-accent" />
                        {t.onStation}
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                      <div>
                        <p className="font-display text-[22px] font-semibold leading-none tracking-[-0.01em] text-ink">
                          Calvin Klein Tsefack
                        </p>
                        <p className="label mt-2 text-muted">{t.tagline}</p>
                      </div>
                      <span className="hidden h-10 w-10 shrink-0 place-items-center border border-accent-line bg-bg/70 text-accent backdrop-blur-sm sm:grid">
                        <ArrowUpRight
                          className="h-4 w-4"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-5 border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                  <span className="label text-muted">{t.currently}</span>
                  <span className="label inline-flex items-center gap-1.5 text-accent">
                    <span className="h-1.5 w-1.5 bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                    {t.active}
                  </span>
                </div>

                <dl className="divide-y divide-line">
                  {currentItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start justify-between gap-5 py-3.5 last:pb-0"
                    >
                      <dt className="label shrink-0 pt-0.5 text-faint">
                        {item.label}
                      </dt>
                      <dd className="text-right text-[15px] leading-snug text-ink">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <span className="label inline-flex items-center gap-2 text-faint">
                    <Circle
                      className="h-2 w-2 fill-current text-accent/60"
                      aria-hidden="true"
                    />
                    {account.location}
                  </span>
                  <a
                    href={account.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink transition-colors duration-150 hover:text-accent"
                  >
                    GitHub
                    <ArrowUpRight
                      className="h-3.5 w-3.5"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-5 border border-line border-l-2 border-l-accent bg-accent-soft px-6 py-5">
                <p className="font-display text-[20px] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {t.quote}
                </p>
                <p className="label mt-2 text-accent">{t.principle}</p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 border border-line sm:mt-20">
          <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
            {statItems.map((stat, index) => (
              <Reveal
                key={stat.label}
                delay={index * 0.06}
                className="bg-surface"
              >
                <div className="group relative h-full px-5 py-7 transition-colors duration-150 hover:bg-surface-strong sm:px-7 sm:py-8">
                  <span className="label tabular absolute right-5 top-5 text-faint">
                    0{index + 1}
                  </span>
                  <span className="block font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[3rem]">
                    {stat.value}
                  </span>
                  <span className="mt-3 block max-w-[12rem] text-[15px] leading-snug text-muted">
                    {stat.label}
                  </span>
                  <span className="label mt-3 block text-faint">
                    {stat.detail}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
