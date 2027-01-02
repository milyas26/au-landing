// Run after the static export to check the HTML that readers and crawlers receive.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (file) => readFileSync(new URL("../out/" + file, import.meta.url), "utf8");
const base = "https://hubbit.city";
// Every Indonesian tutorial page has a corresponding English page.
const tutorial = read("sitemap.xml").match(/<loc>https:\/\/hubbit\.city\/tutorial[^<]*<\/loc>/g).map((loc) => loc.slice("<loc>https://hubbit.city".length, -"</loc>".length));
const localizedTutorials = JSON.parse(readFileSync(new URL("../src/content/tutorial/routes.json", import.meta.url), "utf8"));
const englishTutorials = Object.values(localizedTutorials);
assert.deepEqual(new Set(Object.keys(localizedTutorials)), new Set(tutorial), "every tutorial has a localized route");
assert.equal(new Set(englishTutorials).size, tutorial.length, "English routes are unique");
const pairs = [
  ["/id", "/"],
  ["/syarat", "/en/terms"],
  ["/privasi", "/en/privacy"],
  ["/refund", "/en/refund"],
];
const sitemap = read("sitemap.xml").split("<url>").slice(1);
// English only (src/lib/smau.ts): no Indonesian counterpart, so no language alternates.
const englishOnly = ["/en/smau-maker", "/en/how-to-make-a-smau"];
assert.equal(sitemap.length, (pairs.length + tutorial.length) * 2 + englishOnly.length);
assert.ok(tutorial.includes("/tutorial") && tutorial.includes("/tutorial/dasar") && tutorial.includes("/tutorial/aplikasi"), "tutorial pages in sitemap");
// The old step guide (removed) answers with a permanent redirect to /tutorial (public/_redirects, applied by Cloudflare).
const redirects = read("_redirects");
assert.match(redirects, /^\/panduan \/tutorial 301$/m, "/panduan redirect");
assert.match(redirects, /^\/en\/guide \/en\/tutorial 301$/m, "/en/guide redirect");
// English is the default: /en moved to "/", the Indonesian home page to /id. Nothing may send "/" anywhere (loop).
for (const from of ["/en", "/en/"]) assert.ok(redirects.split("\n").includes(`${from} / 301`), from + " redirect");
assert.doesNotMatch(redirects, /^\/ /m, "/ is a page");
assert.ok(!existsSync(new URL("../out/en.html", import.meta.url)), "/en is only a redirect");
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
    for (const [code, target] of Object.entries({ id, en, "x-default": en })) {
      const alternate = `hreflang="${code}" href="${base}${target}"`;
      assert.ok(entry.includes(alternate) && normalized.toLowerCase().includes(alternate), path + " " + code);
    }
    const links = [...html.matchAll(/<a\b[^>]* href="([^"]*)"/g)].map((match) => match[1]);
    const studio = links.filter((href) => href.startsWith("https://app.hubbit.city")).map((href) => new URL(href.replaceAll("&amp;", "&")));
    assert.ok(studio.length, path + " missing studio link");
    for (const url of studio) assert.equal(url.searchParams.get("lang"), lang, path + " → " + url.href);
    if (id === "/id") {
      assert.ok(studio.some((url) => url.searchParams.has("mulai")));
      assert.ok(studio.some((url) => url.pathname === "/harga"));
    }
    assert.ok(links.includes(other), path + " language switch");
    const local = pairs.map((pair) => pair[lang === "id" ? 0 : 1]);
    for (const target of local) assert.ok(links.includes(target), path + " missing " + target);
    if (lang === "id") assert.ok(links.includes("/tutorial"), path + " missing /tutorial");
    for (const href of links) {
      const tutorialLink = lang === "id" ? tutorial.includes(href) : englishTutorials.includes(href) || englishOnly.includes(href);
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
    if (href.startsWith("/") && href !== localizedTutorials[path]) assert.ok(tutorial.includes(href) || pairs.some((pair) => pair[0] === href), path + " → " + href);
    if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), path + href);
  }
  for (const img of html.matchAll(/<img\b[^>]* src="(\/tutorial\/[^"]+)"/g)) assert.ok(existsSync(new URL("../out" + img[1], import.meta.url)), path + " " + img[1]);
}
// English tutorials: localized text, indexable metadata, canonical and links.
for (const path of tutorial) {
  const translatedPath = localizedTutorials[path];
  const exported = read(translatedPath.slice(1) + ".html");
  const html = exported.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const original = read(path.slice(1) + ".html");
  const oldEnglishPath = "/en" + path;
  if (oldEnglishPath !== translatedPath) {
    assert.ok(redirects.split("\n").includes(`${oldEnglishPath} ${translatedPath} 301`), oldEnglishPath + " permanent redirect");
    assert.ok(redirects.split("\n").includes(`${oldEnglishPath}/ ${translatedPath} 301`), oldEnglishPath + " trailing slash redirect");
    assert.ok(!existsSync(new URL("../out" + oldEnglishPath + ".html", import.meta.url)), oldEnglishPath + " old route is not exported");
  }
  const description = exported.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  assert.ok(description.length >= 100 && description.length <= 160, translatedPath + " description length " + description.length);
  for (const tag of ["h2", "h3", "dt", "dd"]) {
    const pattern = new RegExp(`<${tag}\\b`, "g");
    // The English tutorial hub has one more section: the SMAU guide, which exists in English only.
    const extra = path === "/tutorial" && tag === "h2" ? 1 : 0;
    assert.equal(html.match(pattern)?.length ?? 0, (original.match(pattern)?.length ?? 0) + extra, translatedPath + " " + tag + " count");
  }
  const title = html.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1];
  assert.ok(title && title !== original.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1], translatedPath + " translated heading");
  assert.ok(html.includes('aria-label="Tutorial contents"'), translatedPath + " English navigation");
  assert.match(html, /Now it’s your story’s turn\.|Now it&#x27;s your story/, translatedPath + " English CTA");
  for (const target of [path, translatedPath]) {
    const entry = sitemap.find(item => item.includes(`<loc>${base}${target}</loc>`));
    assert.ok(entry, target + " sitemap");
    for (const [lang, href] of [["id", path], ["en", translatedPath], ["x-default", translatedPath]]) {
      const alternate = `hreflang="${lang}" href="${base}${href}"`;
      assert.ok(entry.includes(alternate) && html.replaceAll("hrefLang", "hreflang").includes(alternate), target + " " + lang);
    }
  }
  for (const image of original.matchAll(/<img\b[^>]* src="(\/tutorial\/[^"]+)"/g)) {
    assert.ok(html.includes(`src="${image[1]}"`), translatedPath + " screenshot " + image[1]);
  }
  const graph = [...exported.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])["@graph"] ?? []);
  for (const node of graph.filter(n => ["TechArticle", "HowTo", "CollectionPage", "Course"].includes(n["@type"]))) {
    if (node.inLanguage) assert.equal(node.inLanguage, "en", translatedPath + " structured language");
  }
  assert.ok(html.includes('<html lang="en"'), "/en" + path);
  assert.ok(html.includes('<main id="isi" lang="en"'), translatedPath + " English content");
  assert.ok(html.includes(`rel="canonical" href="${base}${translatedPath}"`), translatedPath + " canonical");
  assert.doesNotMatch(html, /Indonesian for now|Daftar isi tutorial|Seri dasar · Materi/i, translatedPath + " old Indonesian copy");
  const links = [...html.matchAll(/<a\b[^>]* href="([^"]*)"/g)].map((match) => match[1]);
  const languageLink = (page, target) => [...page.matchAll(/<a\b[^>]*>/g)].some(([tag]) => tag.includes(`href="${target}"`) && tag.includes('hrefLang="id"'));
  assert.ok(languageLink(html, path), translatedPath + " language switch");
  assert.ok([...original.matchAll(/<a\b[^>]*>/g)].some(([tag]) => tag.includes(`href="${translatedPath}"`) && tag.includes('hrefLang="en"')), path + " language switch");
  for (const href of links) {
    if (href.startsWith("https://app.hubbit.city")) assert.equal(new URL(href.replaceAll("&amp;", "&")).searchParams.get("lang"), "en", "/en" + path + " → " + href);
    if (href.startsWith("/") && href !== path) assert.ok(englishTutorials.includes(href) || englishOnly.includes(href) || pairs.some((pair) => pair[1] === href), "/en" + path + " → " + href);
    if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), translatedPath + href);
  }
}

for (const path of englishOnly) {
  const exported = read(path.slice(1) + ".html");
  const html = exported.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const description = exported.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  assert.ok(description.length >= 100 && description.length <= 160, `${path} description is ${description.length} characters`);
  assert.equal(html.match(/<h1\b/g)?.length, 1, path + " h1");
  assert.ok(html.includes('<html lang="en"') && html.includes(`rel="canonical" href="${base}${path}"`), path + " language and canonical");
  assert.doesNotMatch(html, /<link rel="alternate" hrefLang/i, path + " has no other language");
  assert.ok(sitemap.some((item) => item.includes(`<loc>${base}${path}</loc>`)), path + " sitemap");
  for (const [, href] of html.matchAll(/<a\b[^>]* href="([^"]*)"/g)) {
    if (href.startsWith("https://app.hubbit.city")) assert.equal(new URL(href.replaceAll("&amp;", "&")).searchParams.get("lang"), "en", path + " → " + href);
    if (href.startsWith("/")) assert.ok([...englishTutorials, ...englishOnly, ...tutorial, ...pairs.flat()].includes(href), path + " → " + href);
    if (href.startsWith("#") && href.length > 1) assert.ok(html.includes(`id="${href.slice(1)}"`), path + href);
  }
  for (const [, src] of html.matchAll(/<img\b[^>]* src="(\/[^"]+)"/g)) assert.ok(existsSync(new URL("../out" + src, import.meta.url)), path + " " + src);
}

assert.ok(read("index.html").includes('href="/en/smau-maker"'), "/ links to the SMAU maker");
assert.ok(read("en/tutorial.html").includes('href="/en/how-to-make-a-smau"'), "/en/tutorial links to the SMAU guide");
for (const page of ["id.html", "tutorial.html"]) assert.ok(!read(page).includes("smau"), page + " has no English-only links");

for (const old of ["panduan.html", "en/guide.html"]) assert.ok(!existsSync(new URL("../out/" + old, import.meta.url)), old + " should be gone");
console.log(`Verified both languages for ${pairs.length} pages, ${tutorial.length} tutorial pages (and their English-site copies), and the redirects.`);
