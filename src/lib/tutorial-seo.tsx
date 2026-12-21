import { isValidElement, type ReactNode } from "react";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { videos } from "@/content/tutorial/videos";

/*
 * What search engines read on the tutorial pages: the metadata (title, description, canonical,
 * Open Graph, X card) and the schema.org data (breadcrumb, article, how-to steps).
 */
export const BASE = "https://hubbit.city";
/** Date the tutorial text was written and last changed: bump it when a page's text changes. */
export const TUTORIAL_PUBLISHED = "2026-12-21";
export const TUTORIAL_UPDATED = "2026-12-21";

const HUBBIT = { "@type": "Organization", name: "Hubbit", url: BASE, logo: `${BASE}/logomark.png` };

/** The text inside JSX (bold labels, keyboard keys, line breaks), for the structured data. */
export function nodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return node.type === "br" ? " " : nodeText(node.props.children);
  return "";
}

export function tutorialMetadata({
  title,
  description,
  path,
  keywords,
  type = "article",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "article" | "website";
}): Metadata {
  return {
    title: `${title} · AU Studio`,
    description,
    keywords,
    alternates: { canonical: path },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      type,
      siteName: "AU Studio by Hubbit",
      locale: "id_ID",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
      ...(type === "article" && { publishedTime: TUTORIAL_PUBLISHED, modifiedTime: TUTORIAL_UPDATED, section: "Tutorial" }),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function breadcrumbLd(crumbs: [path: string, name: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([path, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + path })),
  };
}

export function articleLd({ title, description, path, keywords }: { title: string; description: string; path: string; keywords?: string[] }) {
  return {
    "@type": "TechArticle",
    headline: title,
    description,
    keywords: keywords?.join(", "),
    inLanguage: "id-ID",
    datePublished: TUTORIAL_PUBLISHED,
    dateModified: TUTORIAL_UPDATED,
    image: BASE + OG_IMAGE.url,
    author: HUBBIT,
    publisher: HUBBIT,
    mainEntityOfPage: BASE + path,
    about: { "@type": "SoftwareApplication", name: "AU Studio", applicationCategory: "DesignApplication", operatingSystem: "Web", url: "https://app.hubbit.city" },
  };
}

export function howToLd({ name, description, path, steps }: { name: string; description: string; path: string; steps: { id: string; title: string; text: ReactNode }[] }) {
  return {
    "@type": "HowTo",
    name,
    description,
    inLanguage: "id-ID",
    tool: { "@type": "HowToTool", name: "AU Studio (hubbit.city)" },
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: nodeText(step.text).replace(/\s+/g, " ").trim(),
      url: `${BASE}${path}#${step.id}`,
    })),
  };
}

/** A YouTube video embedded on the page, so it can show in Google's video results. */
export function videoLd(id: string, description: string) {
  const video = videos[id];
  if (!video) throw new Error(`Video ${id} is not in src/content/tutorial/videos.ts`);
  const m = Math.floor(video.seconds / 60);
  return {
    "@type": "VideoObject",
    name: video.title,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`],
    uploadDate: video.uploaded,
    duration: `PT${m ? `${m}M` : ""}${video.seconds % 60}S`,
    embedUrl: `https://www.youtube.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    inLanguage: "id-ID",
    publisher: HUBBIT,
  };
}

/** The page's schema.org graph as a script tag ("<" escaped so text can't close it). */
export function JsonLd({ graph }: { graph: object[] }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
  );
}

/*
 * Metadata of a page's copy under /en/tutorial. The text is still Indonesian, so the canonical stays
 * on the Indonesian page and only that one goes in the sitemap; the copy keeps the English site's
 * header, footer and language switch for readers who browse in English.
 */
export function englishCopy(meta: Metadata): Metadata {
  const path = String(meta.alternates?.canonical ?? "/tutorial");
  return { ...meta, alternates: { canonical: path }, openGraph: meta.openGraph && { ...meta.openGraph, url: `/en${path}` } };
}
