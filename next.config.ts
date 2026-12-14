import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.GITHUB_PAGES === "true" ? "export" : undefined,
  basePath: process.env.GITHUB_PAGES === "true" ? "/portfolio" : undefined,
  cacheComponents: process.env.GITHUB_PAGES !== "true",
  partialPrefetching: process.env.GITHUB_PAGES !== "true",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
