import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The research markdown lives outside src/; make sure it ships with the
  // serverless bundle for the pages that read it from disk.
  outputFileTracingIncludes: {
    "/history": ["./research/**"],
    "/research": ["./research/**"],
    "/research/[slug]": ["./research/**"],
  },
};

export default nextConfig;
