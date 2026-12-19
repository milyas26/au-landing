// Run after the static export to check the HTML that readers and crawlers receive.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../out/" + file, import.meta.url), "utf8");
const base = "https://hubbit.city";
const pairs = [
  ["/", "/en"],
  ["/panduan", "/en/guide"],
  ["/au-adalah", "/en/what-is-an-au"],
  ["/rekomendasi-aplikasi-bikin-au", "/en/au-writing-apps"],
  ["/syarat", "/en/terms"],
  ["/privasi", "/en/privacy"],
  ["/refund", "/en/refund"],
];
const sitemap = read("sitemap.xml").split("<url>").slice(1);
assert.equal(sitemap.length, pairs.length * 2);
const clips = [];
assert.match(read("llms.txt"), /bahasa Indonesia dan Inggris/i);

for (const [id, en] of pairs) {
  for (const [path, lang, other] of [[id, "id", en], [en, "en", id]]) {
    const exported = read((path === "/" ? "index" : path.slice(1)) + ".html");
    // Check structured FAQ data as well as the visible copy.
    assert.doesNotMatch(exported, /menus (?:and buttons )?are in Indonesian|View plan details \(Indonesian\)|Indonesian interface\. All apps/i, path);
    const html = exported.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    if (path === "/en/guide") {
      for (const label of ["New workspace", "Create workspace", "Phone owner", "Add block", "Add message", "Whole chapter"]) {
        assert.ok(html.includes(`<b>${label}</b>`), path + " missing " + label);
      }
    }
    const normalized = html.replaceAll(`href="${base}"`, `href="${base}/"`);
    const entry = sitemap.find((item) => item.includes(`<loc>${base}${path}</loc>`));
    assert.ok(entry, path);
    assert.ok(html.includes(`<html lang="${lang}"`), path);
    assert.ok(normalized.includes(`rel="canonical" href="${base}${path}"`), path);
    assert.ok(!html.includes("localhost:"), path);
    for (const [code, target] of Object.entries({ id, en, "x-default": id })) {
      const alternate = `hreflang="${code}" href="${base}${target}"`;
      assert.ok(entry.includes(alternate) && normalized.toLowerCase().includes(alternate), path + " " + code);
    }
    const links = [...html.matchAll(/<a\b[^>]* href="([^"]*)"/g)].map((match) => match[1]);
    const studio = links.filter((href) => href.startsWith("https://app.hubbit.city")).map((href) => new URL(href.replaceAll("&amp;", "&")));
    assert.ok(studio.length, path + " missing studio link");
    for (const url of studio) assert.equal(url.searchParams.get("lang"), lang, path + " → " + url.href);
    if (id === "/") {
      assert.ok(studio.some((url) => url.searchParams.has("mulai")));
      assert.ok(studio.some((url) => url.pathname === "/harga"));
    }
    assert.ok(links.includes(other), path + " language switch");
    const local = pairs.map((pair) => pair[lang === "id" ? 0 : 1]);
    for (const target of local) assert.ok(links.includes(target), path + " missing " + target);
    for (const href of links) {
      if (href.startsWith("/")) assert.ok(local.includes(href) || href === other, path + " → " + href);
      if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), path + href);
    }
    if (id === "/panduan") {
      const videos = [...html.matchAll(/src="(\/panduan\/[^"]+\.mp4)"/g)].map((match) => match[1]);
      assert.equal(new Set(videos).size, 12);
      for (const file of videos) assert.ok(existsSync(new URL("../out" + file, import.meta.url)), file);
      clips.push(videos);
    }
  }
}
assert.deepEqual(clips[0], clips[1]);
console.log("Verified both languages for all seven pages and 12 guide clips.");
