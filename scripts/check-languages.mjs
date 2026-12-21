// Run after the static export to check the HTML that readers and crawlers receive.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../out/" + file, import.meta.url), "utf8");
const base = "https://hubbit.city";
// Indonesian-only tutorial pages: every page in the sitemap, linked from the Indonesian pages' menus.
const tutorial = read("sitemap.xml").match(/<loc>https:\/\/hubbit\.city\/tutorial[^<]*<\/loc>/g).map((loc) => loc.slice("<loc>https://hubbit.city".length, -"</loc>".length));
const pairs = [
  ["/", "/en"],
  ["/au-adalah", "/en/what-is-an-au"],
  ["/rekomendasi-aplikasi-bikin-au", "/en/au-writing-apps"],
  ["/syarat", "/en/terms"],
  ["/privasi", "/en/privacy"],
  ["/refund", "/en/refund"],
];
const sitemap = read("sitemap.xml").split("<url>").slice(1);
assert.equal(sitemap.length, pairs.length * 2 + tutorial.length);
assert.ok(tutorial.includes("/tutorial") && tutorial.includes("/tutorial/dasar") && tutorial.includes("/tutorial/aplikasi"), "tutorial pages in sitemap");
// The old step guide (removed) answers with a permanent redirect to /tutorial (public/_redirects, applied by Cloudflare).
const redirects = read("_redirects");
assert.match(redirects, /^\/panduan \/tutorial 301$/m, "/panduan redirect");
assert.match(redirects, /^\/en\/guide \/en\/tutorial 301$/m, "/en/guide redirect");
assert.match(read("llms.txt"), /bahasa Indonesia dan Inggris/i);

for (const [id, en] of pairs) {
  for (const [path, lang, other] of [[id, "id", en], [en, "en", id]]) {
    const exported = read((path === "/" ? "index" : path.slice(1)) + ".html");
    // Check structured FAQ data as well as the visible copy.
    assert.doesNotMatch(exported, /menus (?:and buttons )?are in Indonesian|View plan details \(Indonesian\)|Indonesian interface\. All apps/i, path);
    const html = exported.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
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
    if (lang === "id") assert.ok(links.includes("/tutorial"), path + " missing /tutorial");
    for (const href of links) {
      const tutorialLink = lang === "id" ? tutorial.includes(href) : href.startsWith("/en/") && tutorial.includes(href.slice(3));
      if (href.startsWith("/")) assert.ok(local.includes(href) || href === other || tutorialLink, path + " → " + href);
      if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), path + href);
    }
  }
}
// Tutorial pages: Indonesian, canonical, studio links in Indonesian, every internal link exported.
const exampleRecipes = JSON.parse(readFileSync(new URL("./tutorial/app-examples.json", import.meta.url), "utf8"));
const appPages = tutorial.filter(path => path.startsWith("/tutorial/aplikasi/"));
assert.equal(appPages.length, 29, "all 29 app tutorials are exported");
assert.equal(Object.keys(exampleRecipes).length, 23, "all remaining categories have screenshot recipes");
const appGrid = read("tutorial/aplikasi.html").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
for (const path of appPages) assert.ok(appGrid.includes(`href="${path}"`), path + " linked on app grid");
for (const path of tutorial) {
  const exported = read(path.slice(1) + ".html");
  // What Google reads: one title and h1, a description of a snippet's length, Open Graph, and valid schema.org data.
  const description = exported.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  assert.ok(description.length >= 100 && description.length <= 160, `${path} description is ${description.length} characters`);
  assert.equal(exported.match(/<h1\b/g)?.length, 1, path + " h1");
  assert.match(exported, /<meta property="og:title" content="[^"]+"/, path + " og:title");
  assert.doesNotMatch(exported, /<meta name="robots" content="noindex/, path + " indexable");
  const ld = [...exported.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.ok(ld.some((block) => block["@graph"]?.some((node) => node["@type"] === "BreadcrumbList")), path + " breadcrumb data");
  if (path.startsWith("/tutorial/dasar/") || appPages.includes(path)) {
    const types = ld.flatMap((block) => block["@graph"].map((node) => node["@type"]));
    assert.ok(types.includes("TechArticle") && types.includes("HowTo"), path + " article and how-to data");
  }
  const html = exported.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.ok(html.includes('<html lang="id"'), path);
  assert.ok(html.includes(`rel="canonical" href="${base}${path}"`), path + " canonical");
  assert.ok(!html.includes("localhost:"), path);
  assert.doesNotMatch(html, /segera hadir/i, path + " no pending label");
  if (appPages.includes(path)) {
    assert.match(exported, /<meta name="keywords" content="[^"]+"/, path + " keywords");
    assert.ok(ld.some(block => block["@graph"]?.some(node => node["@type"] === "FAQPage")), path + " FAQ schema");
    const slug = path.split("/").at(-1);
    for (const recipe of exampleRecipes[slug] ?? []) assert.ok(html.includes(`src="/tutorial/aplikasi/${recipe.shot}.webp"`), path + " missing screenshot " + recipe.shot);
  }
  const links = [...html.matchAll(/<a\b[^>]* href="([^"]*)"/g)].map((match) => match[1]);
  for (const href of links) {
    if (href.startsWith("https://app.hubbit.city")) assert.equal(new URL(href.replaceAll("&amp;", "&")).searchParams.get("lang"), "id", path + " → " + href);
    if (href.startsWith("/") && href !== "/en" && href !== "/en" + path) assert.ok(tutorial.includes(href) || pairs.some((pair) => pair[0] === href), path + " → " + href);
    if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), path + href);
  }
  for (const img of html.matchAll(/<img\b[^>]* src="(\/tutorial\/[^"]+)"/g)) assert.ok(existsSync(new URL("../out" + img[1], import.meta.url)), path + " " + img[1]);
}
// The English site's copy of every tutorial page: same Indonesian text, English chrome, canonical on the Indonesian page.
for (const path of tutorial) {
  const html = read("en" + path + ".html").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.ok(html.includes('<html lang="en"'), "/en" + path);
  assert.ok(html.includes('<main id="isi" lang="id"'), "/en" + path + " Indonesian text marked");
  assert.ok(html.includes(`rel="canonical" href="${base}${path}"`), "/en" + path + " canonical");
  assert.match(html, /Indonesian for now/, "/en" + path + " notice");
  const links = [...html.matchAll(/<a\b[^>]* href="([^"]*)"/g)].map((match) => match[1]);
  assert.ok(links.includes(path), "/en" + path + " language switch");
  for (const href of links) {
    if (href.startsWith("https://app.hubbit.city")) assert.equal(new URL(href.replaceAll("&amp;", "&")).searchParams.get("lang"), "en", "/en" + path + " → " + href);
    if (href.startsWith("/") && href !== path) assert.ok((href.startsWith("/en/") && tutorial.includes(href.slice(3))) || pairs.some((pair) => pair[1] === href), "/en" + path + " → " + href);
  }
}
assert.ok(!read("sitemap.xml").includes(base + "/en/tutorial"), "English copies stay out of the sitemap");
for (const old of ["panduan.html", "en/guide.html"]) assert.ok(!existsSync(new URL("../out/" + old, import.meta.url)), old + " should be gone");
console.log(`Verified both languages for ${pairs.length} pages, ${tutorial.length} tutorial pages (and their English-site copies), and the redirects.`);
