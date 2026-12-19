import type { MetadataRoute } from "next";
import { routes, type Page } from "@/lib/i18n";

export const dynamic = "force-static";
const BASE = "https://hubbit.city";

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as Page[]).flatMap((page) => {
    const paths = routes[page];
    const id = BASE + paths.id;
    const en = BASE + paths.en;
    const legal = ["terms", "privacy", "refund"].includes(page);
    return [id, en].map((url) => ({
      url,
      changeFrequency: page === "home" ? "weekly" : legal ? "yearly" : "monthly",
      priority: page === "home" ? 1 : legal ? 0.2 : page === "glossary" ? 0.7 : 0.8,
      alternates: { languages: { id, en, "x-default": id } },
    }));
  });
}
