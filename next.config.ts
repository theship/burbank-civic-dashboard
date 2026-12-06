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
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // No page here may be framed: protects /login from clickjacking.
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
