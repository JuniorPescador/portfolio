import type { Metadata } from "next";
import type { Site } from "@/content/site";

/** Public base URL (custom domain, CNAME on Cloudflare → Railway). SITE_URL overrides it. */
export const siteUrl = (process.env.SITE_URL ?? "https://junior.pescadordesolucoes.com").replace(/\/$/, "");

/** "Quem constrói" as plain text (llms.txt, JSON-LD). */
export const aboutText = (site: Site) =>
  site.about.map((seg) => (typeof seg === "string" ? seg : "strong" in seg ? seg.strong : site.companies[seg.company].name)).join("");

/** WhatsApp chat link with the greeting already typed. */
export const whatsappChatUrl = (site: Site) => `${whatsappUrl(site)}?text=${encodeURIComponent(site.whatsapp.message)}`;

/** The page of this language, absolute. Portuguese is the site root. */
export const pageUrl = (site: Site) => (site.language.path === "/" ? siteUrl : `${siteUrl}${site.language.path}`);

/** Change the number when the share images change: WhatsApp and LinkedIn cache them by address. */
const OG_VERSION = 2;
/** Share image (1200×630), one per language, in public/. */
export const ogImagePath = (site: Site) => (site.locale === "pt" ? "/opengraph-image.jpg" : `/opengraph-image-${site.locale}.jpg`);

export function buildMetadata(site: Site): Metadata {
  const { title, description } = site.seo;
  const path = site.language.path;
  const image = { url: `${ogImagePath(site)}?v=${OG_VERSION}`, width: 1200, height: 630, type: "image/jpeg", alt: site.seo.ogAlt };

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s — ${site.name}` },
    description,
    keywords: [...site.seo.keywords],
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: `${site.name} — ${site.role}`,
      type: "profile",
      firstName: site.firstName,
      lastName: site.lastName,
      locale: site.language.ogLocale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    other: { "llms-txt": `${siteUrl}/llms.txt` },
  };
}

const whatsappUrl = (site: Site) => `https://wa.me/${site.whatsapp.number}`;

export function buildJsonLd(site: Site) {
  const personId = `${siteUrl}/#person`;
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
        image: `${siteUrl}/opengraph-image.jpg`,
        email: `mailto:${site.email}`,
        telephone: `+${site.whatsapp.number}`,
        nationality: { "@type": "Country", name: site.meta.country },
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
          occupationLocation: { "@type": "Country", name: site.meta.country },
          skills: site.stack.join(", "),
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: `${site.name} — ${site.role}`,
        description: site.seo.description,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image.jpg`,
        founder: { "@id": personId },
        areaServed: { "@type": "Country", name: site.meta.country },
        email: site.email,
        telephone: `+${site.whatsapp.number}`,
        hasOfferCatalog: { "@type": "OfferCatalog", name: site.meta.serviceCatalog, itemListElement: services },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} — ${site.role}`,
        inLanguage: site.language.htmlLang,
        author: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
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
        "@id": `${siteUrl}/#faq`,
        mainEntity: site.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
