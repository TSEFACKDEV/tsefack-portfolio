import type { CSSProperties, ReactNode } from "react";

type FrHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
};

export function FrHero({ eyebrow, title, lead, meta, children }: FrHeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        <div className="absolute -right-40 top-24 hidden h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,var(--accent-soft),transparent_64%)] lg:block" />
      </div>

      <div className="shell relative">
        <div className="max-w-4xl">
          <div
            className="hero-in flex flex-wrap items-center gap-x-4 gap-y-3"
            style={{ "--d": "40ms" } as CSSProperties}
          >
            <span className="hud-chip min-h-[32px]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent shadow-[0_0_8px_var(--accent-glow)]"
              />
              {eyebrow}
            </span>
            {meta && <span className="label text-faint">{meta}</span>}
          </div>

          <h1
            className="hero-in mt-7 font-display text-[clamp(2.8rem,6.6vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-ink"
            style={{ "--d": "100ms" } as CSSProperties}
          >
            {title}
          </h1>

          <p
            className="hero-in mt-7 max-w-2xl text-base leading-[1.8] text-muted sm:text-[17px]"
            style={{ "--d": "180ms" } as CSSProperties}
          >
            {lead}
          </p>

          {children && (
            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ "--d": "260ms" } as CSSProperties}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
