import type { NextConfig } from "next";

// GitHub Pages serves a project site under /<repository> until a custom domain is set. The deploy workflow passes the right
// prefix in PAGES_BASE_PATH (empty on a custom domain and in development).
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  // One `index.html` per folder, which is how GitHub Pages resolves URLs.
  trailingSlash: true,
  basePath,
};

export default nextConfig;
