import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../brand-icons";

type FrCtaProps = {
  heading: string;
  body: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  github: string;
};

export function FrCta({
  heading,
  body,
  email,
  phone,
  phoneHref,
  linkedin,
  github,
}: FrCtaProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      </div>

      <div className="shell relative">
        <div className="hud-frame">
          <div className="hud-frame-inner">
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="label text-accent">05</span>
                  <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
                  <span className="label text-muted">Contact</span>
                </div>
                <h2 className="mt-5 max-w-xl font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-ink">
                  {heading}
                </h2>
                <p className="mt-5 max-w-lg text-base leading-[1.75] text-muted">
                  {body}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${email}`} className="btn-primary">
                    <Mail
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Écrire un e-mail
                    <ArrowUpRight
                      className="arrow h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="/cv-fr.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    <Download
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Télécharger le CV
                  </a>
                </div>
              </div>

              <div className="border-t border-line pt-6 text-[15px] text-muted lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="space-y-1">
                  <a
                    href={`tel:${phoneHref}`}
                    className="flex min-h-[44px] items-center gap-3 transition-colors duration-150 hover:text-accent"
                  >
                    <Phone
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {phone}
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="flex min-h-[44px] items-center gap-3 transition-colors duration-150 hover:text-accent"
                  >
                    <Mail
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {email}
                  </a>
                  <p className="flex min-h-[44px] items-center gap-3">
                    <MapPin
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    Douala, Cameroun · GMT+1
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-line pt-5">
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="grid h-11 w-11 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="grid h-11 w-11 place-items-center border border-line text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
