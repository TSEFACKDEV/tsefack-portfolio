"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { frNavigation, frProfile } from "@/lib/content-fr";
import { ThemeToggle } from "../theme-toggle";

type FrHeaderProps = {
  /** When true the nav links are same-page anchors (pillar page). */
  onPillar?: boolean;
};

export function FrHeader({ onPillar = false }: FrHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const pathname = usePathname();
  const enHref = pathname?.startsWith("/fr/work/")
    ? pathname.replace(/^\/fr/, "")
    : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sections = frNavigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const hrefFor = (id: string) => (onPillar ? `#${id}` : `/fr#${id}`);

  return (
    <>
      <div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[70] h-px bg-accent"
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ease-[var(--ease-out)] ${
          scrolled
            ? "border-line bg-bg/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/fr"
            className="group flex min-h-[44px] items-center gap-3"
          >
            <span className="grid h-10 w-10 place-items-center border border-accent-line bg-surface font-display text-[13px] font-semibold leading-none tracking-[0.02em] text-accent transition-colors duration-150 group-hover:border-accent">
              TCK
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-[13px] font-semibold leading-tight tracking-[0.01em] text-ink">
                Calvin Klein Tsefack
              </span>
              <span className="label mt-1 block text-faint">
                Développeur fullstack
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-6 md:flex lg:gap-7"
          >
            {frNavigation.map((item) => (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                data-active={active === item.id}
                className="nav-link inline-flex min-h-[44px] items-center gap-1.5 font-display text-[13px] font-medium tracking-[0.01em]"
              >
                <span className="tabular text-[11px] text-faint">
                  {item.index}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle locale="fr" />
            <Link
              href={enHref}
              hrefLang="en"
              aria-label="English version"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-line px-2.5 font-display text-[12px] font-semibold tracking-[0.02em] text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent sm:px-3"
            >
              EN
            </Link>
            <a
              href={hrefFor("contact")}
              className="btn-primary btn-sm hidden sm:inline-flex"
            >
              Me contacter
              <ArrowUpRight
                className="arrow h-3.5 w-3.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu-fr"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-11 w-11 place-items-center border border-line bg-surface/60 text-ink transition-colors duration-150 hover:border-accent-line md:hidden"
            >
              {open ? (
                <X className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
          <div
            id="mobile-menu-fr"
            role="dialog"
            aria-modal="true"
            aria-label="Menu du site"
            className="mobile-menu fixed inset-0 z-40 flex flex-col bg-bg md:hidden"
          >
            <div className="shell flex flex-1 flex-col justify-between overflow-y-auto pb-10 pt-[96px]">
              <nav
                aria-label="Menu mobile"
                className="flex flex-col border-t border-line"
              >
                {frNavigation.map((item, index) => (
                  <a
                    key={item.id}
                    href={hrefFor(item.id)}
                    onClick={() => setOpen(false)}
                    style={{ "--i": index } as CSSProperties}
                    className="mobile-menu-item group flex min-h-[64px] items-center justify-between border-b border-line py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="label tabular text-faint">
                        {item.index}
                      </span>
                      <span className="font-display text-[1.75rem] font-semibold leading-none tracking-[-0.02em] text-ink transition-colors duration-150 group-hover:text-accent">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-faint transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>

              <div className="mt-10 flex flex-col gap-2">
                <a
                  href={`mailto:${frProfile.email}`}
                  className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-ink transition-colors duration-150 hover:text-accent"
                >
                  {frProfile.email}
                </a>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-muted">
                  <Link
                    href={enHref}
                    hrefLang="en"
                    className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-accent"
                  >
                    English version
                  </Link>
                  <span aria-hidden="true" className="text-faint">
                    ·
                  </span>
                  <span>Douala, Cameroun</span>
                </div>
              </div>
            </div>
          </div>
      )}
    </>
  );
}
