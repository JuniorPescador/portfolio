import { describe, expect, it } from "vitest";
import nextConfig, { OLD_HOST, SITE_HOST } from "../next.config";
import { siteUrl } from "@/lib/seo";

describe("custom domain", () => {
  it("uses the custom domain as the public address", () => {
    expect(siteUrl).toBe(`https://${SITE_HOST}`);
  });

  it("sends the old Railway address to the custom domain, keeping the path", async () => {
    const rules = await nextConfig.redirects!();
    expect(rules).toEqual([
      {
        source: "/:path*",
        has: [{ type: "host", value: OLD_HOST }],
        destination: `https://${SITE_HOST}/:path*`,
        permanent: true,
      },
    ]);
  });
});
