import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { FrFooter } from "@/components/fr/fr-footer";
import { FrHeader } from "@/components/fr/fr-header";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: false },
};

export default function FrNotFound() {
  return (
    <div id="top" className="flex min-h-dvh flex-col">
      <FrHeader />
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
              Erreur 404
            </span>
            <p className="mt-6 font-display text-[clamp(6rem,18vw,11rem)] font-semibold leading-none tracking-[-0.05em] text-ink">
              4<span className="text-accent">0</span>4
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">
              Cette page a pris un autre chemin.
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-[1.75] text-muted">
              L&apos;adresse est peut-être obsolète, ou la page est encore en
              construction. Revenons sur un terrain connu.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/fr" className="btn-primary">
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-x-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Retour au portfolio
              </Link>
              <Link href="/fr#projets" className="btn-ghost">
                <Compass
                  className="h-4 w-4"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                Voir les projets
              </Link>
            </div>
          </div>
        </div>
      </main>
      <FrFooter />
    </div>
  );
}
