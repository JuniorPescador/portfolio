import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { GET as llmsTxt } from "@/app/llms.txt/route";
import { sites } from "@/content/site";
import { buildJsonLd, siteUrl } from "@/lib/seo";

const site = sites.pt;

type Node = Record<string, unknown>;

const graph = () => buildJsonLd(site)["@graph"] as Node[];
const byType = (type: string) => graph().find((n) => n["@type"] === type) as Node;

describe("siteUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("drops the trailing slash from SITE_URL", async () => {
    vi.stubEnv("SITE_URL", "https://example.com/");
    vi.resetModules();
    const seo = await import("@/lib/seo");
    expect(seo.siteUrl).toBe("https://example.com");
  });
});

describe("JSON-LD", () => {
  it("describes the person, the service, the site, the projects and the FAQ", () => {
    expect(graph().map((n) => n["@type"])).toEqual(
      expect.arrayContaining(["Person", "ProfessionalService", "WebSite", "ItemList", "FAQPage"]),
    );
  });

  it("anchors every node id on the site URL", () => {
    for (const node of graph()) expect(node["@id"]).toMatch(new RegExp(`^${siteUrl}/#`));
  });

  it("offers every service from the content file", () => {
    const catalog = byType("ProfessionalService").hasOfferCatalog as { itemListElement: { itemOffered: { name: string } }[] };
    expect(catalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(site.services.map((s) => s.title));
  });

  it("lists every project in order, with absolute image URLs", () => {
    const items = byType("ItemList").itemListElement as { position: number; item: { name: string; image: string } }[];
    expect(items.map((i) => i.item.name)).toEqual(site.work.map((p) => p.title));
    expect(items.map((i) => i.position)).toEqual(site.work.map((_, i) => i + 1));
    for (const { item } of items) expect(item.image).toMatch(/^https:\/\//);
  });

  it("answers every FAQ question", () => {
    const questions = byType("FAQPage").mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    expect(questions).toHaveLength(site.faq.length);
    for (const q of questions) expect(q.acceptedAnswer.text).not.toBe("");
  });
});

describe("/llms.txt", () => {
  it("serves plain text with the site summary", async () => {
    const res = llmsTxt();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/plain; charset=utf-8");

    const body = await res.text();
    expect(body.startsWith(`# ${site.name} — ${site.role}\n`)).toBe(true);
    for (const s of site.services) expect(body).toContain(s.title);
    for (const p of site.work) expect(body).toContain(p.title);
    for (const f of site.faq) expect(body).toContain(f.q);
    expect(body).toContain(site.email);
    expect(body).toContain(siteUrl);
  });
});

describe("robots.txt", () => {
  it("points to the sitemap and lets search and AI crawlers in", () => {
    const r = robots();
    expect(r.sitemap).toBe(`${siteUrl}/sitemap.xml`);

    const rules = [r.rules].flat();
    expect(rules).toContainEqual({ userAgent: "*", allow: "/" });
    const ai = rules.find((rule) => Array.isArray(rule.userAgent));
    expect(ai?.userAgent).toEqual(expect.arrayContaining(["GPTBot", "ClaudeBot", "PerplexityBot"]));
    expect(rules.some((rule) => rule.disallow !== undefined)).toBe(false);
  });
});

describe("sitemap.xml", () => {
  it("lists the home page and /llms.txt with absolute URLs", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls[0]).toBe(siteUrl);
    expect(urls).toContain(`${siteUrl}/llms.txt`);
    for (const url of urls) expect(url.startsWith(siteUrl)).toBe(true);
  });
});
