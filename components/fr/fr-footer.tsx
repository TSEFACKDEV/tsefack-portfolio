import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { frNavigation, frProfile } from "@/lib/content-fr";
import { GithubIcon, LinkedinIcon } from "../brand-icons";

export function FrFooter() {
  return (
    <footer className="relative border-t border-line">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              href="/fr"
              className="group inline-flex min-h-[44px] items-center gap-2"
            >
              <span className="font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink">
                Tsefack
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-accent transition-transform duration-150 ease-[var(--ease-out)] group-hover:scale-125" />
            </Link>
            <p className="mt-3 max-w-xs text-[15px] leading-[1.7] text-muted">
              Développeur fullstack et ingénieur logiciel. Des produits web,
              mobiles et des API pensés depuis Douala, au Cameroun.
            </p>
            <p className="label mt-4 text-faint">
              {frProfile.location} · GMT+1
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20">
            <nav aria-label="Pied de page">
              <p className="label mb-2 text-faint">Navigation</p>
              <ul>
                {frNavigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`/fr#${item.id}`}
                      className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="label mb-2 text-faint">Expertises</p>
              <ul>
                <li>
                  <Link
                    href="/fr/developpeur-fullstack-cameroun"
                    className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    Développeur fullstack
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fr/devops-cameroun"
                    className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    DevOps au Cameroun
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    hrefLang="en"
                    className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    English portfolio
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <a
                href={frProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href={frProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-11 w-11 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            </div>
            <a
              href="#top"
              aria-label="Retour en haut"
              className="group grid h-11 w-11 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
            >
              <ArrowUp
                className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Calvin Klein Tsefack. Tous droits réservés.</p>
          <p className="label text-faint">
            Conçu et développé avec Next.js · Tailwind · Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
