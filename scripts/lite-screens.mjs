/*
 * Captures the phone screenshots shown on the landing ("Start on your phone" section) into
 * public/hp/{beranda,tulis,pratinjau}.webp. Real screens of AU Studio on a phone (Lite) in English,
 * not mockups, with the sample story "Reply All" (scripts/reply-all) as the only workspace.
 * Needs Lite's dev server; nothing is signed in or sent.
 *
 *   LITE_URL=http://localhost:3200 node scripts/lite-screens.mjs
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium, devices } from "playwright-core";
import sharp from "sharp";
import { loadStory } from "./reply-all/story.mjs";

const LITE_URL = process.env.LITE_URL ?? "http://localhost:3200";
const OUT = fileURLToPath(new URL("../public/hp", import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  ...devices["iPhone 13"],
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  colorScheme: "light",
  locale: "en-US",
});
const page = await context.newPage();

async function shot(name) {
  await sleep(800);
  const png = await page.screenshot({ animations: "disabled", caret: "hide" });
  await sharp(png).resize({ width: 780 }).webp({ quality: 86 }).toFile(`${OUT}/${name}.webp`);
  // Smaller copies for the srcset in src/components/home-page.tsx.
  for (const width of [360, 540]) await sharp(png).resize({ width }).webp({ quality: 86 }).toFile(`${OUT}/${name}-${width}.webp`);
  console.log(`saved ${name}.webp`);
}

try {
  await loadStory(page, `${LITE_URL}/?lang=en`);
  await shot("beranda");

  await page.getByText("Reply All", { exact: true }).first().click();
  await page.getByText("Everyone Got It", { exact: true }).first().click();
  await page.getByText("Daniel has the file").waitFor();
  await shot("tulis");

  await page.getByText("Daniel has the file").click();
  await page.getByRole("button", { name: "Preview" }).first().click();
  await page.getByText("He did it to me first.").last().waitFor();
  await sleep(4000);
  await shot("pratinjau");
} finally {
  await browser.close();
}
