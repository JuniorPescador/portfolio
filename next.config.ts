import type { NextConfig } from "next";

/** Railway's own address, still reachable: it sends everyone to the custom domain. */
export const OLD_HOST = "portfolio-production-d345.up.railway.app";
export const SITE_HOST = "junior.pescadordesolucoes.com";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: OLD_HOST }],
        destination: `https://${SITE_HOST}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
