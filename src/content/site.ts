// Puts together the site in each language: facts (same for all) + texts (one file per language).
// Feeds every section, the SEO tags, JSON-LD and llms.txt.
import { en } from "./en";
import { es } from "./es";
import { facts, languages, type Locale, type Media, type TechGroup, type WorkId } from "./facts";
import { pt } from "./pt";
import type { Texts } from "./texts";

export type Project = {
  id: WorkId;
  title: string;
  category: string;
  year: string;
  desc: string;
  metric: string;
  hue: number;
  image: string;
  url?: string;
  linkLabel: string;
  featured: boolean;
  media: Media & { alt: string };
};

function buildSite(locale: Locale, t: Texts) {
  const project = (id: WorkId): Project => {
    const f = facts.work[id];
    const { alt, linkLabel, shot, ...text } = t.work[id];
    return {
      id,
      ...f,
      ...text,
      image: shot ?? f.image,
      featured: f.featured ?? false,
      linkLabel: linkLabel ?? t.ui.visit,
      media: { ...f.media, src: shot ?? f.media.src, alt },
    };
  };

  return {
    locale,
    language: languages[locale],
    name: facts.name,
    firstName: facts.firstName,
    lastName: facts.lastName,
    role: t.role,
    location: t.location,
    email: facts.email,
    whatsapp: { number: facts.whatsappNumber, message: t.whatsappMessage },
    companies: facts.companies,
    photo: { ...facts.photo, alt: t.photoAlt },
    nav: { links: facts.navHrefs.map((href, i) => ({ href, label: t.nav.labels[i]! })), cta: t.nav.cta },
    seo: t.seo,
    hero: {
      ...t.hero.variants[facts.hero.active],
      devices: {
        laptop: { ...facts.hero.laptop, alt: t.hero.laptopAlt },
        phone: { ...facts.hero.phone, alt: t.hero.phoneAlt },
      },
      chips: t.hero.chips,
    },
    sections: t.sections,
    manifesto: t.manifesto,
    stats: facts.statValues.map((value, i) => ({ value, ...t.stats[i]! })),
    services: facts.serviceIds.map((id, i) => ({ id, ...t.services[i]! })),
    /** In JSON-LD order. The gallery uses `gallery`. */
    work: (Object.keys(facts.work) as WorkId[]).map(project),
    gallery: facts.workOrder.map(project),
    techSheetTitle: t.techSheetTitle,
    techSheet: facts.techSheet.map((g) => ({ label: t.techGroups[g.id as TechGroup], items: [...g.items] as string[] })),
    stack: facts.stack as readonly string[],
    steps: t.steps,
    about: t.about,
    finalCta: t.finalCta,
    faq: t.faq,
    socials: facts.socials,
    ui: t.ui,
    meta: t.meta,
  };
}

export type Site = ReturnType<typeof buildSite>;

export const sites: Record<Locale, Site> = {
  pt: buildSite("pt", pt),
  en: buildSite("en", en),
  es: buildSite("es", es),
};
