import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import catalog from "./app-catalog.json";

/**
 * The simulator's apps, grouped for the landing page. One source for every number the
 * site shows: the list is checked against the app's registry before each build
 * (scripts/check-app-count.mjs), so the landing can't claim more or fewer apps than exist.
 */
export type App = { id: AppIconId; name: string };

export const appGroups = catalog.groups as { title: string; apps: App[] }[];
/** The phone's own screens (lock screen, notifications): shown, but not counted as apps. */
export const systemScreens = catalog.systemScreens as App[];
export const allApps: App[] = appGroups.flatMap((g) => g.apps);
/** How many apps the simulator has: the number used everywhere on the site. */
export const APP_COUNT = allApps.length;
