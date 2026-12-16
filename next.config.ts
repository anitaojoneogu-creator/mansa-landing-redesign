import type { NextConfig } from "next";

/**
 * Static export: the landing page is fully static, so it ships as plain
 * HTML/CSS with a few small client islands. Deployable to any CDN.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
