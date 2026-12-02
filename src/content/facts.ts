// What is the same in every language: names, links, numbers, images. The texts live in pt.ts, en.ts and es.ts.

export type Locale = "pt" | "en" | "es";

export const locales = ["pt", "en", "es"] as const satisfies readonly Locale[];

/** Address, HTML language and own name of each language. Portuguese stays at the root. */
export const languages = {
  pt: { path: "/", htmlLang: "pt-BR", ogLocale: "pt_BR", code: "PT", name: "Português" },
  en: { path: "/en", htmlLang: "en", ogLocale: "en_US", code: "EN", name: "English" },
  es: { path: "/es", htmlLang: "es", ogLocale: "es_LA", code: "ES", name: "Español" },
} as const satisfies Record<Locale, { path: string; htmlLang: string; ogLocale: string; code: string; name: string }>;

const techSheet = [
  { id: "languages", items: ["TypeScript", "Python"] },
  { id: "ai", items: ["OpenAI", "Anthropic", "LangGraph"] },
  { id: "data", items: ["PostgreSQL", "pgvector", "Redis"] },
  { id: "web", items: ["Next.js", "React", "Node.js", "Three.js"] },
  { id: "infra", items: ["Docker", "AWS", "Railway"] },
] as const;

/** `video` (laptop only): a muted loop that plays on the screen; `src` is its poster. */
export type Media = { kind: "phone" | "laptop" | "monitor" | "cover"; src: string; width: number; height: number; video?: string };

type WorkFacts = {
  year: string;
  hue: number;
  image: string;
  media: Media;
  url?: string;
  /** The highlighted project: first in the gallery, with the "Destaque" badge. */
  featured?: boolean;
};

export type WorkId = "inmap" | "cacador" | "whatsapp" | "crm" | "mes";

export const facts = {
  name: "Junior Pescador",
  firstName: "Junior",
  lastName: "Pescador",
  timezone: "America/Sao_Paulo",
  email: "ltdapescador@gmail.com",
  whatsappNumber: "5554999550395",
  available: true,

  /** Companies named in "Quem constrói". The link shows the name; swap Pescador's `url` when its custom domain is live. */
  companies: {
    presenza: { name: "Presenza Soluções", url: "https://presenzasolucoes.com/" },
    pescador: { name: "Pescador de Soluções", url: "https://pescadordesolucoes.com/" },
  },

  photo: { src: "/me/junior-teatro.webp", width: 900, height: 1125 },

  navHrefs: ["#projetos", "#servicos", "#sobre", "#contato"],

  hero: {
    /** Which version is live. The other two are ready for an A/B test (spec, step 2). */
    active: "a" as "a" | "b" | "c",
    laptop: { src: "/work/telas/cacador-desktop.webp", width: 1760, height: 1100 },
    phone: { src: "/work/telas/cacador-celular.webp", width: 780, height: 1688 },
  },

  statValues: [6, 15, 5, 11],

  serviceIds: ["01", "02", "03", "04"],

  /** Gallery order on the page (approved in the prototype). */
  workOrder: ["cacador", "whatsapp", "crm", "mes", "inmap"] as WorkId[],

  /** JSON-LD and llms.txt keep this order. */
  work: {
    inmap: {
      media: { kind: "cover", src: "/work/fiberdocs.jpg", width: 1200, height: 600 },
      image: "/work/fiberdocs.jpg",
      year: "2020—2026",
      hue: 210,
      url: "https://wiki-erp.ixcsoft.com.br/documentacao/menu-sistema/inmap/fiberdocs/introducao-ao-fiberdocs",
    },
    cacador: {
      featured: true,
      media: { kind: "laptop", src: "/work/cacador/cacador-poster.webp", width: 1280, height: 800, video: "/work/cacador/cacador-loop.mp4" },
      image: "/work/cacador/cacador-poster.webp",
      year: "2026",
      hue: 200,
      url: "https://cacadordeleads.com",
    },
    whatsapp: {
      media: { kind: "phone", src: "/work/telas/whatsapp-celular.webp", width: 780, height: 1688 },
      image: "/work/telas/whatsapp-celular.webp",
      year: "2026",
      hue: 145,
    },
    crm: {
      media: { kind: "laptop", src: "/work/telas/crm-desktop.webp", width: 1760, height: 1100 },
      image: "/work/telas/crm-desktop.webp",
      year: "2026",
      hue: 220,
    },
    mes: {
      media: { kind: "monitor", src: "/work/mes.png", width: 640, height: 400 },
      image: "/work/mes.png",
      year: "2026",
      hue: 340,
    },
  } as Record<WorkId, WorkFacts>,

  techSheet,
  stack: techSheet.flatMap((g) => g.items),

  socials: [
    { label: "GitHub", href: "https://github.com/JuniorPescador" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/junior-pescador-171764133" },
  ],
} as const;

export type TechGroup = (typeof techSheet)[number]["id"];
