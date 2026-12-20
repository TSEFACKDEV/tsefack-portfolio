import type { ReactNode } from "react";
import { fontClassName, themeScript } from "@/lib/fonts";

type DocumentShellProps = {
  lang: "en" | "fr";
  schema: Record<string, unknown>;
  children: ReactNode;
};

/**
 * Shared <html>/<body> wrapper for the two root layouts (English and French).
 * One place for fonts, the default-light theme boot script and the JSON-LD
 * graph. The boot script adds `.dark` on <html> only when the visitor chose it.
 */
export function DocumentShell({ lang, schema, children }: DocumentShellProps) {
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={fontClassName}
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
