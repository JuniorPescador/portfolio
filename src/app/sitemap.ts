import type { MetadataRoute } from "next";
import { locales } from "@/content/facts";
import { sites } from "@/content/site";
import { alternateLanguages, llmsUrl, ogImagePath, pageUrl, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...locales.map((l) => ({
      url: pageUrl(sites[l]),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: { languages: alternateLanguages },
      images: [`${siteUrl}${ogImagePath(sites[l])}`],
    })),
    ...locales.map((l) => ({ url: llmsUrl(sites[l]), lastModified, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
