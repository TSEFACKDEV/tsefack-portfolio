import type { Metadata, Viewport } from "next";
import "../globals.css";
import { DocumentShell } from "@/components/document-shell";
import { profile } from "@/lib/content";
import { siteDescriptionEn, siteSchemaEn, viewportTheme } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default:
      "Tsefack Calvin Klein — Fullstack Developer, DevOps & Tech in Cameroon",
    template: "%s — Calvin Klein Tsefack",
  },
  description: siteDescriptionEn,
  applicationName: "Calvin Klein Tsefack — Portfolio",
  keywords: [
    "Tsefack Calvin Klein",
    "Calvin Klein Tsefack",
    "Tsefack",
    "TSEFACKDEV",
    "fullstack developer Cameroon",
    "fullstack developer Douala",
    "software engineer Cameroon",
    "software engineer Douala",
    "DevOps Cameroon",
    "Tech Cameroon",
    "TypeScript developer",
    "Node.js developer",
    "Express",
    "React developer",
    "Next.js developer",
    "React Native developer",
    "Prisma",
    "PostgreSQL",
    "MQTT",
    "Faucon",
    "Check! Games!",
    "FiscCam",
    "NkapLingua",
    "NHPSD",
    "Huawei ICT Competition",
    "remote developer Africa",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      fr: "/fr",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${profile.name} — Portfolio`,
    title: "Tsefack Calvin Klein — Fullstack Developer, DevOps & Tech in Cameroon",
    description: siteDescriptionEn,
    images: [
      {
        url: "/og-image-en.png",
        width: 1200,
        height: 630,
        alt: "Calvin Klein Tsefack — Fullstack Developer and Software Engineering Student, Douala, Cameroon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tsefack Calvin Klein — Fullstack Developer, DevOps & Tech in Cameroon",
    description: siteDescriptionEn,
    creator: "@TSEFACKDEV",
    images: ["/og-image-en.png"],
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <DocumentShell lang="en" schema={siteSchemaEn}>
      {children}
    </DocumentShell>
  );
}
