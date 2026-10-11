import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/opengraph-image.jpg`],
    },
    { url: `${siteUrl}/llms.txt`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
