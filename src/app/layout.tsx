import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { sites } from "@/content/site";
import { motionBoot } from "@/lib/motion";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const site = sites.pt;

// Apple devices render the system font (SF Pro) first; Inter is the web font for everyone else.
// Not preloaded: on iPhone and Mac it is never used, so it should never be downloaded.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seo.title, template: `%s — ${site.name}` },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: "/",
    siteName: `${site.name} — ${site.role}`,
    type: "profile",
    firstName: site.firstName,
    lastName: site.lastName,
    locale: "pt_BR",
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  other: { "llms-txt": `${siteUrl}/llms.txt` },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The motion boot script adds classes to <html> before hydration.
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <body>
        {/* A plain inline script, first thing in <body>: it must run before the hero is painted.
            (next/script beforeInteractive is queued until Next's runtime loads, which is after paint.) */}
        <script id="anima" dangerouslySetInnerHTML={{ __html: motionBoot }} />
        {children}
      </body>
    </html>
  );
}
