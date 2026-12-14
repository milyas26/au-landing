/*
 * Records the short clips for the landing's "see it work" section into public/sorotan/:
 * adding a new block, and inserting one between two blocks.
 *
 *   npm run highlights            (the app must run on localhost:3000)
 *   APP_URL=http://… npm run highlights
 *
 * A small story is set up off camera first, so both clips start from a scene that already has blocks.
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openStudio, sleep } from "./recorder.mjs";

const APP_URL = process.env.APP_URL ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../../public/sorotan", import.meta.url));

const s = await openStudio(APP_URL);
const { page } = s;
const button = (name, exact = true) => page.getByRole("button", { name, exact });
const nav = (name) => page.getByLabel("Bagian editor").getByRole("button", { name });
const message = (i) => page.getByLabel("Isi pesan").nth(i);
/** Camera centre that leaves out the menu on the left. */
const EDITOR_AND_PHONE = { x: 768, y: 420 };

try {
  // Off camera: a workspace, one more character, and a scene with a chat and a narration.
  await button("Masuk").waitFor();
  await s.signIn(APP_URL);
  await page.keyboard.press("Meta+0");
  await button("Workspace baru").click();
  await page.keyboard.type("Unit Sebelah");
  await button("Buat workspace").click();
  await nav("Karakter").click();
  await button("Karakter baru").click();
  await page.keyboard.type("Kinanti Prameswari");
  await button("Buat karakter").click();
  await button("Tambah karakter").click();
  await page.keyboard.type("Bagas Mahendra");
  await button("Buat karakter").click();
  await nav("Cerita").click();
  await page.getByText("Scene 1", { exact: true }).first().click();
  await page.getByLabel("Judul scene").fill("Martabak jam sebelas");
  await sleep(600);

  await button("Tambah blok", false).first().click();
  await page.keyboard.type("whats");
  await page.getByRole("menuitem", { name: /^WhatsApp/ }).first().click();
  await button("Tambah peserta").click();
  await page.getByRole("option", { name: "Bagas" }).click();
  for (const [i, text] of ["Permisi, ini Kinan unit 1207?", "Iya. Martabak kamu nyasar ke sini 😅"].entries()) {
    await button("Tambah pesan").click();
    await message(i).fill(text);
  }
  await page.keyboard.press("ControlOrMeta+k");
  await page.keyboard.type("narasi");
  await page.keyboard.press("Enter");
  await page.locator("[data-block-id] textarea").last().fill("Dua ketukan. Pintu 1208 terbuka.");
  await collapse();
  await clearMenuSearch();
  await sleep(1200);

  await s.clip(OUT, "tambah-blok", async () => {
    const add = button("Tambah blok", false).last();
    await s.zoom(add, 1.5, { dx: 120, dy: -120 });
    await s.click(add);
    await sleep(400);
    await s.type("insta", 90);
    const item = page.getByRole("menuitem", { name: /^Post Instagram/ }).first();
    await s.zoom(item, 1.6, { dy: -40, wait: false });
    await s.click(item);
    await s.zoom(EDITOR_AND_PHONE, 1.2);
    await sleep(1400);
  });

  // Close the new block so the list shows its rows again.
  await collapse();
  await clearMenuSearch();
  await sleep(800);

  await s.clip(OUT, "sisip-blok", async () => {
    // The "+" between two blocks shows while the pointer is over the upper one.
    const first = page.locator("[data-block-id]").first();
    await s.zoom(first, 1.6, { dy: 40 });
    await s.move(first, { x: 0.5, y: 0.9 });
    await sleep(300);
    const insert = page.getByLabel("Sisipkan blok di sini").first();
    await s.click(insert);
    await sleep(400);
    await s.type("notif", 90);
    const item = page.getByRole("menuitem", { name: /^Notifikasi/ }).first();
    await s.zoom(item, 1.5, { dy: -40, wait: false });
    await s.click(item);
    // Its text, so the new notification shows up on the phone.
    const body = page.locator("[data-block-id] textarea").first();
    await s.zoom(EDITOR_AND_PHONE, 1.2, { wait: false });
    await s.click(body);
    await s.type("Martabaknya masih anget, Kak 🙏", 40);
    await sleep(1400);
  });
} catch (error) {
  const path = join(tmpdir(), "highlights-error.png");
  await page.screenshot({ path });
  console.error(`Stopped here: ${path}`);
  throw error;
} finally {
  await s.browser.close();
}

/** Close the open block (its header toggles it), so the scene shows one row per block. */
async function collapse() {
  const open = page.locator('[data-block-id] button[aria-expanded="true"]');
  if (await open.count()) await open.first().click();
}

/** The block menu keeps its last search; empty it off camera so a clip starts with a clean field. */
async function clearMenuSearch() {
  await page.keyboard.press("ControlOrMeta+k");
  await sleep(200);
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Escape");
  await sleep(300);
}
