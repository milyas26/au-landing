/*
 * Records the clip for the landing's "How to write a scene" section into public/sorotan/demo-blok.mp4:
 * one scene of "Reply All" (scripts/reply-all) written from empty, block by block: a WhatsApp chat,
 * an email, a post on X, a LinkedIn post with a photo and an iMessage chat. English studio, for both home pages.
 *
 *   npm run highlights            (the app must run on localhost:3000)
 *   APP_URL=http://… npm run highlights
 *
 * The workspace, cast and photos are loaded off camera first. The section menu is
 * collapsed. The camera moves in on the block menu, then on the editor and phone
 * together, and only as far as both still fit.
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadStory } from "../reply-all/story.mjs";
import { openStudio, sleep } from "./recorder.mjs";

/** Camera centre that keeps the whole block editor and the whole phone in view at WRITING_ZOOM. */
const EDITOR_AND_PHONE = { x: 896, y: 545 };
const WRITING_ZOOM = 1.2;

const APP_URL = `${process.env.APP_URL ?? "http://localhost:3000"}/?lang=en`;
const OUT = fileURLToPath(new URL("../../public/sorotan", import.meta.url));

const s = await openStudio(APP_URL);
const { page } = s;
page.setDefaultTimeout(8000);
const button = (name, exact = true) => page.getByRole("button", { name, exact });
const option = (name) => page.getByRole("option", { name, exact: true });
/** The block being written: the last one in the scene. */
const block = () => page.locator("[data-block-id]").last();
/** A field of the open block, by its label. */
const field = (label) => block().locator("label").filter({ hasText: new RegExp(`^${label}$`) }).locator("xpath=..").locator("input, textarea, button[role=combobox]").first();
const message = (i) => block().getByLabel("Message content").nth(i);

try {
  // Off camera: the menu collapsed, a made-up account, the cast and one blank scene.
  await button("Sign in").waitFor();
  await page.evaluate(() => {
    localStorage.setItem("au-studio:nav-expanded", "0");
    localStorage.setItem("au-studio:panel:outline", "250");
    localStorage.setItem("au-studio:panel:simulator", "470");
  });
  await s.signIn(APP_URL);
  await loadStory(page, APP_URL, { studio: true, empty: true });
  await page.mouse.move(700, 300);
  await sleep(1500);

  await s.clip(OUT, "demo-blok", async () => {
    // 1. Priya and Nora on WhatsApp.
    await addBlock("whats", /^WhatsApp/);
    await chatWith("Priya");
    await say(0, "PLEASE tell me you’ve seen the email");
    await say(1, "those are MY slides. he left my typo in, priya");
    await say(2, "are you sure", true);
    await sleep(1100);

    // 2. The email that goes to everyone.
    await addBlock("email", /Email/);
    await fill("Sender name", "Nora Hayes");
    await fill("To", "Everyone at Fernway");
    await fill("Subject", "Re: Halden campaign");
    await fill("Content", "Slide 9 still says “stragety”. That’s my typo. It’s my deck.");
    await sleep(1400);

    // 3. Nora on X.
    await addBlock("tweet", /Tweet/);
    await click(block().locator("textarea").first());
    await s.type("some people steal lunches from the office fridge. some people aim higher", 26);
    await sleep(1300);

    // 4. Grant's LinkedIn post, with a photo from the library.
    await addBlock("linkedin", /LinkedIn post/);
    await click(field("Author"));
    await click(option("Grant Cole"));
    await fill("Post text", "Humbled to lead the Halden campaign.");
    await pickPhoto(block().getByRole("button", { name: "Choose image" }).first(), "cover");
    await sleep(1400);

    // 5. Daniel has proof.
    await addBlock("imess", /iMessage/);
    await chatWith("Daniel");
    await say(0, "I have the version history. Your name is on all 41 edits.");
    await say(1, "why are you helping me");
    await say(2, "He did it to me first.", true);
    await sleep(900);
    // Back to the whole studio, which is also the poster and where the loop starts.
    await s.zoom(null, 1, { wait: false });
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

/** Choose who the chat is with and add its first message. */
async function chatWith(name) {
  await click(button("Add participant"));
  await click(page.getByRole("option", { name }));
  await click(button("Add message"));
}

/** Type message `i`; the next one is added with the keyboard unless this is the last. */
async function say(i, text, last = false) {
  await click(message(i));
  await s.type(text, 28);
  if (!last) await page.keyboard.press("ControlOrMeta+Enter");
  await sleep(250);
}

async function fill(label, text) {
  const input = field(label);
  await click(input);
  await page.keyboard.press("ControlOrMeta+a");
  await s.type(text, 26);
}

/** Close the open block, then add the next one from the menu by typing its name. */
async function addBlock(query, name) {
  const open = page.locator('[data-block-id] button[aria-expanded="true"]').first();
  if (await open.count()) {
    await show(open);
    await click(open);
  }
  const add = button("Add block", false).last();
  await show(add);
  await s.zoom(add, 1.35, { dx: 300, dy: 60, wait: false });
  await click(add);
  await sleep(200);
  // The menu keeps its last search.
  await page.keyboard.press("ControlOrMeta+a");
  await s.type(query, 70);
  await click(page.getByRole("menuitem", { name }).first());
  await sleep(300);
  await show(block().locator("button[aria-expanded]").first(), "start");
  await s.zoom(EDITOR_AND_PHONE, WRITING_ZOOM, { wait: false });
}

/** Open a picture field and choose one of the workspace's photos. */
async function pickPhoto(picker, name) {
  await show(picker);
  await click(picker);
  await click(page.getByRole("img", { name, exact: true }).first());
  await sleep(200);
  if (await page.getByText("Asset library").isVisible()) await page.keyboard.press("Escape");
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
