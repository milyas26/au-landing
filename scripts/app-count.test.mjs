import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalogIds, compareApps, registryIds } from "./app-count.mjs";

const registrySource = `
export const APP_REGISTRY: Record<AppId, AppDefinition> = {
  whatsapp: { id: "whatsapp", label: "WhatsApp" },
  ride: { id: "ride", label: "Gojek" },
  dating: {
    id: "dating",
  },
};
`;

test("reads one id per registry entry", () => {
  assert.deepEqual(registryIds(registrySource), ["whatsapp", "ride", "dating"]);
});

test("the phone's own screens aren't counted", () => {
  const catalog = { groups: [{ apps: [{ id: "whatsapp" }, { id: "ride" }] }], systemScreens: [{ id: "lock" }] };
  assert.deepEqual(catalogIds(catalog), ["whatsapp", "ride"]);
});

test("reports apps missing, extra or listed twice", () => {
  assert.deepEqual(compareApps(["a", "b", "c"], ["a", "c", "c", "d"]), { missing: ["b"], extra: ["d"], duplicates: ["c"] });
  assert.deepEqual(compareApps(["a"], ["a"]), { missing: [], extra: [], duplicates: [] });
});

test("the real catalog matches the real registry", () => {
  const registry = registryIds(readFileSync(new URL("../../app/src/features/simulator/core/app-registry.tsx", import.meta.url), "utf8"));
  const catalog = JSON.parse(readFileSync(new URL("../src/lib/app-catalog.json", import.meta.url), "utf8"));
  assert.deepEqual(compareApps(registry, catalogIds(catalog)), { missing: [], extra: [], duplicates: [] });
});
