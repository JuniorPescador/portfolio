import type { Metadata } from "next";
import { languages, locales } from "@/content/facts";
import type { Site } from "@/content/site";

/** Public base URL (custom domain, CNAME on Cloudflare → Railway). SITE_URL overrides it. */
export const siteUrl = (process.env.SITE_URL ?? "https://junior.pescadordesolucoes.com").replace(/\/$/, "");

/** "Quem constrói" as plain text (llms.txt, JSON-LD). */
export const aboutText = (site: Site) =>
  site.about.map((seg) => (typeof seg === "string" ? seg : "strong" in seg ? seg.strong : site.companies[seg.company].name)).join("");

/** WhatsApp chat link with the greeting already typed. */
export const whatsappChatUrl = (site: Site) => `${whatsappUrl(site)}?text=${encodeURIComponent(site.whatsapp.message)}`;

/** The page of this language, absolute. Portuguese is the site root. */
export const pageUrl = (site: Site) => absolute(site.language.path);

const absolute = (path: string) => (path === "/" ? siteUrl : `${siteUrl}${path}`);

/** The llms.txt of this language, absolute. */
export const llmsUrl = (site: Site) => `${pageUrl(site)}/llms.txt`;

/** hreflang: the three versions of the page; someone who speaks none of the three gets English. */
export const alternateLanguages: Record<string, string> = {
  ...Object.fromEntries(locales.map((l) => [languages[l].htmlLang, absolute(languages[l].path)])),
  "x-default": absolute(languages.en.path),
};

/** Change the number when the share images change: WhatsApp and LinkedIn cache them by address. */
const OG_VERSION = 2;
/** Share image (1200×630), one per language, in public/. */
export const ogImagePath = (site: Site) => (site.locale === "pt" ? "/opengraph-image.jpg" : `/opengraph-image-${site.locale}.jpg`);

export function buildMetadata(site: Site): Metadata {
  const { title, description } = site.seo;
  const image = { url: `${ogImagePath(site)}?v=${OG_VERSION}`, width: 1200, height: 630, type: "image/jpeg", alt: site.seo.ogAlt };

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s — ${site.name}` },
    description,
    keywords: [...site.seo.keywords],
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    alternates: { canonical: pageUrl(site), languages: alternateLanguages },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description,
      url: pageUrl(site),
      siteName: `${site.name} — ${site.role}`,
      type: "profile",
      firstName: site.firstName,
      lastName: site.lastName,
      locale: site.language.ogLocale,
      alternateLocale: locales.filter((l) => l !== site.locale).map((l) => languages[l].ogLocale),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    other: { "llms-txt": llmsUrl(site) },
  };
}

const whatsappUrl = (site: Site) => `https://wa.me/${site.whatsapp.number}`;

export function buildJsonLd(site: Site) {
  const personId = `${siteUrl}/#person`;
  // Person, service and site are the same thing in every language; the project list and the FAQ belong to each page.
  const pageId = site.locale === "pt" ? `${siteUrl}/` : pageUrl(site);
  const country = { "@type": "Country", name: site.meta.country };
  const services = site.services.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.desc },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: site.firstName,
        familyName: site.lastName,
        jobTitle: site.role,
        description: site.seo.description,
        url: siteUrl,
        image: `${siteUrl}${ogImagePath(site)}`,
        email: `mailto:${site.email}`,
        telephone: `+${site.whatsapp.number}`,
        nationality: country,
        sameAs: [...site.socials.map((s) => s.href), whatsappUrl(site)],
        worksFor: Object.values(site.companies).map((c) => ({
          "@type": "Organization",
          name: c.name,
          ...("url" in c ? { url: c.url } : {}),
        })),
        knowsAbout: [
          ...site.meta.knowsAbout,
          ...site.stack,
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: site.role,
          occupationLocation: country,
          skills: site.stack.join(", "),
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: `${site.name} — ${site.role}`,
        description: site.seo.description,
        url: siteUrl,
        image: `${siteUrl}${ogImagePath(site)}`,
        founder: { "@id": personId },
        areaServed: site.meta.worldwide ? [country, "Worldwide"] : country,
        email: site.email,
        telephone: `+${site.whatsapp.number}`,
        hasOfferCatalog: { "@type": "OfferCatalog", name: site.meta.serviceCatalog, itemListElement: services },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} — ${site.role}`,
        inLanguage: locales.map((l) => languages[l].htmlLang),
        author: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${pageId}#projects`,
        name: site.meta.selectedProjects,
        itemListElement: site.work.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.title,
            description: `${p.category}. ${p.desc}`,
            image: `${siteUrl}${p.image}`,
            ...(p.url ? { url: p.url } : {}),
            creator: { "@id": personId },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageId}#faq`,
        inLanguage: site.language.htmlLang,
        mainEntity: site.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

/** Plain-text summary for LLM crawlers and answer engines (llmstxt.org). */
export function buildLlmsTxt(site: Site) {
  const t = site.meta.llms;
  return [
    `# ${site.name} — ${site.role}`,
    "",
    `> ${site.seo.description}`,
    "",
    site.manifesto,
    "",
    `## ${t.about}`,
    aboutText(site),
    "",
    `## ${t.services}`,
    ...site.services.map((s) => `- **${s.title}**: ${s.desc}`),
    "",
    `## ${t.projects}`,
    ...site.work.map((p) => `- **${p.title}** (${p.category}, ${p.year}): ${p.desc} — ${p.metric}.${p.url ? ` ${p.url}` : ""}`),
    "",
    `## ${t.numbers}`,
    ...site.stats.map((s) => `- ${s.value}${s.suffix.replaceAll("\u00A0", " ")} ${s.label}`),
    "",
    `## ${t.technologies}`,
    site.stack.join(", "),
    "",
    `## ${site.sections.faq.replace(/\.$/, "")}`,
    ...site.faq.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    `## ${t.contact}`,
    `- WhatsApp: ${whatsappUrl(site)}`,
    `- ${site.ui.email}: ${site.email}`,
    ...site.socials.map((s) => `- ${s.label}: ${s.href}`),
    `- ${t.site}: ${pageUrl(site)}`,
    "",
    `## ${t.languages}`,
    ...locales.map((l) => `- ${languages[l].name}: ${absolute(languages[l].path)} (${absolute(languages[l].path)}/llms.txt)`),
    "",
  ].join("\n");
}

export const llmsResponse = (site: Site) =>
  new Response(buildLlmsTxt(site), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
