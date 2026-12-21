/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS, like the recording setup it reuses (youtube/production/*.cjs) */
/*
 * Screenshots for the tutorial's basic series (/tutorial/dasar), taken from the running app with the
 * YouTube recording setup (youtube/production): studio at 1600×900 with the left menu collapsed, Lite in a
 * 393×852 phone, a dummy account (never a real one), and the story "Unit Sebelah" seeded per lesson.
 *
 * Each shot is cropped to the part the step talks about, saved as public/tutorial/dasar/<lesson>/<device>-<n>.webp
 * (basic series) or public/tutorial/aplikasi/<app>/laptop-<n>.webp (app series)
 * (2× the css size), and its css size is written to src/content/tutorial/shots.json so the page shows it at a
 * readable width. Steps reference shots by name in src/content/tutorial/dasar.tsx.
 *
 * Usage (studio and Lite dev servers running):
 *   node scripts/tutorial/screenshots.cjs [lesson ...]     e.g. `kenalan karakter whatsapp`; no argument = all
 *   DEVICE=hp node scripts/tutorial/screenshots.cjs          only the HP (Lite) shots; DEVICE=laptop for the studio
 *   STUDIO=http://localhost:3001 LITE=http://localhost:3200 node scripts/tutorial/screenshots.cjs
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const sharp = require("sharp");

const PROD = path.resolve(__dirname, "../../../youtube/production");
const { open, sleep } = require(path.join(PROD, "setup.cjs"));
const { openHp } = require(path.join(PROD, "setup-hp.cjs"));
const { seed, clock, SCENES, CHATS, NARRATION } = require(path.join(PROD, "seed.cjs"));
const L = require(path.join(PROD, "dummy-login.cjs"));

const STUDIO = (process.env.STUDIO ?? "http://localhost:3001").replace(/\/$/, "");
const LITE = (process.env.LITE ?? "http://localhost:3200").replace(/\/$/, "");
const OUT = path.resolve(__dirname, "../../public/tutorial");
const MANIFEST = path.resolve(__dirname, "../../src/content/tutorial/shots.json");
const AVATARS = path.resolve(__dirname, "../../../app/public/demo/avatars");
const DUMP = process.env.DUMP; // a folder: also save every full screen there, for finding crop areas

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
const profile = (name) => path.join(os.tmpdir(), `au-tutorial-shots-${name}`);

/** The smallest rectangle around the given elements (or rectangles), grown by pad, kept on screen. */
async function around(p, targets, pad = 24) {
  const boxes = [];
  for (const t of [].concat(targets)) boxes.push("x" in t ? t : await t.boundingBox());
  const vp = p.viewportSize();
  const x = Math.max(0, Math.min(...boxes.map((b) => b.x)) - pad);
  const y = Math.max(0, Math.min(...boxes.map((b) => b.y)) - pad);
  const r = Math.min(vp.width, Math.max(...boxes.map((b) => b.x + b.width)) + pad);
  const b = Math.min(vp.height, Math.max(...boxes.map((b) => b.y + b.height)) + pad);
  return { x: Math.round(x), y: Math.round(y), width: Math.round(r - x), height: Math.round(b - y) };
}

/** Saves one shot: the clip (css px) at 2× as webp, and its css size in the manifest. */
async function shot(p, name, clip, series = "dasar") {
  if (DUMP) await p.screenshot({ path: path.join(DUMP, `${series}_${name}`.replace(/\//g, "_") + ".full.png"), scale: "css" });
  const area = clip ?? { x: 0, y: 0, ...p.viewportSize() };
  const png = await p.screenshot({ clip: area, scale: "device" });
  const file = path.join(OUT, series, name + ".webp");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await sharp(png).resize({ width: Math.round(area.width * 2) }).webp({ quality: 86 }).toFile(file);
  manifest[`${series}/${name}`] = { w: area.width, h: area.height };
  saveManifest(); // after every shot, so a run that stops halfway keeps what it took
  console.log("  ✓", name, `${area.width}×${area.height}`);
}

function saveManifest() {
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
}

/* ---------- studio helpers ---------- */

async function studio(name, { signedIn = true, demo = false, collapse = true, story } = {}) {
  const { ctx, p } = await open(profile(name), { url: STUDIO + "/", inject: demo, collapse: false });
  await sleep(1200);
  await clock(p, "2026-12-17T22:42:00");
  if (signedIn) {
    await L.signIn(p, { welcome: false });
    await sleep(500);
  }
  if (collapse) {
    await p.getByText("Ciutkan menu").click();
    await sleep(400);
  }
  if (story !== undefined) {
    await seed(p, { edit: story });
    await sleep(2000);
  }
  return { ctx, p };
}
// Signed in, the header shows the plan badge ("Prelaunch · semua gratis"): tutorials never show plans or limits,
// so full-width shots start below it. EDITOR also leaves out the collapsed menu.
const BELOW_HEADER = { x: 0, y: 48, width: 1600, height: 852 };
const EDITOR = { x: 300, y: 48, width: 1300, height: 852 };
const OUTLINE = { x: 56, y: 48, width: 252, height: 220 };
/** Opens or closes the nth block of the scene (a scene opens with its first block already open). */
async function block(p, n, open = true) {
  const head = p.locator("[data-block-id]").nth(n).locator("button[aria-expanded]").first();
  if ((await head.getAttribute("aria-expanded")) !== String(open)) await head.click();
  await sleep(900);
}
const button = (p, name, o) => p.getByRole("button", { name, ...o });
/** A left-menu item: an icon with aria-label when the menu is collapsed, a labelled button when it is wide. */
const menu = (p, label) =>
  p.locator(`nav button[aria-label="${label}"], aside button[aria-label="${label}"], nav button:has-text("${label}"), aside button:has-text("${label}")`).first();

/* ---------- lessons, laptop ---------- */

const lessons = {
  async kenalan() {
    const { ctx, p } = await studio("kenalan", { signedIn: false, collapse: false });
    await p.goto(STUDIO + "/?mulai", { waitUntil: "networkidle" });
    await sleep(1500);
    await shot(p, "kenalan/laptop-1", await around(p, p.getByRole("dialog"), 28));
    await button(p, "Batal", { exact: true }).click();
    await sleep(600);

    await p.getByText("Masuk", { exact: true }).first().click();
    await sleep(1500);
    await shot(p, "kenalan/laptop-2", await around(p, [p.getByRole("button", { name: /Lanjutkan dengan Google/ }), p.getByText("by Hubbit").last()], 56));
    await p.getByText("Kembali ke studio").click();
    await sleep(1200);
    await p.getByText("Unit Sebelah", { exact: true }).first().click();
    await sleep(1500);

    await menu(p, "Cerita").click();
    await sleep(1000);
    await shot(p, "kenalan/laptop-3", { x: 0, y: 94, width: 410, height: 540 });

    await button(p, /^1 Martabak/).click();
    await sleep(1200);
    await p.getByText("LINE: Rere menyuruh pesan martabak").click();
    await sleep(1500);
    await shot(p, "kenalan/laptop-4");

    await p.getByText("Ciutkan menu").click();
    await sleep(800);
    await shot(p, "kenalan/laptop-5");
    await ctx.close();
  },

  async workspace() {
    const { ctx, p } = await studio("workspace");
    await menu(p, "Workspace").click();
    await sleep(800);
    await button(p, "Workspace baru").first().click();
    await sleep(800);
    await p.getByLabel("Judul").fill("Unit Sebelah");
    await p.getByLabel("Genre").fill("Romcom · Office AU · Neighbours");
    await p.getByLabel("Deskripsi").fill("Martabak Kinan salah antar ke unit 1208, milik tetangga baru.");
    await sleep(300);
    const dialog = await p.getByRole("dialog").boundingBox();
    await shot(p, "workspace/laptop-1", await around(p, dialog, 28));
    await p.getByRole("dialog").getByRole("combobox").click();
    await sleep(600);
    // The open list hides the dialog from the accessibility tree, so its box is the one taken before.
    await shot(p, "workspace/laptop-2", await around(p, [dialog, p.getByRole("listbox")], 28));
    await p.getByRole("option", { name: "Tanpa template" }).click();
    await button(p, "Buat workspace").click();
    await sleep(2000);
    await shot(p, "workspace/laptop-3", { x: 170, y: 60, width: 740, height: 520 });
    await menu(p, "Workspace").click();
    await sleep(1200);
    // Only the cards: the header above them states the workspace limit, which tutorials don't mention.
    await shot(p, "workspace/laptop-4", { x: 270, y: 200, width: 1040, height: 240 });
    await ctx.close();
  },

  async karakter() {
    const { ctx, p } = await studio("karakter");
    await p.evaluate(async () => {
      const u = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/src/stores/workspace-store.ts"));
      const { useWorkspaceStore } = await import(u);
      useWorkspaceStore.getState().createProject({ title: "Unit Sebelah", genre: "Romcom · Office AU · Neighbours", description: "" });
    });
    await sleep(1800);
    await menu(p, "Karakter").click();
    await sleep(900);
    await button(p, /Karakter baru|Tambah karakter/).first().click();
    await sleep(600);
    await p.locator("#nc-name").fill("Kinanti Prameswari");
    await sleep(300);
    await shot(p, "karakter/laptop-1", await around(p, p.getByRole("dialog"), 28));
    await button(p, "Buat karakter").click();
    await sleep(1200);
    await button(p, /Foto profil utama/).click();
    const chooser = p.waitForEvent("filechooser");
    await button(p, "Unggah").click();
    await (await chooser).setFiles(path.join(AVATARS, "avKinan.jpg"));
    await sleep(1000);
    await p.keyboard.press("Escape");
    await p.locator("#c-display").fill("Kinan");
    await sleep(400);
    await shot(p, "karakter/laptop-2", { x: 290, y: 48, width: 740, height: 400 });
    await p.locator("#c-phone").fill("+62 841-7714-1207");
    await sleep(300);
    await shot(p, "karakter/laptop-3", { x: 300, y: 236, width: 720, height: 160 });
    await ctx.close();

    // The finished cast, as at the end of Ep 3.
    const done = await studio("karakter-2", { story: "" });
    await menu(done.p, "Karakter").click();
    await sleep(1000);
    await shot(done.p, "karakter/laptop-4", { x: 0, y: 0, width: 1030, height: 420 });
    await done.ctx.close();
  },

  async "bab-scene"() {
    const { ctx, p } = await studio("bab-scene", { story: SCENES });
    await menu(p, "Cerita").click();
    await sleep(1000);
    // The chapter title is an input in the outline: clicking it edits it in place.
    await p.getByLabel("Judul bab").first().click();
    await sleep(500);
    await shot(p, "bab-scene/laptop-1", OUTLINE);
    await button(p, /Martabak jam sebelas/).first().click();
    await sleep(1200);
    await shot(p, "bab-scene/laptop-2", await around(p, [p.getByLabel("Judul scene"), p.getByLabel("Ringkasan scene"), p.getByPlaceholder("Lokasi"), p.getByText(/^Cuaca/).first()], 24));
    const owner = p.getByRole("combobox").filter({ hasText: "Kinanti" }).first();
    const ownerBox = await around(p, [owner, p.getByText("Pemilik ponsel", { exact: true }).first()], 0);
    await owner.click();
    await sleep(600);
    await shot(p, "bab-scene/laptop-3", await around(p, [ownerBox, p.getByRole("listbox")], 16));
    await p.keyboard.press("Escape");
    await button(p, /Tetangga 1208/).first().click();
    await sleep(1500);
    await shot(p, "bab-scene/laptop-4", BELOW_HEADER);
    await ctx.close();
  },

  async "chat-pertama"() {
    const empty = await studio("chat-1", { story: SCENES });
    let p = empty.p;
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Martabak/).click();
    await sleep(1000);
    const addBlock = await button(p, "Tambah blok").first().boundingBox();
    await button(p, "Tambah blok").first().click();
    await sleep(800);
    await p.keyboard.type("line", { delay: 60 });
    await sleep(600);
    await shot(p, "chat-pertama/laptop-1", await around(p, [addBlock, p.getByRole("menu")], 16));
    await p.getByRole("menuitem", { name: /^LINE/ }).first().click();
    await sleep(1500);
    const add = button(p, "Tambah peserta");
    const addBox = await around(p, [add, p.getByText("Peserta", { exact: true }).first()], 0);
    await add.click();
    await sleep(600);
    await shot(p, "chat-pertama/laptop-2", await around(p, [addBox, p.getByRole("listbox")], 32));
    await empty.ctx.close();

    const done = await studio("chat-2", { story: SCENES + CHATS });
    p = done.p;
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Martabak/).click();
    await sleep(1000);
    await block(p, 0);
    await shot(p, "chat-pertama/laptop-3", EDITOR);
    await button(p, "Advanced").first().click();
    await sleep(900);
    await shot(p, "chat-pertama/laptop-4", EDITOR);
    await button(p, /^2 Tetangga/).click();
    await sleep(1000);
    await block(p, 0);
    await shot(p, "chat-pertama/laptop-5", EDITOR);
    await done.ctx.close();
  },

  async narasi() {
    const { ctx, p } = await studio("narasi", { story: SCENES + CHATS + NARRATION });
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Martabak/).click();
    await sleep(1000);
    await block(p, 0);
    await button(p, "Advanced").first().click();
    await sleep(900);
    await shot(p, "narasi/laptop-1", EDITOR);
    await block(p, 0, false);
    const blocks = p.locator("[data-block-id]");
    await shot(p, "narasi/laptop-2", await around(p, [blocks.first(), blocks.last()], 20));
    await block(p, 2);
    await shot(p, "narasi/laptop-3", EDITOR);
    await block(p, 2, false);
    const between = await blocks.nth(1).boundingBox();
    await p.mouse.move(between.x + between.width / 2, between.y - 2);
    await sleep(700);
    await shot(p, "narasi/laptop-4", await around(p, [blocks.first(), blocks.nth(1)], 12));
    await ctx.close();
  },

  async "cek-cerita"() {
    const { ctx, p } = await studio("cek", { story: SCENES + CHATS + NARRATION });
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Martabak/).click();
    await sleep(1000);
    await button(p, "Putar otomatis", { exact: true }).click();
    // Mid-play: wait until the phone itself shows the second message.
    await p.locator(".sim-root").getByText("belum. baru selesai").first().waitFor({ timeout: 60000 });
    await sleep(500);
    await shot(p, "cek-cerita/laptop-1", { x: 1120, y: 48, width: 480, height: 852 });
    await shot(p, "cek-cerita/laptop-2", { x: 1120, y: 48, width: 480, height: 120 });
    await button(p, /^Kecepatan putar otomatis/).first().click();
    await sleep(300);
    await button(p, /Jeda|Putar otomatis/).first().click();
    await sleep(1200);
    await shot(p, "cek-cerita/laptop-3", EDITOR);
    await button(p, "Mode presentasi").click();
    await sleep(1500);
    await shot(p, "cek-cerita/laptop-4", BELOW_HEADER);
    await p.keyboard.press("Escape");
    await ctx.close();
  },

  async unduh() {
    const { ctx, p } = await studio("unduh", { story: SCENES + CHATS + NARRATION });
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Martabak/).click();
    await sleep(1000);
    await block(p, 0, false);
    await block(p, 1);
    await button(p, /^Ukuran gambar/).first().click();
    await sleep(700);
    await shot(p, "unduh/laptop-1", { x: 1000, y: 48, width: 600, height: 420 });
    await p.getByRole("menuitem", { name: /^Feed Portrait|4:5/ }).first().click();
    await sleep(1200);
    await button(p, "Preview").first().click();
    await sleep(800);
    await p.getByRole("menuitem", { name: /^Satu bab/ }).click();
    await button(p, /^Unduh \d+ gambar/).waitFor({ timeout: 60000 });
    await sleep(1500);
    await shot(p, "unduh/laptop-2", BELOW_HEADER);
    await ctx.close();
  },
};


/* ---------- app series (laptop only) ---------- */

const DEMO = path.resolve(__dirname, "../../../app/public/demo");
/** A picture from the app's demo assets, as a recipe line that adds it to the project's library. */
const pic = (id, file, tag) =>
  `pr.assets.push({ id: 'ast_${id}', kind: 'image', name: '${id}', src: 'data:image/${file.endsWith(".webp") ? "webp" : "jpeg"};base64,${fs.readFileSync(path.join(DEMO, file)).toString("base64")}', tags: ['${tag}'], width: 800, height: 800 });`;

/*
 * WhatsApp: the evening after the martabak, on Kinan's phone. One block per group of features, so each block's
 * screenshot shows its editor next to the phone at that point of the chat (a later block continues the same chat).
 * Block order: 0 chat · 1 photo+album · 2 video, voice note, sticker · 3 location, document · 4 contact, song, system ·
 * 5 ticks, reply, reaction, edited, forwarded, view once · 6 status · 7 status reply · 8 group + poll ·
 * 9 admins only + left · 10 video call · 11 deleted, online, typing, disappearing, draft · 12 block question.
 */
const WHATSAPP = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("bagas-wa", "avatars/avBagasDiscord.jpg", "avatar"),
  pic("latar", "wallpapers/bgWaKinan.jpg", "wallpaper"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Nomor Baru';
  Object.assign(ch.scenes[0], { title: 'Chat pertama', summary: 'Bagas akhirnya punya nomor Kinan.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-18T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_wa' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'whatsapp', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_wa', '', [kinan, bagas]);
  conv('cnv_wagrup', 'Warga Tower B', [kinan, bagas, rere, joko], { pinned: true, muted: true });
  const wa = (id, conversationId, messages, extra = {}) => ({ id, type: 'whatsapp', label: '', data: { conversationId, messages, ...extra } });
  const asked = msg(kinan, 'mas, besok bisa titip beli galon?', [19, 20], { status: 'delivered' });
  ch.scenes[0].blocks.push(
    wa('blk_wa_chat', 'cnv_wa', [
      msg(bagas, 'Kinan, ini Bagas yang unit 1208 😅', [19, 5]),
      msg(kinan, 'eh mas Bagas! makasih ya martabaknya kemarin', [19, 6]),
      msg(bagas, 'sama-sama. yang keju masih ada separuh tuh', [19, 7]),
    ]),
    wa('blk_wa_foto', 'cnv_wa', [
      msg(bagas, 'masih utuh separuh 😂', [19, 8], { kind: 'image', attachmentAssetId: 'ast_martabak' }),
      msg(kinan, 'hujan dari tadi sore', [19, 10], { kind: 'image', attachmentAssetId: 'ast_hujan', albumAssetIds: ['ast_pintu', 'ast_martabak', 'ast_sampul'], albumMore: 3 }),
    ]),
    wa('blk_wa_suara', 'cnv_wa', [
      msg(bagas, 'deras banget dari balkon', [19, 11], { kind: 'video', attachmentAssetId: 'ast_hujan', durationSec: 12 }),
      msg(kinan, '', [19, 12], { kind: 'voice', durationSec: 14 }),
      msg(bagas, '', [19, 12], { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }),
    ]),
    wa('blk_wa_lokasi', 'cnv_wa', [
      msg(bagas, 'Kemuning Tower B', [19, 14], { kind: 'location', live: true }),
      msg(kinan, 'Menu martabak.pdf', [19, 15], { kind: 'document', fileSize: '1,2 MB', pages: 3 }),
    ]),
    wa('blk_wa_kontak', 'cnv_wa', [
      msg(bagas, '', [19, 16], { kind: 'contact', contactId: joko.id }),
      msg(kinan, 'Lampu Kota — Sore Hari', [19, 17], { kind: 'song', attachmentAssetId: 'ast_sampul' }),
      msg(bagas, 'Bagas menyematkan pesan', [19, 18], { kind: 'system' }),
    ]),
    wa('blk_wa_pesan', 'cnv_wa', [
      asked,
      msg(bagas, 'bisa dong', [19, 21], { replyToId: asked.id, reactions: [{ characterId: kinan.id, emoji: '❤️' }] }),
      msg(kinan, 'makasih mas 🙏', [19, 21], { edited: true }),
      msg(bagas, 'Info: air mati besok jam 09.00–12.00', [19, 22], { forwarded: true }),
      msg(bagas, '', [19, 23], { kind: 'image', attachmentAssetId: 'ast_pintu', viewOnce: true }),
      msg(kinan, 'eh itu foto apa?', [19, 24], { status: 'sent' }),
    ]),
    { id: 'blk_wa_status', type: 'whatsapp-status', label: '', data: { authorId: bagas.id, kind: 'text', text: 'akhirnya kenal tetangga sebelah 🌧️', background: '#1F7A6C', font: 'serif', time: T(20, 0), viewerIds: [kinan.id], viewerCount: 12 } },
    wa('blk_wa_balas', 'cnv_wa', [msg(kinan, 'cie tetangga sebelah 👀', [20, 5], { statusBlockId: 'blk_wa_status' })]),
    wa('blk_wa_grup', 'cnv_wagrup', [
      msg(rere, 'Malam semua! Ada yang mau patungan galon minggu ini?', [20, 30]),
      msg(rere, 'Patungan galon minggu ini?', [20, 31], { kind: 'poll', poll: { multiple: false, options: [{ id: 'opt_ya', text: 'Ikut', voterIds: [kinan.id, bagas.id] }, { id: 'opt_tidak', text: 'Nggak dulu', voterIds: [joko.id] }] } }),
      msg(bagas, 'ikut 🙋', [20, 32]),
    ]),
    wa('blk_wa_admin', 'cnv_wagrup', [msg(rere, 'Grup ini khusus info ya, ngobrol lewat japri 🙏', [20, 40])], { adminsOnly: true, leftIds: [joko.id] }),
    { id: 'blk_wa_call', type: 'video-call', label: '', data: { app: 'whatsapp', callerId: bagas.id, receiverId: kinan.id, state: 'ended', durationSec: 312, time: T(21, 0), transcript: [] } },
    wa('blk_wa_keadaan', 'cnv_wa', [msg(kinan, 'tadi aku mau ngomong sesuatu', [21, 40], { unsent: true })], {
      presence: 'online', typingCharacterId: bagas.id, disappearing: '24h', draft: { senderId: kinan.id, text: 'tadi mau ngomong apa, mas?' },
    }),
    wa('blk_wa_blokir', 'cnv_wa', [msg(bagas, 'kok pesannya dihapus?', [23, 10])], { blockDialog: true }),
  );
  // Kinan's phone: Bagas saved under his own name, a chat background; Bagas: a WhatsApp photo and profile info.
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { whatsapp: 'ast_latar' }, contacts: { [bagas.id]: { name: 'Mas Bagas 1208', saved: true } } };
  bagas.appAvatars = { whatsapp: 'ast_bagas-wa' };
  bagas.accounts.push({ id: 'acc_bagas_wa', platform: 'whatsapp', handle: '', displayName: 'Bagas', bio: 'Di kantor sampai malam', verified: false, isPrivate: false, followers: 0, following: 0 });
`,
].join("\n");

/*
 * iMessage: the night the building's lights go out, on Kinan's phone. Block order: 0 chat + big emoji · 1 photo, video ·
 * 2 audio message, sticker · 3 location, document · 4 song, system · 5 reply, tapback, edited, unsent, not delivered ·
 * 6 bubble effects · 7 silenced notifications, typing, draft · 8 group + poll · 9 SMS (green bubbles).
 */
const IMESSAGE = [
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("bagas-im", "avatars/avBagasDiscord.jpg", "avatar"),
  pic("latar", "wallpapers/bgWaKinan.jpg", "wallpaper"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Lampu Padam';
  Object.assign(ch.scenes[0], { title: 'Lampu padam', summary: 'Satu gedung gelap, cuma chat Bagas yang nyala.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-19T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_im' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'imessage', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_im', '', [kinan, bagas]);
  conv('cnv_imgrup', 'Lantai 12', [kinan, bagas, rere], { pinned: true, muted: true });
  conv('cnv_sms', '', [kinan, joko], { sms: true });
  const im = (id, conversationId, messages, extra = {}) => ({ id, type: 'imessage', label: '', data: { conversationId, messages, ...extra } });
  const asked = msg(kinan, 'mas punya senter?', [21, 50]);
  ch.scenes[0].blocks.push(
    im('blk_im_chat', 'cnv_im', [
      msg(bagas, 'Kinan, lampu di unitmu mati juga?', [21, 40]),
      msg(kinan, 'iya, gelap total', [21, 41]),
      msg(kinan, '🕯️😭', [21, 41]),
    ]),
    im('blk_im_foto', 'cnv_im', [
      msg(bagas, 'lorong juga gelap', [21, 42], { kind: 'image', attachmentAssetId: 'ast_pintu' }),
      msg(kinan, 'hujannya makin deras', [21, 43], { kind: 'video', attachmentAssetId: 'ast_hujan', durationSec: 9 }),
    ]),
    im('blk_im_suara', 'cnv_im', [
      msg(bagas, '', [21, 44], { kind: 'voice', durationSec: 11 }),
      msg(kinan, '', [21, 45], { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }),
    ]),
    im('blk_im_lokasi', 'cnv_im', [
      msg(bagas, 'Lobi Kemuning Tower B', [21, 46], { kind: 'location', live: true }),
      msg(kinan, 'Jadwal pemadaman.pdf', [21, 47], { kind: 'document', fileSize: '640 KB', pages: 2 }),
    ]),
    im('blk_im_lagu', 'cnv_im', [
      msg(bagas, 'Lampu Kota — Sore Hari', [21, 48], { kind: 'song', attachmentAssetId: 'ast_sampul' }),
      msg(bagas, 'Bagas membagikan lokasi', [21, 49], { kind: 'system' }),
    ]),
    im('blk_im_pesan', 'cnv_im', [
      asked,
      msg(bagas, 'ada, aku ke sana', [21, 51], { replyToId: asked.id, reactions: [{ characterId: kinan.id, emoji: '❤️' }] }),
      msg(bagas, '5 menit lagi ya', [21, 51], { edited: true }),
      msg(bagas, 'aku juga', [21, 52], { unsent: true }),
      msg(kinan, 'makasih mas 🙏', [21, 52], { status: 'failed' }),
    ]),
    im('blk_im_efek', 'cnv_im', [
      msg(bagas, 'JANGAN KELUAR DULU', [21, 54], { effect: 'slam' }),
      msg(bagas, 'aku udah di depan pintu', [21, 55], { effect: 'invisible-ink' }),
    ]),
    im('blk_im_keadaan', 'cnv_im', [msg(kinan, 'mas?', [22, 30])], { silencedById: bagas.id, typingCharacterId: bagas.id, draft: { senderId: kinan.id, text: 'makasih ya buat tadi' } }),
    im('blk_im_grup', 'cnv_imgrup', [
      msg(rere, 'Siapa yang masih di unit?', [22, 0]),
      msg(rere, '', [22, 1], { kind: 'poll', poll: { multiple: false, options: [{ id: 'opt_unit', text: 'Masih di unit', voterIds: [kinan.id] }, { id: 'opt_lobi', text: 'Udah di lobi', voterIds: [bagas.id, rere.id] }] } }),
      msg(bagas, 'aku di lobi, bawa senter', [22, 2]),
    ]),
    im('blk_im_sms', 'cnv_sms', [
      msg(joko, 'Mbak, galonnya saya taruh depan pintu ya', [22, 10]),
      msg(kinan, 'makasih pak', [22, 11]),
    ]),
  );
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { messages: 'ast_latar' }, contacts: { [bagas.id]: { name: 'Mas Bagas 1208', saved: true } } };
  bagas.appAvatars = { messages: 'ast_bagas-im' };
`,
].join("\n");

/*
 * LINE: Rere doesn't believe Kinan and Bagas are just neighbours, on Kinan's phone. Block order: 0 chat · 1 photo, video ·
 * 2 voice note, big sticker · 3 location, document · 4 song, system · 5 read, reply, reaction, edited, unsent ·
 * 6 LINE video call · 7 the call in the chat history · 8 group with announcement and read count.
 */
const LINE = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("rere-line", "avatars/avDaun.jpg", "avatar"),
  pic("latar", "wallpapers/bgLineKinan.jpg", "wallpaper"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Cuma Tetangga';
  Object.assign(ch.scenes[0], { title: 'Interogasi', summary: 'Rere nggak percaya Kinan dan Bagas cuma tetangga.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-18T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_ln' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'line', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_ln', '', [kinan, rere]);
  conv('cnv_lngrup', 'Anak Tower B', [kinan, rere, bagas], { pinned: true, muted: true });
  const ln = (id, conversationId, messages, extra = {}) => ({ id, type: 'line', label: '', data: { conversationId, messages, ...extra } });
  const asked = msg(kinan, 'dia cuma bantu ganti lampu', [21, 20], { status: 'sent' });
  ch.scenes[0].blocks.push(
    ln('blk_ln_chat', 'cnv_ln', [
      msg(rere, 'KINAN. jujur. kamu sama Bagas gimana?', [21, 5]),
      msg(kinan, 'gimana apanya, tetangga doang', [21, 6]),
      msg(rere, 'tetangga yang tiap malam chat? 🤨', [21, 6]),
    ]),
    ln('blk_ln_foto', 'cnv_ln', [
      msg(rere, 'terus ini martabak dari siapa', [21, 8], { kind: 'image', attachmentAssetId: 'ast_martabak' }),
      msg(kinan, 'hujan, nggak bisa keluar', [21, 9], { kind: 'video', attachmentAssetId: 'ast_hujan', durationSec: 8 }),
    ]),
    ln('blk_ln_suara', 'cnv_ln', [
      msg(kinan, '', [21, 10], { kind: 'voice', durationSec: 9 }),
      msg(rere, '', [21, 11], { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }),
    ]),
    ln('blk_ln_lokasi', 'cnv_ln', [
      msg(rere, 'Kafe Teras Kemuning', [21, 12], { kind: 'location', live: true }),
      msg(kinan, 'Revisi ke-8.pdf', [21, 13], { kind: 'document', fileSize: '2,4 MB', pages: 12 }),
    ]),
    ln('blk_ln_lagu', 'cnv_ln', [
      msg(rere, 'Lampu Kota — Sore Hari', [21, 14], { kind: 'song', attachmentAssetId: 'ast_sampul' }),
      msg(rere, 'Rere mengganti latar chat', [21, 15], { kind: 'system' }),
    ]),
    ln('blk_ln_pesan', 'cnv_ln', [
      asked,
      msg(rere, 'OH. ganti lampu.', [21, 21], { replyToId: asked.id, reactions: [{ characterId: kinan.id, emoji: '😂' }] }),
      msg(kinan, 'sama bawain senter juga sih', [21, 22], { edited: true }),
      msg(kinan, 'sebenernya aku', [21, 23], { unsent: true }),
      msg(kinan, 'udah ah', [21, 23]),
    ]),
    { id: 'blk_ln_call', type: 'video-call', label: '', data: { app: 'line', callerId: rere.id, receiverId: kinan.id, state: 'ended', durationSec: 204, time: T(21, 25), transcript: [] } },
    ln('blk_ln_riwayat', 'cnv_ln', [msg(rere, 'lanjut besok ya ceritanya', [21, 30])]),
    ln('blk_ln_grup', 'cnv_lngrup', [
      msg(rere, 'Jumat makan bareng di lobi jam 7!', [21, 40], { pinned: true }),
      msg(bagas, 'ikut', [21, 41]),
      msg(kinan, 'ikut juga', [21, 42], { readCount: 1 }),
    ]),
  );
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { line: 'ast_latar' } };
  rere.appAvatars = { line: 'ast_rere-line' };
  rere.accounts.push({ id: 'acc_rere_line', platform: 'line', handle: '', displayName: 'Rere 🍓', bio: 'jangan ganggu, lagi deadline', verified: false, isPrivate: false, followers: 0, following: 0 });
`,
].join("\n");

const KAKAO = [
  pic("martabak", "photos/imgTiktokRere.jpg", "attachment"),
  pic("hujan", "photos/imgTiktokRere.jpg", "photo"),
  pic("sampul", "covers/imgPlaylistKinan.jpg", "attachment"),
  pic("rere-kakao", "photos/imgRereHeadphones.jpg", "avatar"),
  pic("latar", "wallpapers/bgKakaoBagas.jpg", "wallpaper"),
  pic("ketawa", "stickers/sticker-shocked.webp", "attachment"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 5 · Titipan';
  Object.assign(ch.scenes[0], { title: 'Titipan Seoul', summary: 'Rere lagi di Seoul, semua orang nitip.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-18T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_kk' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'kakaotalk', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_kk', '', [kinan, rere]);
  conv('cnv_kkgrup', 'Titipan Seoul', [kinan, rere, bagas], { pinned: true });
  const kk = (id, conversationId, messages, extra = {}) => ({ id, type: 'kakaotalk', label: '', data: { conversationId, messages, ...extra } });
  const asked = msg(kinan, 'eh ramyeonnya 20 bungkus deh', [21, 20], { status: 'sent' });
  ch.scenes[0].blocks.push(
    kk('blk_kk_chat', 'cnv_kk', [
      msg(rere, 'KINAN. aku sudah sampai Seoul!', [21, 5]),
      msg(kinan, 'titip ramyeon dong', [21, 6]),
      msg(rere, 'oke, berapa bungkus?', [21, 6]),
    ]),
    kk('blk_kk_foto', 'cnv_kk', [
      msg(rere, 'malam pertama di Myeongdong', [21, 8], { kind: 'image', attachmentAssetId: 'ast_martabak' }),
      msg(kinan, 'jalan-jalan di Seoul', [21, 9], { kind: 'video', attachmentAssetId: 'ast_hujan', durationSec: 8 }),
    ]),
    kk('blk_kk_suara', 'cnv_kk', [
      msg(kinan, '', [21, 10], { kind: 'voice', durationSec: 9 }),
      msg(rere, '', [21, 11], { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }),
    ]),
    kk('blk_kk_lokasi', 'cnv_kk', [
      msg(rere, 'Myeongdong, Seoul', [21, 12], { kind: 'location', live: true }),
      msg(kinan, 'Daftar Titipan.pdf', [21, 13], { kind: 'document', fileSize: '2,4 MB' }),
    ]),
    kk('blk_kk_lagu', 'cnv_kk', [
      msg(rere, 'Salju Pertama — Sore Hari', [21, 14], { kind: 'song', attachmentAssetId: 'ast_sampul' }),
      msg(rere, 'Rere mengganti foto profil', [21, 15], { kind: 'system' }),
    ]),
    kk('blk_kk_pesan', 'cnv_kk', [
      asked,
      msg(rere, 'DUA PULUH?!', [21, 21], { replyToId: asked.id, reactions: [{ characterId: kinan.id, emoji: '😂' }] }),
      msg(kinan, 'eh, yang pedas ya', [21, 22], { edited: true }),
      msg(kinan, 'sekalian kulkasnya', [21, 23], { unsent: true }),
      msg(kinan, 'udah ah', [21, 23]),
    ]),
    { id: 'blk_kk_call', type: 'video-call', label: '', data: { app: 'kakaotalk', callerId: rere.id, receiverId: kinan.id, state: 'ended', durationSec: 204, time: T(21, 25), transcript: [] } },
    { id: 'blk_kk_phone', type: 'phone-call', label: '', data: { app: 'kakaotalk', callerId: rere.id, receiverId: kinan.id, state: 'ended', durationSec: 86, time: T(21, 28), transcript: [] } },
    kk('blk_kk_grup', 'cnv_kkgrup', [
      msg(rere, 'Tulis titipan sebelum jam 9!', [21, 40], { pinned: true }),
      msg(bagas, 'ikut', [21, 41]),
      msg(kinan, 'ikut juga', [21, 42], { status: 'sent' }),
    ]),
    kk('blk_kk_typing', 'cnv_kk', [msg(kinan, 'jadi bawa berapa bungkus?', [21, 44])], { typingCharacterId: rere.id }),
  );
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { kakaotalk: 'ast_latar' } };
  rere.appAvatars = { kakaotalk: 'ast_rere-kakao' };
  rere.accounts.push({ id: 'acc_rere_kakao', platform: 'kakaotalk', handle: '', displayName: 'Rere 🍓', bio: 'lagi di Seoul 🇰🇷', verified: false, isPrivate: false, followers: 0, following: 0 });
`,
].join("\n");

/* Instagram: feed, reels, stories, comments, Direct, notes, follows and profiles from Kinan's phone. */
const INSTAGRAM = [
  pic("martabak", "photos/imgMartabak.jpg", "post"),
  pic("pintu", "photos/imgDoor1208.jpg", "post"),
  pic("storymartabak", "photos/imgMartabakStory.jpg", "post"),
  pic("reel", "photos/imgReel.jpg", "post"),
  pic("hujan", "photos/imgRainWindow.jpg", "post"),
  pic("tanaman", "photos/imgPlant1208.jpg", "post"),
  pic("bagas-ig", "avatars/avBagasDiscord.jpg", "avatar"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Story & DM';
  Object.assign(ch.scenes[0], { title: 'Malam minggu', summary: 'Bagas posting martabak. Kinan bikin story.', povCharacterId: kinan.id, blocks: [] });
  const acc = (c, handle, followers, following, bio, extra = {}) => c.accounts.push({ id: 'acc_ig_' + c.id, platform: 'instagram', handle, displayName: c.name, bio, verified: false, isPrivate: false, followers, following, ...extra });
  acc(kinan, 'kinanprmswr', 1204, 388, 'desain, kopi, deadline', { storyFill: 6 });
  acc(bagas, 'bagas.1208', 540, 211, 'tetangga 1208', { verified: true, posts: ['ast_pintu', 'ast_tanaman', 'ast_hujan', 'ast_martabak', 'ast_reel', 'ast_storymartabak'].map((assetId, i) => ({ id: 'older_ig_' + i, assetId, text: '' })) });
  acc(rere, 'renata.wjy', 2310, 601, 'sahabat Kinan sejak SMA');
  acc(joko, 'martabakpakjoko', 8912, 12, 'Martabak manis & telor');
  bagas.appAvatars = { instagram: 'ast_bagas-ig' };
  const T = m => '2026-12-19T19:' + String(m).padStart(2, '0');
  let n = 0;
  const comment = (who, text, m, extra = {}) => ({ id: 'ig_comment_' + ++n, authorId: who.id, text, time: T(m), likes: 0, ...extra });
  const first = comment(rere, 'INI MARTABAK KINAN BUKAN 😭', 5, { likes: 214 });
  const block = (id, type, data) => ({ id, type, label: '', data });
  const post = (id, who, kind, images, caption, m, extra = {}) => block(id, 'instagram-post', { authorId: who.id, kind, imageAssetIds: images, caption, time: T(m), location: '', taggedIds: [], likes: 0, likedByIds: [], comments: [], ...extra });
  const conv = (id, people, title = '', extra = {}) => pr.conversations.push({ id, app: 'instagram', title, isGroup: people.length > 2, participantIds: people.map(c => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_ig', [kinan, bagas]);
  conv('cnv_ig_grup', [kinan, bagas, rere], 'Anak Tower B', { pinned: true, muted: true });
  conv('cnv_ig_request', [kinan, joko], '', { requestById: joko.id });
  const msg = (who, text, m, extra = {}) => ({ id: 'ig_msg_' + ++n, senderId: who.id, kind: 'text', text, time: T(m), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const dm = (id, cv, messages, extra = {}) => block(id, 'direct-message', { conversationId: cv, messages, ...extra });
  const reply = msg(bagas, 'martabaknya enak?', 31, { statusBlockId: 'blk_ig_story' });
  ch.scenes[0].blocks.push(
    post('blk_ig_feed', bagas, 'post', ['ast_martabak','ast_pintu'], 'martabak pertama di tower baru. sempet nyasar dulu', 5, { ratio: '4:5', location: 'Kemuning Tower B', likes: 128, shares: 6, commentCount: 8, song: 'Kota yang Basah — Kalandra', coauthorId: joko.id, taggedIds: [kinan.id], likedByIds: [rere.id], repostedByIds: [joko.id], comments: [first, comment(bagas, 'iya, nyasar ke 1208 hehe', 6, { replyToId: first.id })] }),
    post('blk_ig_reel', joko, 'reel', ['ast_reel'], 'Martabak panas siap diantar!', 12, { likes: 256, song: 'Lampu Kota — Sore Hari' }),
    post('blk_ig_story', kinan, 'story', ['ast_storymartabak'], 'Malam minggu 🍫', 17, { taggedIds: [bagas.id], song: 'Kota yang Basah — Kalandra', textStyle: { font: 'modern', color: '#ffffff', background: 'soft', align: 'center' }, pollQuestion: 'Martabak manis atau telor?', poll: { multiple: false, options: [{ id: 'ig_manis', text: 'Manis', voterIds: [bagas.id] }, { id: 'ig_telor', text: 'Telor', voterIds: [rere.id] }] }, closeFriends: true, viewerIds: [bagas.id, rere.id], viewerCount: 2, layout: { caption: { x: 50, y: 28, scale: 1 }, poll: { x: 50, y: 64, scale: 1 } } }),
    post('blk_ig_question', rere, 'story', ['ast_hujan'], 'tentu saja 👀', 20, { questionReply: { prompt: 'Tanya aku dong', question: 'Kinan udah punya tetangga favorit?' } }),
    block('blk_ig_comment', 'social-comments', { platform: 'instagram', targetBlockId: 'blk_ig_feed', comments: [comment(kinan, 'eh itu punya aku 😭', 23)] }),
    dm('blk_ig_dm', 'cnv_ig', [reply, msg(kinan, 'enak! makasih ya', 32), msg(bagas, '', 33, { kind: 'image', attachmentAssetId: 'ast_tanaman' }), msg(kinan, '', 34, { kind: 'voice', durationSec: 8 }), msg(bagas, '', 35, { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }), msg(bagas, '', 36, { kind: 'post', postBlockId: 'blk_ig_reel' })]),
    dm('blk_ig_adv', 'cnv_ig', [msg(kinan, 'besok martabak lagi?', 38, { replyToId: reply.id, reactions: [{ characterId: bagas.id, emoji: '😂' }], edited: true }), msg(kinan, 'aku kangen', 39, { unsent: true }), msg(kinan, 'maksudku martabaknya', 40, { status: 'read' })], { typingCharacterId: bagas.id }),
    dm('blk_ig_group', 'cnv_ig_grup', [msg(rere, 'Makan bareng kapan?', 43), msg(bagas, 'besok aja', 44), msg(kinan, 'boleh!', 45)]),
    dm('blk_ig_request', 'cnv_ig_request', [msg(joko, 'Malam, mau pesan martabak lagi?', 47)]),
    block('blk_ig_notes', 'instagram-note', { time: T(48), notes: [{ id: 'note_ig_1', authorId: kinan.id, text: 'deadline lagi ☕', song: 'Kota yang Basah — Kalandra' }, { id: 'note_ig_2', authorId: rere.id, text: 'aku tau semuanya', closeFriends: true }, { id: 'note_ig_3', authorId: bagas.id, text: 'tetangga baru' }] }),
    block('blk_ig_follow', 'social-follow', { platform: 'instagram', followerId: bagas.id, followedId: kinan.id, time: T(50) }),
    block('blk_ig_profile', 'social-profile', { platform: 'instagram', characterId: bagas.id, time: T(52) })
  );
`,
].join("\n");

/* X: the story of Kinan's plant, from the feed and replies to DM and the profile. */
const X = [
  pic("tanaman", "photos/imgPlant1208.jpg", "post"),
  pic("pintu", "photos/imgDoor1208.jpg", "post"),
  pic("hujan", "photos/imgRainWindow.jpg", "cover"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("bagas-x", "avatars/avBagasDiscord.jpg", "avatar"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Unit sebelah';
  Object.assign(ch.scenes[0], { title: 'Tanaman titipan', summary: 'Titipan untuk unit 1208.', povCharacterId: kinan.id, blocks: [] });
  const acc = (c, handle, followers, following, bio, extra = {}) => c.accounts.push({ id: 'acc_x_' + c.id, platform: 'x', handle, displayName: c.name, bio, verified: false, isPrivate: false, followers, following, ...extra });
  acc(kinan, 'kinanprmswr', 1204, 388, 'desain, kopi, deadline');
  acc(bagas, 'bagas1208', 538, 214, 'tetangga 1208 · suka tanaman', { verified: true, badge: 'blue', coverAssetId: 'ast_hujan', location: 'Kemuning Tower B', website: 'https://contoh.com', joined: '2024-03', posts: ['Pagi pertama di tower baru.', 'akhirnya bisa punya tanaman sendiri.', 'hujan dari tadi, enaknya kopi.'].map((text, i) => ({ id: 'old_x_' + i, text, assetId: i === 1 ? 'ast_tanaman' : undefined })) });
  acc(rere, 'renatawjy', 2310, 601, 'sahabat Kinan sejak SMA');
  acc(joko, 'martabakpakjoko', 8912, 12, 'Martabak manis & telor', { verified: true, badge: 'gold' });
  bagas.appAvatars = { x: 'ast_bagas-x' };
  const T = m => '2026-12-19T19:' + String(m).padStart(2, '0');
  let n = 0;
  const comment = (who, text, m, extra = {}) => ({ id: 'x_comment_' + ++n, authorId: who.id, text, time: T(m), likes: 0, ...extra });
  const reply = comment(kinan, 'itu punyaku! tolong siram dulu ya 🌱', 6, { likes: 83, views: 880, reposts: 2, replies: 1 });
  const block = (id, type, data) => ({ id, type, label: '', data });
  const tweet = (id, who, text, m, extra = {}) => block(id, 'tweet', { authorId: who.id, text, time: T(m), mediaAssetIds: [], replies: 0, retweets: 0, quotes: 0, views: 0, likes: 0, likedByIds: [], replyThread: [], ...extra });
  const conv = (id, people, title = '', extra = {}) => pr.conversations.push({ id, app: 'x', title, isGroup: people.length > 2, participantIds: people.map(c => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_x', [kinan, bagas]);
  conv('cnv_x_group', [kinan, bagas, rere], 'Penjaga Tanaman', { pinned: true, muted: true });
  conv('cnv_x_request', [kinan, joko], '', { requestById: joko.id });
  const msg = (who, text, m, extra = {}) => ({ id: 'x_msg_' + ++n, senderId: who.id, kind: 'text', text, time: T(m), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const dm = (id, cv, messages, extra = {}) => block(id, 'direct-message', { conversationId: cv, messages, ...extra });
  const asked = msg(bagas, 'Ini tanaman kamu?', 33, { kind: 'post', postBlockId: 'blk_x_post' });
  ch.scenes[0].blocks.push(
    tweet('blk_x_post', bagas, 'Ada tanaman di depan unit 1208. Punya siapa? #TanamanKemuning', 5, { mediaAssetIds: ['ast_tanaman', 'ast_pintu'], replies: 14, retweets: 32, quotes: 4, views: 2400, likes: 128, bookmarks: 9, retweetedById: rere.id, likedByIds: [kinan.id, rere.id], replyAccess: 'following', communityNote: 'Tanamannya titipan penghuni lama.', pinned: true, replyThread: [reply, comment(bagas, 'siap! sudah kusiram', 7, { replyToId: reply.id, mediaAssetId: 'ast_tanaman', likes: 12 })] }),
    tweet('blk_x_long', kinan, 'Tadi aku ninggalin tanaman di depan pintu sebelum berangkat kerja. Pulang-pulang, potnya hilang. Ternyata aku salah lantai, salah unit, dan tetangga yang baru pindah malah sudah menyiramnya. Sekarang tiap pagi dia kirim laporan: daun baru tumbuh satu. Kayaknya bukan cuma tanaman yang betah di sana. Aku jadi ingin kenalan lebih dekat dengan tetangga sebelah.', 9),
    tweet('blk_x_video', bagas, 'Update tanaman hari ini 🌱', 11, { mediaAssetIds: ['ast_tanaman'], videoDurationSec: 8, likes: 28 }),
    tweet('blk_x_thread', bagas, 'Update: ternyata punya tetangga sebelah. Aman, sudah kusiram.', 13, { replyToBlockId: 'blk_x_post', likes: 34 }),
    tweet('blk_x_quote', rere, 'KOK TANAMAN AJA BISA JADI ALASAN KENALAN', 15, { quoteOfBlockId: 'blk_x_post', deletedAt: T(58), likes: 74 }),
    tweet('blk_x_poll', kinan, 'Siapa yang jaga tanaman pas aku mudik?', 17, { poll: { multiple: false, options: [{ id: 'x_bagas', text: 'Bagas', votes: 23, voterIds: [rere.id] }, { id: 'x_rere', text: 'Rere', votes: 7, voterIds: [bagas.id] }, { id: 'x_joko', text: 'Pak Joko', votes: 4, voterIds: [joko.id] }] }, pollEndsAt: '2026-12-20T19:17' }),
    block('blk_x_comment', 'social-comments', { platform: 'x', targetBlockId: 'blk_x_post', comments: [comment(joko, 'Tanaman aman, martabak juga aman.', 20)] }),
    block('blk_x_trend', 'x-trending', { location: 'Indonesia', time: T(22), topics: [{ id: 'x_trend_1', title: '#TanamanKemuning', category: 'Hiburan', posts: 1280, related: 'Unit 1208' }, { id: 'x_trend_2', title: 'Tetangga Sebelah', category: 'Tren', posts: 560 }] }),
    block('blk_x_follow', 'social-follow', { platform: 'x', followerId: bagas.id, followedId: kinan.id, time: T(24) }),
    dm('blk_x_dm', 'cnv_x', [msg(bagas, 'Halo, tetangga!', 30), asked, msg(kinan, 'iya, makasih sudah siram!', 34)]),
    dm('blk_x_media', 'cnv_x', [msg(bagas, 'daunnya baru tumbuh', 35, { kind: 'image', attachmentAssetId: 'ast_tanaman' }), msg(bagas, 'lihat ini', 36, { kind: 'video', attachmentAssetId: 'ast_tanaman', durationSec: 8 }), msg(kinan, '', 37, { kind: 'voice', durationSec: 9 }), msg(kinan, '', 38, { kind: 'sticker', attachmentAssetId: 'ast_ketawa' })]),
    dm('blk_x_other', 'cnv_x', [msg(bagas, 'Kemuning Tower B', 39, { kind: 'location' }), msg(kinan, 'Lampu Kota — Sore Hari', 40, { kind: 'song', attachmentAssetId: 'ast_sampul' }), msg(bagas, 'Jadwal siram.pdf', 41, { kind: 'document', fileSize: '2,4 MB', pages: 2 }), msg(kinan, 'Panggilan tak terjawab', 42, { kind: 'system' })]),
    dm('blk_x_adv', 'cnv_x', [msg(kinan, 'iya, jangan lupa ya', 43, { replyToId: asked.id, reactions: [{ characterId: bagas.id, emoji: '😂' }], edited: true }), msg(kinan, 'mau ngopi?', 44, { unsent: true }), msg(kinan, 'eh, makasih ya', 45)], { typingCharacterId: bagas.id }),
    dm('blk_x_request', 'cnv_x_request', [msg(joko, 'Kalau perlu pot baru, kabari ya', 47)]),
    dm('blk_x_group', 'cnv_x_group', [msg(rere, 'Jadwal siramnya gimana?', 48), msg(bagas, 'aku pagi', 49), msg(kinan, 'aku sore!', 50)]),
    block('blk_x_profile', 'social-profile', { platform: 'x', characterId: bagas.id, time: T(52) })
  );
`,
].join("\n");

/* Telegram: one example per message family and state, a group, a channel, calls and character settings. */
const TELEGRAM = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("stiker", "stickers/sticker-laugh.webp", "attachment"),
  pic("rere-tg", "avatars/avDaun.jpg", "avatar"),
  pic("latar-tg", "wallpapers/bgLineKinan.jpg", "wallpaper"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 1 · Salah Alamat';
  Object.assign(ch.scenes[0], { title: 'Martabak jam sebelas', povCharacterId: kinan.id, blocks: [] });
  const T = m => '2026-12-17T22:' + String(m).padStart(2, '0');
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'telegram', title, participantIds: people.map(c => c.id), isGroup: people.length > 2, isChannel: false, pinned: false, muted: false, description: '', subscribers: 0, ...extra });
  conv('tg_private', '', [kinan, rere]);
  conv('tg_group', 'Warga Tower B', [kinan, bagas, rere], { pinned: true, muted: true });
  conv('tg_channel', 'Info Kemuning', [bagas, kinan, rere], { isChannel: true, isGroup: false, subscribers: 1280, description: 'Pengumuman dan informasi warga Tower B.' });
  let n = 0;
  const m = (who, text, minute, extra = {}) => ({ id: 'msg_tg_' + ++n, senderId: who.id, kind: 'text', text, time: T(minute), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const tg = (id, cv, messages, extra = {}) => ({ type: 'telegram', id, label: '', data: { conversationId: cv, messages, ...extra } });
  const question = m(rere, 'Martabaknya sampai belum?', 17);
  ch.scenes[0].blocks.push(
    tg('tg_text', 'tg_private', [m(rere, 'KAMU UDAH MAKAN BELUM', 1), m(kinan, 'baru mau pesan martabak', 2), m(rere, 'pesen sekarang!', 3)]),
    tg('tg_photo', 'tg_private', [m(kinan, 'martabaknya sudah sampai', 4, { kind: 'image', attachmentAssetId: 'ast_martabak' }), m(rere, 'lihat depan pintu dulu', 5, { kind: 'video', attachmentAssetId: 'ast_pintu', durationSec: 8 })]),
    tg('tg_round', 'tg_private', [m(rere, '', 6, { kind: 'video', attachmentAssetId: 'ast_pintu', durationSec: 7, round: true }), m(kinan, '', 7, { kind: 'voice', durationSec: 14 })]),
    tg('tg_song', 'tg_private', [m(rere, '', 8, { kind: 'sticker', attachmentAssetId: 'ast_stiker' }), m(kinan, 'Lampu Kota — Sore Hari', 9, { kind: 'song', attachmentAssetId: 'ast_sampul' })]),
    tg('tg_document', 'tg_private', [m(kinan, 'Daftar Titipan.pdf', 10, { kind: 'document', fileSize: '2,4 MB', pages: 2 }), m(rere, '', 11, { kind: 'contact', contactId: joko.id })]),
    tg('tg_location', 'tg_private', [m(rere, 'Kemuning Tower B', 12, { kind: 'location' }), m(kinan, 'Menuju lobi Tower B', 13, { kind: 'location', live: true }), m(kinan, 'Rere mengganti foto profil', 14, { kind: 'system' })]),
    tg('tg_ticks', 'tg_private', [m(kinan, 'aku turun ke lobi ya', 15, { status: 'read' }), m(kinan, 'tunggu aku', 16, { status: 'sent' }), m(kinan, 'sebentar', 16, { status: 'sending' })]),
    tg('tg_reply', 'tg_private', [question, m(kinan, 'nyasar ke unit 1208 😭', 18, { replyToId: question.id, reactions: [{ characterId: rere.id, emoji: '😂' }] })]),
    tg('tg_forward', 'tg_private', [m(rere, 'Lobi Tower B tutup jam 11 malam.', 19, { forwarded: true, forwardedFrom: 'Info Kemuning' }), m(kinan, 'Jangan lupa martabak!', 20, { pinned: true })]),
    tg('tg_edit', 'tg_private', [m(kinan, 'unit 1207, bukan 1208', 21, { edited: true }), m(kinan, 'aku malu banget', 22, { unsent: true }), m(rere, 'santai, ketok aja pintunya', 23)]),
    tg('tg_presence', 'tg_private', [m(kinan, 'aku coba hubungi dulu ya', 24)], { presence: 'last-seen', lastSeenAt: T(19) }),
    tg('tg_typing', 'tg_private', [m(kinan, 'Rere?', 25)], { presence: 'online', typingCharacterId: rere.id }),
    tg('tg_group_block', 'tg_group', [m(bagas, 'Malam, ada martabak di depan unit 1208.', 26), m(kinan, 'itu punya saya mas 🙏', 27), m(rere, 'KINAN. MARTABAKMU.', 28)]),
    tg('tg_poll', 'tg_group', [m(kinan, 'Pilih martabak buat besok!', 29, { kind: 'poll', poll: { multiple: true, options: [{ id: 'tg_manis', text: 'Manis', voterIds: [kinan.id, rere.id] }, { id: 'tg_telor', text: 'Telor', voterIds: [bagas.id, rere.id] }] } })]),
    tg('tg_channel_block', 'tg_channel', [m(bagas, 'Pengumuman: lobi Tower B tutup jam 11 malam.', 30, { views: 980, pinned: true, reactions: [{ characterId: kinan.id, emoji: '👍' }] }), m(bagas, 'Selamat akhir pekan, warga Kemuning!', 31, { views: 520, reactions: [{ characterId: rere.id, emoji: '❤️' }] })]),
    { id: 'tg_call', type: 'phone-call', label: '', data: { app: 'telegram', callerId: rere.id, receiverId: kinan.id, state: 'ended', durationSec: 82, time: T(32), transcript: [] } },
    { id: 'tg_video_call', type: 'video-call', label: '', data: { app: 'telegram', callerId: rere.id, receiverId: kinan.id, state: 'ongoing', durationSec: 34, time: T(34), transcript: [{ id: 'tg_say1', speakerId: rere.id, text: 'Udah ketemu martabaknya?' }, { id: 'tg_say2', speakerId: kinan.id, text: 'Udah!' }] } },
    tg('tg_after_call', 'tg_private', [m(rere, 'akhirnya ketemu juga!', 35)]),
    { id: 'tg_notification', type: 'notification', label: '', data: { app: 'telegram', kind: 'chat', characterId: rere.id, title: 'Rere', body: 'Martabaknya jangan lupa dibagi!', time: T(36) } },
  );
  rere.accounts.push({ id: 'acc_rere_tg', platform: 'telegram', handle: 'renatawjy', displayName: 'Rere', bio: 'lagi deadline ☕', verified: false, isPrivate: false, followers: 0, following: 0 });
  kinan.accounts.push({ id: 'acc_kinan_tg', platform: 'telegram', handle: 'kinanprmswr', displayName: 'Kinan', bio: 'desain, kopi, deadline', verified: false, isPrivate: false, followers: 0, following: 0 });
  rere.appAvatars = { telegram: 'ast_rere-tg' };
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { ...(kinan.device?.chatBackgrounds ?? {}), telegram: 'ast_latar-tg' } };
`,
].join("\n");

/* Discord: project-level server setup plus direct messages, text/voice channels and member profiles. */
const DISCORD = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("sampul", "covers/imgSongCover.jpg", "attachment"),
  pic("stiker", "stickers/sticker-laugh.webp", "attachment"),
  pic("bagas-discord", "avatars/avBagasDiscord.jpg", "avatar"),
  pic("latar-discord", "wallpapers/bgLineKinan.jpg", "wallpaper"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Hari Pertama';
  Object.assign(ch.scenes[0], { title: 'Mabar malam', povCharacterId: bagas.id, blocks: [] });
  const T = m => '2026-12-18T21:' + String(m).padStart(2, '0');
  pr.discordServers = [{ id: 'discord_server', name: 'Markas Mabar', iconAssetId: 'ast_bagas-discord',
    channels: [{ id: 'discord_umum', name: 'umum', kind: 'text', voiceMemberIds: [], speakingId: '' }, { id: 'discord_ranked', name: 'cari-tim', kind: 'text', voiceMemberIds: [], speakingId: '' }, { id: 'discord_voice', name: 'Ruang Mabar', kind: 'voice', voiceMemberIds: [bagas.id, kinan.id, rere.id], speakingId: rere.id }],
    roles: [{ id: 'discord_admin', name: 'Admin', color: '#f1c40f' }, { id: 'discord_support', name: 'Support Andalan', color: '#5865f2' }],
    members: [{ characterId: kinan.id, roleId: 'discord_admin', status: 'online', customStatus: 'main ranked nanti malam' }, { characterId: bagas.id, roleId: 'discord_support', status: 'dnd', customStatus: 'jangan ganggu kerja' }, { characterId: rere.id, roleId: 'discord_support', status: 'idle', customStatus: 'lagi cari tim' }, { characterId: joko.id, roleId: '', status: 'offline', customStatus: '' }]
  }];
  let n = 0;
  const channelMessage = (who, text, min, extra = {}) => ({ id: 'discord_channel_' + ++n, authorId: who.id, text, time: T(min), reactions: [], ...extra });
  const first = channelMessage(kinan, 'malam, ada yang mau mabar?', 1, { reactions: [{ emoji: '🔥', count: 3 }] });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'discord', title, participantIds: people.map(c => c.id), isGroup: people.length > 2, isChannel: false, pinned: false, muted: false, description: '', subscribers: 0, ...extra });
  conv('discord_dm', '', [bagas, rere]);
  conv('discord_group', 'Tim Ranked', [bagas, rere, kinan], { pinned: true, muted: true });
  const msg = (who, text, min, extra = {}) => ({ id: 'discord_msg_' + ++n, senderId: who.id, kind: 'text', text, time: T(min), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const dm = (id, conversationId, messages, extra = {}) => ({ id, type: 'discord', label: '', data: { conversationId, messages, ...extra } });
  const asked = msg(rere, 'main jam 9?', 15);
  ch.scenes[0].blocks.push(
    { id: 'discord_channel_block', type: 'discord-message', label: '', data: { serverId: 'discord_server', channelId: 'discord_umum', messages: [first, channelMessage(rere, 'aku siap!', 2), channelMessage(bagas, 'ikut satu game ya', 3, { replyToId: first.id, reactions: [{ emoji: '😂', count: 2 }, { emoji: '🎮', count: 1 }] })] } },
    dm('discord_text', 'discord_dm', [msg(rere, 'bagas on?', 5), msg(bagas, 'iya, tunggu sebentar', 6), msg(rere, 'oke masuk room ya', 7)]),
    dm('discord_photo', 'discord_dm', [msg(rere, 'makan dulu', 8, { kind: 'image', attachmentAssetId: 'ast_martabak' }), msg(bagas, 'aku di depan pintu', 9, { kind: 'video', attachmentAssetId: 'ast_pintu', durationSec: 8 })]),
    dm('discord_voice', 'discord_dm', [msg(bagas, '', 10, { kind: 'voice', durationSec: 12 }), msg(rere, '', 11, { kind: 'sticker', attachmentAssetId: 'ast_stiker' })]),
    dm('discord_loc_song', 'discord_dm', [msg(rere, 'Kemuning Tower B', 12, { kind: 'location', live: true }), msg(bagas, 'Lampu Kota — Sore Hari', 13, { kind: 'song', attachmentAssetId: 'ast_sampul' })]),
    dm('discord_doc', 'discord_dm', [msg(bagas, 'Jadwal Mabar.pdf', 14, { kind: 'document', fileSize: '1,2 MB', pages: 2 }), msg(rere, 'Rere bergabung dengan percakapan', 14, { kind: 'system' })]),
    dm('discord_adv', 'discord_dm', [asked, msg(bagas, 'jam sembilan lewat sepuluh', 16, { replyToId: asked.id, reactions: [{ characterId: rere.id, emoji: '😂' }], edited: true }), msg(bagas, 'eh salah jadwal', 17, { unsent: true })], { typingCharacterId: rere.id }),
    dm('discord_group_block', 'discord_group', [msg(kinan, 'siap main?', 18), msg(rere, 'aku support', 19), msg(bagas, 'oke, masuk room', 20)]),
    { id: 'discord_notice', type: 'notification', label: '', data: { app: 'discord', kind: 'chat', characterId: rere.id, title: 'Rere', body: 'Ayo masuk voice channel!', time: T(21) } }
  );
  bagas.accounts.push({ id: 'discord_account_bagas', platform: 'discord', handle: 'bgsm', displayName: 'Bagas', bio: 'Support andalan, jangan ajak ranked jam kerja.', verified: false, isPrivate: false, followers: 0, following: 0 });
  bagas.appAvatars = { discord: 'ast_bagas-discord' };
  bagas.device = { ...(bagas.device ?? {}), chatBackgrounds: { ...(bagas.device?.chatBackgrounds ?? {}), discord: 'ast_latar-discord' } };
`,
].join("\n");

/*
 * Snapchat: Rere and Kinan keep their streak going, on Kinan's phone. Block order: 0 chat with streak and friend emoji ·
 * 1 Snap from Rere, not opened yet · 2 Snap Kinan sent: opened, screenshot · 3 video Snap with big text, replayed ·
 * 4 Snap to Kinan's story · 5 chat kinds, saved, edited, deleted, typing · 6 group chat.
 */
const SNAPCHAT = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("rere-snap", "avatars/avDaun.jpg", "avatar"),
  pic("latar-snap", "wallpapers/bgLineKinan.jpg", "wallpaper"),
  pic("ketawa", "stickers/sticker-laugh.webp", "attachment"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Runtunan';
  Object.assign(ch.scenes[0], { title: 'Snap malam', summary: 'Rere dan Kinan menjaga streak, sambil kepo soal Bagas.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-18T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_sc' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  const conv = (id, title, people, extra = {}) => pr.conversations.push({ id, app: 'snapchat', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, ...extra });
  conv('cnv_sc', '', [kinan, rere], { streak: 128, friendEmoji: '💛', deleteAfter: '24h' });
  conv('cnv_scgrup', 'Kos Lama 🏠', [kinan, rere, bagas]);
  const sc = (id, conversationId, messages, extra = {}) => ({ id, type: 'snapchat', label: '', data: { conversationId, messages, ...extra } });
  const snap = (id, data) => ({ id, type: 'snap', label: '', data: { receiverIds: [], toStory: false, media: 'photo', caption: '', timerSec: 5, opened: false, screenshot: false, ...data } });
  ch.scenes[0].blocks.push(
    sc('blk_sc_chat', 'cnv_sc', [
      msg(rere, 'KINAN', [21, 0]),
      msg(kinan, 'apaa', [21, 1]),
      msg(rere, 'buka snap aku sekarang', [21, 1]),
    ]),
    snap('blk_sc_masuk', { senderId: rere.id, receiverIds: [kinan.id], assetId: 'ast_martabak', caption: 'martabak siapa nih 👀', time: T(21, 2) }),
    snap('blk_sc_kirim', { senderId: kinan.id, receiverIds: [rere.id], assetId: 'ast_pintu', caption: 'unit sebelah', opened: true, screenshot: true, time: T(21, 4) }),
    snap('blk_sc_video', { senderId: kinan.id, receiverIds: [rere.id], media: 'video', assetId: 'ast_hujan', caption: 'MALAM INI HUJAN', captionStyle: 'big', timerSec: 0, opened: true, replayed: true, time: T(21, 6) }),
    snap('blk_sc_story', { senderId: kinan.id, toStory: true, assetId: 'ast_hujan', caption: 'hujan terus 🌧️', timerSec: 0, viewerIds: [rere.id, bagas.id], time: T(21, 8) }),
    sc('blk_sc_pesan', 'cnv_sc', [
      msg(kinan, 'nih buktinya', [21, 10], { kind: 'image', attachmentAssetId: 'ast_martabak', saved: true }),
      msg(rere, '', [21, 11], { kind: 'voice', durationSec: 7 }),
      msg(rere, '', [21, 11], { kind: 'sticker', attachmentAssetId: 'ast_ketawa' }),
      msg(kinan, 'cuma tetangga, beneran', [21, 12], { edited: true }),
      msg(kinan, 'tapi dia lucu sih', [21, 13], { unsent: true }),
    ], { typingCharacterId: rere.id }),
    sc('blk_sc_grup', 'cnv_scgrup', [
      msg(rere, 'GUYS. Kinan punya tetangga baru', [21, 20]),
      msg(bagas, 'halo, saya tetangganya 👋', [21, 21]),
      msg(kinan, 'RERE.', [21, 21]),
    ]),
  );
  rere.accounts.push({ id: 'acc_rere_sc', platform: 'snapchat', handle: 'rere.wjy', displayName: 'Rere', bio: '', verified: false, isPrivate: false, followers: 0, following: 0 });
  rere.appAvatars = { snapchat: 'ast_rere-snap' };
  kinan.device = { ...(kinan.device ?? {}), chatBackgrounds: { snapchat: 'ast_latar-snap' } };
`,
].join("\n");

/*
 * TikTok: Bagas posts about the martabak at his door, on Kinan's phone. Block order: 0 Bagas's video with stats and
 * comments · 1 Kinan's photo-mode post, pinned · 2 Bagas answers a comment with a video · 3 a comment added later ·
 * 4 TikTok DM sharing the video · 5 Bagas follows Kinan · 6 Kinan opens Bagas's profile.
 */
const TIKTOK = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("bagas-tt", "avatars/avBagasDiscord.jpg", "avatar"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Viral';
  Object.assign(ch.scenes[0], { title: 'Masuk FYP', summary: 'Video Bagas soal martabak nyasar masuk FYP.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-19T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const c = (id, who, text, at, likes, extra = {}) => ({ id, authorId: who.id, text, time: T(...at), likes, ...extra });
  const video = (id, data) => ({ id, type: 'tiktok-video', label: '', data: { sound: '', likes: 0, shares: 0, saves: 0, comments: [], ...data } });
  ch.scenes[0].blocks.push(
    video('blk_tt_video', {
      authorId: bagas.id, coverAssetId: 'ast_pintu', caption: 'tetangga baru pesen martabak, nyampenya ke unit gue 😭 #tetangga #martabak', sound: 'suara asli - bagasmahendra',
      time: T(19, 0), likes: 12400, shares: 320, saves: 890, views: 98000, commentCount: 412, location: 'Jakarta',
      likedByIds: [kinan.id], repostedByIds: [rere.id],
      comments: [c('cm_tt1', rere, 'INI KINAN BUKAN SIH 😭', [19, 5], 230), c('cm_tt2', bagas, 'siapa tuh 👀', [19, 6], 88, { replyToId: 'cm_tt1' }), c('cm_tt3', kinan, 'martabaknya enak ga mas', [19, 8], 41)],
    }),
    video('blk_tt_foto', {
      authorId: kinan.id, coverAssetId: 'ast_hujan', photoAssetIds: ['ast_martabak', 'ast_pintu'], caption: 'photo dump minggu ini 🌧️', sound: 'Lampu Kota - Sore Hari',
      time: T(20, 0), likes: 340, shares: 4, saves: 12, pinned: true,
    }),
    video('blk_tt_balas', {
      authorId: bagas.id, coverAssetId: 'ast_martabak', caption: 'jawaban buat yang nanya martabaknya punya siapa', sound: 'suara asli - bagasmahendra',
      time: T(20, 30), likes: 8900, shares: 150, saves: 300, replyTo: { authorId: rere.id, text: 'INI KINAN BUKAN SIH 😭' },
    }),
    { id: 'blk_tt_komentar', type: 'social-comments', label: '', data: { platform: 'tiktok', targetBlockId: 'blk_tt_video', comments: [c('cm_tt4', kinan, 'itu martabak aku ya mas 😤', [21, 0], 1200)] } },
  );
  pr.conversations.push({ id: 'cnv_tt', app: 'tiktok', title: '', isGroup: false, participantIds: [kinan.id, bagas.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  ch.scenes[0].blocks.push(
    { id: 'blk_tt_dm', type: 'direct-message', label: '', data: { conversationId: 'cnv_tt', messages: [
      { id: 'msg_tt1', senderId: kinan.id, kind: 'post', text: 'ini kamu ya mas?', postBlockId: 'blk_tt_video', time: T(21, 5), status: 'read', reactions: [], edited: false, unsent: false },
      { id: 'msg_tt2', senderId: bagas.id, kind: 'text', text: 'maaf ya, viral 🙏', time: T(21, 6), status: 'read', reactions: [{ characterId: kinan.id, emoji: '😂' }], edited: false, unsent: false },
    ] } },
    { id: 'blk_tt_follow', type: 'social-follow', label: '', data: { platform: 'tiktok', followerId: bagas.id, followedId: kinan.id, time: T(21, 10) } },
    { id: 'blk_tt_profil', type: 'social-profile', label: '', data: { platform: 'tiktok', characterId: bagas.id, time: T(21, 15) } },
  );
  bagas.accounts.push({ id: 'acc_bagas_tt', platform: 'tiktok', handle: 'bagasmahendra', displayName: 'Bagas', bio: 'UI designer · unit 1208', verified: false, isPrivate: false, followers: 12300, following: 210 });
  kinan.accounts.push({ id: 'acc_kinan_tt', platform: 'tiktok', handle: 'kinanprmswr', displayName: 'Kinan', bio: 'desain, kopi, deadline', verified: false, isPrivate: false, followers: 820, following: 300 });
  bagas.appAvatars = { tiktok: 'ast_bagas-tt' };
`,
].join("\n");

/*
 * Threads: Kinan writes about the martabak, on Kinan's phone. Block order: 0 Kinan's post with photo, topic and a reply
 * thread · 1 Bagas's poll, reposted by Rere · 2 Rere quotes Kinan's post · 3 replies added later · 4 Bagas follows
 * Kinan · 5 Kinan opens Bagas's profile.
 */
const THREADS = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("bagas-th", "avatars/avBagasDiscord.jpg", "avatar"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Utas Martabak';
  Object.assign(ch.scenes[0], { title: 'Curhat di Threads', summary: 'Kinan curhat soal martabak di Threads.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-19T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const c = (id, who, text, at, likes, extra = {}) => ({ id, authorId: who.id, text, time: T(...at), likes, ...extra });
  const post = (id, data) => ({ id, type: 'threads-post', label: '', data: { mediaAssetIds: [], replies: 0, reposts: 0, quotes: 0, likes: 0, likedByIds: [], replyThread: [], ...data } });
  ch.scenes[0].blocks.push(
    post('blk_th_post', {
      authorId: kinan.id, text: 'dear tetangga unit 1208, martabaknya jangan dihabisin dulu 😭', mediaAssetIds: ['ast_martabak'], topic: 'Kehidupan Apartemen',
      time: T(19, 0), likes: 1200, replies: 56, reposts: 30, quotes: 8, likedByIds: [bagas.id],
      replyThread: [c('rp_th1', bagas, 'udah kemakan separuh, maaf 🙏', [19, 5], 300), c('rp_th2', rere, 'AKU SAKSINYA', [19, 6], 120, { replyToId: 'rp_th1' })],
    }),
    post('blk_th_poll', {
      authorId: bagas.id, text: 'ganti rugi martabaknya enaknya yang mana?', time: T(19, 30), likes: 410, replies: 20, repostedById: rere.id,
      poll: { options: [{ id: 'opt_manis', text: 'Manis keju', votes: 120 }, { id: 'opt_telor', text: 'Telor spesial', votes: 95 }], hoursLeft: 12, myVoteId: 'opt_manis' },
    }),
    post('blk_th_kutip', { authorId: rere.id, text: 'akhirnya ada yang bikin Kinan nulis panjang', time: T(20, 0), likes: 88, quoteOfBlockId: 'blk_th_post' }),
    { id: 'blk_th_balasan', type: 'social-comments', label: '', data: { platform: 'threads', targetBlockId: 'blk_th_post', comments: [c('rp_th3', kinan, 'besok aku ketok pintunya ya mas', [20, 30], 64)] } },
    { id: 'blk_th_follow', type: 'social-follow', label: '', data: { platform: 'threads', followerId: bagas.id, followedId: kinan.id, time: T(20, 40) } },
    { id: 'blk_th_profil', type: 'social-profile', label: '', data: { platform: 'threads', characterId: bagas.id, time: T(20, 45) } },
  );
  bagas.accounts.push({ id: 'acc_bagas_th', platform: 'threads', handle: 'bagasmahendra', displayName: 'Bagas Mahendra', bio: 'UI designer · unit 1208', verified: false, isPrivate: false, followers: 3400, following: 180 });
  kinan.accounts.push({ id: 'acc_kinan_th', platform: 'threads', handle: 'kinanprmswr', displayName: 'Kinan', bio: 'desain, kopi, deadline', verified: false, isPrivate: false, followers: 900, following: 310 });
  bagas.appAvatars = { threads: 'ast_bagas-th' };
`,
].join("\n");

/*
 * YouTube: Bagas's channel after the martabak went viral, on Kinan's phone. Block order: 0 video with comments and a
 * pinned comment · 1 Short · 2 live stream with live chat and a Super Chat · 3 a comment added later · 4 Kinan opens
 * Bagas's channel.
 */
const YOUTUBE = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("bagas-yt", "avatars/avBagasDiscord.jpg", "avatar"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Kanal Tetangga';
  Object.assign(ch.scenes[0], { title: 'Nonton kanal Bagas', summary: 'Kinan menemukan kanal YouTube Bagas.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-20T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const c = (id, who, text, at, likes, extra = {}) => ({ id, authorId: who.id, text, time: T(...at), likes, ...extra });
  const yt = (id, data) => ({ id, type: 'youtube-video', label: '', data: { description: '', views: 0, likes: 0, durationSec: 240, comments: [], ...data } });
  ch.scenes[0].blocks.push(
    yt('blk_yt_video', {
      authorId: bagas.id, kind: 'video', title: 'Room tour unit 1208 (yang martabaknya nyasar)', description: 'Akhirnya bikin room tour. Iya, ini unit yang dapet martabak nyasar 😅', thumbnailAssetId: 'ast_pintu',
      views: 45000, likes: 3200, durationSec: 612, time: T(10, 0), pinnedCommentId: 'cm_yt2',
      comments: [c('cm_yt1', rere, 'INI YANG VIRAL ITU 😭', [10, 30], 120), c('cm_yt2', kinan, 'martabaknya kapan dibalikin mas', [11, 0], 980, { creatorLiked: true }), c('cm_yt3', bagas, 'besok ya, janji 🙏', [11, 5], 400, { replyToId: 'cm_yt2' })],
    }),
    yt('blk_yt_short', { authorId: bagas.id, kind: 'short', title: 'POV: martabak tetangga nyasar ke unit kamu', thumbnailAssetId: 'ast_martabak', views: 210000, likes: 18000, durationSec: 28, time: T(12, 0),
      comments: [c('cm_yt4', rere, 'aku tau ini siapa 👀', [12, 10], 2300)] }),
    yt('blk_yt_live', { authorId: bagas.id, kind: 'live', title: 'Live: bikin martabak sendiri (gagal)', thumbnailAssetId: 'ast_hujan', views: 1200, likes: 340, time: T(20, 0),
      comments: [c('cm_yt5', rere, 'GOSONG MAS', [20, 5], 0), c('cm_yt6', kinan, 'semangat mas 🔥', [20, 6], 0, { superChat: 'Rp50.000' })] }),
    { id: 'blk_yt_komentar', type: 'social-comments', label: '', data: { platform: 'youtube', targetBlockId: 'blk_yt_video', comments: [c('cm_yt7', kinan, 'update: martabaknya sudah dibalikin, enak 👍', [21, 0], 1500)] } },
    { id: 'blk_yt_kanal', type: 'social-profile', label: '', data: { platform: 'youtube', characterId: bagas.id, time: T(21, 10) } },
  );
  bagas.accounts.push({ id: 'acc_bagas_yt', platform: 'youtube', handle: 'bagasmahendra', displayName: 'Bagas Mahendra', bio: 'Desain, apartemen, dan kadang masak.', verified: false, isPrivate: false, followers: 52000, following: 0 });
  bagas.appAvatars = { youtube: 'ast_bagas-yt' };
`,
].join("\n");

/*
 * Facebook: the building's Facebook, on Kinan's phone. Block order: 0 Rere's text post on a colour with feeling and
 * reactions · 1 Bagas's post with photos in the residents' group, tagging Kinan · 2 Kinan shares a link, friends only ·
 * 3 a comment added later · 4 Bagas sends a friend request · 5 Messenger chat.
 */
const FACEBOOK = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("bagas-fb", "avatars/avBagasDiscord.jpg", "avatar"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Grup Warga';
  Object.assign(ch.scenes[0], { title: 'Heboh di grup', summary: 'Martabak nyasar jadi bahan obrolan di Facebook.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-20T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const c = (id, who, text, at, likes, extra = {}) => ({ id, authorId: who.id, text, time: T(...at), likes, ...extra });
  const R = (r = {}) => ({ like: 0, love: 0, care: 0, haha: 0, wow: 0, sad: 0, angry: 0, ...r });
  const fb = (id, data) => ({ id, type: 'facebook-post', label: '', data: { text: '', photoAssetIds: [], linkUrl: '', linkTitle: '', groupId: '', taggedIds: [], feeling: '', location: '', privacy: 'public', background: 'none', shares: 0, comments: [], reactions: R(), ...data } });
  pr.facebookGroups = [{ id: 'fbg_tower', name: 'Warga Kemuning Tower B', coverAssetId: 'ast_hujan', memberIds: [kinan.id, bagas.id, rere.id, joko.id], adminIds: [joko.id], extraMembers: 240, isPrivate: true }];
  ch.scenes[0].blocks.push(
    fb('blk_fb_teks', { authorId: rere.id, text: 'siapa yang martabaknya nyasar semalem? 😂', background: 'purple', feeling: '😆 merasa geli', time: T(9, 0), reactions: R({ like: 40, haha: 85, love: 12 }), shares: 3,
      comments: [c('cm_fb1', bagas, 'saya yang kebagian 🙋', [9, 10], 22), c('cm_fb2', kinan, 'RERE.', [9, 12], 31, { replyToId: 'cm_fb1' })] }),
    fb('blk_fb_grup', { authorId: bagas.id, groupId: 'fbg_tower', text: 'Info: ada martabak nyasar di depan unit 1208, pemiliknya sudah ketemu 🙏', photoAssetIds: ['ast_pintu', 'ast_martabak'], taggedIds: [kinan.id], location: 'Kemuning Tower B', time: T(10, 0), reactions: R({ like: 120, care: 8, haha: 30 }), shares: 6 }),
    fb('blk_fb_tautan', { authorId: kinan.id, text: 'yang di Tower B, cek jadwal ini ya', linkUrl: 'kemuningtower.id/info-air', linkTitle: 'Jadwal pemadaman air Tower B minggu ini', privacy: 'friends', time: T(11, 0), reactions: R({ like: 14 }) }),
    { id: 'blk_fb_komentar', type: 'social-comments', label: '', data: { platform: 'facebook', targetBlockId: 'blk_fb_grup', comments: [c('cm_fb3', joko, 'Mantap mas, saling jaga ya 👍', [12, 0], 18)] } },
    { id: 'blk_fb_teman', type: 'social-follow', label: '', data: { platform: 'facebook', followerId: bagas.id, followedId: kinan.id, time: T(12, 30) } },
  );
  pr.conversations.push({ id: 'cnv_fb', app: 'messenger', title: '', isGroup: false, participantIds: [kinan.id, bagas.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0, chatColor: 'purple', quickEmoji: '🧡' });
  ch.scenes[0].blocks.push({ id: 'blk_fb_messenger', type: 'direct-message', label: '', data: { conversationId: 'cnv_fb', messages: [
    { id: 'msg_fb1', senderId: bagas.id, kind: 'text', text: 'Halo Kinan, maaf ya postingannya bikin heboh 😅', time: T(13, 0), status: 'read', reactions: [], edited: false, unsent: false },
    { id: 'msg_fb2', senderId: kinan.id, kind: 'text', text: 'gapapa mas, tapi martabaknya tetap diganti ya', time: T(13, 2), status: 'read', reactions: [{ characterId: bagas.id, emoji: '😂' }], edited: false, unsent: false },
  ] } });
  bagas.accounts.push({ id: 'acc_bagas_fb', platform: 'facebook', handle: 'bagas.mahendra', displayName: 'Bagas Mahendra', bio: 'UI designer · Kemuning Tower B', verified: false, isPrivate: false, followers: 640, following: 0 });
  bagas.appAvatars = { facebook: 'ast_bagas-fb' };
`,
].join("\n");

/*
 * LinkedIn: Bagas changes jobs, on Kinan's phone. Block order: 0 Bagas's post with photo, reactions and comments ·
 * 1 Bagas viewed Kinan's profile · 2 Bagas's new job · 3 Rere joined a company · 4 LinkedIn message.
 */
const LINKEDIN = [
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("bagas-li", "avatars/avBagasDiscord.jpg", "avatar"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 4 · Kantor Baru';
  Object.assign(ch.scenes[0], { title: 'Kabar di LinkedIn', summary: 'Bagas pindah kerja, Kinan mengintip profilnya.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-21T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const c = (id, who, text, at, likes, extra = {}) => ({ id, authorId: who.id, text, time: T(...at), likes, ...extra });
  const act = (id, data) => ({ id, type: 'linkedin-activity', label: '', data: { targetId: '', company: '', title: '', ...data } });
  ch.scenes[0].blocks.push(
    { id: 'blk_li_post', type: 'linkedin-post', label: '', data: { authorId: bagas.id, text: 'Senang bisa bergabung dengan Lumbung sebagai Lead UI Designer. Terima kasih untuk tim lama, dan untuk tetangga yang selalu tanya "kerja di mana sih?" 😄', photoAssetId: 'ast_hujan', reactions: 230, reposts: 12, time: T(8, 0),
      comments: [c('cm_li1', rere, 'Selamat Mas Bagas! 🎉', [8, 30], 14), c('cm_li2', kinan, 'selamat, tetangga 👏', [9, 0], 9)] } },
    act('blk_li_lihat', { kind: 'viewed-profile', actorId: bagas.id, targetId: kinan.id, time: T(9, 30) }),
    act('blk_li_kerja', { kind: 'new-job', actorId: bagas.id, company: 'Lumbung', title: 'Lead UI Designer', time: T(10, 0) }),
    act('blk_li_gabung', { kind: 'joined', actorId: rere.id, company: 'Studio Teras', title: 'Content Strategist', time: T(10, 30) }),
  );
  pr.conversations.push({ id: 'cnv_li', app: 'linkedin', title: '', isGroup: false, participantIds: [kinan.id, bagas.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  ch.scenes[0].blocks.push({ id: 'blk_li_pesan', type: 'linkedin', label: '', data: { conversationId: 'cnv_li', messages: [
    { id: 'msg_li1', senderId: bagas.id, kind: 'text', text: 'Halo Kinan, tadi saya lihat portofoliomu. Di Lumbung lagi cari UI designer, tertarik?', time: T(11, 0), status: 'read', reactions: [], edited: false, unsent: false },
    { id: 'msg_li2', senderId: kinan.id, kind: 'text', text: 'Halo Mas Bagas, boleh, saya kirim CV ya', time: T(11, 5), status: 'read', reactions: [], edited: false, unsent: false },
  ] } });
  bagas.accounts.push({ id: 'acc_bagas_li', platform: 'linkedin', handle: 'bagasmahendra', displayName: 'Bagas Mahendra', bio: 'Lead UI Designer di Lumbung', verified: false, isPrivate: false, followers: 1200, following: 0 });
  bagas.appAvatars = { linkedin: 'ast_bagas-li' };
`,
].join("\n");

/*
 * Pinterest: Kinan's moodboard for unit 1207, on Kinan's phone. Block order: 0 group board with sections ·
 * 1 Kinan's Pin saved to it, with saves, hearts, link and comments · 2 Bagas's Pin · 3 a secret board.
 */
const PINTEREST = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("kinan-pin", "avatars/avKinanDating.jpg", "avatar"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 4 · Moodboard';
  Object.assign(ch.scenes[0], { title: 'Papan unit 1207', summary: 'Kinan menyusun moodboard unitnya.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-21T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  ch.scenes[0].blocks.push(
    { id: 'blk_pin_papan', type: 'pinterest-board', label: '', data: { ownerId: kinan.id, name: 'Unit 1207 ✨', secret: false, description: 'Ide buat unit yang hujannya kelihatan dari jendela.', time: T(19, 0),
      collaboratorIds: [rere.id], sections: [{ id: 'sec_kamar', name: 'Kamar' }, { id: 'sec_dapur', name: 'Dapur' }],
      images: [{ id: 'img_p1', assetId: 'ast_hujan', title: 'Jendela hujan', sectionId: 'sec_kamar' }, { id: 'img_p2', assetId: 'ast_pintu', title: 'Pintu kayu', sectionId: 'sec_kamar' }, { id: 'img_p3', assetId: 'ast_martabak', title: 'Meja dapur', sectionId: 'sec_dapur' }] } },
    { id: 'blk_pin_kinan', type: 'pin', label: '', data: { creatorId: kinan.id, assetId: 'ast_martabak', title: 'Martabak manis keju rumahan', description: 'Resep martabak manis teflon, empuk dan bersarang.', board: 'Unit 1207 ✨', saves: 120, likes: 45, commentCount: 8, link: 'resepkinan.example', savedByIds: [bagas.id], time: T(19, 30),
      comments: [{ id: 'cm_pin1', authorId: bagas.id, text: 'boleh minta resepnya? 🙏', time: T(19, 40), likes: 3 }] } },
    { id: 'blk_pin_bagas', type: 'pin', label: '', data: { creatorId: bagas.id, assetId: 'ast_pintu', title: 'Ide pintu unit minimalis', description: 'Pintu kayu dengan nomor unit kuningan.', board: '', saves: 30, likes: 12, savedByIds: [], comments: [], time: T(20, 0) } },
    { id: 'blk_pin_rahasia', type: 'pinterest-board', label: '', data: { ownerId: kinan.id, name: 'Rahasia 🤫', secret: true, description: '', time: T(20, 30), images: [{ id: 'img_p4', assetId: 'ast_hujan', title: '' }] } },
  );
  kinan.accounts.push({ id: 'acc_kinan_pin', platform: 'pinterest', handle: 'kinanprmswr', displayName: 'Kinan', bio: 'moodboard, desain, hujan', verified: false, isPrivate: false, followers: 410, following: 180 });
  kinan.appAvatars = { pinterest: 'ast_kinan-pin' };
`,
].join("\n");

/*
 * Phone and video calls, on Kinan's phone. Block order: 0 Bagas calling (incoming) · 1 Kinan calling Pak Joko ·
 * 2 a call in progress with captions · 3 a missed call · 4 FaceTime video with both cameras · 5 FaceTime with the
 * other camera off · 6 a WhatsApp video call · 7 missed-call notification.
 */
const CALLS = [
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 3 · Lampu Padam';
  Object.assign(ch.scenes[0], { title: 'Telepon malam', summary: 'Lampu padam, semua orang saling menelepon.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-19T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const call = (id, type, data) => ({ id, type, label: '', data: { durationSec: 0, transcript: [], ...data } });
  ch.scenes[0].blocks.push(
    call('blk_tel_masuk', 'phone-call', { app: 'phone', callerId: bagas.id, receiverId: kinan.id, state: 'incoming', time: T(21, 40) }),
    call('blk_tel_keluar', 'phone-call', { app: 'phone', callerId: kinan.id, receiverId: joko.id, state: 'ringing', time: T(21, 42) }),
    call('blk_tel_bicara', 'phone-call', { app: 'phone', callerId: bagas.id, receiverId: kinan.id, state: 'ongoing', durationSec: 125, time: T(21, 45),
      transcript: [{ id: 'tr_1', speakerId: bagas.id, text: 'Lampu di unitmu juga mati?' }, { id: 'tr_2', speakerId: kinan.id, text: 'Iya, gelap total. Mas punya senter?' }] }),
    call('blk_tel_lewat', 'phone-call', { app: 'phone', callerId: rere.id, receiverId: kinan.id, state: 'missed', time: T(21, 50) }),
    call('blk_ft_video', 'video-call', { app: 'facetime', callerId: bagas.id, receiverId: kinan.id, state: 'ongoing', durationSec: 64, time: T(22, 0), remoteAssetId: 'ast_pintu', selfAssetId: 'ast_hujan' }),
    call('blk_ft_mati', 'video-call', { app: 'facetime', callerId: rere.id, receiverId: kinan.id, state: 'ongoing', durationSec: 12, time: T(22, 10), remoteCameraOff: true }),
    call('blk_wa_vc', 'video-call', { app: 'whatsapp', callerId: bagas.id, receiverId: kinan.id, state: 'ended', durationSec: 312, time: T(22, 20) }),
    { id: 'blk_tel_notif', type: 'notification', label: '', data: { app: 'phone', title: 'Rere', body: '', characterId: rere.id, kind: 'call', call: { state: 'missed', count: 2 }, time: T(22, 30) } },
  );
`,
].join("\n");

/*
 * Notifications and the Lock Screen, on Kinan's phone. Block order: 0 WhatsApp chat notification · 1 group chat
 * notification · 2 app notification with a subtitle (email) · 3 hidden preview · 4 Lock Screen, stacked ·
 * 5 Lock Screen as a list · 6 Lock Screen as a count.
 */
const NOTIFICATIONS = [
  pic("kunci", "wallpapers/wallKinanLock.jpg", "wallpaper"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 2 · Notifikasi';
  Object.assign(ch.scenes[0], { title: 'Layar kunci Kinan', summary: 'HP Kinan penuh notifikasi soal martabak.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (h, m) => '2026-12-18T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const conv = (id, title, people) => pr.conversations.push({ id, app: 'whatsapp', title, isGroup: people.length > 2, participantIds: people.map((c) => c.id), muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  conv('cnv_n_bagas', '', [kinan, bagas]);
  conv('cnv_n_grup', 'Warga Tower B', [kinan, bagas, rere]);
  const notif = (id, data) => ({ id, type: 'notification', label: '', data: { keepBanner: true, ...data } });
  const items = [
    { id: 'ls_1', app: 'whatsapp', kind: 'chat', conversationId: 'cnv_n_bagas', characterId: bagas.id, title: '', body: 'martabaknya udah aku taruh depan pintu ya', time: T(22, 41) },
    { id: 'ls_2', app: 'whatsapp', kind: 'chat', conversationId: 'cnv_n_grup', characterId: rere.id, title: '', body: 'siapa yang pesen martabak ke 1208?', time: T(22, 43) },
    { id: 'ls_3', app: 'instagram', kind: 'app', title: '', body: 'bagasmahendra mulai mengikuti Anda.', time: T(22, 45) },
    { id: 'ls_4', app: 'mail', kind: 'app', title: 'Pengelola Tower B', subtitle: 'Jadwal pemadaman listrik', body: 'Besok pukul 09.00–12.00 listrik Tower B dipadamkan.', time: T(22, 50) },
  ];
  const lock = (id, layout) => ({ id, type: 'lock-screen', label: '', data: { time: T(23, 0), wallpaperAssetId: 'ast_kunci', notifications: items, layout } });
  ch.scenes[0].blocks.push(
    notif('blk_n_chat', { app: 'whatsapp', kind: 'chat', conversationId: 'cnv_n_bagas', characterId: bagas.id, title: '', body: 'martabaknya udah aku taruh depan pintu ya', time: T(22, 41) }),
    notif('blk_n_grup', { app: 'whatsapp', kind: 'chat', conversationId: 'cnv_n_grup', characterId: rere.id, title: '', body: 'siapa yang pesen martabak ke 1208?', time: T(22, 43) }),
    notif('blk_n_app', { app: 'mail', kind: 'app', title: 'Pengelola Tower B', subtitle: 'Jadwal pemadaman listrik', body: 'Besok pukul 09.00–12.00 listrik Tower B dipadamkan.', time: T(22, 50) }),
    notif('blk_n_rahasia', { app: 'messages', kind: 'chat', characterId: bagas.id, title: 'Bagas', body: 'aku boleh minta nomor kamu?', hidePreview: true, time: T(22, 55) }),
    lock('blk_ls_tumpuk', 'stack'),
    lock('blk_ls_daftar', 'list'),
    lock('blk_ls_jumlah', 'count'),
  );
  kinan.device = { ...(kinan.device ?? {}), lockWallpaperAssetId: 'ast_kunci' };
`,
].join("\n");

/*
 * Photos and Polaroid, on Kinan's phone. Block order: 0 a photo in Recents with location, favourite · 1 a video in an
 * album · 2 a hidden photo · 3 a recently deleted photo · 4 classic Polaroid with one photo · 5 photobooth with two
 * photos, tilted, with tape · 6 film frame on a night background with corner ornaments.
 */
const PHOTOS = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  `
  const [kinan] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 4 · Galeri';
  Object.assign(ch.scenes[0], { title: 'Isi galeri Kinan', summary: 'Foto-foto yang Kinan simpan sejak martabak nyasar.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const img = (id, data) => ({ id, type: 'image', label: '', data: { caption: '', album: 'Recents', ...data } });
  const pol = (id, data) => ({ id, type: 'polaroid', label: '', data: { topText: '', title: '', caption: '', ...data } });
  ch.scenes[0].blocks.push(
    img('blk_foto_biasa', { assetId: 'ast_hujan', caption: 'hujan pertama di unit baru', location: 'Jakarta Selatan', favorite: true, time: T(17, 21, 0) }),
    img('blk_foto_video', { assetId: 'ast_pintu', album: 'Unit 1207', videoSec: 12, time: T(17, 22, 30) }),
    img('blk_foto_rahasia', { assetId: 'ast_martabak', state: 'hidden', time: T(17, 23, 0) }),
    img('blk_foto_hapus', { assetId: 'ast_pintu', state: 'deleted', time: T(18, 8, 0) }),
    pol('blk_pol_klasik', { photoAssetIds: ['ast_martabak'], topText: 'Tetangga sejak', title: 'Kinan & Bagas', caption: 'Kamis, 17 Desember 2026', frame: 'klasik', background: 'krem' }),
    pol('blk_pol_booth', { photoAssetIds: ['ast_hujan', 'ast_pintu'], title: 'unit 1207 & 1208', caption: 'malam hujan', frame: 'photobooth', background: 'pink', tilt: -4, tape: true }),
    pol('blk_pol_film', { photoAssetIds: ['ast_hujan'], title: 'Lampu Padam', caption: '19.12.2026', frame: 'film', background: 'malam', corners: true }),
  );
`,
].join("\n");

/*
 * Email and the web, on Kinan's phone. Block order: 0 Mail inbox email (cc, flagged, unread) · 1 Gmail email with an
 * attachment, important · 2 Gmail sent email · 3 Google search with results · 4 private Bing search with pictures ·
 * 5 a web page · 6 news article.
 */
const EMAIL_WEB = [
  pic("berita", "photos/imgNews.jpg", "photo"),
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  pic("genset", "photos/imgGenset.jpg", "attachment"),
  `
  const [kinan] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 5 · Kotak masuk';
  Object.assign(ch.scenes[0], { title: 'Email dan browser Kinan', summary: 'Kinan mencari tahu soal pemadaman listrik.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const mail = (id, data) => ({ id, type: 'email', label: '', data: { unread: true, ...data } });
  const web = (id, data) => ({ id, type: 'browser', label: '', data: { query: '', pageTitle: '', body: '', results: [], ...data } });
  ch.scenes[0].blocks.push(
    mail('blk_mail_masuk', { fromName: 'Pengelola Tower B', fromAddress: 'pengelola@kemuningtower.example', toAddress: 'kinan@surel.example', cc: 'warga@kemuningtower.example', subject: 'Jadwal pemadaman listrik', body: 'Yth. Penghuni Tower B,\\n\\nBesok, Sabtu 19 Desember 2026, listrik dipadamkan pukul 09.00–12.00 untuk perawatan genset.\\n\\nTerima kasih,\\nPengelola Kemuning Tower', time: T(18, 9, 12), flagged: true }),
    mail('blk_mail_gmail', { app: 'gmail', important: true, fromName: 'Bagas Mahendra', fromAddress: 'bagas.m@surel.example', toAddress: 'kinan@surel.example', subject: 'Struk martabak semalam', body: 'Kinan, ini struknya ya. Nggak usah diganti, anggap salam kenal dari 1208.', time: T(18, 10, 4), attachments: [{ id: 'att_1', name: 'struk-martabak.jpg', size: '214 KB', assetId: 'ast_martabak' }] }),
    mail('blk_mail_kirim', { app: 'gmail', mailbox: 'sent', unread: false, fromName: 'Kinanti Prameswari', fromAddress: 'kinan@surel.example', toAddress: 'bagas.m@surel.example', subject: 'Re: Struk martabak semalam', body: 'Makasih banyak, Bagas. Lain kali aku yang traktir ya.', time: T(18, 10, 30) }),
    web('blk_web_cari', { mode: 'search', engine: 'google', url: 'google.com', query: 'martabak manis dekat kemuning tower', results: [
      { id: 'res_1', title: 'Martabak Bang Udin – Martabak Manis Legendaris', url: 'martabakbangudin.example', snippet: 'Buka 17.00–24.00. Martabak cokelat keju, ketan hitam, dan green tea. Antar ke apartemen sekitar.' },
      { id: 'res_2', title: '10 Martabak Manis Terenak di Jakarta Selatan', url: 'kulinerkota.example/martabak', snippet: 'Daftar martabak manis favorit warga, dari yang klasik sampai topping kekinian.' },
      { id: 'res_3', title: 'Kemuning Tower – Fasilitas dan Kuliner Sekitar', url: 'kemuningtower.example/sekitar', snippet: 'Kuliner malam di sekitar Kemuning Tower: martabak, nasi goreng, dan sate.' },
    ] }),
    web('blk_web_pribadi', { mode: 'search', engine: 'bing', url: 'bing.com', query: 'cara pakai genset apartemen', privateTab: true, imageAssetIds: ['ast_genset', 'ast_berita'], results: [
      { id: 'res_4', title: 'Cara Kerja Genset di Gedung Apartemen', url: 'rumahkita.example/genset', snippet: 'Genset menyala otomatis beberapa detik setelah listrik PLN padam.' },
    ] }),
    web('blk_web_halaman', { mode: 'page', url: 'kemuningtower.example/pengumuman', pageTitle: 'Pengumuman Pemadaman Listrik Tower B', body: 'Sabtu, 19 Desember 2026, pukul 09.00–12.00, listrik Tower B dipadamkan untuk perawatan genset. Lift tidak beroperasi selama pemadaman. Mohon cabut peralatan elektronik sebelum pukul 09.00.' }),
    { id: 'blk_berita', type: 'news-article', label: '', data: { outlet: 'Kabar Kota', category: 'Megapolitan', headline: 'Warga Apartemen di Jakarta Selatan Kompak Hadapi Pemadaman Listrik', subheadline: 'Penghuni saling berbagi makanan dan powerbank selama tiga jam.', author: 'Dinda Lestari', time: T(19, 14, 20), imageAssetId: 'ast_berita', imageCaption: 'Rangga, penghuni Tower B, saat listrik padam. (Kabar Kota)', url: 'kabarkota.example/megapolitan/pemadaman-tower-b', body: 'Pemadaman listrik selama tiga jam di sebuah apartemen di Jakarta Selatan justru membuat warganya makin akrab. Penghuni saling berbagi makanan, powerbank, dan cerita di lorong.', related: 'Jadwal pemadaman listrik Jakarta pekan ini\\nTips menyimpan makanan saat listrik padam' } },
  );
`,
].join("\n");

/*
 * Notes and Voice Memos, on Kinan's phone. Block order: 0 pinned note with a checklist and formatting · 1 note with
 * pictures in a folder · 2 locked note · 3 voice memo with a transcript · 4 a memo still recording.
 */
const NOTES = [
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  pic("tanaman", "photos/imgPlant1208.jpg", "attachment"),
  `
  const [kinan, bagas] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 6 · Catatan';
  Object.assign(ch.scenes[0], { title: 'Catatan Kinan', summary: 'Catatan dan rekaman suara Kinan setelah pindahan.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const note = (id, data) => ({ id, type: 'note', label: '', data: { folder: 'Notes', ...data } });
  ch.scenes[0].blocks.push(
    note('blk_note_daftar', { title: 'Belanja pindahan', pinned: true, time: T(17, 19, 40), body: '# Unit 1207\\n[x] gorden kamar\\n[x] lampu meja\\n[ ] rak sepatu\\n[ ] **galon air**\\n- tanya Pak Satpam soal parkir\\n- ~~pesan martabak~~ udah dikirim tetangga' }),
    note('blk_note_foto', { title: 'Tetangga 1208', folder: 'Tower B', time: T(18, 8, 15), body: 'Namanya Bagas. Suka tanaman, pintunya selalu ada pot monstera.', imageAssetIds: ['ast_pintu', 'ast_tanaman'] }),
    note('blk_note_kunci', { title: 'Hal yang nggak boleh Bagas tahu', locked: true, time: T(18, 23, 5), body: 'Aku yang salah tulis nomor unit waktu pesan martabak.' }),
    { id: 'blk_memo', type: 'voice-memo', label: '', data: { title: 'Kemuning Tower B 3', time: T(18, 22, 10), durationSec: 47, location: 'Kemuning Tower B', favorite: true, recording: false, transcript: [
      { id: 'tr_1', speakerId: kinan.id, text: 'Oke, latihan dulu. Halo, aku Kinan dari 1207.' },
      { id: 'tr_2', speakerId: kinan.id, text: 'Makasih ya martabaknya. Lain kali aku yang traktir.' },
      { id: 'tr_3', speakerId: bagas.id, text: 'Kinan? Kamu ngomong sama siapa?' },
    ] } },
    { id: 'blk_memo_rekam', type: 'voice-memo', label: '', data: { title: 'Rekaman Baru', time: T(18, 22, 30), durationSec: 12, location: '', recording: true, transcript: [] } },
  );
`,
].join("\n");

/*
 * Calendar, Reminders and alarms, on Kinan's phone. Block order: 0 own event (location, notes, colour, repeat, alert,
 * invitees) · 1 invitation from Bagas, not answered · 2 reminder list · 3 alarm set for weekdays · 4 alarm ringing.
 */
const CALENDAR = `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 7 · Jadwal';
  Object.assign(ch.scenes[0], { title: 'Jadwal Kinan', summary: 'Minggu pertama Kinan di Tower B.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  ch.scenes[0].blocks.push(
    { id: 'blk_cal_acara', type: 'calendar-event', label: '', data: { title: 'Rapat warga Tower B', time: T(20, 19, 30), durationMin: 90, allDay: false, location: 'Lobi Tower B', notes: 'Bahas jadwal genset dan parkir motor.', color: 'green', calendarName: 'Tower B', repeat: 'monthly', alertMin: 30, inviteeIds: [rere.id] } },
    { id: 'blk_cal_undangan', type: 'calendar-event', label: '', data: { title: 'Makan martabak bareng', time: T(21, 20, 0), durationMin: 60, allDay: false, location: 'Unit 1208', notes: 'Kali ini aku yang pesan, nomornya nggak salah.', color: 'orange', invitedById: bagas.id } },
    { id: 'blk_pengingat', type: 'reminder', label: '', data: { listName: 'Pindahan', color: 'orange', time: T(19, 8, 0), items: [
      { id: 'rm_1', text: 'Bayar IPL bulan ini', done: true, due: 'Kemarin' },
      { id: 'rm_2', text: 'Kembalikan wadah martabak ke 1208', done: false, due: 'Hari ini 19.00', flagged: true, priority: 3, notes: 'Cuci dulu wadahnya' },
      { id: 'rm_3', text: 'Cabut charger sebelum listrik padam', done: false, due: 'Sabtu 08.30', priority: 2 },
      { id: 'rm_4', text: 'Beli rak sepatu', done: false, due: '' },
    ] } },
    { id: 'blk_alarm', type: 'alarm', label: '', data: { alarmTime: '06:30', label: 'Kerja', time: T(18, 23, 40), enabled: true, ringing: false, repeat: [1, 2, 3, 4, 5] } },
    { id: 'blk_alarm_bunyi', type: 'alarm', label: '', data: { alarmTime: '08:30', label: 'Cabut charger!', time: T(19, 8, 30), enabled: true, ringing: true } },
  );
`;

/*
 * Location, on Kinan's phone. Block order: 0 a place shared once · 1 live location on a route, walking · 2 arrived ·
 * 3 a ride, to show the map design picker.
 */
const LOCATION = `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 8 · Di mana kamu?';
  Object.assign(ch.scenes[0], { title: 'Lokasi Bagas', summary: 'Kinan memantau Bagas yang menjemput martabak.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const loc = (id, data) => ({ id, type: 'location', label: '', data: { placeName: '', address: '', live: false, destination: '', etaMinutes: 0, arrived: false, ...data } });
  ch.scenes[0].blocks.push(
    loc('blk_loc_sekali', { personId: rere.id, placeName: 'Kopi Lantai Dua', category: 'Kafe', address: 'Jl. Kemuning Raya No. 12, Jakarta Selatan', time: T(21, 18, 40) }),
    loc('blk_loc_live', { personId: bagas.id, placeName: 'Martabak Bang Udin', address: 'Jl. Kemuning Raya No. 40', live: true, destination: 'Kemuning Tower B', etaMinutes: 8, transport: 'walk', distanceKm: 0.6, time: T(21, 19, 50) }),
    loc('blk_loc_tiba', { personId: bagas.id, placeName: 'Kemuning Tower B', category: 'Apartemen', address: 'Jl. Kemuning Raya No. 1', arrived: true, time: T(21, 19, 58) }),
    loc('blk_loc_ojek', { personId: kinan.id, placeName: 'Kemuning Tower B', live: true, destination: 'Stasiun Tebet', etaMinutes: 14, transport: 'ride', distanceKm: 4.2, time: T(22, 7, 15) }),
  );
`;

/*
 * Gojek / Grab, on Kinan's phone. Block order: 0 chat with the driver · 1 ride, driver on the way · 2 car ride on the
 * trip · 3 ride done, rated · 4 GoFood for someone else, on the way · 5 cancelled ride (shown with the Grab look).
 */
const RIDE = [
  pic("gerbang", "photos/imgStairs.jpg", "attachment"),
  pic("joko", "avatars/avJoko.jpg", "avatar"),
  `
  const [kinan, bagas, , joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 9 · Ojol';
  Object.assign(ch.scenes[0], { title: 'Pesan ojol', summary: 'Kinan naik ojek dan kirim makanan ke Bagas.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_rd' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  pr.conversations.push({ id: 'cnv_ride', app: 'ride', title: '', isGroup: false, participantIds: [kinan.id, joko.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  const trip = (id, data) => ({ id, type: 'ride-trip', label: '', data: { passengerId: kinan.id, driverName: 'Pak Joko', driverPhotoAssetId: 'ast_joko', plate: 'B 4127 KMN', vehicle: 'Honda Beat Hitam', kind: 'motor', from: 'Kemuning Tower B', to: 'Stasiun Tebet', status: 'coming', etaMinutes: 4, fare: 18000, payment: 'wallet', tip: 0, rating: 0, review: '', ...data } });
  ch.scenes[0].blocks.push(
    { id: 'blk_ride_chat', type: 'ride', label: '', data: { conversationId: 'cnv_ride', messages: [
      msg(joko, 'Mbak, saya sudah di depan gerbang ya', [22, 7, 18]),
      msg(joko, '', [22, 7, 18], { kind: 'image', attachmentAssetId: 'ast_gerbang' }),
      msg(kinan, 'Siap Pak, saya turun sekarang 🙏', [22, 7, 19]),
      msg(joko, 'Baik Mbak, helm sudah saya siapkan', [22, 7, 19]),
    ] } },
    trip('blk_ride_datang', { time: T(22, 7, 15) }),
    trip('blk_ride_mobil', { kind: 'mobil', vehicle: 'Toyota Avanza Silver', plate: 'B 1983 TBT', status: 'on-trip', etaMinutes: 12, fare: 42000, time: T(22, 7, 25) }),
    trip('blk_ride_selesai', { status: 'done', etaMinutes: 0, tip: 5000, rating: 5, review: 'Ramah, helmnya wangi, nunggu di gerbang 🙏', time: T(22, 7, 40) }),
    { id: 'blk_food', type: 'food-order', label: '', data: { ordererId: kinan.id, recipientId: bagas.id, restaurant: 'Martabak Bang Udin', items: [
      { id: 'fi_1', name: 'Martabak Cokelat Keju', qty: 1, price: 65000 },
      { id: 'fi_2', name: 'Teh Tarik', qty: 2, price: 15000 },
    ], note: 'Antar ke unit 1208 ya, bukan 1207 😅', driverName: 'Pak Joko', driverPhotoAssetId: 'ast_joko', plate: 'B 4127 KMN', status: 'delivering', deliveryFee: 9000, discount: 20000, payment: 'wallet', etaMinutes: 10, time: T(22, 19, 30) } },
    trip('blk_ride_batal', { status: 'cancelled', cancelledBy: 'driver', from: 'Stasiun Tebet', to: 'Kemuning Tower B', time: T(22, 18, 5) }),
  );
`,
].join("\n");

/*
 * Online shopping, on Kinan's phone. Block order: 0 chat with the seller · 1 product page with reviews · 2 the same kind
 * of product found in Bagas's cart · 3 secret-gift order details · 4 parcel tracking, delivered.
 */
const SHOP = [
  pic("daun", "avatars/avDaun.jpg", "avatar"),
  pic("monstera", "photos/imgMonstera.jpg", "attachment"),
  pic("tanaman", "photos/imgPlant1208.jpg", "attachment"),
  pic("rak", "photos/imgShelf.jpg", "attachment"),
  pic("pintu", "photos/imgDoor1208.jpg", "attachment"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  const daun = { ...JSON.parse(JSON.stringify(joko)), id: 'chr_daun', name: 'Daun Kecil', displayName: 'Daun Kecil', username: 'daunkecil', role: 'supporting', phone: '+62 841-7714-0606', avatarAssetId: 'ast_daun', color: '#4F9D69' };
  pr.characters.push(daun);
  ch.title = 'Bab 10 · Hadiah';
  Object.assign(ch.scenes[0], { title: 'Hadiah untuk 1208', summary: 'Kinan diam-diam membelikan Bagas tanaman.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_sh' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  pr.conversations.push({ id: 'cnv_shop', app: 'shop', title: '', isGroup: false, participantIds: [kinan.id, daun.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  const product = (id, data) => ({ id, type: 'product', label: '', data: { name: 'Monstera Deliciosa Pot Keramik', price: 149000, originalPrice: 189000, photoAssetIds: ['ast_monstera', 'ast_tanaman'], shop: 'Daun Kecil', shopBadge: 'star-plus', location: 'Kota Jakarta Selatan', variants: ['Pot Putih', 'Pot Terakota'], freeShipping: true, cod: true, rating: 4.9, sold: 1240, description: 'Monstera sehat tinggi 40 cm, sudah termasuk pot keramik dan media tanam.', inCartOfId: '', time: T(23, 21, 0), reviews: [], ...data } });
  const order = (id, data) => ({ id, type: 'shop-order', label: '', data: { buyerId: kinan.id, recipientId: bagas.id, hideRecipient: true, address: 'Kemuning Tower B, Unit 1208, Jakarta Selatan', productName: 'Monstera Deliciosa Pot Keramik', productPhotoAssetId: 'ast_monstera', variant: 'Pot Putih', qty: 1, price: 149000, shippingFee: 12000, discount: 12000, payment: 'shopeepay', shop: 'Daun Kecil', shopBadge: 'star-plus', status: 'shipped', view: 'detail', courier: 'SPX Standard', courierName: '', tracking: 'SPX8412077140', eta: '26 - 27 Des', receivedBy: '', events: [], time: T(23, 21, 30), ...data } });
  ch.scenes[0].blocks.push(
    { id: 'blk_shop_chat', type: 'shop', label: '', data: { conversationId: 'cnv_shop', messages: [
      msg(kinan, 'Kak, monstera yang pot putih masih ada?', [23, 20, 41]),
      msg(daun, 'Masih ada Kak, ini foto aslinya ya 🌿', [23, 20, 43]),
      msg(daun, '', [23, 20, 43], { kind: 'image', attachmentAssetId: 'ast_monstera' }),
      msg(kinan, 'Bisa kirim tanpa nama pengirim? Buat hadiah 🙈', [23, 20, 45]),
      msg(daun, 'Bisa Kak, nanti kami samarkan ya', [23, 20, 46]),
    ] } },
    product('blk_produk', { reviews: [
      { id: 'rv_1', authorId: rere.id, stars: 5, text: 'Daunnya besar dan sehat, packing aman banget!', variant: 'Pot Putih', photoAssetId: 'ast_tanaman' },
      { id: 'rv_2', authorId: joko.id, stars: 4, text: 'Sampai cepat, potnya sedikit lecet.', variant: 'Pot Terakota' },
    ] }),
    product('blk_keranjang', { name: 'Rak Tanaman Kayu 3 Susun', price: 225000, originalPrice: 0, photoAssetIds: ['ast_rak'], variants: ['Natural', 'Hitam'], inCartOfId: bagas.id, rating: 4.7, sold: 310, description: 'Rak kayu pinus untuk tanaman indoor.' }),
    order('blk_pesanan', {}),
    order('blk_lacak', { view: 'tracking', status: 'delivered', courierName: 'Bayu', receivedBy: 'pos satpam', proofPhotoAssetId: 'ast_pintu', time: T(26, 14, 10), events: [
      { id: 'ev_1', time: T(24, 9, 0), text: 'Pesanan diserahkan ke jasa kirim.' },
      { id: 'ev_2', time: T(25, 22, 15), text: 'Pesanan tiba di lokasi transit Jakarta Selatan Hub.' },
      { id: 'ev_3', time: T(26, 14, 10), text: 'Pesanan diterima oleh pos satpam.' },
    ] }),
  );
`,
].join("\n");

/*
 * Payment receipts (always watermarked SIMULASI), on Kinan's phone. Block order: 0 BCA transfer to Bagas · 1 GoPay
 * payment to a merchant · 2 OVO transfer still processing · 3 failed BCA transfer to another bank.
 */
const PAYMENT = `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 11 · Ganti uang';
  Object.assign(ch.scenes[0], { title: 'Ganti uang martabak', summary: 'Kinan memaksa mengganti uang martabak Bagas.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const pay = (id, data) => ({ id, type: 'payment-receipt', label: '', data: { kind: 'transfer', senderId: kinan.id, recipientName: '', recipientAccount: '', recipientBank: 'BCA', amount: 0, fee: 0, note: '', reference: '', status: 'success', ...data } });
  ch.scenes[0].blocks.push(
    pay('blk_pay_bca', { provider: 'bca', recipientId: bagas.id, recipientAccount: '8410771208', senderAccount: '8410771207', amount: 65000, note: 'ganti martabak 🙏', time: T(19, 9, 12) }),
    pay('blk_pay_gopay', { provider: 'gopay', kind: 'payment', recipientName: 'Martabak Bang Udin', amount: 80000, fee: 1000, time: T(21, 19, 35) }),
    pay('blk_pay_ovo', { provider: 'ovo', recipientId: rere.id, recipientAccount: '0841-7714-0303', amount: 25000, note: 'kopi kemarin', status: 'pending', time: T(21, 20, 2) }),
    pay('blk_pay_gagal', { provider: 'bca', recipientName: 'Pengelola Kemuning Tower', recipientBank: 'Mandiri', recipientAccount: '8410770001', amount: 450000, fee: 6500, note: 'IPL Desember unit 1207', status: 'failed', time: T(22, 8, 0) }),
  );
`;

/*
 * Bumble / Tinder, on Kinan's phone. Block order: 0 Bagas likes Kinan with a SuperSwipe · 1 match with Kinan's
 * Opening Move · 2 chat · 3 an expired match with Rere (shown with the Tinder look).
 */
const DATING = [
  pic("kinan_kencan", "avatars/avKinanDating.jpg", "photo"),
  pic("hujan", "photos/imgRainWindow.jpg", "photo"),
  pic("tanaman", "photos/imgPlant1208.jpg", "photo"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 12 · Swipe';
  Object.assign(ch.scenes[0], { title: 'Match di aplikasi kencan', summary: 'Kinan dan Bagas ternyata saling swipe.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const acc = (c, extra) => c.accounts.push({ id: 'acc_dt_' + c.id, platform: 'dating', handle: '', displayName: c.displayName, bio: '', verified: false, isPrivate: false, followers: 0, following: 0, ...extra });
  acc(kinan, { age: 26, bio: 'baru pindah, cari teman jajan malam', work: 'Ilustrator lepas', location: 'Jakarta Selatan', distanceKm: 1, lookingFor: 'Santai dulu, tapi terbuka untuk serius', interests: ['martabak', 'gambar', 'hujan'], basics: ['Leo', '160 cm', 'tidak merokok'], photoAssetIds: ['ast_kinan_kencan', 'ast_hujan'], prompts: [{ id: 'pr_1', question: 'Kencan pertama yang ideal', answer: 'jalan kaki cari martabak, ngobrol sampai hujan reda' }] });
  acc(bagas, { age: 28, bio: 'tetangga yang baik, kadang salah antar makanan', work: 'Arsitek', school: 'ITB', location: 'Jakarta Selatan', distanceKm: 0, lookingFor: 'Hubungan jangka panjang', interests: ['tanaman', 'kopi', 'naik gunung'], basics: ['Virgo', '178 cm', 'tidak merokok'], photoAssetIds: ['ast_tanaman'], prompts: [{ id: 'pr_2', question: 'Hal random tentangku', answer: 'aku kasih nama semua tanamanku' }, { id: 'pr_3', question: 'Cara tercepat ke hatiku', answer: 'martabak cokelat keju, jangan salah unit' }] });
  acc(rere, { age: 25, bio: 'produser radio, suka begadang', location: 'Jakarta Pusat', distanceKm: 6, interests: ['musik', 'kopi'] });
  let n = 0;
  const msg = (who, text, at, extra = {}) => ({ id: 'msg_dt' + ++n, senderId: who.id, kind: 'text', text, time: T(...at), status: 'read', reactions: [], edited: false, unsent: false, ...extra });
  pr.conversations.push({ id: 'cnv_dating', app: 'dating', title: '', isGroup: false, participantIds: [kinan.id, bagas.id], muted: false, pinned: false, isChannel: false, description: '', subscribers: 0 });
  const match = (id, data) => ({ id, type: 'dating-match', label: '', data });
  ch.scenes[0].blocks.push(
    match('blk_dt_suka', { aId: bagas.id, bId: kinan.id, state: 'like', superLike: true, compliment: 'kamu yang di 1207, kan? 👀', time: T(23, 21, 10) }),
    match('blk_dt_match', { aId: kinan.id, bId: bagas.id, openingMove: 'tim martabak manis atau telur?', time: T(23, 21, 12) }),
    { id: 'blk_dt_chat', type: 'dating', label: '', data: { conversationId: 'cnv_dating', messages: [
      msg(bagas, 'tim martabak manis, jelas. cokelat keju.', [23, 21, 14]),
      msg(kinan, 'tunggu. kamu 1208?? 😳', [23, 21, 15]),
      msg(bagas, 'yang kemarin salah antar martabak, iya 😅', [23, 21, 15]),
      msg(kinan, 'dunia sempit banget', [23, 21, 16]),
    ] } },
    match('blk_dt_habis', { aId: kinan.id, bId: rere.id, state: 'expired', time: T(23, 21, 20) }),
  );
`,
].join("\n");

/*
 * Songs and playlists (fictional titles and artists), on Kinan's phone. Block order: 0 song playing with lyrics ·
 * 1 a paused song, not saved · 2 shared playlist with a song playing · 3 Bagas's playlist.
 */
const MUSIC = [
  pic("sampul", "covers/imgSongKinan.jpg", "cover"),
  pic("sampul2", "covers/imgSongCover.jpg", "cover"),
  pic("pl_kinan", "covers/imgPlaylistKinan.jpg", "cover"),
  pic("pl_1208", "covers/imgPlaylist1208.jpg", "cover"),
  `
  const [kinan, bagas, rere] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 13 · Lagu';
  Object.assign(ch.scenes[0], { title: 'Lagu malam ini', summary: 'Lagu yang Kinan putar saat hujan.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const song = (id, data) => ({ id, type: 'song', label: '', data: { listenerId: kinan.id, liked: true, playing: true, lyrics: [], ...data } });
  const s = (id, title, artist, durationSec, extra = {}) => ({ id, title, artist, durationSec, explicit: false, ...extra });
  ch.scenes[0].blocks.push(
    song('blk_lagu', { title: 'Unit Sebelah', artist: 'Senja Lantai 12', album: 'Lampu Lorong', coverAssetId: 'ast_sampul', durationSec: 214, positionSec: 62, time: T(24, 22, 10), lyrics: ['dinding kita setipis kertas', 'tapi aku tak berani mengetuk', 'martabak salah alamat malam itu', 'jadi alasan pertama untuk bertemu'] }),
    song('blk_lagu_jeda', { title: 'Hujan di Tebet', artist: 'Ruang Tunggu', album: 'Sore yang Panjang', coverAssetId: 'ast_sampul2', durationSec: 187, positionSec: 140, liked: false, playing: false, time: T(24, 22, 20) }),
    { id: 'blk_playlist', type: 'playlist', label: '', data: { title: 'buat lembur 1207 & 1208', description: 'isi lagu kalian di sini, jangan yang galau', ownerId: kinan.id, collaboratorIds: [bagas.id, rere.id], coverAssetId: 'ast_pl_kinan', followers: 3, time: T(24, 22, 30), playingSongId: 'sg_2', songs: [
      s('sg_1', 'Unit Sebelah', 'Senja Lantai 12', 214, { coverAssetId: 'ast_sampul' }),
      s('sg_2', 'Hujan di Tebet', 'Ruang Tunggu', 187, { coverAssetId: 'ast_sampul2' }),
      s('sg_3', 'Lift Mati Lagi', 'Bising Kota', 201, { explicit: true }),
      s('sg_4', 'Pot Monstera', 'Senja Lantai 12', 176),
    ] } },
    { id: 'blk_playlist_bagas', type: 'playlist', label: '', data: { title: 'nyiram tanaman pagi', description: 'buat hari Minggu', ownerId: bagas.id, collaboratorIds: [], coverAssetId: 'ast_pl_1208', followers: 12, time: T(25, 7, 0), playingSongId: '', songs: [
      s('sg_5', 'Pagi di Balkon', 'Ruang Tunggu', 195),
      s('sg_6', 'Daun Pertama', 'Kebun Kecil', 222),
    ] } },
  );
`,
].join("\n");

/*
 * ChatGPT, on Kinan's phone. Block order: 0 a conversation with a photo and a formatted answer · 1 the same
 * conversation continued, AI still thinking · 2 a new conversation, answer stopped halfway.
 */
const AI_CHAT = [
  pic("martabak", "photos/imgMartabak.jpg", "attachment"),
  `
  const [kinan] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 14 · Tanya AI';
  Object.assign(ch.scenes[0], { title: 'Kinan tanya AI', summary: 'Kinan minta saran membalas kebaikan tetangga.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  let n = 0;
  const m = (role, text, extra = {}) => ({ id: 'ai_' + ++n, role, text, state: 'done', ...extra });
  const chat = (id, data) => ({ id, type: 'ai-chat', label: '', data: { userId: kinan.id, ...data } });
  ch.scenes[0].blocks.push(
    chat('blk_ai', { title: 'Balas kebaikan tetangga', time: T(24, 23, 5), messages: [
      m('user', 'tetanggaku kirim martabak ini. aku mau balas, tapi jangan kelihatan naksir. ide?', { assetId: 'ast_martabak' }),
      m('ai', 'Martabaknya kelihatan enak! Beberapa ide yang hangat tapi tetap santai:\\n\\n## Ide balasan\\n1. **Kembalikan wadahnya** dengan camilan kecil buatanmu.\\n2. **Tulis catatan singkat**, misalnya “makasih, giliran aku yang traktir”.\\n3. **Ajak makan bareng** di lobi, bukan di unit.\\n\\n- Kuncinya: ringan dan tidak berlebihan.'),
    ] }),
    chat('blk_ai_lanjut', { title: 'Balas kebaikan tetangga', time: T(24, 23, 9), messages: [
      m('user', 'kalau ternyata dia yang naksir duluan gimana?'),
      m('ai', '', { state: 'thinking' }),
    ] }),
    chat('blk_ai_berhenti', { title: 'Cara pasang rak dinding', time: T(25, 10, 0), messages: [
      m('user', 'cara pasang rak dinding tanpa bor?'),
      m('ai', 'Bisa pakai beberapa cara:\\n\\n1. **Perekat dua sisi** untuk rak ringan.\\n2. **Paku tembak**', { state: 'stopped' }),
    ] }),
  );
`,
].join("\n");

/*
 * Zoom, on Kinan's phone. Block order: 0 gallery meeting with mic/camera/reactions/hand raised · 1 speaker view with
 * screen sharing, recording, chat and captions · 2 waiting in the lobby.
 */
const MEETING = [
  pic("layar", "photos/imgScreenShare.jpg", "photo"),
  `
  const [kinan, bagas, rere, joko] = pr.characters, ch = pr.chapters[0];
  ch.title = 'Bab 15 · Rapat warga';
  Object.assign(ch.scenes[0], { title: 'Rapat warga online', summary: 'Rapat warga Tower B pindah ke Zoom karena hujan.', location: 'Kemuning Tower B', povCharacterId: kinan.id, blocks: [] });
  const T = (d, h, m) => '2026-12-' + d + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  const pp = (id, c, extra = {}) => ({ id, characterId: c.id, micOn: false, camOn: true, handRaised: false, reaction: '', ...extra });
  const people = [pp('pt_1', joko, { micOn: true }), pp('pt_2', kinan), pp('pt_3', bagas, { reaction: '👏' }), pp('pt_4', rere, { camOn: false, handRaised: true })];
  const meet = (id, data) => ({ id, type: 'meeting', label: '', data: { title: 'Rapat Warga Tower B', hostId: joko.id, participants: people, extraGuests: 0, layout: 'gallery', activeSpeakerId: '', screenSharerId: '', waiting: false, recording: false, link: 'zoom.example/j/84107714', durationSec: 600, chat: [], transcript: [], ...data } });
  ch.scenes[0].blocks.push(
    meet('blk_rapat', { extraGuests: 14, activeSpeakerId: joko.id, durationSec: 754, time: T(27, 19, 30) }),
    meet('blk_rapat_layar', { layout: 'speaker', activeSpeakerId: joko.id, screenShareAssetId: 'ast_layar', screenSharerId: joko.id, recording: true, extraGuests: 14, durationSec: 1320, time: T(27, 19, 42),
      chat: [
        { id: 'ch_1', fromId: rere.id, toId: '', text: 'genset dicek jam berapa, Pak?', time: T(27, 19, 41) },
        { id: 'ch_2', fromId: bagas.id, toId: kinan.id, text: 'habis ini martabak?', time: T(27, 19, 42) },
      ],
      transcript: [{ id: 'tx_1', speakerId: joko.id, text: 'Perawatan genset dimulai Sabtu pukul sembilan pagi.' }] }),
    meet('blk_rapat_tunggu', { waiting: true, time: T(27, 19, 28) }),
  );
`,
].join("\n");

const appLessons = {
  async "fake-chat-telegram"() {
    const { ctx, p } = await studio("telegram", { story: TELEGRAM });
    const S = (n, clip = EDITOR) => shot(p, `fake-chat-telegram/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Martabak/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("telegram", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate(el => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus, { exact: true }).first().evaluate(el => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      const route = async (...route) => {
        await p.evaluate(async (route) => {
          const url = performance.getEntriesByType('resource').map(e => e.name).find(n => n.includes('/features/simulator/core/simulator-store.ts'));
          const { useSimulatorStore } = await import(url);
          const sim = useSimulatorStore.getState();
          sim.resetStack('telegram');
          sim.openApp('telegram', route.length ? { route } : undefined);
        }, route);
        await sleep(650);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [1, 3], [2, 4, true], [3, 5], [4, 6, true], [5, 7],
        [6, 8, true], [7, 9, true], [8, 10, true], [9, 11, true],
        [10, 12, true, "Keterangan di bawah nama"], [11, 13, true, "Indikator mengetik di akhir"],
        [12, 14], [13, 15], [14, 17, true], [15, 18, true], [16, 19, true], [17, 20, true],
      ]) {
        await show(index, advanced, focus);
        await S(n);
        if (n === 15) {
          await route();
          await S(16);
        }
      }
      await route("info", "tg_private");
      await S(21);
      await show(18);
      await S(25);
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async name => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async name => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Renata Wijaya");
      await tab(/^Media sosial/);
      await button(p, /^Telegram/).first().click();
      await sleep(500);
      await S(22, { x: 290, y: 48, width: 740, height: 530 });
      await tab(/^Profil/);
      await S(23, await below(p.getByText("Foto profil per aplikasi").first(), 170));
      await person("Kinanti Prameswari");
      await tab(/^Ponsel/);
      await S(24, await below(p.getByText(/Latar chat per aplikasi/).first(), 220));
    } finally {
      await ctx.close();
    }
  },

  async "fake-chat-snapchat"() {
    const { ctx, p } = await studio("snapchat", { story: SNAPCHAT });
    const S = (n, clip = EDITOR) => shot(p, `fake-chat-snapchat/laptop-${n}`, clip, "aplikasi");
    const PHONE = { x: 1120, y: 120, width: 480, height: 780 };
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Snap malam/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("snap", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      const route = async (...route) => {
        await p.evaluate(async (route) => {
          const url = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/features/simulator/core/simulator-store.ts"));
          const { useSimulatorStore } = await import(url);
          const sim = useSimulatorStore.getState();
          sim.resetStack("snapchat");
          sim.openApp("snapchat", route.length ? { route } : undefined);
        }, route);
        await sleep(700);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [1, 3], [2, 4, true, "Status di penerima"], [3, 5], [4, 6, true], [5, 7, true], [6, 10],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      // The phone's own screens: the chat list with streaks, then Rere's profile.
      await show(5);
      await route();
      await S(8, PHONE);
      const rereId = await p.evaluate(async () => {
        const url = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/src/stores/workspace-store.ts"));
        const { useWorkspaceStore } = await import(url);
        const st = useWorkspaceStore.getState();
        return st.projects[st.activeProjectId].characters.find((c) => c.name === "Renata Wijaya").id;
      });
      await route("profile", rereId);
      await S(9, PHONE);

      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Renata Wijaya");
      await tab(/^Media sosial/);
      await button(p, /^Snapchat/).first().click();
      await sleep(500);
      await S(11, { x: 290, y: 48, width: 740, height: 530 });
      await tab(/^Profil/);
      await S(12, await below(p.getByText("Foto profil per aplikasi").first(), 170));
      await person("Kinanti Prameswari");
      await tab(/^Ponsel/);
      await S(13, await below(p.getByText(/Latar chat per aplikasi/).first(), 220));
    } finally {
      await ctx.close();
    }
  },

  async "fake-tiktok"() {
    const { ctx, p } = await studio("tiktok", { story: TIKTOK });
    const S = (n, clip = EDITOR) => shot(p, `fake-tiktok/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Masuk FYP/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("tiktok", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, "Disukai oleh"], [0, 4, false, /^Komentar \(/], [1, 5, true], [2, 6, true, "Balasan untuk komentar"],
        [3, 7], [4, 8], [5, 9], [6, 10],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Bagas Mahendra");
      await tab(/^Media sosial/);
      await button(p, /^TikTok/).first().click();
      await sleep(500);
      await S(11, { x: 290, y: 48, width: 740, height: 560 });
      await tab(/^Profil/);
      await S(12, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-threads"() {
    const { ctx, p } = await studio("threads", { story: THREADS });
    const S = (n, clip = EDITOR) => shot(p, `fake-threads/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Curhat di Threads/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("threads", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, /^Utas balasan/], [1, 4, true], [2, 5, true, "Mengutip post"], [3, 6], [4, 7], [5, 8],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Bagas Mahendra");
      await tab(/^Media sosial/);
      await button(p, /^Threads/).first().click();
      await sleep(500);
      await S(9, { x: 290, y: 48, width: 740, height: 560 });
      await tab(/^Profil/);
      await S(10, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-youtube"() {
    const { ctx, p } = await studio("youtube", { story: YOUTUBE });
    const S = (n, clip = EDITOR) => shot(p, `fake-youtube/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Nonton kanal Bagas/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("youtube", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, /^Komentar awal/], [1, 4], [2, 5, true, /^Komentar awal/], [3, 6], [4, 7],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Bagas Mahendra");
      await tab(/^Media sosial/);
      await button(p, /^YouTube/).first().click();
      await sleep(500);
      await S(8, { x: 290, y: 48, width: 740, height: 560 });
      await tab(/^Profil/);
      await S(9, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-facebook"() {
    const { ctx, p } = await studio("facebook", { story: FACEBOOK });
    const S = (n, clip = EDITOR) => shot(p, `fake-facebook/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Heboh di grup/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("facebook", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, "Tanggapan dan bagikan"], [1, 4, true], [2, 5, true], [3, 6], [4, 7], [5, 8, true],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Bagas Mahendra");
      await tab(/^Media sosial/);
      await button(p, /^Facebook/).first().click();
      await sleep(500);
      await S(9, { x: 290, y: 48, width: 740, height: 600 });
      await tab(/^Profil/);
      await S(10, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-linkedin"() {
    const { ctx, p } = await studio("linkedin", { story: LINKEDIN });
    const S = (n, clip = EDITOR) => shot(p, `fake-linkedin/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Kabar di LinkedIn/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("linkedin", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, /^Komentar \(/], [1, 4], [2, 5], [3, 6], [4, 7, true],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Bagas Mahendra");
      await tab(/^Media sosial/);
      await button(p, /^LinkedIn/).first().click();
      await sleep(500);
      await S(8, { x: 290, y: 48, width: 740, height: 600 });
      await tab(/^Profil/);
      await S(9, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-pinterest"() {
    const { ctx, p } = await studio("pinterest", { story: PINTEREST });
    const S = (n, clip = EDITOR) => shot(p, `fake-pinterest/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Papan unit 1207/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("pinterest", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus).first().evaluate((el) => {
          const panel = document.querySelector("#scene-scroll");
          panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(750);
      };
      for (const [index, n, advanced, focus] of [
        [0, 2], [0, 3, true, "Kolaborator"], [1, 4], [1, 5, true, "Disimpan oleh"], [2, 6], [3, 7, true],
      ]) {
        await show(index, advanced, focus);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      const person = async (name) => { await button(p, new RegExp(name + " @")).click(); await sleep(650); };
      const tab = async (name) => { await p.getByRole("tab", { name }).first().click(); await sleep(650); };
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox();
          if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120);
          await sleep(110);
        }
        const box = await heading.boundingBox();
        return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await person("Kinanti Prameswari");
      await tab(/^Media sosial/);
      await button(p, /^Pinterest/).first().click();
      await sleep(500);
      await S(8, { x: 290, y: 48, width: 740, height: 560 });
      await tab(/^Profil/);
      await S(9, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    } finally {
      await ctx.close();
    }
  },

  async "fake-telepon-dan-video-call"() {
    const { ctx, p } = await studio("calls", { story: CALLS });
    const S = (n, clip = EDITOR) => shot(p, `fake-telepon-dan-video-call/laptop-${n}`, clip, "aplikasi");
    const PHONE = { x: 1120, y: 120, width: 480, height: 780 };
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Telepon malam/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("call", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(900);
      };
      for (const [index, n, advanced] of [[0, 2], [1, 3], [2, 4, true], [3, 5], [4, 7, true], [5, 8, true], [6, 9], [7, 10, true]]) {
        await show(index, advanced);
        await S(n);
        if (n === 5) {
          // The Phone app's Recents, with the missed call in red.
          await p.evaluate(async () => {
            const url = performance.getEntriesByType("resource").map((e) => e.name).find((n) => n.includes("/features/simulator/core/simulator-store.ts"));
            const { useSimulatorStore } = await import(url);
            const sim = useSimulatorStore.getState();
            sim.resetStack("phone");
            sim.openApp("phone");
          });
          await sleep(800);
          await S(6, PHONE);
        }
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-notifikasi-dan-layar-kunci"() {
    const { ctx, p } = await studio("notifications", { story: NOTIFICATIONS });
    const S = (n, clip = EDITOR) => shot(p, `fake-notifikasi-dan-layar-kunci/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Layar kunci Kinan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("notif", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(900);
      };
      for (const [index, n, advanced] of [[0, 2], [1, 3], [2, 4, true], [3, 5, true], [4, 6], [5, 7, true], [6, 8, true]]) {
        await show(index, advanced);
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(650);
      await button(p, /Kinanti Prameswari @/).click();
      await sleep(650);
      await p.getByRole("tab", { name: /^Ponsel/ }).first().click();
      await sleep(650);
      await S(9, { x: 290, y: 48, width: 740, height: 420 });
    } finally {
      await ctx.close();
    }
  },

  async "foto-dan-polaroid"() {
    const { ctx, p } = await studio("photos", { story: PHOTOS });
    const S = (n, clip = EDITOR) => shot(p, `foto-dan-polaroid/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Isi galeri Kinan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("foto", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1000);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true], [4, 6], [5, 7, true], [6, 8, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-email-dan-browser"() {
    const { ctx, p } = await studio("email-web", { story: EMAIL_WEB });
    const S = (n, clip = EDITOR) => shot(p, `fake-email-dan-browser/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Email dan browser Kinan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("web", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1000);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5], [4, 6, true], [5, 7], [6, 8, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "catatan-dan-memo-suara"() {
    const { ctx, p } = await studio("notes", { story: NOTES });
    const S = (n, clip = EDITOR) => shot(p, `catatan-dan-memo-suara/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Catatan Kinan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("catat", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1000);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true], [4, 6, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "kalender-pengingat-dan-alarm"() {
    const { ctx, p } = await studio("calendar", { story: CALENDAR });
    const S = (n, clip = EDITOR) => shot(p, `kalender-pengingat-dan-alarm/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Jadwal Kinan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("kalender", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1000);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true], [4, 6, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-lokasi"() {
    const { ctx, p } = await studio("location", { story: LOCATION });
    const S = (n, clip = EDITOR) => shot(p, `fake-lokasi/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Lokasi Bagas/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("lokasi", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true]]) {
        await show(index, advanced);
        if (n === 5) {
          await blocks.nth(3).getByText("Tepi sungai", { exact: true }).click();
          await sleep(1500);
        }
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-gojek-grab"() {
    const { ctx, p } = await studio("ride", { story: RIDE });
    const S = (n, clip = EDITOR) => shot(p, `fake-gojek-grab/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Pesan ojol/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("gojek", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2], [1, 3, true], [2, 4, true], [3, 5, true], [4, 6, true], [5, 7, true]]) {
        await show(index, advanced);
        if (n === 7) {
          await blocks.nth(5).getByRole("radio", { name: /Grab/ }).click();
          await sleep(1500);
        }
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-belanja-online"() {
    const { ctx, p } = await studio("shop", { story: SHOP });
    const S = (n, clip = EDITOR) => shot(p, `fake-belanja-online/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Hadiah untuk 1208/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("shopee", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2], [1, 3, true], [2, 4, true], [3, 5, true], [4, 6, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "simulasi-bukti-pembayaran"() {
    const { ctx, p } = await studio("payment", { story: PAYMENT });
    const S = (n, clip = EDITOR) => shot(p, `simulasi-bukti-pembayaran/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Ganti uang martabak/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("bukti", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-chat-tinder-bumble"() {
    const { ctx, p } = await studio("dating", { story: DATING });
    const S = (n, clip = EDITOR) => shot(p, `fake-chat-tinder-bumble/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Match di aplikasi kencan/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("tinder", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4], [3, 5, true]]) {
        await show(index, advanced);
        if (n === 5) {
          await blocks.nth(3).getByRole("radio", { name: /Tinder/ }).click();
          await sleep(1500);
        }
        await S(n);
      }
      await menu(p, "Karakter").click();
      await sleep(900);
      const discard = p.getByRole("button", { name: "Jangan simpan" });
      if (await discard.count()) {
        await discard.click();
        await sleep(900);
      }
      await button(p, /Bagas Mahendra @/).click();
      await sleep(650);
      await p.getByRole("tab", { name: /^Media sosial/ }).first().click();
      await sleep(650);
      await button(p, /^Bumble|^Tinder|^Bagas, 28/).first().click();
      await sleep(600);
      await S(6, { x: 290, y: 48, width: 740, height: 852 });
    } finally {
      await ctx.close();
    }
  },

  async "lagu-dan-playlist"() {
    const { ctx, p } = await studio("music", { story: MUSIC });
    const S = (n, clip = EDITOR) => shot(p, `lagu-dan-playlist/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Lagu malam ini/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("lagu", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true], [3, 5, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-chat-chatgpt"() {
    const { ctx, p } = await studio("ai-chat", { story: AI_CHAT });
    const S = (n, clip = EDITOR) => shot(p, `fake-chat-chatgpt/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Kinan tanya AI/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("chatgpt", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 4, true]]) {
        await show(index, advanced);
        await S(n);
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-zoom-meeting"() {
    const { ctx, p } = await studio("meeting", { story: MEETING });
    const S = (n, clip = EDITOR) => shot(p, `fake-zoom-meeting/laptop-${n}`, clip, "aplikasi");
    try {
      await menu(p, "Cerita").click();
      await button(p, /^1 Rapat warga online/).click();
      await sleep(900);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("zoom", { delay: 50 });
      await sleep(500);
      await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
        await sleep(1500);
      };
      for (const [index, n, advanced] of [[0, 2, true], [1, 3, true], [2, 5, true]]) {
        await show(index, advanced);
        await S(n);
        if (n === 3) {
          await p.locator("#scene-scroll").evaluate((el) => el.scrollBy(0, 560));
          await sleep(900);
          await S(4);
        }
      }
    } finally {
      await ctx.close();
    }
  },

  async "fake-chat-discord"() {
    const { ctx, p } = await studio("discord-full", { story: DISCORD });
    const S = (n, clip = EDITOR) => shot(p, `fake-chat-discord/laptop-${n}`, clip, "aplikasi");
    try {
      const route = async (...route) => {
        await p.evaluate(async (route) => {
          const url = performance.getEntriesByType('resource').map(e => e.name).find(n => n.includes('/features/simulator/core/simulator-store.ts'));
          const { useSimulatorStore } = await import(url);
          const sim = useSimulatorStore.getState();
          sim.resetStack('discord');
          sim.openApp('discord', route.length ? { route } : undefined);
        }, route);
        await sleep(650);
      };
      await menu(p, "Cerita").click();
      await button(p, /^1 Mabar malam/).click();
      await sleep(800);
      await menu(p, "Detail").click();
      await route();
      await p.getByText(/^Server Discord \(/).first().evaluate(el => el.scrollIntoView({ block: 'start' }));
      await sleep(650);
      await S(1, BELOW_HEADER);
      await p.getByText("Peran (warna nama)", { exact: true }).first().evaluate(el => el.scrollIntoView({ block: 'start' }));
      await route("members", "discord_server");
      await S(2, BELOW_HEADER);
      await p.getByText("Channel", { exact: true }).first().evaluate(el => el.scrollIntoView({ block: 'start' }));
      await route("voice", "discord_server", "discord_voice");
      await S(3, BELOW_HEADER);
      await menu(p, "Cerita").click();
      await button(p, /^1 Mabar malam/).click();
      await sleep(800);
      const add = button(p, "Tambah blok").last();
      await add.scrollIntoViewIfNeeded();
      const addBox = await add.boundingBox();
      await add.click();
      await p.keyboard.type("discord", { delay: 50 });
      await sleep(500);
      await S(4, await around(p, [addBox, p.getByRole("menu")], 16));
      await p.keyboard.press("Escape");
      const blocks = p.locator("[data-block-id]");
      let previous = 0;
      const show = async (n, advanced = false, focus) => {
        if (previous !== n) await block(p, previous, false);
        previous = n;
        await block(p, n);
        const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
        if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
        await blocks.nth(n).evaluate(el => el.scrollIntoView({ block: "start" }));
        if (focus) await blocks.nth(n).getByText(focus, { exact: true }).first().evaluate(el => {
          const panel = document.querySelector("#scene-scroll"); panel.scrollTop += el.getBoundingClientRect().top - 170;
        });
        await sleep(650);
      };
      await show(0); await route("channel", "discord_server", "discord_umum"); await S(5);
      await show(0, true); await route("channel", "discord_server", "discord_umum"); await S(6);
      await route("members", "discord_server"); await S(7);
      const bagasId = await p.evaluate(async () => {
        const url = performance.getEntriesByType('resource').map(e => e.name).find(n => n.includes('/stores/workspace-store.ts'));
        const { useWorkspaceStore } = await import(url); const st = useWorkspaceStore.getState(); return st.projects[st.activeProjectId].characters.find(c => c.displayName === 'Bagas').id;
      });
      await route("member", "discord_server", bagasId); await S(8);
      for (const [index, n, advanced, focus] of [[1,9], [2,10], [3,11], [4,12], [5,13,true], [6,14,true], [6,15,true,"Indikator mengetik di akhir"], [7,16,true], [8,18]]) {
        await show(index, advanced, focus); await S(n);
        if (n === 16) { await route("dms"); await S(17); }
      }
      await menu(p, "Karakter").click();
      await button(p, /Bagas Mahendra @/).click();
      const tab = async name => { await p.getByRole("tab", { name }).first().click(); await sleep(600); };
      await tab(/^Media sosial/);
      await button(p, /^(Discord|DM Discord)/).first().click();
      await sleep(400);
      await S(19, { x: 290, y: 48, width: 740, height: 530 });
      const below = async (heading, height) => {
        await p.mouse.move(660, 500);
        for (let i = 0; i < 30; i++) {
          const box = await heading.boundingBox(); if (box && box.y < 140) break;
          await p.mouse.wheel(0, 120); await sleep(110);
        }
        const box = await heading.boundingBox(); return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height };
      };
      await tab(/^Profil/);
      await S(20, await below(p.getByText("Foto profil per aplikasi").first(), 170));
      await tab(/^Ponsel/);
      await S(21, await below(p.getByText(/Latar chat per aplikasi/).first(), 220));
    } finally { await ctx.close(); }
  },

  async whatsapp() {
    const { ctx, p } = await studio("whatsapp", { story: WHATSAPP });
    const S = (name, clip) => shot(p, `whatsapp/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Chat pertama/).click();
    await sleep(1200);

    // 1: the Add block menu, searched for WhatsApp.
    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await sleep(800);
    await p.keyboard.type("whats", { delay: 60 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    await sleep(500);

    const blocks = p.locator("[data-block-id]");
    const show = async (n, { advanced = false, scrollTo } = {}) => {
      for (let i = 0; i < (await blocks.count()); i++) if (i !== n) await block(p, i, false);
      await block(p, n);
      if (advanced) {
        await blocks.nth(n).getByRole("button", { name: "Advanced", exact: true }).click();
        await sleep(800);
      }
      await (scrollTo ? blocks.nth(n).getByText(scrollTo).first() : blocks.nth(n)).evaluate((el) => el.scrollIntoView({ block: scrollTo ? "center" : "start" }));
      await sleep(900);
    };
    // 2–6: one block per group of message kinds.
    await show(0);
    await S(2, EDITOR);
    await show(1);
    await S(3, EDITOR);
    await show(2);
    await S(4, EDITOR);
    await show(3);
    await S(5, EDITOR);
    await show(4);
    await S(6, EDITOR);
    // 7: per-message settings in Advanced.
    await show(5, { advanced: true });
    await S(7, EDITOR);
    // 8–9: status, and a reply to it.
    await show(6);
    await S(8, EDITOR);
    await show(7, { advanced: true });
    await S(9, EDITOR);
    // 10–11: group with a poll; admins only and a member who left.
    await show(8);
    await S(10, EDITOR);
    await show(9, { advanced: true, scrollTo: "Keadaan chat" });
    await S(11, EDITOR);
    // 12: video call, shown in the chat afterwards.
    await show(10);
    await S(12, EDITOR);
    // 13–14: chat state (deleted, online, typing, disappearing, draft), then the block question.
    await show(11, { advanced: true, scrollTo: "Keadaan chat" });
    await S(13, EDITOR);
    await show(12, { advanced: true, scrollTo: "Keadaan chat" });
    await S(14, EDITOR);

    // 15–18: settings in the Characters menu. Contacts and chat background belong to the phone's owner (Kinan);
    // the WhatsApp photo and profile info to Bagas.
    await menu(p, "Karakter").click();
    await sleep(1000);
    const person = async (name) => {
      await button(p, new RegExp(name + " @")).click();
      await sleep(1000);
    };
    // The character panel scrolls on its own: wheel over it until the heading sits near the top, then crop from it down.
    const below = async (heading, height) => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(500);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.round(box.y - 16), width: 740, height: height };
    };
    const tab = async (name) => {
      await p.getByRole("tab", { name }).first().click();
      await sleep(900);
    };
    await person("Kinanti Prameswari");
    await tab(/^Kontak/);
    await S(15, { x: 290, y: 48, width: 740, height: 330 });
    await tab(/^Ponsel/);
    await S(18, await below(p.getByText(/Latar chat per aplikasi/).first(), 222));
    await person("Bagas Mahendra");
    await tab(/^Media sosial/);
    await button(p, /^WhatsApp/).first().click();
    await sleep(900);
    await S(16, { x: 290, y: 48, width: 740, height: 560 });
    await tab(/^Profil/);
    await S(17, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    await ctx.close();
  },

  async imessage() {
    const { ctx, p } = await studio("imessage", { story: IMESSAGE });
    const S = (name, clip) => shot(p, `imessage/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Lampu padam/).click();
    await sleep(1200);

    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await sleep(800);
    await p.keyboard.type("imess", { delay: 60 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    await sleep(500);

    const blocks = p.locator("[data-block-id]");
    const show = async (n, { advanced = false, scrollTo } = {}) => {
      for (let i = 0; i < (await blocks.count()); i++) if (i !== n) await block(p, i, false);
      await block(p, n);
      if (advanced) {
        await blocks.nth(n).getByRole("button", { name: "Advanced", exact: true }).click();
        await sleep(800);
      }
      await (scrollTo ? blocks.nth(n).getByText(scrollTo).first() : blocks.nth(n)).evaluate((el) => el.scrollIntoView({ block: scrollTo ? "center" : "start" }));
      await sleep(900);
    };
    for (const [n, shotNo, opts] of [
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 6],
      [5, 7, { advanced: true }],
      [6, 8, { advanced: true }],
      [7, 9, { advanced: true, scrollTo: "Keadaan chat" }],
      [8, 10],
      [9, 11],
    ]) {
      await show(n, opts);
      await S(shotNo, EDITOR);
    }

    await menu(p, "Karakter").click();
    await sleep(1000);
    const person = async (name) => {
      await button(p, new RegExp(name + " @")).click();
      await sleep(1000);
    };
    const tab = async (name) => {
      await p.getByRole("tab", { name }).first().click();
      await sleep(900);
    };
    const below = async (heading, height) => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(500);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.round(box.y - 16), width: 740, height };
    };
    await person("Kinanti Prameswari");
    await tab(/^Kontak/);
    await S(12, { x: 290, y: 48, width: 740, height: 330 });
    await tab(/^Ponsel/);
    await S(14, await below(p.getByText(/Latar chat per aplikasi/).first(), 222));
    await person("Bagas Mahendra");
    await tab(/^Profil/);
    await S(13, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    await ctx.close();
  },

  async line() {
    const { ctx, p } = await studio("line", { story: LINE });
    const S = (name, clip) => shot(p, `line/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Interogasi/).click();
    await sleep(1200);

    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await sleep(800);
    await p.keyboard.type("line", { delay: 60 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    await sleep(500);

    const blocks = p.locator("[data-block-id]");
    const show = async (n, { advanced = false } = {}) => {
      for (let i = 0; i < (await blocks.count()); i++) if (i !== n) await block(p, i, false);
      await block(p, n);
      if (advanced) {
        await blocks.nth(n).getByRole("button", { name: "Advanced", exact: true }).click();
        await sleep(800);
      }
      await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
      await sleep(900);
    };
    for (const [n, shotNo, opts] of [
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 6],
      [5, 7, { advanced: true }],
      [6, 8],
      [7, 9],
      [8, 10, { advanced: true }],
    ]) {
      await show(n, opts);
      await S(shotNo, EDITOR);
    }

    await menu(p, "Karakter").click();
    await sleep(1000);
    const person = async (name) => {
      await button(p, new RegExp(name + " @")).click();
      await sleep(1000);
    };
    const tab = async (name) => {
      await p.getByRole("tab", { name }).first().click();
      await sleep(900);
    };
    const below = async (heading, height) => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(500);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.round(box.y - 16), width: 740, height };
    };
    await person("Renata Wijaya");
    await tab(/^Media sosial/);
    await button(p, /^LINE/).first().click();
    await sleep(900);
    await S(11, { x: 290, y: 48, width: 740, height: 530 });
    await tab(/^Profil/);
    await S(12, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    await person("Kinanti Prameswari");
    await tab(/^Ponsel/);
    await S(13, await below(p.getByText(/Latar chat per aplikasi/).first(), 222));
    await ctx.close();
  },
  async kakaotalk() {
    const { ctx, p } = await studio("kakaotalk", { story: KAKAO });
    const S = (name, clip) => shot(p, `kakaotalk/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await sleep(900);
    await button(p, /^1 Titipan Seoul/).click();
    await sleep(1200);

    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await sleep(800);
    await p.keyboard.type("kakaotalk", { delay: 60 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    await sleep(500);

    const blocks = p.locator("[data-block-id]");
    let previous = 0;
    const show = async (n, { advanced = false } = {}) => {
      if (previous !== n) await block(p, previous, false);
      previous = n;
      await block(p, n);
      if (advanced) {
        await blocks.nth(n).getByRole("button", { name: "Advanced", exact: true }).click();
        await sleep(800);
      }
      await blocks.nth(n).evaluate((el) => el.scrollIntoView({ block: "start" }));
      await sleep(900);
    };
    for (const [n, shotNo, opts] of [
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 5],
      [4, 6],
      [5, 7, { advanced: true }],
      [6, 8],
      [7, 9],
      [8, 10, { advanced: true }],
      [9, 11, { advanced: true }],
    ]) {
      await show(n, opts);
      await S(shotNo, EDITOR);
    }

    await menu(p, "Karakter").click();
    await sleep(1000);
    const person = async (name) => {
      await button(p, new RegExp(name + " @")).click();
      await sleep(1000);
    };
    const tab = async (name) => {
      await p.getByRole("tab", { name }).first().click();
      await sleep(900);
    };
    const below = async (heading, height) => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(500);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.round(box.y - 16), width: 740, height };
    };
    await person("Renata Wijaya");
    await tab(/^Media sosial/);
    await button(p, /^KakaoTalk/).first().click();
    await sleep(900);
    await S(12, { x: 290, y: 48, width: 740, height: 530 });
    await tab(/^Profil/);
    await S(13, await below(p.getByText("Foto profil per aplikasi").first(), 170));
    await person("Kinanti Prameswari");
    await tab(/^Ponsel/);
    await S(14, await below(p.getByText(/Latar chat per aplikasi/).first(), 222));
    await ctx.close();
  },
  async instagram() {
    const { ctx, p } = await studio("instagram", { story: INSTAGRAM });
    const S = (name, clip = EDITOR) => shot(p, `instagram/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await button(p, /^1 Malam minggu/).click();
    await sleep(1200);
    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await p.keyboard.type("instagram", { delay: 50 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    const blocks = p.locator("[data-block-id]");
    let previous = 0;
    const show = async (n, advanced = false) => {
      if (previous !== n) await block(p, previous, false);
      previous = n;
      await block(p, n);
      const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
      if ((await mode.count()) && (await mode.getAttribute("aria-pressed")) !== "true") {
        await mode.click();
        await sleep(600);
      }
      await blocks.nth(n).evaluate(el => el.scrollIntoView({ block: "start" }));
      await sleep(800);
    };
    const comments = async () => {
      await p.evaluate(async () => {
        const url = performance.getEntriesByType('resource').map(e => e.name).find(n => n.includes('/features/simulator/core/simulator-store.ts'));
        const { useSimulatorStore } = await import(url);
        const sim = useSimulatorStore.getState();
        sim.resetStack('instagram');
        sim.openApp('instagram', { route: ['comments', 'blk_ig_feed'] });
      });
      await sleep(700);
    };
    await show(0);
    await S(2);
    await show(0, true);
    await S(3);
    await comments();
    await blocks.nth(0).getByPlaceholder(/Isi komentar/).first().scrollIntoViewIfNeeded();
    await sleep(600);
    await S(4);
    await show(1);
    await S(5);
    await show(2);
    await S(6);
    await show(2, true);
    await blocks.nth(2).getByText("Stiker polling", { exact: true }).scrollIntoViewIfNeeded();
    await sleep(500);
    await S(7);
    await show(3, true);
    await blocks.nth(3).getByLabel("Pertanyaan yang dijawab").scrollIntoViewIfNeeded();
    await sleep(500);
    await S(8);
    await show(4);
    await S(9);
    await show(5);
    await S(10);
    await show(6, true);
    await S(11);
    await show(7, true);
    await S(12);
    await show(8, true);
    await S(13);
    await show(9, true);
    await S(14);
    await show(10);
    await S(15);
    await show(11);
    await S(16);
    await menu(p, "Karakter").click();
    await sleep(700);
    const person = async name => { await button(p, new RegExp(name + " @")).click(); await sleep(600); };
    const tab = async name => { await p.getByRole("tab", { name }).first().click(); await sleep(600); };
    const below = async heading => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(400);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height: 170 };
    };
    await person("Bagas Mahendra");
    await tab(/^Media sosial/);
    await button(p, /^Instagram/).first().click();
    await sleep(700);
    await S(17, { x: 290, y: 48, width: 740, height: 530 });
    await tab(/^Profil/);
    await S(18, await below(p.getByText("Foto profil per aplikasi").first()));
    await person("Kinanti Prameswari");
    await tab(/^Media sosial/);
    await button(p, /^Instagram/).first().click();
    await sleep(700);
    await S(19, await below(p.getByText("Isi deretan story").first()));
    await ctx.close();
  },

  async x() {
    const { ctx, p } = await studio("x", { story: X });
    const S = (name, clip = EDITOR) => shot(p, `x/laptop-${name}`, clip, "aplikasi");
    await menu(p, "Cerita").click();
    await button(p, /^1 Tanaman titipan/).click();
    await sleep(1200);
    const add = button(p, "Tambah blok").last();
    await add.scrollIntoViewIfNeeded();
    const addBox = await add.boundingBox();
    await add.click();
    await p.keyboard.type("tweet", { delay: 50 });
    await sleep(700);
    await S(1, await around(p, [addBox, p.getByRole("menu")], 16));
    await p.keyboard.press("Escape");
    const blocks = p.locator("[data-block-id]");
    let previous = 0;
    const show = async (n, advanced = false) => {
      if (previous !== n) await block(p, previous, false);
      previous = n;
      await block(p, n);
      const mode = blocks.nth(n).getByRole("button", { name: advanced ? "Advanced" : "Simple", exact: true });
      if ((await mode.count()) && (await mode.getAttribute("aria-pressed")) !== "true") {
        await mode.click();
        await sleep(600);
      }
      await blocks.nth(n).evaluate(el => el.scrollIntoView({ block: "start" }));
      await sleep(800);
    };
    const route = async (name, id) => {
      await p.evaluate(async ([name, id]) => {
        const url = performance.getEntriesByType('resource').map(e => e.name).find(n => n.includes('/features/simulator/core/simulator-store.ts'));
        const { useSimulatorStore } = await import(url);
        const sim = useSimulatorStore.getState();
        sim.resetStack('x');
        sim.openApp('x', name ? { route: id ? [name, id] : [name] } : undefined);
      }, [name, id]);
      await sleep(700);
    };
    await show(0);
    await S(2);
    await show(0, true);
    await S(3);
    await blocks.nth(0).getByText("Catatan komunitas", { exact: true }).evaluate(el => {
      const panel = document.querySelector("#scene-scroll");
      panel.scrollTop += el.getBoundingClientRect().top - 280;
    });
    await sleep(500);
    await S(4);
    await route('post', 'blk_x_post');
    await blocks.nth(0).getByText(/^Balasan \(/).scrollIntoViewIfNeeded();
    await sleep(500);
    await S(5);
    await show(1);
    await route();
    await S(6);
    await show(2);
    await S(7);
    await show(3);
    await S(8);
    await show(4, true);
    await blocks.nth(4).getByText("Dihapus penulisnya", { exact: true }).evaluate(el => {
      const panel = document.querySelector("#scene-scroll");
      panel.scrollTop += el.getBoundingClientRect().top - 540;
    });
    await sleep(500);
    await S(9);
    await show(5, true);
    await blocks.nth(5).getByText("Berakhir pada", { exact: true }).scrollIntoViewIfNeeded();
    await sleep(500);
    await S(10);
    await show(6);
    await S(11);
    await show(7, true);
    await S(12);
    await show(8);
    await S(13);
    await show(9);
    await S(14);
    await show(10);
    await S(15);
    await show(11, true);
    await S(16);
    await show(12, true);
    await S(17);
    await show(13, true);
    await S(18);
    await show(14, true);
    await S(19);
    await show(15);
    await S(20);
    await menu(p, "Karakter").click();
    await sleep(700);
    const person = async name => { await button(p, new RegExp(name + " @")).click(); await sleep(600); };
    const tab = async name => { await p.getByRole("tab", { name }).first().click(); await sleep(600); };
    const below = async heading => {
      await p.mouse.move(660, 500);
      for (let i = 0; i < 30; i++) {
        const box = await heading.boundingBox();
        if (box && box.y < 140) break;
        await p.mouse.wheel(0, 120);
        await sleep(120);
      }
      await sleep(400);
      const box = await heading.boundingBox();
      return { x: 290, y: Math.max(48, Math.round(box.y - 16)), width: 740, height: 170 };
    };
    await person("Bagas Mahendra");
    await tab(/^Media sosial/);
    await button(p, /^X/).first().click();
    await sleep(700);
    await S(21, { x: 290, y: 48, width: 740, height: 800 });
    await tab(/^Profil/);
    await S(22, await below(p.getByText("Foto profil per aplikasi").first()));
    await ctx.close();
  },

};

/* ---------- lessons, HP (AU Studio Lite in a 393×852 phone; whole screens) ---------- */

async function phone(name, { signedIn = true, story } = {}) {
  const { ctx, p } = await openHp(profile("hp-" + name), { url: LITE + "/", inject: false });
  await clock(p, "2026-12-17T22:42:00");
  if (signedIn) {
    await L.signIn(p, { welcome: false });
    await sleep(800);
  }
  if (story !== undefined) {
    await seed(p, { edit: story });
    await p.evaluate(() => scrollTo(0, 0));
    await sleep(2000);
  }
  const tap = async (target, pause = 700) => {
    await target.tap();
    await sleep(pause);
  };
  const open = () => tap(p.locator("section[aria-labelledby=ws-continue] button").first(), 1500);
  const sheet = p.locator("dialog[open]");
  const row = (text) => p.locator("main li button", { hasText: text }).first();
  return { ctx, p, tap, open, sheet, row, btn: (n, o) => button(p, n, o) };
}

const phoneLessons = {
  async kenalan() {
    const guest = await phone("kenalan-guest", { signedIn: false });
    await shot(guest.p, "kenalan/hp-1");
    await guest.ctx.close();
    const { ctx, p, open } = await phone("kenalan", { story: SCENES + CHATS });
    await shot(p, "kenalan/hp-3");
    await open();
    await shot(p, "kenalan/hp-4");
    await ctx.close();
  },
  async workspace() {
    const { ctx, p, tap, btn } = await phone("workspace");
    await tap(btn("Workspace baru").first(), 1000);
    await shot(p, "workspace/hp-1");
    await tap(btn(/Workspace kosong/), 2000);
    await shot(p, "workspace/hp-2");
    await tap(p.locator("header button").first(), 1200);
    await shot(p, "workspace/hp-3");
    await ctx.close();
  },
  async karakter() {
    const { ctx, p, tap, btn, open, row } = await phone("karakter", { story: "" });
    await open();
    await tap(btn("Karakter").last(), 1000);
    await shot(p, "karakter/hp-1");
    await tap(btn(/Karakter baru/).first(), 900);
    await p.getByRole("textbox", { name: "Nama" }).fill("Kinan");
    await sleep(400);
    await shot(p, "karakter/hp-2");
    await p.keyboard.press("Escape");
    await sleep(600);
    await tap(row("Kinan"), 1200);
    await shot(p, "karakter/hp-3");
    await ctx.close();
  },
  async "bab-scene"() {
    const { ctx, p, tap, btn, open } = await phone("bab-scene", { story: SCENES });
    await open();
    await tap(btn(/^Aksi untuk bab/).first(), 800);
    await shot(p, "bab-scene/hp-1");
    await p.keyboard.press("Escape");
    await sleep(500);
    await tap(btn(/^Aksi untuk Scene 1|^Aksi untuk Martabak/).first(), 800);
    await tap(btn(/Info scene/).first(), 1000);
    await shot(p, "bab-scene/hp-2");
    await ctx.close();
  },
  async "chat-pertama"() {
    const { ctx, p, tap, btn, open, row, sheet } = await phone("chat", { story: SCENES + CHATS });
    await open();
    await tap(row("Martabak"), 1500);
    await tap(btn("Tambah blok").first(), 1000);
    await shot(p, "chat-pertama/hp-1");
    await p.keyboard.press("Escape");
    await sleep(600);
    // A block opens in Pratinjau first; Edit opens its editor.
    await tap(row("LINE"), 2000);
    await shot(p, "chat-pertama/hp-4");
    await tap(sheet.getByRole("button", { name: "Edit", exact: true }), 1500);
    await shot(p, "chat-pertama/hp-2");
    await tap(btn("Advanced").first(), 900);
    await shot(p, "chat-pertama/hp-3");
    await ctx.close();
  },
  async narasi() {
    const { ctx, p, tap, btn, open, row } = await phone("narasi", { story: SCENES + CHATS + NARRATION });
    await open();
    await tap(row("Martabak"), 1500);
    await tap(btn("Atur urutan").first(), 1000);
    await shot(p, "narasi/hp-2");
    await tap(btn("Selesai").first(), 1000);
    await tap(row("Kamis"), 1800);
    await tap(p.locator("dialog[open]").getByRole("button", { name: "Edit", exact: true }), 1500);
    await tap(btn("Advanced").first(), 900);
    await shot(p, "narasi/hp-1");
    await ctx.close();
  },
  async "cek-cerita"() {
    const { ctx, p, tap, btn, open, row } = await phone("cek", { story: SCENES + CHATS + NARRATION });
    await open();
    await tap(row("Martabak"), 1500);
    await shot(p, "cek-cerita/hp-1");
    await tap(p.getByRole("radio", { name: "Lihat", exact: true }), 1500);
    await tap(btn("Blok berikutnya"), 1500);
    await shot(p, "cek-cerita/hp-2");
    await tap(p.locator("header h1 button").first(), 1000);
    await shot(p, "cek-cerita/hp-4");
    await ctx.close();
  },
  async unduh() {
    const { ctx, p, tap, btn, open, row } = await phone("unduh", { story: SCENES + CHATS + NARRATION });
    await open();
    await tap(row("Martabak"), 1500);
    await tap(p.getByRole("radio", { name: "Lihat", exact: true }), 1500);
    await tap(btn("Blok berikutnya"), 1500);
    await shot(p, "unduh/hp-1");
    await tap(p.getByRole("radio", { name: "4:5" }).first(), 1200);
    await shot(p, "unduh/hp-2");
    await ctx.close();
  },
};

/* The remaining apps reuse the richly populated Unit Sebelah example project. Select each
 * example block through the workspace store, then capture the real editor and simulator.
 * This keeps the 23 guides consistent and allows them to be regenerated in one browser. */
const appExamples = require("./app-examples.json");

async function captureAppExamples(names) {
  const { ctx, p } = await studio("remaining-apps", { demo: true, signedIn: false });
  try {
    const inventory = await p.evaluate(() => {
      const ws = window.__ws;
      const state = ws.getState();
      const projectId = state.activeProjectId;
      ws.getState().updateProject(projectId, (project) => {
        // The example project's contact details are fictional. Use the tutorial's reserved
        // example prefix where a number may appear in the phone or editor.
        for (const character of project.characters) {
          if (character.phone) character.phone = character.phone.replace(/\b812(?=-)/, "841");
        }
        const scenes = project.chapters.flatMap(chapter => chapter.scenes);
        const photos = scenes.flatMap(scene => scene.blocks).filter(block => block.type === "image");
        const photoScene = scenes.find(scene => scene.blocks.some(block => block.type === "image"));
        photoScene.blocks.push({
          id: "blk_tutorial_polaroid", type: "polaroid", label: "Polaroid contoh", hidden: false,
          data: { photoAssetIds: photos.slice(0, 2).map(block => block.data.assetId), topText: "Unit Sebelah", title: "Kinan & Bagas", caption: "November 2026", frame: "klasik", background: "krem" },
        });
        const telegramScene = scenes.find(scene => scene.blocks.some(block => block.type === "telegram"));
        const telegram = telegramScene.blocks.find(block => block.type === "telegram");
        const originalConversation = project.conversations.find(c => c.id === telegram.data.conversationId);
        const conversationId = "cnv_tutorial_telegram_media";
        project.conversations.push({ ...JSON.parse(JSON.stringify(originalConversation)), id: conversationId });
        const [sender, receiver] = originalConversation.participantIds;
        const message = (id, senderId, kind, text, extra = {}) => ({ id, senderId, kind, text, time: "2026-11-19T23:39", status: "read", reactions: [], edited: false, unsent: false, ...extra });
        telegramScene.blocks.splice(telegramScene.blocks.indexOf(telegram) + 1, 0, {
          id: "blk_tutorial_telegram_media", type: "telegram", label: "Telegram: media dan polling", hidden: false,
          data: { conversationId, messages: [
            message("msg_tg_photo", sender, "image", "Martabaknya masih hangat!", { attachmentAssetId: photos[1].data.assetId }),
            message("msg_tg_voice", receiver, "voice", "", { durationSec: 12 }),
            message("msg_tg_poll", sender, "poll", "Mau martabak manis atau telor?", { poll: { multiple: false, options: [{ id: "opt_tg_manis", text: "Manis", voterIds: [receiver] }, { id: "opt_tg_telor", text: "Telor", voterIds: [sender] }] } }),
          ] },
        });
        for (const scene of scenes) for (const block of scene.blocks) {
          if (block.type === "payment-receipt" && block.data.recipientAccount) block.data.recipientAccount = block.data.recipientAccount.replace(/^0812-/, "0841-");
        }
      });
      const project = ws.getState().projects[projectId];
      return project.chapters.flatMap(chapter => chapter.scenes.flatMap(scene => scene.blocks.map(block => ({ chapterId: chapter.id, sceneId: scene.id, blockId: block.id, type: block.type, label: block.label }))));
    });
    const failures = [];
    for (const name of names) {
      console.log(name);
      for (const example of appExamples[name]) {
        try {
          const blockId = example.variant === "polaroid" ? "blk_tutorial_polaroid" : example.variant === "telegram-media" ? "blk_tutorial_telegram_media" : undefined;
          const target = inventory.find(item => blockId ? item.blockId === blockId : item.type === example.type && (!example.label || item.label?.startsWith(example.label)));
          if (!target) throw new Error(`Example not found: ${example.type} ${example.label ?? ""}`);
          const { chapterId, sceneId } = target;
          await p.evaluate(selection => window.__ws.getState().select(selection), { chapterId, sceneId, blockId: target.blockId });
          const card = p.locator(`[data-block-id="${target.blockId}"]`);
          await card.waitFor({ timeout: 8000 });
          await sleep(400);
          const mode = card.getByRole("button", { name: example.advanced ? "Advanced" : "Simple", exact: true });
          if (await mode.count() && (await mode.getAttribute("aria-pressed")) !== "true") await mode.click();
          await card.evaluate(el => el.scrollIntoView({ block: "start" }));
          if (example.focus) {
            const element = card.getByText(example.focus, { exact: true }).first();
            await element.evaluate(el => {
              const panel = document.querySelector("#scene-scroll");
              panel.scrollTop += el.getBoundingClientRect().top - 140;
            });
          }
          await p.mouse.move(1120, 48);
          await sleep(650);
          await shot(p, example.shot, EDITOR, "aplikasi");
        } catch (error) {
          failures.push(example.shot);
          console.error(example.shot, error.message);
        }
      }
    }
    if (failures.length) throw new Error(`Failed examples: ${failures.join(", ")}`);
  } finally {
    await ctx.close();
  }
}

(async () => {
  const devices = (process.env.DEVICE ?? "laptop,hp").split(",");
  const wanted = process.argv.slice(2);
  const run = [...Object.keys(lessons), ...Object.keys(appLessons)].filter((name) => !wanted.length || wanted.includes(name));
  const examples = Object.keys(appExamples).filter(name => !appLessons[name] && (!wanted.length || wanted.includes("remaining") || wanted.includes(name)));
  if (DUMP) fs.mkdirSync(DUMP, { recursive: true });
  for (const name of run) {
    console.log(name);
    if (devices.includes("laptop")) await (lessons[name] ?? appLessons[name])();
    if (devices.includes("hp") && phoneLessons[name]) await phoneLessons[name]();
  }
  if (devices.includes("laptop") && examples.length) await captureAppExamples(examples);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
