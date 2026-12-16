import type { NextConfig } from "next";

/**
 * Static export: the landing page is fully static, so it ships as plain
 * HTML/CSS with a few small client islands. Deployable to any CDN.
 */
/* Set SITE_FOLDER=name to serve the site from example.com/name/ (GitHub Pages). Empty means the domain root. */
const basePath = process.env.SITE_FOLDER ? `/${process.env.SITE_FOLDER}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
