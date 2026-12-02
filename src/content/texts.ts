import type { TechGroup, WorkId } from "./facts";

/** A piece of the "Quem constrói" bio: plain text, bold run or company reference (rendered from `facts.companies`). */
export type AboutSegment = string | { strong: string } | { company: "presenza" | "pescador" };

type HeroVariant = { title: [string, string]; sub: string; cta: string; secondary: string };

/** Large tiles show `phrase` + `detail` (the on-screen split of `desc`); `desc` stays whole for SEO. */
type ServiceText = { title: string; desc: string; phrase?: string; detail?: string; tags: string[] };

/** `shot`: the project picture in this language, when there is one (otherwise the one in facts.ts). */
export type WorkText = { title: string; category: string; desc: string; metric: string; alt: string; linkLabel?: string; shot?: string };

type Four<T> = [T, T, T, T];

/** Every sentence of the site. A language with a missing one does not compile. */
export type Texts = {
  role: string;
  location: string;
  whatsappMessage: string;
  photoAlt: string;
  nav: { labels: Four<string>; cta: string };
  seo: { title: string; description: string; keywords: string[]; ogAlt: string };
  hero: {
    variants: Record<"a" | "b" | "c", HeroVariant>;
    laptopAlt: string;
    phoneAlt: string;
    chips: [{ title: string; text: string; live: true }, { title: string; text: string; live: false }];
  };
  sections: { projects: string; services: string; servicesIntro: string; process: string; about: string; faq: string };
  manifesto: string;
  stats: Four<{ suffix: string; label: string }>;
  services: Four<ServiceText>;
  work: Record<WorkId, WorkText>;
  techSheetTitle: string;
  techGroups: Record<TechGroup, string>;
  steps: [StepText, StepText, StepText];
  about: AboutSegment[];
  finalCta: { title: string; text: string; cta: string; emailLead: string };
  faq: { q: string; a: string }[];
  /** Small labels: link names, badges and what screen readers say. */
  ui: {
    sections: string;
    social: string;
    email: string;
    language: string;
    numbers: string;
    manifesto: string;
    featured: string;
    visit: string;
    gallery: string;
    goToProject: string;
    project: string;
    previousProject: string;
    nextProject: string;
  };
  /** Words used only in JSON-LD and llms.txt. */
  meta: {
    country: string;
    worldwide: boolean;
    knowsAbout: string[];
    serviceCatalog: string;
    selectedProjects: string;
    llms: { about: string; services: string; projects: string; numbers: string; technologies: string; contact: string; site: string; languages: string };
  };
};

type StepText = { title: string; text: string };
