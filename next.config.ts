import type { NextConfig } from "next";

// Static export: the landing page is plain HTML/CSS/JS in `out/`, so it can be
// served from Cloudflare (hubbit.city) without a Node server.
// cacheComponents and partialPrefetching are not supported with `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  // Two root layouts ((id) and (en)), so unmatched URLs get their own page: src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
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
