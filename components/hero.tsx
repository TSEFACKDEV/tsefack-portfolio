import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  GraduationCap,
  MapPin,
  Radar,
} from "lucide-react";
import { profile } from "@/lib/content";
import { HeroScene } from "./hero-scene";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        <div className="absolute -right-40 top-24 hidden h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,var(--accent-soft),transparent_64%)] lg:block" />
      </div>

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
          <div
            className="hero-in"
            style={{ "--d": "40ms" } as CSSProperties}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="hud-chip min-h-[32px]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-accent shadow-[0_0_8px_var(--accent-glow)]"
                />
                {profile.availability}
              </span>
              <span className="label text-faint">
                {profile.location} · {profile.timezone}
              </span>
            </div>

            <h1 className="mt-7 font-display text-[clamp(3.25rem,7.4vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-ink">
              Calvin Klein
              <span className="mt-1 block">
                Tsefack<span className="text-accent">.</span>
              </span>
            </h1>

            <div className="mt-7 flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.55rem] h-px w-8 shrink-0 bg-accent"
              />
              <p className="label text-[0.75rem] text-muted">
                Final-Year Software Engineering Student · Fullstack Developer
              </p>
            </div>

            <p className="mt-6 max-w-[34rem] text-base leading-[1.75] text-muted sm:text-[1.0625rem]">
              Final-year software engineering student at NHPSD (Level 5),
              ranked first of my class. I build thoughtful, resilient web,
              mobile and API products with TypeScript, C#/.NET and a growing
              love for systems.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#work"
                className="btn-primary justify-center sm:justify-start"
              >
                View selected work
                <ArrowDownRight
                  className="arrow h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost justify-center sm:justify-start"
              >
                <Download
                  className="h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4">
              <span className="label inline-flex items-center gap-2 text-muted">
                <GraduationCap
                  className="h-3.5 w-3.5 text-accent"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                Top of class, 2024 – 2025
              </span>
              <span className="label inline-flex items-center gap-2 text-muted">
                <MapPin
                  className="h-3.5 w-3.5 text-accent"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                NHPSD, Douala
              </span>
              <Link
                href="/work/faucon"
                aria-label="Faucon case study"
                className="label inline-flex min-h-[44px] items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
              >
                <Radar
                  className="h-3.5 w-3.5 text-accent"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                Faucon
                <ArrowUpRight
                  className="h-3.5 w-3.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div
            className="hero-in relative"
            style={{ "--d": "140ms" } as CSSProperties}
          >
            <div className="hud-frame">
              <div className="hud-frame-inner relative aspect-[1/0.94] sm:aspect-[5/4] lg:aspect-auto lg:h-[500px] xl:h-[544px]">
                <HeroScene />

                <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="label inline-flex items-center gap-2 text-accent">
                      <span
                        aria-hidden="true"
                        className="relative block h-3 w-3 before:absolute before:left-0 before:top-0 before:h-2 before:w-2 before:border-l before:border-t before:border-accent after:absolute after:bottom-0 after:right-0 after:h-2 after:w-2 after:border-b after:border-r after:border-accent"
                      />
                      Faucon pipeline
                    </span>
                    <span className="label text-right text-muted">
                      Douala · 04°03′N 09°42′E
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line pt-4">
                    <span className="label text-ink">ESP32-C3</span>
                    <span aria-hidden="true" className="label text-accent">
                      →
                    </span>
                    <span className="label text-ink">MQTT</span>
                    <span aria-hidden="true" className="label text-accent">
                      →
                    </span>
                    <span className="label text-ink">control tower</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
