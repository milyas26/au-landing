import type { Metadata } from "next";

/*
 * Pages that exist in English only, for people who search for "SMAU" (social media AU), a word
 * Indonesian writers don't use. The language menu on them goes to the closest Indonesian page.
 */
export const SMAU_MAKER = "/en/smau-maker";
export const SMAU_GUIDE = "/en/how-to-make-a-smau";
export const SMAU_PAGES = [SMAU_MAKER, SMAU_GUIDE];
export const SMAU_PUBLISHED = "2026-12-29";
export const SMAU_UPDATED = "2027-01-02";

const SHARE = { url: "/smau/share.jpg", width: 1200, height: 630, alt: "Four phone screens from one story: a lock screen, a WhatsApp chat, a tweet and an iMessage chat" };

export function smauMetadata({ title, description, path, type }: { title: string; description: string; path: string; type: "website" | "article" }): Metadata {
  return {
    title: `${title} · AU Studio`,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: "AU Studio by Hubbit", locale: "en_US", title, description, url: path, images: [SHARE] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function smauCrumbs(name: string, path: string) {
  const items = [["AU Studio", "/"], [name, path]];
  return { "@type": "BreadcrumbList", itemListElement: items.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: `https://hubbit.city${p}` })) };
}
