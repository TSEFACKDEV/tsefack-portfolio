"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { profile } from "@/lib/content";

type ContactFormProps = {
  locale?: "en" | "fr";
};

const copy = {
  en: {
    name: "Your name",
    namePlaceholder: "Jane Doe",
    email: "Your email",
    emailPlaceholder: "jane@company.com",
    message: "What are we building?",
    messagePlaceholder:
      "A few words about the project, the timeline and the team.",
    submit: "Send the message",
    opened:
      "Your mail app should be open. If not, write to me directly.",
    idle: "This opens your email app with the message pre-filled. No data is stored.",
    direct: "Prefer email? Write directly",
    subject: "Project enquiry",
    greeting: "Hello Calvin,",
  },
  fr: {
    name: "Votre nom",
    namePlaceholder: "Awa Nkolo",
    email: "Votre e-mail",
    emailPlaceholder: "awa@entreprise.com",
    message: "Que construisons-nous ?",
    messagePlaceholder:
      "Quelques mots sur le projet, le calendrier et l’équipe.",
    submit: "Envoyer le message",
    opened:
      "Votre application e-mail devrait s’ouvrir. Sinon, écrivez-moi directement.",
    idle: "Cela ouvre votre application e-mail avec le message pré-rempli. Aucune donnée n’est stockée.",
    direct: "Vous préférez l’e-mail ? Écrire directement",
    subject: "Demande de projet",
    greeting: "Bonjour Calvin,",
  },
} as const;

export function ContactForm({ locale = "en" }: ContactFormProps) {
  const [opened, setOpened] = useState(false);
  const t = copy[locale];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `${t.subject}${name ? ` — ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      `${t.greeting}\n\n${message}\n\n—\n${name}${email ? `\n${email}` : ""}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block text-muted">
            {t.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={t.namePlaceholder}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block text-muted">
            {t.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={t.emailPlaceholder}
            className="field"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="label mb-2 block text-muted">
          {t.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder={t.messagePlaceholder}
          className="field resize-none"
        />
      </div>

      <button type="submit" className="btn-primary mt-5 w-full justify-center">
        {t.submit}
        <Send
          className="arrow h-3.5 w-3.5"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </button>

      <p
        aria-live="polite"
        className="mt-3 text-[13.5px] leading-relaxed text-faint"
      >
        {opened ? t.opened : t.idle}
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-[14px] text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent"
      >
        {t.direct}
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </form>
  );
}
