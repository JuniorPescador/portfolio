import type { Viewport } from "next";
import { Shell } from "@/components/Shell";
import { sites } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(sites.en);

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell site={sites.en}>{children}</Shell>;
}
