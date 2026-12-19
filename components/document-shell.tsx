import type { ReactNode } from "react";
import { fontClassName, themeScript } from "@/lib/fonts";

type DocumentShellProps = {
  lang: "en" | "fr";
  schema: Record<string, unknown>;
  children: ReactNode;
};

/**
 * Shared <html>/<body> wrapper for the two root layouts (English and French).
 * One place for fonts, the dark-only colour scheme and the JSON-LD graph.
 * `dark` stays on <html> so legacy `dark:` utilities resolve to the accent
 * button style while sections are migrated to the HUD system.
 */
export function DocumentShell({ lang, schema, children }: DocumentShellProps) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`dark ${fontClassName}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="min-h-dvh bg-bg text-ink">{children}</body>
    </html>
  );
}
