import { ArrowUp, Languages, Mail } from "lucide-react";
import { navigation, profile } from "@/lib/content";
import { frNavigation, frProfile } from "@/lib/content-fr";
import { GithubIcon, LinkedinIcon } from "./brand-icons";

type FooterProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    blurb:
      "Fullstack developer & software engineering student. Building considered products from Douala, Cameroon.",
    menu: "Menu",
    elsewhere: "Elsewhere",
    email: "Email",
    switchLabel: "Version française",
    switchHref: "/fr",
    switchLang: "fr",
    top: "Back to top",
    rights: "© 2026 Calvin Klein Tsefack. All rights reserved.",
    built: "Designed & built with Next.js · Tailwind · Three.js",
  },
  fr: {
    blurb:
      "Développeur fullstack et étudiant ingénieur en génie logiciel. Des produits web, mobiles et des API pensés depuis Douala, au Cameroun.",
    menu: "Navigation",
    elsewhere: "Ailleurs",
    email: "E-mail",
    switchLabel: "English portfolio",
    switchHref: "/",
    switchLang: "en",
    top: "Retour en haut",
    rights: "© 2026 Calvin Klein Tsefack. Tous droits réservés.",
    built: "Conçu et développé avec Next.js · Tailwind · Three.js",
  },
} as const;

export function Footer({ locale = "en" }: FooterProps) {
  const t = copy[locale];
  const nav = locale === "fr" ? frNavigation : navigation;
  const account = locale === "fr" ? frProfile : profile;
  const homeHref = locale === "fr" ? "/fr" : "/";

  return (
    <footer className="relative border-t border-line">
      <div className="shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#top"
              className="group inline-flex min-h-[44px] items-center gap-2"
            >
              <span className="font-display text-[28px] font-semibold leading-none tracking-[-0.02em] text-ink">
                Tsefack
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-accent transition-transform duration-150 ease-[var(--ease-out)] group-hover:scale-125" />
            </a>
            <p className="mt-3 max-w-xs text-[15px] leading-[1.7] text-muted">
              {t.blurb}
            </p>
            <p className="label mt-4 text-faint">
              {account.location} · GMT+1
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-20">
            <nav aria-label={t.menu}>
              <p className="label mb-2 text-faint">{t.menu}</p>
              <ul>
                {nav.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`${homeHref}#${item.id}`}
                      className="link-underline inline-flex min-h-[44px] items-center text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="label mb-2 text-faint">{t.elsewhere}</p>
              <ul>
                <li>
                  <a
                    href={account.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <LinkedinIcon className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={account.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${account.email}`}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <Mail
                      className="h-3.5 w-3.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {t.email}
                  </a>
                </li>
                <li>
                  <a
                    href={t.switchHref}
                    hrefLang={t.switchLang}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <Languages
                      className="h-3.5 w-3.5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {t.switchLabel}
                  </a>
                </li>
                {locale === "fr" && (
                  <li>
                    <a
                      href="/fr/tech-cameroun"
                      className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] text-muted transition-colors duration-150 hover:text-ink"
                    >
                      Tech au Cameroun
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <a
            href="#top"
            aria-label={t.top}
            className="group grid h-11 w-11 shrink-0 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
          >
            <ArrowUp
              className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
              strokeWidth={1.7}
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <p className="label text-faint">{t.built}</p>
        </div>
      </div>
    </footer>
  );
}
