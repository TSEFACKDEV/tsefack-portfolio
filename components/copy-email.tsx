"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/content";

type CopyEmailProps = {
  locale?: "en" | "fr";
};

export function CopyEmail({ locale = "en" }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={
        locale === "fr"
          ? copied
            ? "Adresse e-mail copiée"
            : "Copier l’adresse e-mail"
          : copied
            ? "Email address copied"
            : "Copy email address"
      }
      className="inline-flex h-11 w-11 items-center justify-center border border-line-strong bg-bg-soft text-muted transition-colors duration-150 hover:border-accent-line hover:text-accent"
    >
      {copied ? (
        <Check className="h-4 w-4 text-accent" strokeWidth={2} />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.6} />
      )}
      <span aria-live="polite" className="sr-only">
        {copied
          ? locale === "fr"
            ? "E-mail copié dans le presse-papiers"
            : "Email copied to clipboard"
          : ""}
      </span>
    </button>
  );
}
