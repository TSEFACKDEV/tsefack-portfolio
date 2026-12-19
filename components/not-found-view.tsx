import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { SiteHeader } from "./site-header";
import { Footer } from "./footer";

export function NotFoundView() {
  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main
        id="main"
        className="relative flex flex-1 items-center overflow-hidden py-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
        </div>

        <div className="shell relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="hud-chip">
              <span className="h-1.5 w-1.5 rotate-45 bg-accent" />
              Error 404
            </span>
            <p className="mt-6 font-display text-[clamp(6rem,18vw,11rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
              4<span className="text-accent">0</span>4
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">
              This page took a different route.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-[1.75] text-muted">
              The address might be outdated, or the page is still being
              engineered. Let&rsquo;s get you back to familiar ground.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="btn-primary group">
                <ArrowLeft
                  className="arrow h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Back to portfolio
              </Link>
              <Link href="/#work" className="btn-ghost">
                <Compass
                  className="h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Browse selected work
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
