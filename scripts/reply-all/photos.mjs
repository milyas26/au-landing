/* Cuts the story's photos from the full-size originals: node scripts/reply-all/photos.mjs <folder with the png files> */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const from = process.argv[2];
const demo = fileURLToPath(new URL("../../public/demo/", import.meta.url));
const story = fileURLToPath(new URL("./photos/", import.meta.url));
mkdirSync(story, { recursive: true });

for (const name of ["nora", "priya", "daniel", "grant"]) {
  // The face fills a small round avatar: cut in a little from the original.
  const face = { left: 92, top: 20, width: 840, height: 840 };
  await sharp(`${from}/${name}.png`).extract(face).resize(160).jpeg({ quality: 84, mozjpeg: true }).toFile(`${demo}${name}.jpg`);
  await sharp(`${from}/${name}.png`).extract(face).resize(480).jpeg({ quality: 84, mozjpeg: true }).toFile(`${story}${name}.jpg`);
}
for (const width of [264, 640, 900]) await sharp(`${from}/cover.png`).resize(width, Math.round((width * 2) / 3)).webp({ quality: 78 }).toFile(`${demo}office-${width}.webp`);
await sharp(`${from}/cover.png`).resize(1200).jpeg({ quality: 82, mozjpeg: true }).toFile(`${story}cover.jpg`);
await sharp(`${from}/wallpaper.png`).jpeg({ quality: 84, mozjpeg: true }).toFile(`${story}wallpaper.jpg`);
await sharp(`${from}/wallpaper.png`).resize(560).webp({ quality: 76 }).toFile(`${demo}towers.webp`);
