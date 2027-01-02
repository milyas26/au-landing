/*
 * Records short screen clips of the real app: a headless Chrome is driven like
 * a person would, with a visible cursor and a camera that zooms in on the part
 * being explained. `clips.mjs` holds what happens in each clip.
 */
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";
import sharp from "sharp";

export const VIEW = { width: 1536, height: 960 };
const FPS = 30;
const CAMERA_MS = 700;
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/*
 * The account is made up and lives only in this browser: the app's Firebase and
 * API modules are replaced, so recording never signs in or reaches a server.
 */
const SIGNED_IN = "tutorial:signed-in";
const FIREBASE_STUB = `
export const firebaseAuth = {
  authStateReady: async () => {},
  get currentUser() {
    return localStorage.getItem("${SIGNED_IN}") ? { getIdToken: async () => "tutorial" } : null;
  },
};
export const googleProvider = {};
`;
const API_STUB = `
export const API_URL = "about:blank";
export class ApiError extends Error {
  constructor(code, message, status, options) { super(message, options); this.code = code; this.status = status; }
}
export const isApiError = (e, code) => e instanceof ApiError && (!code || e.code === code);
const day = 86400000;
const iso = (ms) => new Date(Date.now() + ms).toISOString();
const session = {
  account: { id: "tutorial", name: "Alex Morgan", email: "alex@example.com", avatarUrl: null, createdAt: iso(0), referralCode: "ALEX", referralCodeRenamed: false, referredBy: null },
  passes: [{ id: "trial", tier: "pro", source: "trial", plan: null, startsAt: iso(-60000), endsAt: iso(7 * day) }],
  payments: [], referrals: [], unseenBonuses: [],
};
const revisions = { project: 1, scenes: {}, characters: {}, conversations: {} };
const dataUrl = (blob) => new Promise((resolve) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.readAsDataURL(blob);
});
export async function apiRequest(method, path, body) {
  if (path === "/session") return session;
  if (method === "GET" && path === "/projects") return { projects: [] };
  if (method === "POST" && path === "/projects") return { project: body.project, revisions };
  if (path.endsWith("/changes")) return { revisions };
  if (path.endsWith("/assets")) return { id: body.get("id"), name: body.get("name"), kind: "image", tags: JSON.parse(body.get("tags")), createdAt: iso(0), src: await dataUrl(body.get("file")) };
  return undefined;
}
`;

/** Draws the cursor and click ripple inside the page, so they are part of the recording. */
function installCursor() {
  const add = () => {
    const el = document.createElement("div");
    el.id = "tutorial-cursor";
    el.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;will-change:transform";
    el.innerHTML =
      '<svg width="26" height="30" viewBox="0 0 26 30" style="display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));transition:transform 120ms;transform-origin:4px 3px"><path d="M4 3v20.5l5.3-4.9 3.5 8.1 4-1.7-3.5-8 7.2-.6z" fill="#14161f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
    document.documentElement.append(el);
    const svg = el.firstChild;
    addEventListener("mousemove", (e) => (el.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 3}px)`), true);
    addEventListener(
      "pointerdown",
      (e) => {
        svg.style.transform = "scale(.82)";
        const ring = document.createElement("div");
        ring.style.cssText = `position:fixed;left:${e.clientX - 22}px;top:${e.clientY - 22}px;width:44px;height:44px;border-radius:50%;background:rgba(58,87,207,.3);border:2px solid rgba(58,87,207,.8);z-index:2147483646;pointer-events:none`;
        document.documentElement.append(ring);
        ring.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: "scale(1.15)", opacity: 0 }], { duration: 480, easing: "ease-out" }).onfinish = () => ring.remove();
      },
      true,
    );
    addEventListener("pointerup", () => (svg.style.transform = ""), true);
  };
  if (document.body) add();
  else addEventListener("DOMContentLoaded", add);
}

export async function openStudio(appUrl, { headless = true } = {}) {
  // The scale comes from the flag, not from emulation: emulated pages are recorded at 1x,
  // which turns soft when the camera zooms in. 87px is the headless window's own frame.
  const browser = await chromium.launch({
    channel: "chrome",
    headless,
    args: ["--force-device-scale-factor=2", `--window-size=${VIEW.width},${VIEW.height + 87}`, "--hide-scrollbars"],
  });
  const context = await browser.newContext({
    viewport: null,
    locale: "en-US",
    timezoneId: "America/New_York",
    colorScheme: "light",
    acceptDownloads: true,
  });
  const js = (body) => (route) => route.fulfill({ contentType: "text/javascript", body });
  await context.route(/\/src\/lib\/firebase\.ts/, js(FIREBASE_STUB));
  await context.route(/\/src\/lib\/api\.ts/, js(API_STUB));
  await context.addInitScript(installCursor);
  const page = await context.newPage();
  await page.goto(appUrl);
  const size = await page.evaluate(() => [innerWidth, innerHeight, devicePixelRatio].join());
  if (size !== `${VIEW.width},${VIEW.height},2`) throw new Error(`Unexpected page size ${size}`);
  return new Studio(page, browser);
}

export class Studio {
  #at = { x: VIEW.width / 2, y: VIEW.height * 0.6 };
  #camera = [];

  constructor(page, browser) {
    this.page = page;
    this.browser = browser;
  }

  async signIn(appUrl) {
    await this.page.evaluate((key) => localStorage.setItem(key, "1"), SIGNED_IN);
    await this.page.goto(appUrl);
  }

  async #point(target, { x = 0.5, y = 0.5 } = {}) {
    if (!target.boundingBox) return target;
    await target.waitFor({ state: "visible" });
    const b = await target.boundingBox();
    return { x: b.x + b.width * x, y: b.y + b.height * y };
  }

  /** Glide the cursor, faster over long distances like a hand does. */
  async move(target, at) {
    const to = await this.#point(target, at);
    const from = this.#at;
    const ms = Math.min(750, 260 + Math.hypot(to.x - from.x, to.y - from.y) * 0.7);
    const start = performance.now();
    for (let t = 0; t < 1; ) {
      t = Math.min(1, (performance.now() - start) / ms);
      const k = ease(t);
      await this.page.mouse.move(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k);
      await sleep(8);
    }
    this.#at = to;
  }

  async click(target, at) {
    await this.move(target, at);
    await sleep(120);
    await this.page.mouse.down();
    await sleep(70);
    await this.page.mouse.up();
    await sleep(260);
  }

  async drag(target, dy) {
    await this.move(target);
    await this.page.mouse.down();
    await sleep(150);
    await this.move({ x: this.#at.x, y: this.#at.y + dy });
    await this.page.mouse.up();
    await sleep(200);
  }

  async type(text, delay = 45) {
    for (const ch of text) {
      await this.page.keyboard.type(ch);
      await sleep(delay * (0.7 + Math.random() * 0.6));
    }
    await sleep(200);
  }

  /** Zoom on an element (or back out with no target). `dx`/`dy` shift the centre, in page pixels. */
  async zoom(target, z = 1.6, { dx = 0, dy = 0, wait = true } = {}) {
    const c = target ? await this.#point(target) : { x: VIEW.width / 2, y: VIEW.height / 2 };
    this.#camera.push({ t: Date.now(), x: c.x + dx, y: c.y + dy, z: target ? z : 1 });
    if (wait) await sleep(CAMERA_MS);
  }

  /** Record what `run` does into `<dir>/<name>.mp4`, with a poster from its last frame. */
  async clip(dir, name, run) {
    await mkdir(dir, { recursive: true });
    const cdp = await this.page.context().newCDPSession(this.page);
    const frames = [];
    cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
      frames.push({ t: metadata.timestamp * 1000, data: Buffer.from(data, "base64") });
      void cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
    });
    this.#camera = [{ t: 0, x: VIEW.width / 2, y: VIEW.height / 2, z: 1 }];
    // A still page sends no frames: nudge the cursor so there is a first one.
    await this.page.mouse.move(this.#at.x, this.#at.y);
    await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: VIEW.width * 2, maxHeight: VIEW.height * 2 });
    await sleep(350);
    const start = Date.now();
    await run(this);
    await sleep(900);
    const end = Date.now();
    await cdp.send("Page.stopScreencast");
    await cdp.detach();
    await this.#render(frames, start, end, join(dir, name));
    console.log(`${name}: ${((end - start) / 1000).toFixed(1)}s, ${frames.length} frames`);
  }

  #cameraAt(t) {
    let cur = this.#camera[0];
    for (const key of this.#camera.slice(1)) {
      if (key.t > t) break;
      const k = ease(Math.min(1, (t - key.t) / CAMERA_MS));
      cur = { x: cur.x + (key.x - cur.x) * k, y: cur.y + (key.y - cur.y) * k, z: cur.z + (key.z - cur.z) * k };
    }
    const w = VIEW.width / cur.z;
    const h = VIEW.height / cur.z;
    return {
      left: Math.min(VIEW.width - w, Math.max(0, cur.x - w / 2)),
      top: Math.min(VIEW.height - h, Math.max(0, cur.y - h / 2)),
      width: w,
      height: h,
    };
  }

  async #render(frames, start, end, out) {
    const ffmpeg = spawn(
      "ffmpeg",
      [
        ..."-y -loglevel error -f rawvideo -pix_fmt rgb24".split(" "),
        ...["-s", `${VIEW.width}x${VIEW.height}`, "-r", String(FPS), "-i", "-"],
        ..."-c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart -an".split(" "),
        `${out}.mp4`,
      ],
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    const { width: fw } = await sharp(frames[0].data).metadata();
    const scale = fw / VIEW.width;
    const total = Math.round(((end - start) / 1000) * FPS);
    let i = 0;
    let last;
    for (let n = 0; n < total; n++) {
      const t = start + (n * 1000) / FPS;
      while (i + 1 < frames.length && frames[i + 1].t <= t) i++;
      const c = this.#cameraAt(t);
      const key = `${i}:${c.left}:${c.top}:${c.width}`;
      if (last?.key !== key) {
        const px = (v) => Math.round(v * scale);
        const raw = await sharp(frames[i].data)
          .extract({ left: px(c.left), top: px(c.top), width: Math.min(px(c.width), fw - px(c.left)), height: px(c.height) })
          .resize(VIEW.width, VIEW.height, { fit: "fill" })
          .removeAlpha()
          .raw()
          .toBuffer();
        last = { key, raw };
      }
      if (!ffmpeg.stdin.write(last.raw)) await once(ffmpeg.stdin, "drain");
    }
    ffmpeg.stdin.end();
    const [code] = await once(ffmpeg, "close");
    if (code) throw new Error(`ffmpeg exited with ${code}`);
    await sharp(last.raw, { raw: { width: VIEW.width, height: VIEW.height, channels: 3 } }).webp({ quality: 80 }).toFile(`${out}.webp`);
  }
}
