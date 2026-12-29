/*
 * Captures the phone screenshots shown on the landing ("Mulai di HP, lanjut di laptop" section) into
 * public/hp/{beranda,tulis,pratinjau}.webp. Real screens of AU Studio on a phone (Lite), not
 * mockups: a fresh browser on the live site, as a visitor who has not signed in, browsing
 * the read-only demo "Unit Sebelah". Nothing is written or signed in.
 *
 *   node scripts/lite-screens.mjs
 *   LITE_URL=http://localhost:3200 node scripts/lite-screens.mjs
 */
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium, devices } from "playwright-core";
import sharp from "sharp";

const LITE_URL = process.env.LITE_URL ?? "https://go.hubbit.city";
const OUT = fileURLToPath(new URL("../public/hp", import.meta.url));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const context = await browser.newContext({
  ...devices["iPhone 13"],
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  colorScheme: "light",
  locale: "id-ID",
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
  await page.goto(LITE_URL);
  await page.getByText("Unit Sebelah").first().waitFor();
  await sleep(1500); // the demo's cover photo
  await shot("beranda");

  await page.getByText("Unit Sebelah").first().click();
  await page.getByText("Martabak jam sebelas").click();
  await page.getByRole("radio", { name: "Tulis", exact: true }).click();
  await page.getByText("LINE: Rere menyuruh pesan martabak").waitFor();
  await shot("tulis");

  // A block's Pratinjau sheet: the WhatsApp group chat of "Senin, kickoff", opened from Tulis.
  await page.goBack();
  await page.getByText("Senin, kickoff").click();
  await page.getByRole("radio", { name: "Tulis", exact: true }).click();
  await page.getByText(/^Grup kerja: Bagas masuk/).click();
  await page.getByText("Pratinjau", { exact: true }).waitFor();
  await page.getByText("halo mas, selamat datang").first().waitFor();
  await sleep(4000);
  await shot("pratinjau");
} finally {
  await browser.close();
}
