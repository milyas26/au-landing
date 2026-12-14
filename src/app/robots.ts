import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/* Everything on the landing may be crawled; the studio (app.hubbit.city) has its own noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://hubbit.city/sitemap.xml",
  };
}
