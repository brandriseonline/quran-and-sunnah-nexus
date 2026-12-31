import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/en/teachers/:slug", destination: "/en/teachers", permanent: true },
      { source: "/ur/teachers/:slug", destination: "/ur/teachers", permanent: true },
      { source: "/ar/teachers/:slug", destination: "/ar/teachers", permanent: true },
    ];
  },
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
