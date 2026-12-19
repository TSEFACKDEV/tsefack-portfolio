import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "./brand-icons";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="hud-frame">
            <div className="hud-frame-inner">
              <div className="relative grid lg:grid-cols-[1.02fr_0.98fr]">
                <div className="p-7 sm:p-10 lg:p-12 xl:p-14">
                  <div className="flex items-center gap-3">
                    <span className="label text-accent">05</span>
                    <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
                    <span className="label text-muted">Contact</span>
                  </div>

                  <h2 className="mt-7 max-w-md font-display text-[clamp(2.6rem,4.8vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-ink">
                    Let&rsquo;s build something{" "}
                    <span className="text-accent">with intent</span>.
                  </h2>

                  <p className="mt-5 max-w-md text-base leading-[1.7] text-muted">
                    Available for internships, freelance work and ambitious
                    collaborations. I reply within a day — usually sooner.
                  </p>

                  <div className="mt-8">
                    <p className="label text-faint">Direct line</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${profile.email}`}
                        className="link-underline inline-flex min-h-[44px] items-center gap-2 text-base font-medium tracking-[-0.01em] text-ink hover:text-accent sm:text-[17px]"
                      >
                        <Mail
                          className="h-4 w-4 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {profile.email}
                      </a>
                      <CopyEmail />
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
                    <div>
                      <p className="label text-faint">Phone</p>
                      <a
                        href={`tel:${profile.phoneHref}`}
                        className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink transition-colors duration-150 hover:text-accent"
                      >
                        <Phone
                          className="h-3.5 w-3.5 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {profile.phone}
                      </a>
                      <p className="label text-faint">
                        alt. {profile.phoneAlt}
                      </p>
                    </div>
                    <div>
                      <p className="label text-faint">Based in</p>
                      <p className="mt-2 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink">
                        <MapPin
                          className="h-3.5 w-3.5 text-accent"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                        {profile.location} · {profile.timezone}
                      </p>
                      <p className="label text-faint">Open to remote</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-6">
                    <a
                      href={profile.linkedin}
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
                      href={profile.github}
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
                      Available
                    </span>
                  </div>
                </div>

                <div className="border-t border-line bg-bg-soft/50 p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12 xl:p-14">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <p className="label text-muted">Start a conversation</p>
                    <span className="label text-faint">
                      Straight to the inbox
                    </span>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
