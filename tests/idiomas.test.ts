import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { languages, locales } from "@/content/facts";
import { sites } from "@/content/site";
import { buildJsonLd, buildLlmsTxt, buildMetadata, ogImagePath, pageUrl } from "@/lib/seo";

/** Every string of a value, with the path to it. */
function strings(v: unknown, path = ""): [string, string][] {
  if (typeof v === "string") return [[path, v]];
  if (v && typeof v === "object") return Object.entries(v).flatMap(([k, x]) => strings(x, `${path}.${k}`));
  return [];
}

describe.each(locales)("texts in %s", (locale) => {
  const site = sites[locale];

  it("exists and knows its own language", () => {
    expect(site?.locale).toBe(locale);
    expect(site.language).toEqual(languages[locale]);
  });

  it("has no blank text", () => {
    const blank = strings(site).filter(([path, s]) => !s.trim() && !/^\.stats\.\d\.suffix$/.test(path));
    expect(blank).toEqual([]);
  });

  it("has the same facts as the Portuguese version", () => {
    const pt = sites.pt;
    const facts = (s: typeof pt) => ({
      name: s.name,
      email: s.email,
      phone: s.whatsapp.number,
      companies: s.companies,
      socials: s.socials,
      stack: s.stack,
      numbers: s.stats.map((x) => x.value),
      work: s.work.map((p) => [p.id, p.year, p.url, p.featured]),
      gallery: s.gallery.map((p) => p.id),
      anchors: s.nav.links.map((l) => l.href),
      faq: s.faq.length,
      keywords: s.seo.keywords.length,
      bio: s.about.filter((x) => typeof x !== "string"),
    });
    expect(facts(site)).toEqual(facts(pt));
  });
});

describe.each(["en", "es"] as const)("translation to %s", (locale) => {
  // May be equal on purpose: names, technologies, links and search keywords.
  const same = new Set(
    strings(sites.pt)
      .filter(([path]) => /^\.(name|firstName|lastName|email|companies|photo\.src|nav\.links\.\d\.href|socials|stack|techSheet\.\d\.items|language|locale|seo\.keywords|meta\.knowsAbout)/.test(path) || /\.(id|src|image|url|year|kind|video|suffix|tags\.\d|number)$/.test(path))
      .map(([path]) => path),
  );

  it("leaves no long sentence in Portuguese", () => {
    const pt = new Map(strings(sites.pt));
    const left = strings(sites[locale]).filter(([path, s]) => !same.has(path) && s.length > 24 && pt.get(path) === s);
    expect(left).toEqual([]);
  });

  it("gives the phone with the country code", () => {
    expect(sites[locale].faq.at(-1)!.a).toContain("+55 (54) 99955-0395");
  });

});

describe.each(locales)("what %s says in the search result and about where Junior works", (locale) => {
  const site = sites[locale];

  it("says it works with companies worldwide: search result, bio and contact answer", () => {
    const worldwide = { pt: /empresas do mundo todo/, en: /companies worldwide/, es: /empresas de todo el mundo/ }[locale];
    expect(site.about.filter((x) => typeof x === "string").join("")).toMatch(worldwide);
    expect(site.seo.description).toMatch(worldwide);
    expect(site.faq.at(-1)!.a).toMatch(worldwide);
  });

  it("fits: title up to 60 characters, description up to 160", () => {
    expect(site.seo.title.length).toBeLessThanOrEqual(60);
    expect(site.seo.description.length).toBeLessThanOrEqual(160);
  });
});

describe("search engines and AI know the three versions", () => {
  const base = "https://junior.pescadordesolucoes.com";
  const pages = { "pt-BR": base, en: `${base}/en`, es: `${base}/es`, "x-default": `${base}/en` };

  it.each(locales)("%s points to itself and to every version", (locale) => {
    const m = buildMetadata(sites[locale]);
    expect(m.alternates?.canonical).toBe(pageUrl(sites[locale]));
    expect(m.alternates?.languages).toEqual(pages);
  });

  it("the sitemap lists the three pages, each with its alternates", () => {
    const entries = sitemap();
    for (const url of [base, `${base}/en`, `${base}/es`]) {
      expect(entries.find((e) => e.url === url)?.alternates?.languages).toEqual(pages);
    }
    for (const url of [`${base}/llms.txt`, `${base}/en/llms.txt`, `${base}/es/llms.txt`]) expect(entries.map((e) => e.url)).toContain(url);
  });

  it.each(locales)("the JSON-LD of %s is in its language and shares the same person", (locale) => {
    const site = sites[locale];
    const graph = buildJsonLd(site)["@graph"] as Record<string, unknown>[];
    const node = (t: string) => graph.find((n) => n["@type"] === t)!;
    expect(node("Person")["@id"]).toBe(`${base}/#person`);
    expect(node("Person").jobTitle).toBe(site.role);
    expect(node("WebSite").inLanguage).toEqual(["pt-BR", "en", "es"]);
    expect(node("FAQPage").inLanguage).toBe(site.language.htmlLang);
    expect(node("FAQPage")["@id"]).toBe(locale === "pt" ? `${base}/#faq` : `${base}/${locale}#faq`);
    expect(JSON.stringify(node("ItemList"))).toContain(site.work[0]!.desc);
  });

  it.each(locales)("the JSON-LD of %s serves Brazil and the world", (locale) => {
    const graph = buildJsonLd(sites[locale])["@graph"] as Record<string, unknown>[];
    const area = graph.find((n) => n["@type"] === "ProfessionalService")!.areaServed;
    expect(area).toEqual([{ "@type": "Country", name: sites[locale].meta.country }, "Worldwide"]);
  });

  it.each(locales)("the llms.txt of %s is in its language and links the others", (locale) => {
    const site = sites[locale];
    const body = buildLlmsTxt(site);
    expect(body.startsWith(`# ${site.name} — ${site.role}\n`)).toBe(true);
    for (const f of site.faq) expect(body).toContain(f.q);
    for (const url of [`${base}/llms.txt`, `${base}/en/llms.txt`, `${base}/es/llms.txt`]) expect(body).toContain(url);
    expect(buildMetadata(site).other).toEqual({ "llms-txt": locale === "pt" ? `${base}/llms.txt` : `${base}/${locale}/llms.txt` });
  });
});

describe("images in each language", () => {
  const file = (url: string) => new URL(`../public${url}`, import.meta.url);

  /** Width and height from the JPEG header. */
  function jpegSize(b: Buffer): [number, number] {
    for (let i = 2; i < b.length; i += 2 + b.readUInt16BE(i + 2)) {
      const m = b[i + 1]!;
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    throw new Error("not a JPEG");
  }

  it.each(locales)("the share image of %s is 1200×630", (locale) => {
    expect(jpegSize(readFileSync(file(ogImagePath(sites[locale]))))).toEqual([1200, 630]);
  });

  it.each(locales)("the WhatsApp sample chat of %s is its own file", (locale) => {
    const p = sites[locale].work.find((w) => w.id === "whatsapp")!;
    const src = locale === "pt" ? "/work/telas/whatsapp-celular.webp" : `/work/telas/whatsapp-celular-${locale}.webp`;
    expect(p.media.src).toBe(src);
    expect(p.image).toBe(src);
    expect(existsSync(file(src))).toBe(true);
  });
});
