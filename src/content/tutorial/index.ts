import { lessons } from "./dasar";
import { readyApps, appGroupsOrder } from "./aplikasi";
import { lessons as englishLessons } from "./dasar.en";
import { readyApps as englishApps, appGroupsOrder as englishGroups } from "./aplikasi.en";
import type { Lang } from "@/lib/i18n";
import routes from "./routes.json";

export { lessons } from "./dasar";
export { appTutorials, appGroupsOrder, readyApps } from "./aplikasi";
export type * from "./types";

export const tutorialLessons = (lang: Lang) => lang === "en" ? englishLessons : lessons;
export const tutorialApps = (lang: Lang) => lang === "en" ? englishApps : readyApps;
export const tutorialGroups = (lang: Lang) => lang === "en" ? englishGroups : appGroupsOrder;

export const lessonPath = (slug: string) => `/tutorial/dasar/${slug}`;
export const appPath = (slug: string) => `/tutorial/aplikasi/${slug}`;

const englishPaths: Record<string, string> = routes;

/** Content slugs are stable Indonesian identifiers; the English URL is mapped separately. */
export function tutorialHref(path: string, lang: Lang) {
  if (lang === "id") return path;
  const translated = englishPaths[path];
  if (!translated) throw new Error(`Missing English tutorial path for ${path}`);
  return translated;
}

export function englishTutorialParams(series: "basics" | "apps") {
  const prefix = `/en/tutorial/${series}/`;
  return Object.values(englishPaths).filter(path => path.startsWith(prefix)).map(path => ({ slug: path.slice(prefix.length) }));
}

export function tutorialSourceSlug(series: "basics" | "apps", slug: string) {
  const source = Object.entries(englishPaths).find(([, target]) => target === `/en/tutorial/${series}/${slug}`);
  return source?.[0].split("/").at(-1);
}

/** Every tutorial page, for the sitemap and the export check. */
export function tutorialPaths() {
  return ["/tutorial", "/tutorial/dasar", "/tutorial/aplikasi", ...lessons.map((l) => lessonPath(l.slug)), ...readyApps.map((a) => appPath(a.slug))];
}

