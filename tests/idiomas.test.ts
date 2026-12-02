import { describe, expect, it } from "vitest";
import { languages, locales } from "@/content/facts";
import { sites } from "@/content/site";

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

  it("says where Junior works from and for whom", () => {
    const worldwide = locale === "en" ? /companies worldwide/ : /empresas de todo el mundo/;
    const bio = sites[locale].about.filter((x) => typeof x === "string").join("");
    expect(bio).toMatch(worldwide);
    expect(sites[locale].seo.description).toMatch(worldwide);
  });

  it("fits the search result: title up to 60 characters, description up to 160", () => {
    expect(sites[locale].seo.title.length).toBeLessThanOrEqual(60);
    expect(sites[locale].seo.description.length).toBeLessThanOrEqual(160);
  });
});
