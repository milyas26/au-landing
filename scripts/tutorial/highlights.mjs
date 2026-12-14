/*
 * Records the clip for the landing's "see it work" section into public/sorotan/demo-blok.mp4:
 * one scene written from empty, block by block, with each block's content filled in
 * (narration, a WhatsApp chat with a photo, an Instagram post, a notification, a BCA receipt).
 *
 *   npm run highlights            (the app must run on localhost:3000)
 *   APP_URL=http://… npm run highlights
 *
 * The workspace, characters and photos are set up off camera first. The section menu is
 * collapsed and the scene list kept narrow, so the block editor gets the room.
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openStudio, sleep } from "./recorder.mjs";

const APP_URL = process.env.APP_URL ?? "http://localhost:3000";
const OUT = fileURLToPath(new URL("../../public/sorotan", import.meta.url));
const photo = (path) => fileURLToPath(new URL(`../../../app/public/demo/${path}.jpg`, import.meta.url));

const s = await openStudio(APP_URL);
const { page } = s;
const button = (name, exact = true) => page.getByRole("button", { name, exact });
const nav = (name) => page.getByLabel("Bagian editor").getByRole("button", { name });
const option = (name) => page.getByRole("option", { name, exact: true });
/** The block being written: the last one in the scene. */
const block = () => page.locator("[data-block-id]").last();
/** A field of the open block, by its label. */
const field = (label) => block().locator("label", { hasText: label }).locator("xpath=..").locator("input, textarea, button[role=combobox]").first();
const message = (i) => block().getByLabel("Isi pesan").nth(i);
/** Camera centre that keeps the block editor and the phone in view. */
const EDITOR_AND_PHONE = { x: 720, y: 430 };

try {
  // Off camera: the menu collapsed, a workspace, two characters with photos, and the scene's pictures.
  await button("Masuk").waitFor();
  await page.evaluate(() => {
    localStorage.setItem("au-studio:nav-expanded", "0");
    localStorage.setItem("au-studio:panel:outline", "180");
  });
  await s.signIn(APP_URL);
  await page.keyboard.press("Meta+0");
  await button("Workspace baru").click();
  await page.keyboard.type("Unit Sebelah");
  await button("Buat workspace").click();
  await nav("Karakter").click();
  await button("Karakter baru").click();
  await page.keyboard.type("Kinanti Prameswari");
  await button("Buat karakter").click();
  await upload(page.getByRole("button", { name: /^Foto profil utama Kinan/ }), photo("avatars/avKinan"));
  await button("Tambah karakter").click();
  await page.keyboard.type("Bagas Mahendra");
  await button("Buat karakter").click();
  await upload(page.getByRole("button", { name: /^Foto profil utama Bagas/ }), photo("avatars/avBagas"));
  await nav("Aset").click();
  const chooser = page.waitForEvent("filechooser");
  await button("Unggah").first().click();
  await (await chooser).setFiles(["imgMartabak", "imgMartabakStory"].map((f) => photo(`photos/${f}`)));
  await nav("Cerita").click();
  await page.getByText("Scene 1", { exact: true }).first().click();
  await page.getByLabel("Judul scene").fill("Martabak jam sebelas");
  await page.mouse.move(700, 300);
  // Let the upload notice go away.
  await sleep(5500);

  await s.clip(OUT, "demo-blok", async () => {
    // 1. Narration to open the scene.
    const first = button("Tambah blok", false).first();
    await s.zoom(first, 1.5, { dy: 40 });
    await click(first);
    await sleep(300);
    await s.type("narasi", 70);
    await click(page.getByRole("menuitem", { name: /Narasi/ }).first());
    await s.zoom(EDITOR_AND_PHONE, 1.2, { wait: false });
    await click(block().locator("textarea").last());
    await s.type("Jam sebelas malam. Martabak pesanan Kinan belum juga datang.", 28);
    await sleep(900);

    // 2. A WhatsApp chat, with a photo from the library.
    await addBlock("whats", /^WhatsApp/);
    await click(button("Tambah peserta"));
    await click(page.getByRole("option", { name: "Bagas" }));
    await click(button("Tambah pesan"));
    await click(message(0));
    await s.type("Permisi, ini Kinan unit 1207?", 28);
    await page.keyboard.press("ControlOrMeta+Enter");
    await sleep(250);
    await click(message(1));
    await s.type("Iya, siapa ya?", 28);
    await page.keyboard.press("ControlOrMeta+Enter");
    await sleep(300);
    await click(block().getByLabel("Jenis pesan").nth(2));
    await click(option("Foto"));
    await pickPhoto(block().getByRole("button", { name: "Pilih gambar" }).last(), "imgMartabak");
    await click(message(2));
    await s.type("Martabak kamu nyasar ke 1208 😅", 28);
    await sleep(1200);

    // 3. An Instagram post with a photo and a caption.
    await addBlock("insta", /^Post Instagram/);
    await pickPhoto(block().getByRole("button", { name: "Pilih gambar" }).first(), "imgMartabakStory");
    const caption = block().getByPlaceholder(/Tulis caption/);
    await click(caption);
    await s.type("diselamatkan tetangga 1208 🙏", 30);
    await sleep(1200);

    // 4. A notification from Bagas.
    await addBlock("notif", /^Notifikasi/);
    await click(field("Dari karakter"));
    await click(option("Bagas Mahendra"));
    await click(field("Isi"));
    await s.type("Btw ongkirnya tadi aku yang bayar ya 😌", 28);
    // The banner only peeks for a moment: the lock screen keeps it, text and all.
    await click(page.getByRole("button", { name: "Kunci layar" }));
    await s.zoom(page.locator(".sim-root"), 1.3, { wait: false });
    await sleep(2200);

    // 5. Kinan pays it back: a BCA transfer receipt.
    await addBlock("bukti", /Bukti pembayaran/);
    await click(field("Pengirim"));
    await click(option("Kinanti Prameswari"));
    await click(field("Penerima (karakter)"));
    await click(option("Bagas Mahendra"));
    const amount = field("Nominal");
    await click(amount);
    await page.keyboard.press("ControlOrMeta+a");
    await s.type("15000", 60);
    await click(field("Berita"));
    await s.type("ganti ongkir martabak", 28);
    await s.zoom(page.locator(".sim-root"), 1.35, { wait: false });
    await s.move(page.locator(".sim-root"), { x: 1.1, y: 0.5 });
    await sleep(2600);
  });
} catch (error) {
  const path = join(tmpdir(), "highlights-error.png");
  await page.screenshot({ path });
  console.error(`Stopped here: ${path}`);
  throw error;
} finally {
  await s.browser.close();
}

/** Close the open block, then add the next one from the menu by typing its name. */
async function addBlock(query, name) {
  const open = page.locator('[data-block-id] button[aria-expanded="true"]').first();
  if (await open.count()) {
    await show(open);
    await click(open);
  }
  const add = button("Tambah blok", false).last();
  await show(add);
  await s.zoom(add, 1.3, { dx: 160, dy: -60, wait: false });
  await click(add);
  await sleep(200);
  // The menu keeps its last search.
  await page.keyboard.press("ControlOrMeta+a");
  await s.type(query, 70);
  await click(page.getByRole("menuitem", { name }).first());
  await sleep(300);
  await show(block().locator("button[aria-expanded]").first(), "start");
  await s.zoom(EDITOR_AND_PHONE, 1.2, { wait: false });
}

/** Open a picture field and choose one of the workspace's photos. */
async function pickPhoto(picker, name) {
  await show(picker);
  await click(picker);
  await click(page.getByRole("img", { name, exact: true }).first());
  await sleep(200);
  if (await page.getByText("Pustaka aset").isVisible()) await page.keyboard.press("Escape");
  await sleep(400);
}

/** Click like a person, scrolling the element into view first. */
async function click(target, at) {
  if (target.boundingBox) await show(target);
  await s.click(target, at);
}

/** Scroll the scene smoothly until the element is in view. */
async function show(locator, block = "center") {
  await locator.waitFor();
  const moved = await locator.evaluate((el, block) => {
    const r = el.getBoundingClientRect();
    if (r.top > 110 && r.bottom < innerHeight - 40) return false;
    el.scrollIntoView({ behavior: "smooth", block });
    return true;
  }, block);
  if (moved) await sleep(650);
}

async function upload(picker, file) {
  await picker.click();
  const chooser = page.waitForEvent("filechooser");
  await button("Unggah").click();
  await (await chooser).setFiles(file);
  await sleep(500);
  await page.keyboard.press("Escape");
  await sleep(300);
}
