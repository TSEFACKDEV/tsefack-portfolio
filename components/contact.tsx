import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/lib/content";
import { frProfile } from "@/lib/content-fr";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";

type ContactProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    index: "06",
    label: "Contact",
    title: (
      <>
        Let&rsquo;s build something{" "}
        <span className="text-accent">with intent</span>.
      </>
    ),
    body: "Available for internships, freelance work and ambitious collaborations. I reply within a day — usually sooner.",
    direct: "Direct line",
    phone: "Phone",
    phoneAlt: "alt.",
    based: "Based in",
    remote: "Open to remote",
    available: "Available",
    start: "Start a conversation",
    inbox: "Straight to the inbox",
  },
  fr: {
    index: "06",
    label: "Contact",
    title: (
      <>
        Construisons quelque chose{" "}
        <span className="text-accent">avec intention</span>.
      </>
    ),
    body: "Disponible pour des stages, des missions freelance et des collaborations ambitieuses. Je réponds sous un jour — souvent avant.",
    direct: "Ligne directe",
    phone: "Téléphone",
    phoneAlt: "alt.",
    based: "Basé à",
    remote: "Ouvert au remote",
    available: "Disponible",
    start: "Démarrer la conversation",
    inbox: "Directement dans la boîte mail",
  },
} as const;

export function Contact({ locale = "en" }: ContactProps) {
  const t = copy[locale];
  const account = locale === "fr" ? frProfile : profile;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="hud-frame">
            <div className="hud-frame-inner">
              <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
                <div className="p-7 sm:p-10 lg:p-12 xl:p-14">
                  <div className="flex items-center gap-3">
                    <span className="label text-accent">{t.index}</span>
                    <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
                    <span className="label text-muted">{t.label}</span>
                  </div>

                  <h2 className="mt-7 max-w-md font-display text-[clamp(2.6rem,4.8vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-ink">
                    {t.title}
                  </h2>

                  <p className="mt-5 max-w-md text-base leading-[1.7] text-muted">
                    {t.body}
                  </p>

                  <div className="mt-8">
                    <p className="label text-faint">{t.direct}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${account.email}`}
                        className="link-underline inline-flex min-h-[44px] items-center gap-2 text-base font-medium tracking-[-0.01em] text-ink hover:text-accent sm:text-[17px]"
                      >
                        <Mail
                          className="h-4 w-4 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {account.email}
                      </a>
                      <CopyEmail locale={locale} />
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
                    <div>
                      <p className="label text-faint">{t.phone}</p>
                      <a
                        href={`tel:${account.phoneHref}`}
                        className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink transition-colors duration-150 hover:text-accent"
                      >
                        <Phone
                          className="h-3.5 w-3.5 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {account.phone}
                      </a>
                      <p className="label text-faint">
                        {t.phoneAlt} {profile.phoneAlt}
                      </p>
                    </div>
                    <div>
                      <p className="label text-faint">{t.based}</p>
                      <p className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink">
                        <MapPin
                          className="h-3.5 w-3.5 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {account.location} · GMT+1
                      </p>
                      <p className="label text-faint">{t.remote}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-6">
                    <a
                      href={account.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost btn-sm"
                    >
                      <LinkedinIcon className="h-3.5 w-3.5" />
                      LinkedIn
                      <ArrowUpRight
                        className="arrow h-3.5 w-3.5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href={account.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost btn-sm"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight
                        className="arrow h-3.5 w-3.5"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </a>
                    <span className="label ml-auto hidden items-center gap-2 text-muted lg:inline-flex">
                      <span className="h-1.5 w-1.5 bg-accent shadow-[0_0_8px_var(--accent-glow)]" />
                      {t.available}
                    </span>
                  </div>
                </div>

                <div className="border-t border-line bg-bg-soft/50 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12 xl:p-14">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="label text-muted">{t.start}</p>
                    <span className="label text-faint">{t.inbox}</span>
                  </div>
                  <ContactForm locale={locale} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
