import type { NextConfig } from "next";

// Static export: the landing page is plain HTML/CSS/JS in `out/`, so it can be
// served from Cloudflare (hubbit.city) without a Node server.
// cacheComponents and partialPrefetching are not supported with `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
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
