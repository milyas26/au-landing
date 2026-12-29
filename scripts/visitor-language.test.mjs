import assert from "node:assert/strict";
import { test } from "node:test";
import { visitorLanguage } from "../src/lib/visitor-language.ts";

test("English only for visitors who neither read Indonesian nor are in Indonesia", () => {
  assert.equal(visitorLanguage(["id-ID", "en"], "Asia/Jakarta"), "id");
  assert.equal(visitorLanguage(["en-US"], "Asia/Makassar"), "id");
  assert.equal(visitorLanguage(["en-US", "id"], "Asia/Riyadh"), "id");
  assert.equal(visitorLanguage(["en-PH", "fil"], "Asia/Manila"), "en");
  assert.equal(visitorLanguage(["th-TH"], "Asia/Bangkok"), "en");
});
