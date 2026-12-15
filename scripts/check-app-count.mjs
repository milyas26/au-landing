/**
 * Before a build: the landing's app catalog must list exactly the apps the app has,
 * so the numbers on the site match (P0 doc, P0-06). Fails the build when they differ.
 * Skipped with a note when the app's source isn't next to the landing (it is in this
 * project's folder; landing and app deploy separately).
 */
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { catalogIds, compareApps, registryIds } from "./app-count.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const registryFile = here("../../app/src/features/simulator/core/app-registry.tsx");
const catalog = JSON.parse(readFileSync(here("../src/lib/app-catalog.json"), "utf8"));

if (!existsSync(registryFile)) {
  console.warn("check-app-count: app/ not found next to landing/, catalog not checked.");
  process.exit(0);
}
const registry = registryIds(readFileSync(registryFile, "utf8"));
const { missing, extra, duplicates } = compareApps(registry, catalogIds(catalog));
if (missing.length || extra.length || duplicates.length) {
  console.error("check-app-count: the landing catalog (src/lib/app-catalog.json) doesn't match the app registry.");
  if (missing.length) console.error(`  in the app, not on the landing: ${missing.join(", ")}`);
  if (extra.length) console.error(`  on the landing, not in the app: ${extra.join(", ")}`);
  if (duplicates.length) console.error(`  listed twice: ${duplicates.join(", ")}`);
  process.exit(1);
}
console.log(`check-app-count: ${registry.length} apps, landing and app agree.`);
