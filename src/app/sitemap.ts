import type { MetadataRoute } from "next";
import { routes, type Page } from "@/lib/i18n";
import { tutorialPaths, tutorialHref } from "@/content/tutorial";
import { SMAU_PAGES, SMAU_UPDATED } from "@/lib/smau";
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
      priority: page === "home" ? 1 : legal ? 0.2 : 0.8,
      alternates: { languages: { id, en, "x-default": en } },
    }));
  });
  const tutorial = tutorialPaths().flatMap((path) => {
    const id = BASE + path;
    const en = BASE + tutorialHref(path, "en");
    return [id, en].map(url => ({
      url,
      lastModified: TUTORIAL_UPDATED,
      changeFrequency: "monthly" as const,
      priority: path === "/tutorial" || path === "/tutorial/dasar" ? 0.8 : 0.7,
      alternates: { languages: { id, en, "x-default": en } },
    }));
  });
  // English only, so no language alternates.
  const smau = SMAU_PAGES.map((path) => ({ url: BASE + path, lastModified: SMAU_UPDATED, changeFrequency: "monthly" as const, priority: 0.8 }));
  return [...bilingual, ...tutorial, ...smau];
}
