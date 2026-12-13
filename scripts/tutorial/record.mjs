/*
 * Records the clips on /panduan into public/panduan/.
 *
 *   npm run tutorial                  all clips (the app must run on localhost:3000)
 *   ONLY=12-preview npm run tutorial  save just one clip
 *   APP_URL=http://… npm run tutorial another address
 *
 * The clips are one continuous session, in the order a new writer works, so
 * each one starts where the last ended. Steps between clips aren't recorded.
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { openStudio, sleep } from "./recorder.mjs";

const APP_URL = process.env.APP_URL ?? "http://localhost:3000";
const ONLY = process.env.ONLY;
const OUT = fileURLToPath(new URL("../../public/panduan", import.meta.url));
const photo = (path) => fileURLToPath(new URL(`../../../app/public/demo/${path}.jpg`, import.meta.url));

const s = await openStudio(APP_URL);
const { page } = s;
// Every step still runs, since each clip needs the ones before it; only the named one is saved.
const clip = (name, run) => (!ONLY || name === ONLY ? s.clip(OUT, name, run) : run());
const button = (name, exact = true) => page.getByRole("button", { name, exact });
const nav = (name) => page.getByLabel("Bagian editor").getByRole("button", { name });
const option = (name) => page.getByRole("option", { name });
const dialog = page.getByRole("dialog");
/** Camera centre that leaves out the menu on the left. */
const EDITOR_AND_PHONE = { x: 768, y: 420 };
const phone = page.locator(".sim-root");
const message = (i) => page.getByLabel("Isi pesan").nth(i);

try {
  await button("Masuk").waitFor();
  await page.getByText("Unit Sebelah").first().waitFor();
  await sleep(1500);

  await clip("01-masuk", async () => {
    await s.click(button("Masuk"));
    const google = button("Lanjutkan dengan Google");
    await s.zoom(google, 1.7, { dy: -50, wait: false });
    await s.move(google);
    await sleep(900);
  });

  await s.signIn(APP_URL);
  await page.keyboard.press("Meta+0");
  await button("Workspace baru").waitFor();
  await sleep(1500);

  await clip("02-workspace", async () => {
    await s.click(button("Workspace baru"));
    await s.zoom(dialog, 1.6);
    await s.type("Martabak Nyasar");
    await s.click(page.getByLabel("Genre"));
    await s.type("Romcom · Office AU");
    await s.click(button("Buat workspace"));
    await s.zoom();
  });

  await clip("03-karakter", async () => {
    await s.click(nav("Karakter"));
    await s.click(button("Karakter baru"));
    await s.zoom(dialog, 1.7);
    await s.type("Kinanti Prameswari");
    await s.click(page.getByLabel("Username"));
    await s.type("kinanprameswari");
    await s.click(button("Buat karakter"));
    await s.zoom();
  });

  await clip("04-foto", async () => {
    const picker = page.getByRole("button", { name: /^Foto profil utama/ });
    await s.zoom(picker, 1.8, { dx: 180, dy: 110, wait: false });
    await s.click(picker);
    const chooser = page.waitForEvent("filechooser");
    await s.click(button("Unggah"));
    await (await chooser).setFiles(photo("avatars/avKinan"));
    await sleep(900);
    await page.keyboard.press("Escape");
    await sleep(500);
    await s.click(page.getByLabel("Nomor telepon (fiktif)"));
    await s.type("+62 812-0000-1207");
  });

  // The other character, off camera.
  await button("Tambah karakter").click();
  await page.keyboard.type("Bagas Mahendra");
  await button("Buat karakter").click();
  await upload(page.getByRole("button", { name: /^Foto profil utama Bagas/ }), photo("avatars/avBagas"));
  // Each phone gets its own wallpaper, so switching owners is easy to see.
  await page.getByRole("tab", { name: "Ponsel" }).click();
  await upload(page.getByRole("button", { name: /^Wallpaper layar kunci Bagas/ }), photo("wallpapers/wallBagasHome"));
  await page.getByRole("button", { name: /Kinanti Prameswari/ }).first().click();
  await upload(page.getByRole("button", { name: /^Wallpaper layar kunci Kinan/ }), photo("wallpapers/wallKinanHome"));
  await page.getByRole("tab", { name: "Profil" }).click();
  await sleep(1200);

  await clip("05-bab-scene", async () => {
    await s.click(nav("Cerita"));
    const chapter = page.getByLabel("Judul bab").first();
    await s.zoom(chapter, 1.6, { dx: 160, dy: 120 });
    await s.move(chapter);
    await page.mouse.click(...Object.values(await center(chapter)), { clickCount: 3 });
    await s.type("Bab 1 · Salah Alamat");
    if (!(await page.getByLabel("Judul scene").isVisible())) await s.click(page.locator("nav[aria-label='Struktur cerita'] li button").first());
    const scene = page.getByLabel("Judul scene");
    await s.move(scene, { x: 0.3 });
    await page.mouse.click(...Object.values(await center(scene, 0.3)), { clickCount: 3 });
    await s.type("Martabak jam sebelas");
    await s.click(button("Tambah scene"));
    await sleep(500);
  });

  // Back to the first scene.
  await page.getByText("Martabak jam sebelas").first().click();
  await sleep(600);

  await clip("06-pemilik-ponsel", async () => {
    const owner = page.locator("label", { hasText: "Pemilik ponsel" }).getByRole("combobox");
    await s.zoom(owner, 1.6, { dx: 60, dy: 60 });
    await s.click(owner);
    await s.click(page.getByRole("option", { name: "Bagas Mahendra", exact: true }));
    await s.zoom(null, 1, { wait: false });
    await s.move(page.getByLabel("Kontrol ponsel").getByTitle(/^Ponsel /));
    await sleep(700);
    await s.click(owner);
    await s.click(page.getByRole("option", { name: "Kinanti Prameswari", exact: true }));
    await sleep(500);
  });

  await clip("07-blok", async () => {
    const add = button("Tambah blok", false).first();
    await s.click(add);
    await sleep(500);
    await s.type("whats", 90);
    // The menu jumps to the other side of the button once the list is short.
    const item = page.getByRole("menuitem", { name: /^WhatsApp/ }).first();
    await s.zoom(item, 1.6, { dy: -40, wait: false });
    await s.click(item);
    await s.zoom(EDITOR_AND_PHONE, 1.25);
  });

  await clip("08-chat", async () => {
    const add = button("Tambah peserta");
    await s.zoom(add, 1.55, { dx: 90, dy: 150 });
    await s.click(add);
    await s.click(option("Bagas"));
    await sleep(300);
    const addMessage = button("Tambah pesan");
    await s.click(addMessage);
    await s.click(message(0));
    await s.type("Permisi, ini Kinan unit 1207?", 32);
    await page.keyboard.press("ControlOrMeta+Enter");
    await sleep(300);
    await s.zoom({ ...EDITOR_AND_PHONE, y: 480 }, 1.25, { wait: false });
    await s.click(message(1));
    await s.type("Iya. Ini siapa ya?", 32);
    await sleep(600);
  });

  // The rest of the conversation, off camera.
  for (const text of ["Bagas, 1208. Martabak kamu nyasar ke sini", "HAH 😭", "Masih anget kok. Mau aku anterin?"]) {
    await button("Tambah pesan").click();
    await message((await page.getByLabel("Isi pesan").count()) - 1).fill(text);
  }
  await sleep(600);

  await clip("09-narasi", async () => {
    const add = button("Tambah blok", false).last();
    await s.move(add);
    await page.keyboard.press("ControlOrMeta+k");
    await sleep(400);
    await s.type("narasi", 80);
    await s.zoom(page.getByRole("menuitem", { name: /^Narasi/ }), 1.6);
    await sleep(300);
    await page.keyboard.press("Enter");
    await sleep(400);
    await s.zoom(EDITOR_AND_PHONE, 1.25, { wait: false });
    const text = page.locator("[data-block-id] textarea").last();
    await s.click(text);
    await s.type("Dua ketukan. Wangi martabak sampai duluan.", 32);
    await sleep(500);
  });

  // Play from the scene start: nothing selected.
  await page.getByText("Martabak jam sebelas").first().click();
  await page.keyboard.press("Escape");
  await sleep(800);

  await clip("10-putar", async () => {
    const play = button("Putar otomatis dari blok terpilih");
    await s.zoom(play, 1.6, { dx: -60, dy: 180, wait: false });
    await s.click(page.getByRole("button", { name: /^Kecepatan putar otomatis/ }));
    await s.click(play);
    await s.move(phone, { x: 1.15, y: 0.5 });
    await sleep(6300);
  });
  if (await button("Jeda putar otomatis").isVisible()) await button("Jeda putar otomatis").click();
  await page.locator("[data-block-id]").first().locator("button[aria-expanded]").first().click();
  await sleep(1200);

  await clip("11-unduh", async () => {
    const size = page.getByRole("button", { name: /^Ukuran gambar/ });
    await s.zoom(size, 1.5, { dx: -60, dy: 200, wait: false });
    await s.click(size);
    await s.click(page.getByRole("menuitem", { name: /Feed Portrait/ }));
    await s.zoom(null, 1, { wait: false });
    await s.drag(page.getByRole("slider", { name: /^Area gambar/ }), -60);
    await s.click(button("Unduh layar sebagai PNG (konten saja)"));
    await page.getByText("Layar disimpan sebagai PNG").waitFor();
    await sleep(900);
  });

  await clip("12-preview", async () => {
    const preview = button("Preview");
    await s.zoom(preview, 1.6, { dx: 60, dy: 130, wait: false });
    await s.click(preview);
    await sleep(300);
    await s.click(page.getByRole("menuitem", { name: /^Satu bab/ }));
    await page.locator("figure img").first().waitFor();
    await s.zoom(page.locator("figure").first(), 1.3, { wait: false });
    await sleep(700);
    await page.mouse.move(1050, 450);
    for (let i = 0; i < 28; i++) {
      await page.mouse.wheel(0, 14);
      await sleep(30);
    }
    await s.zoom(null, 1, { wait: false });
    await s.click(button(/^Unduh semua gambar/));
    await sleep(600);
  });
} catch (error) {
  const path = join(tmpdir(), "tutorial-error.png");
  await page.screenshot({ path });
  console.error(`Stopped here: ${path}`);
  throw error;
} finally {
  await s.browser.close();
}

async function center(locator, x = 0.5) {
  const b = await locator.boundingBox();
  return { x: b.x + b.width * x, y: b.y + b.height / 2 };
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
