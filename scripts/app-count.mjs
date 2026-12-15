/**
 * The rule for "how many apps" (decided 15 Dec 2026): one per entry of the app's
 * APP_REGISTRY (app/src/features/simulator/core/app-registry.tsx). Gojek/Grab and
 * Bumble/Tinder are one app each (two looks); the lock screen and notifications are
 * screens of the phone, not apps.
 */

/** The ids in APP_REGISTRY, read from the source file. */
export function registryIds(source) {
  const start = source.indexOf("export const APP_REGISTRY");
  if (start < 0) throw new Error("APP_REGISTRY not found");
  const body = source.slice(start, source.indexOf("\n};", start));
  return [...body.matchAll(/^ {2}"?([a-z0-9-]+)"?: \{/gm)].map((m) => m[1]);
}

/** The app ids the landing counts (catalog groups, not the phone's own screens). */
export const catalogIds = (catalog) => catalog.groups.flatMap((g) => g.apps.map((a) => a.id));

/** What differs between the two lists; both empty when the landing tells the truth. */
export function compareApps(registry, catalog) {
  const r = new Set(registry);
  const c = new Set(catalog);
  return {
    missing: [...r].filter((id) => !c.has(id)),
    extra: [...c].filter((id) => !r.has(id)),
    duplicates: catalog.filter((id, i) => catalog.indexOf(id) !== i),
  };
}
