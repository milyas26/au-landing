/*
 * Captures the pictures on /en/smau-maker and /en/how-to-make-a-smau into public/smau: screens of the
 * English sample story "Unit Sebelah", taken from the studio's own Preview (what a writer downloads),
 * one picture of the editor, and the share image. A fresh browser on the live site, not signed in.
 *
 *   node scripts/smau-screens.mjs
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const STUDIO = process.env.STUDIO_URL ?? "https://app.hubbit.city";
const OUT = fileURLToPath(new URL("../public/smau", import.meta.url));

/** Scene → screens to keep: their position in the scene's Preview (from 1) and the file name. */
const SCENES = {
  "Eleven o’clock Martabak": { 2: "lock-screen", 7: "driver-chat", 13: "imessage" },
  "Emergency Profile": { 1: "time-skip", 10: "tweet" },
  "The Unit Next Door": { 7: "instagram-dm" },
};

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

async function open(scene, deviceScaleFactor = 1) {
  const context = await browser.newContext({ locale: "en-US", timezoneId: "America/New_York", viewport: { width: 1440, height: 900 }, deviceScaleFactor });
  await context.route(/analytics\.bikin\.site/, (route) => route.abort());
  const page = await context.newPage();
  await page.goto(`${STUDIO}/?lang=en`);
  await page.getByText("Choose a scene", { exact: true }).waitFor();
  await page.getByText(scene, { exact: true }).first().click();
  return page;
}

async function captureScene([scene, picks]) {
  const page = await open(scene);
  await page.getByRole("button", { name: /^Preview/ }).first().click();
  await page.getByText("This scene only").click();
  for (const [position, name] of Object.entries(picks)) {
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
  const page = await open("Eleven o’clock Martabak", 2);
  await page.getByText("Collapse menu").click();
  await page.getByText("LINE: Rere says order the martabak").click();
  await page.waitForTimeout(2500);
  const png = await page.screenshot({ animations: "disabled", caret: "hide" });
  await sharp(png).resize({ width: 1600 }).webp({ quality: 86 }).toFile(`${OUT}/editor.webp`);
  await sharp(png).resize({ width: 800 }).webp({ quality: 86 }).toFile(`${OUT}/editor-800.webp`);
  console.log("saved editor");
}

/** 1200×630: four screens side by side on the site's cream, running off the bottom edge. */
async function shareImage() {
  const phones = await Promise.all(
    ["lock-screen", "imessage", "tweet", "instagram-dm"].map(async (name, i) => {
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
  await Promise.all([...Object.entries(SCENES).map(captureScene), captureEditor()]);
  await shareImage();
} finally {
  await browser.close();
}
