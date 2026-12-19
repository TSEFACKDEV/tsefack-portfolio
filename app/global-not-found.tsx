import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NotFoundView } from "@/components/not-found-view";
import { fontClassName, themeScript } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://tsefack.online"),
  title: "Page not found — Calvin Klein Tsefack",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#05080d",
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${fontClassName}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink">
        <NotFoundView />
      </body>
    </html>
  );
}
