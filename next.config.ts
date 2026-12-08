import type { NextConfig } from "next";

/**
 * Static site: `next build` writes plain files to `out/`, served by Cloudflare Pages.
 * No Next server runs, so no redirects, rewrites, headers or image optimization here
 * (cache headers live in `public/_headers`; images in `public/` are already sized).
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
