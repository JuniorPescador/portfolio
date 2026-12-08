import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import { siteUrl } from "@/lib/seo";

describe("custom domain", () => {
  it("uses the custom domain as the public address", () => {
    expect(siteUrl).toBe("https://junior.pescadordesolucoes.com");
  });
});

describe("static site on Cloudflare Pages", () => {
  it("builds as plain files, with no Next server behind it", () => {
    expect(nextConfig.output).toBe("export");
  });

  it("serves the images as they are, since there is no image server", () => {
    expect(nextConfig.images?.unoptimized).toBe(true);
  });

  it("has no server-only rules left (the Railway redirect is gone with Railway)", () => {
    expect(nextConfig.redirects).toBeUndefined();
    expect(nextConfig.rewrites).toBeUndefined();
    expect(nextConfig.headers).toBeUndefined();
  });

  it.each([
    ["robots.txt", () => import("@/app/robots")],
    ["sitemap.xml", () => import("@/app/sitemap")],
    ["manifest.webmanifest", () => import("@/app/manifest")],
    ["llms.txt", () => import("@/app/llms.txt/route")],
    ["en/llms.txt", () => import("@/app/(en)/en/llms.txt/route")],
    ["es/llms.txt", () => import("@/app/(es)/es/llms.txt/route")],
  ])("writes %s as a file at build time", async (_, load) => {
    const route = (await load()) as { dynamic?: string };
    expect(route.dynamic).toBe("force-static");
  });

  it("tells Pages to cache the hashed build files for good", () => {
    const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
    expect(headers).toMatch(/^\/_next\/static\/\*\n\s+Cache-Control: public, max-age=31536000, immutable$/m);
  });
});
