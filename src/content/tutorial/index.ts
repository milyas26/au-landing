import { lessons } from "./dasar";
import { readyApps } from "./aplikasi";

export { lessons } from "./dasar";
export { appTutorials, appGroupsOrder, readyApps } from "./aplikasi";
export type * from "./types";

export const lessonPath = (slug: string) => `/tutorial/dasar/${slug}`;
export const appPath = (slug: string) => `/tutorial/aplikasi/${slug}`;

/** Every tutorial page, for the sitemap and the export check. Apps without material have no page yet. */
export function tutorialPaths() {
  return ["/tutorial", "/tutorial/dasar", "/tutorial/aplikasi", ...lessons.map((l) => lessonPath(l.slug)), ...readyApps.map((a) => appPath(a.slug))];
}

