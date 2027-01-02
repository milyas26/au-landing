/*
 * "Reply All", the sample story on the landing: an office drama for readers anywhere (2 Jan 2027, it replaced
 * "Unit Sebelah" there). Everyone in it is made up. The capture scripts put it in a local studio or Lite as an
 * ordinary workspace, so the pictures and the clip are the real app. The home page's own demo
 * (src/components/demo/reply-all-screens.tsx) repeats the same lines: change both together.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const picture = (name) => `data:image/jpeg;base64,${readFileSync(fileURLToPath(new URL(`./photos/${name}.jpg`, import.meta.url))).toString("base64")}`;

const THU = "2026-10-08T";
const FRI = "2026-10-09T";

export const CAST = [
  { id: "chr_nora", name: "Nora Hayes", displayName: "Nora", username: "norahayes", role: "main", photo: "nora", color: "#3FAE8C", headline: "Senior Designer at Fernway" },
  { id: "chr_priya", name: "Priya Nair", displayName: "Priya", username: "priyanair", role: "supporting", photo: "priya", color: "#E0A030", headline: "Account Manager at Fernway" },
  { id: "chr_daniel", name: "Daniel Reed", displayName: "Daniel", username: "danielreed", role: "main", photo: "daniel", color: "#5B8DEF", headline: "Strategy at Fernway" },
  { id: "chr_grant", name: "Grant Cole", displayName: "Grant", username: "grantcole", role: "supporting", photo: "grant", color: "#7A7F8C", headline: "Creative Director at Fernway" },
];

let n = 0;
const block = (type, label, data) => ({ id: `blk_${++n}`, type, label, hidden: false, data });
const chat = (type, conversationId, label, lines) =>
  block(type, label, {
    conversationId,
    messages: lines.map(([who, text, time, more]) => ({ id: `msg_${++n}`, senderId: `chr_${who}`, kind: "text", text, time, status: "read", reactions: [], edited: false, unsent: false, ...more })),
  });
const comment = (who, text, time, likes) => ({ id: `cmt_${++n}`, authorId: `chr_${who}`, text, time, likes });
const conversation = (id, app, who) => ({ id, app, title: "", isGroup: false, participantIds: ["chr_nora", `chr_${who}`], muted: false, pinned: false, isChannel: false, description: "", subscribers: 0 });
const scene = (id, title, summary, location, blocks) => ({ id, title, summary, location, povCharacterId: "chr_nora", blocks });

/** `empty`: the cast and photos with one blank scene, for recording a scene being written. */
export function replyAll({ empty = false } = {}) {
  n = 0;
  const first = [
    block("lock-screen", "6:42 PM: the announcement", {
      time: `${THU}18:42`,
      layout: "list",
      notifications: [
        { id: "ntf_1", app: "whatsapp", title: "Priya", body: "PLEASE tell me you’ve seen the email", time: `${THU}18:42`, kind: "chat", characterId: "chr_priya", conversationId: "cnv_wa" },
        { id: "ntf_2", app: "mail", title: "Grant Cole", body: "Thrilled to share the Halden campaign I’ve been working on", time: `${THU}18:38` },
        { id: "ntf_3", app: "reminders", title: "Halden kickoff", body: "Tomorrow, 9:00 AM, top floor", time: `${THU}17:30` },
      ],
    }),
    chat("whatsapp", "cnv_wa", "Priya: have you seen it", [
      ["priya", "PLEASE tell me you’ve seen the email", `${THU}18:42`],
      ["nora", "those are MY slides", `${THU}18:44`],
      ["priya", "are you sure", `${THU}18:44`],
      ["nora", "he left my typo in, priya", `${THU}18:45`],
      ["nora", "slide 9. “stragety”", `${THU}18:45`, { reactions: [{ characterId: "chr_priya", emoji: "💀" }] }],
      ["nora", "i’m writing back", `${THU}18:47`],
      ["priya", "to HIM, right?", `${THU}18:48`],
    ]),
    block("email", "The reply", {
      fromName: "Nora Hayes",
      fromAddress: "nora@fernway.example",
      toAddress: "Everyone at Fernway",
      subject: "Re: Halden campaign",
      body: "Hi Grant,\n\nSlide 9 still says “stragety”.\n\nThat’s my typo. It’s my deck.\n\nNora",
      time: `${THU}18:49`,
      unread: false,
      mailbox: "sent",
    }),
    chat("whatsapp", "cnv_wa", "Priya: why did I get that", [
      ["priya", "nora", `${THU}18:50`],
      ["priya", "why did the WHOLE OFFICE just get an email from you", `${THU}18:50`],
      ["nora", "what", `${THU}18:51`],
    ]),
    block("phone-call", "Grant calls", { app: "phone", callerId: "chr_grant", receiverId: "chr_nora", state: "missed", time: `${THU}18:58`, durationSec: 0 }),
    block("tweet", "Nora posts about it", {
      authorId: "chr_nora",
      text: "some people steal lunches from the office fridge. some people aim higher",
      time: `${THU}19:15`,
      mediaAssetIds: [],
      replies: 1,
      retweets: 4,
      quotes: 0,
      views: 2310,
      likes: 86,
      likedByIds: ["chr_priya"],
      replyThread: [comment("priya", "check your email. i mean it", `${THU}19:17`, 12)],
    }),
    block("linkedin-post", "Grant on LinkedIn", {
      authorId: "chr_grant",
      text: "Humbled to lead the Halden campaign. Great ideas come from great leadership.",
      photoAssetId: "ast_cover",
      reactions: 214,
      reposts: 6,
      time: `${THU}19:30`,
      comments: [comment("priya", "love slide 9 👀", `${THU}19:34`, 41), comment("grant", "Thanks Priya!", `${THU}19:36`, 2), comment("daniel", "Which version is this?", `${THU}19:52`, 63)],
    }),
    chat("imessage", "cnv_im", "Daniel has the file", [
      ["daniel", "It’s Daniel, from strategy.", `${THU}23:18`],
      ["nora", "if you’re here to fire me, do it by email. i’m good at email", `${THU}23:19`],
      ["daniel", "I have the version history. Your name is on all 41 edits.", `${THU}23:21`],
      ["nora", "why are you helping me", `${THU}23:22`],
      ["daniel", "He did it to me first.", `${THU}23:24`],
    ]),
    block("narration", "The next morning", { text: "Friday, 8:40 AM. Nobody in the elevator says good morning.", style: "time-skip", background: "kertas" }),
    block("lock-screen", "8:52 AM: top floor", {
      time: `${FRI}08:52`,
      layout: "list",
      notifications: [
        { id: "ntf_4", app: "messages", title: "Daniel", body: "Top floor. Bring the original.", time: `${FRI}08:52`, kind: "chat", characterId: "chr_daniel", conversationId: "cnv_im" },
        { id: "ntf_5", app: "phone", title: "Grant", body: "", time: `${FRI}08:47`, kind: "call", call: { state: "missed", count: 3 }, characterId: "chr_grant" },
        { id: "ntf_6", app: "reminders", title: "Halden kickoff", body: "Today, 9:00 AM, top floor", time: `${FRI}08:45` },
      ],
    }),
  ];
  const later = (id, title, summary, text) => scene(id, title, summary, "Fernway", [block("narration", "", { text, style: "narration" })]);
  const now = "2026-10-08T12:00:00.000Z";
  const project = {
    id: "prj_reply_all",
    title: "Reply All",
    description: "Nora’s boss takes credit for her work. She answers his email, and everyone gets it.",
    genre: "Office drama",
    coverAssetId: "ast_cover",
    status: "draft",
    createdAt: now,
    updatedAt: now,
    notes: "",
    settings: { povCharacterId: "chr_nora", wallpaperAssetId: "ast_wallpaper", carrier: "Hubbit Cell", batteryLevel: 64, use24h: false, language: "en" },
    characters: CAST.map(({ photo, headline, ...c }) => ({
      ...c,
      avatarAssetId: `ast_${photo}`,
      bio: "",
      phone: "",
      personality: "",
      relationships: [],
      accounts: ["x", "linkedin", "instagram"].map((platform) => ({ id: `acc_${platform}_${c.username}`, platform, handle: c.username, displayName: c.name, bio: "", verified: false, isPrivate: false, followers: 412, following: 388, ...(platform === "linkedin" && { headline }) })),
      ...(photo === "nora" && { device: { lockWallpaperAssetId: "ast_wallpaper", homeWallpaperAssetId: "ast_wallpaper", chatBackgrounds: {} } }),
    })),
    conversations: [conversation("cnv_wa", "whatsapp", "priya"), conversation("cnv_im", "imessage", "daniel")],
    chapters: [
      {
        id: "chp_1",
        title: "Chapter 1 · Reply All",
        summary: "",
        scenes: [
          scene("scn_1", "Everyone Got It", "One email, the whole office.", "Nora’s apartment", first),
          later("scn_2", "Top Floor", "", "The meeting starts without her."),
          later("scn_3", "Out of Office", "", "By noon her badge stops working."),
        ],
      },
      {
        id: "chp_2",
        title: "Chapter 2 · Version History",
        summary: "",
        scenes: [later("scn_4", "41 Edits", "", "Daniel opens his laptop in a diner."), later("scn_5", "He Did It to Me First", "", "It was two years ago. Same client.")],
      },
      {
        id: "chp_3",
        title: "Chapter 3 · Slide Nine",
        summary: "",
        scenes: [later("scn_6", "The Client Asks", "", "“Who wrote this one?”"), later("scn_7", "Stragety", "", "Nobody laughs."), later("scn_8", "My Deck", "", "Nora stands up.")],
      },
    ],
    timeline: [],
    assets: ["nora", "priya", "daniel", "grant", "cover", "wallpaper"].map((name) => ({ id: `ast_${name}`, name, kind: "image", src: picture(name), tags: [], createdAt: now })),
  };
  if (empty) {
    project.conversations = [];
    project.chapters = [{ ...project.chapters[0], scenes: [{ ...scene("scn_1", "Everyone Got It", "", "", []), storyTime: `${THU}18:42` }] }];
  }
  return project;
}

/** Put the story in a page of the studio or Lite (a local dev server) as its only workspace. */
export async function loadStory(page, url, { studio = false, empty = false } = {}) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.setItem("au-studio:demo-projects", "[]"));
  await page.reload({ waitUntil: "networkidle" });
  await page.evaluate(
    async ({ project, studio }) => {
      const find = (part) => performance.getEntriesByType("resource").map((e) => e.name).find((name) => name.includes(part));
      const storeUrl = find("/stores/workspace-store.ts");
      const { useWorkspaceStore: store } = await import(storeUrl);
      const { projectSchema } = await import(find("/types/story.ts"));
      for (let i = 0; i < 50 && !store.getState().hasHydrated; i++) await new Promise((r) => setTimeout(r, 100));
      await new Promise((r) => setTimeout(r, 800));
      const p = projectSchema.parse(project);
      store.setState({
        projects: { [p.id]: p },
        saved: { [p.id]: structuredClone(p) },
        projectOrder: [p.id],
        activeProjectId: p.id,
        ...(studio && { view: "story", selection: { chapterId: p.chapters[0].id, sceneId: p.chapters[0].scenes[0].id } }),
      });
    },
    { project: replyAll({ empty }), studio },
  );
  await page.waitForTimeout(1200);
}
