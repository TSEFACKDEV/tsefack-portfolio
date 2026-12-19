"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { profile } from "@/lib/content";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Project enquiry${name ? ` — ${name}` : ""}`,
    );
    const body = encodeURIComponent(
      `Hello Calvin,\n\n${message}\n\n—\n${name}${email ? `\n${email}` : ""}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block text-muted">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className="field"
          />
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block text-muted">
            Your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            className="field"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="label mb-2 block text-muted">
          What are we building?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="A few words about the project, the timeline and the team."
          className="field resize-none"
        />
      </div>

      <button type="submit" className="btn-primary mt-5 w-full justify-center">
        Send the message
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
        {opened
          ? "Your mail app should be open. If not, write to me directly."
          : "This opens your email app with the message pre-filled. No data is stored."}
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="mt-1 inline-flex min-h-[44px] items-center gap-1 text-[14px] text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent"
      >
        Prefer email? Write directly
        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </form>
  );
}
