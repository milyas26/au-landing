import type { MetadataRoute } from "next";

// Static export: the sitemap is written to out/sitemap.xml at build time.
export const dynamic = "force-static";

const BASE = "https://hubbit.city";
const UPDATED = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, lastModified: UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/panduan`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/rekomendasi-aplikasi-bikin-au`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/au-adalah`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/syarat`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/privasi`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/refund`, lastModified: UPDATED, changeFrequency: "yearly", priority: 0.2 },
  ];
}
