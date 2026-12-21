import { lessons } from "./dasar";
import { readyApps } from "./aplikasi";

export { lessons } from "./dasar";
export { appTutorials, appGroupsOrder, readyApps } from "./aplikasi";
export type * from "./types";

export const lessonPath = (slug: string) => `/tutorial/dasar/${slug}`;
export const appPath = (slug: string) => `/tutorial/aplikasi/${slug}`;

/** A tutorial path on the reader's side of the site: the English site has the same pages under /en. */
export const tutorialHref = (path: string, lang: "id" | "en") => (lang === "en" ? `/en${path}` : path);

/** Every tutorial page, for the sitemap and the export check. */
export function tutorialPaths() {
  return ["/tutorial", "/tutorial/dasar", "/tutorial/aplikasi", ...lessons.map((l) => lessonPath(l.slug)), ...readyApps.map((a) => appPath(a.slug))];
}

