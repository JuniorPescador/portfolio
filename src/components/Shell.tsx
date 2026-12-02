import { Inter } from "next/font/google";
import type { Site } from "@/content/site";
import { motionBoot } from "@/lib/motion";
import "@/app/globals.css";

// Apple devices render the system font (SF Pro) first; Inter is the web font for everyone else.
// Not preloaded: on iPhone and Mac it is never used, so it should never be downloaded.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", preload: false });

/** The document shared by the three root layouts (one per language, so <html lang> is right in the server HTML). */
export function Shell({ site, children }: { site: Site; children: React.ReactNode }) {
  return (
    // The motion boot script adds classes to <html> before hydration.
    <html lang={site.language.htmlLang} className={inter.variable} suppressHydrationWarning>
      <body>
        {/* A plain inline script, first thing in <body>: it must run before the hero is painted.
            (next/script beforeInteractive is queued until Next's runtime loads, which is after paint.) */}
        <script id="anima" dangerouslySetInnerHTML={{ __html: motionBoot }} />
        {children}
      </body>
    </html>
  );
}
