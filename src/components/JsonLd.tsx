import type { Site } from "@/content/site";
import { buildJsonLd } from "@/lib/seo";

export function JsonLd({ site }: { site: Site }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(site)).replace(/</g, "\\u003c") }}
    />
  );
}
