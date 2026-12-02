import type { Site } from "@/content/site";

/** Public base URL (custom domain, CNAME on Cloudflare → Railway). SITE_URL overrides it. */
export const siteUrl = (process.env.SITE_URL ?? "https://junior.pescadordesolucoes.com").replace(/\/$/, "");

/** "Quem constrói" as plain text (llms.txt, JSON-LD). */
export const aboutText = (site: Site) =>
  site.about.map((seg) => (typeof seg === "string" ? seg : "strong" in seg ? seg.strong : site.companies[seg.company].name)).join("");

/** WhatsApp chat link with the greeting already typed. */
export const whatsappChatUrl = (site: Site) => `${whatsappUrl(site)}?text=${encodeURIComponent(site.whatsapp.message)}`;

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
