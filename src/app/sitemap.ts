import type { MetadataRoute } from "next";
import { routes, type Page } from "@/lib/i18n";
import { tutorialPaths } from "@/content/tutorial";
import { TUTORIAL_UPDATED } from "@/lib/tutorial-seo";

export const dynamic = "force-static";
const BASE = "https://hubbit.city";

export default function sitemap(): MetadataRoute.Sitemap {
  const bilingual: MetadataRoute.Sitemap = (Object.keys(routes) as Page[]).flatMap((page) => {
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
  // Indonesian only for now, so no language alternates.
  const tutorial = tutorialPaths().map((path) => ({
    url: BASE + path,
    lastModified: TUTORIAL_UPDATED,
    changeFrequency: "monthly" as const,
    priority: path === "/tutorial" || path === "/tutorial/dasar" ? 0.8 : 0.7,
  }));
  return [...bilingual, ...tutorial];
}
