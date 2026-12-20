import type { Metadata, Viewport } from "next";
import "../globals.css";
import { DocumentShell } from "@/components/document-shell";
import { profile } from "@/lib/content";
import { siteDescriptionFr, siteSchemaFr, viewportTheme } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default:
      "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
    template: "%s — Calvin Klein Tsefack",
  },
  description: siteDescriptionFr,
  applicationName: "Calvin Klein Tsefack — Portfolio",
  keywords: [
    "Tsefack Calvin Klein",
    "Calvin Klein Tsefack",
    "Tsefack",
    "développeur fullstack",
    "développeur fullstack Cameroun",
    "développeur fullstack Douala",
    "développeur web Cameroun",
    "développeur mobile Cameroun",
    "devops cameroun",
    "DevOps Cameroun",
    "tech cameroun",
    "Tech Cameroun",
    "informatique Cameroun",
    "ingénieur logiciel Cameroun",
    "ingénieur informatique Cameroun",
    "développeur TypeScript",
    "développeur React",
    "développeur Next.js",
    "développeur React Native",
    "développeur Node.js",
    "ENSPD",
    "Douala",
    "Afrique",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/fr",
    languages: {
      fr: "/fr",
      en: "/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    url: "/fr",
    siteName: `${profile.name} — Portfolio`,
    title: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
    description: siteDescriptionFr,
    images: [
      {
        url: "/og-image-fr.png",
        width: 1200,
        height: 630,
        alt: "Calvin Klein Tsefack — développeur fullstack et ingénieur logiciel à Douala, Cameroun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsefack Calvin Klein — Développeur fullstack, DevOps & tech au Cameroun",
    description: siteDescriptionFr,
    creator: "@TSEFACKDEV",
    images: ["/og-image-fr.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: viewportTheme,
};

export default function RootLayout({ children }: LayoutProps<"/fr">) {
  return (
    <DocumentShell lang="fr" schema={siteSchemaFr}>
      {children}
    </DocumentShell>
  );
}
