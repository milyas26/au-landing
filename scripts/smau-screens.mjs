/*
 * Captures the pictures on /en/smau-maker and /en/how-to-make-a-smau into public/smau: screens of the
 * sample story "Reply All" (scripts/reply-all), taken from the studio's own Preview (what a writer
 * downloads), one picture of the editor, and the share image. Needs the app's dev server:
 *
 *   STUDIO_URL=http://localhost:3000 node scripts/smau-screens.mjs
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { loadStory } from "./reply-all/story.mjs";

const STUDIO = process.env.STUDIO_URL ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../public/smau", import.meta.url));

/** Screens of the first scene to keep: position in its Preview (from 1) and file name. */
const PICKS = { 1: "lock-screen", 2: "whatsapp", 3: "email", 6: "tweet", 8: "imessage", 9: "time-skip" };

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

async function open(deviceScaleFactor = 1) {
  const context = await browser.newContext({ locale: "en-US", timezoneId: "America/New_York", viewport: { width: 1440, height: 900 }, deviceScaleFactor });
  await context.route(/analytics\.bikin\.site/, (route) => route.abort());
  const page = await context.newPage();
  await loadStory(page, `${STUDIO}/?lang=en`, { studio: true });
  return page;
}

async function captureScene() {
  const page = await open();
  await page.getByRole("button", { name: /^Preview/ }).first().click();
  await page.getByText("This scene only").click();
  for (const [position, name] of Object.entries(PICKS)) {
    const img = page.getByAltText(`Screenshot ${position}`, { exact: true });
    await img.waitFor({ state: "attached", timeout: 60_000 });
    const bytes = await img.evaluate(async (el) => [...new Uint8Array(await (await fetch(el.src)).arrayBuffer())]);
    const png = Buffer.from(bytes);
    await sharp(png).webp({ quality: 86 }).toFile(`${OUT}/${name}.webp`);
    await sharp(png).resize({ width: 400 }).webp({ quality: 86 }).toFile(`${OUT}/${name}-400.webp`);
    console.log(`saved ${name}`);
  }
  await page.context().close();
}

async function captureEditor() {
  const page = await open(2);
  await page.getByText("Collapse menu").click();
  await page.getByText("Daniel has the file").click();
  await page.waitForTimeout(2500);
  const png = await page.screenshot({ animations: "disabled", caret: "hide" });
  await sharp(png).resize({ width: 1600 }).webp({ quality: 86 }).toFile(`${OUT}/editor.webp`);
  await sharp(png).resize({ width: 800 }).webp({ quality: 86 }).toFile(`${OUT}/editor-800.webp`);
  console.log("saved editor");
}

/** 1200×630: four screens side by side on the site's cream, running off the bottom edge. */
async function shareImage() {
  const phones = await Promise.all(
    ["lock-screen", "whatsapp", "tweet", "imessage"].map(async (name, i) => {
      const width = 240;
      const height = 520;
      const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="30"/></svg>`);
      const frame = Buffer.from(`<svg width="${width}" height="${height}"><rect x="2.5" y="2.5" width="${width - 5}" height="${height - 5}" rx="28" fill="none" stroke="#1a1c2c" stroke-width="5"/></svg>`);
      const top = i % 2 ? 60 : 110;
      const input = await sharp(`${OUT}/${name}.webp`).resize(width, height).composite([{ input: mask, blend: "dest-in" }, { input: frame }]).png().toBuffer();
      return { input: await sharp(input).extract({ left: 0, top: 0, width, height: Math.min(height, 630 - top) }).toBuffer(), left: 84 + i * 264, top };
    }),
  );
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#fbf7ef" } }).composite(phones).jpeg({ quality: 88 }).toFile(`${OUT}/share.jpg`);
  console.log("saved share");
}

try {
  await Promise.all([captureScene(), captureEditor()]);
  await shareImage();
} finally {
  await browser.close();
}
