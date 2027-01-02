import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Avatar, DEVICE, HomeBar, StatusBar } from "@/components/phone/iphone";

/*
 * Six screens of "Reply All", the landing's sample story (scripts/reply-all/story.mjs has all of it),
 * drawn the way the app's simulator draws them (app/src/features/simulator), in iOS points
 * (393 × 852). Everyone in it is made up. The phone speaks English on both home pages.
 * When the app's screens change, compare against them in the studio and update here.
 */

/* iOS colours, light mode (app/src/features/simulator/simulator.css). */
const LABEL = "#000000";
const LABEL2 = "rgba(60,60,67,0.6)";
const LABEL3 = "rgba(60,60,67,0.3)";

/* Stroke icons in the app's Lucide style. */
const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Chevron({ size = 26, weight = 2.2, dir = "left" }: { size?: number; weight?: number; dir?: "left" | "right" | "up" | "down" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...stroke} strokeWidth={weight}>
      <path d={{ left: "m15 18-6-6 6-6", right: "m9 18 6-6-6-6", up: "m18 15-6-6-6 6", down: "m6 9 6 6 6-6" }[dir]} />
    </svg>
  );
}

const PHONE_PATH =
  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z";

/* The app's glass surface (ios/glass.ts). */
const GLASS = {
  background: "rgba(255,255,255,0.84)",
  boxShadow: "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 10px rgba(0,0,0,0.08)",
  backdropFilter: "blur(18px) saturate(1.6)",
} as const;

function VideoIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...stroke} strokeWidth={1.7}>
      <path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </svg>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1">
      {[0, 1, 2].map((d) => (
        <span key={d} className="typing-dot size-[7px] rounded-full" style={{ background: LABEL2, animationDelay: `${d * 150}ms` }} />
      ))}
    </span>
  );
}

/* ---------------- Lock screen ---------------- */

type Notice = { app: AppIconId; title: string; body: string; time: string; avatar?: string };
type Lock = { date: string; clock: string; notices: Notice[] };

/* Oldest first: each new notice lands on top, as on iOS. */
export const evening: Lock = {
  date: "Thursday, October 8",
  clock: "6:42",
  notices: [
    { app: "reminders", title: "Halden kickoff", body: "Tomorrow, 9:00 AM, top floor", time: "1h ago" },
    { app: "mail", title: "Grant Cole", body: "Thrilled to share the Halden campaign I’ve been working on", time: "4m ago" },
    { app: "whatsapp", title: "Priya Nair", body: "PLEASE tell me you’ve seen the email", time: "now", avatar: "/demo/priya.jpg" },
  ],
};
export const morning: Lock = {
  date: "Friday, October 9",
  clock: "8:52",
  notices: [
    { app: "reminders", title: "Halden kickoff", body: "Today, 9:00 AM, top floor", time: "7m ago" },
    { app: "phone", title: "Grant Cole (3)", body: "Missed Call", time: "5m ago", avatar: "/demo/grant.jpg" },
    { app: "messages", title: "Daniel Reed", body: "Top floor. Bring the original.", time: "now", avatar: "/demo/daniel.jpg" },
  ],
};

export function LockScreen({ lock, shown }: { lock: Lock; shown: number }) {
  return (
    <div className="absolute inset-0 text-white" style={{ background: "url(/demo/towers.webp) center / cover #131a33" }}>
      <StatusBar tone="light" left="Hubbit Cell" />
      <div className="absolute inset-x-0 top-[62px] flex flex-col items-center">
        <svg width="16" height="20" viewBox="0 0 16 20" aria-hidden className="mb-[6px] opacity-90" fill="currentColor">
          <path d="M3 8V5.5a5 5 0 0 1 10 0V8h.5A2.5 2.5 0 0 1 16 10.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 17.5v-7A2.5 2.5 0 0 1 2.5 8H3Zm2 0h6V5.5a3 3 0 0 0-6 0V8Z" />
        </svg>
        <p className="text-[20px] font-semibold tracking-[-0.2px] opacity-90">{lock.date}</p>
        <p className="mt-[-6px] font-semibold tabular-nums" style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -2, fontFamily: '"SF Pro Rounded", -apple-system, system-ui' }}>
          {lock.clock}
        </p>
      </div>

      <ul className="absolute inset-x-[10px] bottom-[120px] flex flex-col-reverse gap-[8px]">
        {lock.notices.slice(0, shown).map((n) => (
          <li
            key={n.title}
            className="phone-slide-up flex items-start gap-[10px] p-[12px] pr-[14px]"
            style={{ borderRadius: 22, background: "rgba(245,245,245,0.62)", backdropFilter: "blur(24px) saturate(180%)", color: LABEL }}
          >
            <span className="relative mt-px">
              {n.avatar ? (
                <>
                  <Avatar src={n.avatar} size={38} />
                  <span className="absolute -right-[3px] -bottom-[3px]">
                    <AppIcon app={n.app} size={16} />
                  </span>
                </>
              ) : (
                <AppIcon app={n.app} size={38} />
              )}
            </span>
            <span className="min-w-0 flex-1 text-[15px] leading-[20px]">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate font-semibold">{n.title}</span>
                <span className="shrink-0 text-[13px]" style={{ color: LABEL2 }}>
                  {n.time}
                </span>
              </span>
              <span className="line-clamp-4 block">{n.body}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="absolute inset-x-[46px] bottom-[50px] flex items-center justify-between" aria-hidden>
        {[
          // Flashlight and camera, as on the iOS lock screen.
          "M9 2h6l-1 5h-4L9 2Zm1 6h4v13a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V8Z",
          "M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm8 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z",
        ].map((d) => (
          <span key={d} className="flex size-[50px] items-center justify-center rounded-full" style={{ background: "rgba(30,30,30,0.35)", backdropFilter: "blur(20px)" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinejoin="round">
              <path d={d} />
            </svg>
          </span>
        ))}
      </div>
      <HomeBar tone="light" />
    </div>
  );
}

/* ---------------- WhatsApp chat (Nora and Priya) ---------------- */

const WA = { tint: "#1b8755", badge: "#1daa61", out: "#d9fdd3", in: "#ffffff", meta: "rgba(0,0,0,0.45)", read: "#007bfc", chip: "rgba(255,255,255,0.94)" };
export type WaMessage = { id: number; from: "priya" | "me"; text: string; time: string; reaction?: string };

export const waChat: WaMessage[] = [
  { id: 1, from: "priya", text: "PLEASE tell me you’ve seen the email", time: "6:42 PM" },
  { id: 2, from: "me", text: "those are MY slides", time: "6:44 PM" },
  { id: 3, from: "priya", text: "are you sure", time: "6:44 PM" },
  { id: 4, from: "me", text: "he left my typo in, priya", time: "6:45 PM" },
  { id: 5, from: "me", text: "slide 9. “stragety”", time: "6:45 PM", reaction: "💀" },
  { id: 6, from: "me", text: "i’m writing back", time: "6:47 PM" },
  { id: 7, from: "priya", text: "to HIM, right?", time: "6:48 PM" },
];

/* WhatsApp's read receipt (parts.tsx TickIcon). */
function Ticks() {
  return (
    <svg width="17" height="11" viewBox="0 0 18.4 12" aria-label="Read" style={{ color: WA.read }}>
      <g {...stroke} strokeWidth="1.5">
        <path d="m1.2 6.7 3.2 3.5L12 1.5" />
        <path d="m8.7 9.2.9 1L17.2 1.5" />
      </g>
    </svg>
  );
}

/* The app's WaTail: at the bottom corner of the last bubble in a run. */
function WaTail({ out }: { out: boolean }) {
  return (
    <svg
      aria-hidden
      width={14}
      height={16}
      viewBox="0 0 14 16"
      className={`pointer-events-none absolute bottom-0 ${out ? "-right-[5px]" : "-left-[5px]"}`}
      style={{ transform: out ? undefined : "scaleX(-1)", color: out ? WA.out : WA.in }}
    >
      <path d="M0 0h9c0 7 1.2 11.6 4.6 14.7.5.5.2 1.2-.5 1.2C8 16 3 14.5 0 11z" fill="currentColor" />
    </svg>
  );
}

function WaMic({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <rect x="8.6" y="2.6" width="6.8" height="12" rx="3.4" fill="currentColor" />
      <path d="M5.4 11.4a6.6 6.6 0 0 0 13.2 0M12 18v3.2" {...stroke} strokeWidth={2} />
    </svg>
  );
}

export function WhatsAppChat({ shown, typing }: { shown: number; typing: boolean }) {
  const visible = waChat.slice(0, shown);
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "url(/demo/chat-leaves.jpg) center / cover #f5f1eb", color: LABEL }}>
      <StatusBar tone="dark" left="6:48" />
      {/* Floating glass header; messages fade and blur as they pass under it. */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center gap-2 px-[14px] pb-3" style={{ paddingTop: DEVICE.statusBarHeight }}>
        <span
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background: "linear-gradient(rgba(245,241,235,0.94) 35%, transparent)",
            backdropFilter: "blur(7px)",
            maskImage: "linear-gradient(#000 60%, transparent)",
          }}
        />
        <span className="flex h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-full pr-[3px]" style={GLASS}>
          <Chevron />
          <span className="-ml-[3px] pr-[9px] text-[16px]">2</span>
        </span>
        <span className="flex h-[42px] min-w-0 flex-1 items-center gap-2 rounded-full pr-4 pl-[4px]" style={GLASS}>
          <Avatar src="/demo/priya.jpg" size={34} />
          <span className="min-w-0">
            <span className="block truncate text-[15px] leading-[18px] font-semibold">Priya Nair</span>
            <span className="block truncate text-[11.5px] leading-[14px]" style={{ color: typing ? WA.tint : LABEL2 }}>
              {typing ? "typing…" : "online"}
            </span>
          </span>
        </span>
        <span className="flex h-[42px] shrink-0 items-center gap-[14px] rounded-full px-[13px]" style={GLASS} aria-hidden>
          <VideoIcon size={24} />
          <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
            <path d={PHONE_PATH} />
          </svg>
        </span>
      </header>

      <ol className="flex flex-1 flex-col justify-end overflow-hidden px-[14px] pt-[110px] pb-3">
        {visible.map((m, i) => {
          const out = m.from === "me";
          const prev = visible[i - 1];
          const next = visible[i + 1];
          const first = !prev || prev.from !== m.from;
          const last = !next || next.from !== m.from;
          return (
            <li
              key={m.id}
              className={`phone-pop flex ${out ? "justify-end" : "justify-start"} ${first ? "mt-[7px]" : "mt-[2px]"} ${m.reaction ? "mb-[18px]" : ""}`}
            >
              <WaBubble m={m} out={out} last={last && !typing} />
            </li>
          );
        })}
        {typing && (
          <li className="mt-[6px] flex">
            <span className="relative rounded-[18px] px-[14px] py-[10px]" style={{ background: WA.in }} role="img" aria-label="typing">
              <WaTail out={false} />
              <TypingDots />
            </span>
          </li>
        )}
      </ol>

      <footer className="relative z-20 flex items-end gap-2 px-[14px] pt-2 pb-[28px]" aria-hidden>
        <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full" style={GLASS}>
          <svg width="25" height="25" viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span className="flex min-h-[40px] min-w-0 flex-1 items-center justify-end gap-2 rounded-[20px] py-[9px] pr-[11px] pl-[14px]" style={GLASS}>
          <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={1.7}>
            <path d="M20.8 12.2A8.8 8.8 0 1 0 12.2 20.8z" />
            <path d="M20.8 12.2c-4.8-.3-8.5 3-8.6 8.6" />
          </svg>
        </span>
        <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full" style={GLASS}>
          <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={1.8}>
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
        </span>
        <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full text-white" style={{ ...GLASS, background: WA.badge }}>
          <WaMic size={21} />
        </span>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

function WaBubble({ m, out, last }: { m: WaMessage; out: boolean; last: boolean }) {
  const stamp = (
    <span className="inline-flex items-center gap-[3px] text-[11px] leading-[14px] whitespace-nowrap tabular-nums" style={{ color: WA.meta }}>
      {m.time}
      {out && <Ticks />}
    </span>
  );
  /* The time pinned to the text's bottom right, with an invisible copy keeping room for it (CornerStamp). */
  const corner = (
    <>
      <span aria-hidden className="invisible ml-[10px] inline-block h-[14px] align-bottom">
        {stamp}
      </span>
      <span className="absolute right-0 bottom-0 flex">{stamp}</span>
    </>
  );
  return (
    <div className="relative max-w-[80%] min-w-0 rounded-[18px] px-[12px] pt-[6px] pb-[7px] shadow-[0_1px_0.5px_rgba(0,0,0,0.09)]" style={{ background: out ? WA.out : WA.in }}>
      {last && <WaTail out={out} />}
      <p className="relative text-[16px] leading-[21px] break-words">
        {m.text}
        {corner}
      </p>
      {m.reaction && (
        <span
          className={`absolute -bottom-[19px] z-[1] flex h-[24px] items-center rounded-full px-[6px] text-[13px] ${out ? "right-[10px]" : "left-[10px]"}`}
          style={{ background: WA.in, boxShadow: "0 0 0 1.5px #f5f1eb" }}
        >
          {m.reaction}
        </span>
      )}
    </div>
  );
}

/* ---------------- Mail: the reply that went to everyone ---------------- */

export function MailMessage() {
  const pill = "flex h-[44px] shrink-0 items-center rounded-full";
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#F2F2F7", color: LABEL }}>
      <StatusBar tone="dark" left="6:49" />
      <header className="flex items-center justify-between px-4 pb-[10px]" style={{ paddingTop: DEVICE.statusBarHeight }} aria-hidden>
        <span className={`${pill} w-[44px] justify-center pr-[3px]`} style={GLASS}>
          <Chevron />
        </span>
        <span className={`${pill} gap-[20px] px-[16px]`} style={GLASS}>
          <Chevron size={23} dir="up" />
          <span style={{ color: LABEL3 }}>
            <Chevron size={23} dir="down" />
          </span>
        </span>
      </header>
      <p className="px-5 pt-[4px] pb-[12px] text-[24px] leading-[29px] font-bold">Re: Halden campaign</p>
      <section className="phone-slide-up mx-3 rounded-[26px] bg-white px-4 py-[14px]">
        <div className="flex items-start gap-[11px]">
          <Avatar src="/demo/nora.jpg" size={42} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="flex-1 truncate text-[17px] leading-[21px] font-semibold">Nora Hayes</span>
              <span className="text-[14px]" style={{ color: LABEL2 }}>
                6:49 PM
              </span>
            </span>
            <span className="block truncate text-[14px] leading-[19px]" style={{ color: LABEL2 }}>
              To: Everyone at Fernway
            </span>
          </span>
        </div>
        <p className="pt-[16px] text-[17px] leading-[24px] whitespace-pre-wrap">{"Hi Grant,\n\nSlide 9 still says “stragety”.\n\nThat’s my typo. It’s my deck.\n\nNora"}</p>
        <p className="pt-[14px] text-[12px]" style={{ color: LABEL3 }}>
          nora@fernway.example · October 8, 2026 at 06:49 PM
        </p>
      </section>
      <footer className="mt-auto flex items-center justify-between px-[21px] pb-[28px]" aria-hidden>
        <span className={`${pill} gap-[30px] px-[20px]`} style={GLASS}>
          {[
            "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6",
            "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
            "m9 17-5-5 5-5M20 18v-2a4 4 0 0 0-4-4H4",
          ].map((d) => (
            <svg key={d} width="21" height="21" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
              <path d={d} />
            </svg>
          ))}
        </span>
        <span className={`${pill} w-[44px] justify-center`} style={GLASS}>
          <svg width="21" height="21" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
            <path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.4 2.6a2.1 2.1 0 1 1 3 3L12 15l-4 1 1-4Z" />
          </svg>
        </span>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

/* ---------------- LinkedIn: Grant's post and its comments ---------------- */

const ZINC = "#71717A";

export const postComments = [
  { id: 1, photo: "/demo/priya.jpg", name: "Priya Nair", role: "Account Manager at Fernway", text: "love slide 9 👀" },
  { id: 2, photo: "/demo/grant.jpg", name: "Grant Cole", role: "Creative Director at Fernway", text: "Thanks Priya!" },
  { id: 3, photo: "/demo/daniel.jpg", name: "Daniel Reed", role: "Strategy at Fernway", text: "Which version is this?" },
];

export function LinkedInPost({ shown }: { shown: number }) {
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#F3F2EF", color: "rgba(0,0,0,0.9)" }}>
      <StatusBar tone="dark" left="7:52" />
      <header className="border-b border-black/10 bg-white" style={{ paddingTop: DEVICE.statusBarHeight }}>
        <div className="flex h-[44px] items-center gap-1 px-2">
          <span className="flex size-9 items-center justify-center" aria-hidden>
            <Chevron />
          </span>
          <span className="text-[17px] font-semibold">Post</span>
          <svg className="mr-2 ml-auto" width="22" height="22" viewBox="0 0 24 24" fill="rgba(0,0,0,0.6)" aria-hidden>
            <circle cx="5" cy="12" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="19" cy="12" r="1.7" />
          </svg>
        </div>
      </header>
      <article className="mt-2 bg-white">
        <div className="flex items-center gap-2 px-3 pt-3">
          <Avatar src="/demo/grant.jpg" size={44} />
          <span className="min-w-0 text-[12px]" style={{ color: ZINC }}>
            <span className="block text-[14px] font-semibold text-black/90">Grant Cole</span>
            <span className="block truncate">Creative Director at Fernway</span>
            <span className="block">22m · 🌐</span>
          </span>
        </div>
        <p className="px-3 pt-2 text-[14px] leading-[20px]">Humbled to lead the Halden campaign. Great ideas come from great leadership.</p>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
        <img src="/demo/office-640.webp" alt="" width={640} height={427} className="mt-2 h-[196px] w-full object-cover object-[50%_70%]" />
        <p className="flex justify-between px-3 py-2 text-[12px]" style={{ color: ZINC }}>
          <span>👍❤️👏 214</span>
          <span>{shown === 1 ? "1 comment" : `${shown} comments`} · 6 reposts</span>
        </p>
        <div className="flex justify-around border-t border-zinc-100 py-2 text-[12px] font-semibold text-zinc-600" aria-hidden>
          {[
            ["Like", "M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 2 2.6l-2.4 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z"],
            ["Comment", "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"],
            ["Repost", "m2 9 3-3 3 3M13 18H7a2 2 0 0 1-2-2V6M22 15l-3 3-3-3M11 6h6a2 2 0 0 1 2 2v10"],
            ["Send", "m22 2-7 20-4-9-9-4ZM22 2 11 13"],
          ].map(([label, d]) => (
            <span key={label} className="flex flex-col items-center gap-1">
              <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                <path d={d} />
              </svg>
              {label}
            </span>
          ))}
        </div>
      </article>
      <ul className="mt-2 flex flex-1 flex-col gap-3 overflow-hidden bg-white p-3">
        {postComments.slice(0, shown).map((c) => (
          <li key={c.id} className="phone-pop flex gap-2">
            <Avatar src={c.photo} size={32} />
            <span className="flex-1 rounded-lg bg-[#F2F2F2] px-3 py-2">
              <span className="block text-[13px] font-semibold">{c.name}</span>
              <span className="block truncate text-[11px]" style={{ color: ZINC }}>
                {c.role}
              </span>
              <span className="mt-1 block text-[14px]">{c.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <HomeBar tone="dark" />
    </div>
  );
}

/* ---------------- iMessage (Nora and Daniel) ---------------- */

const IM_IN = "#E9E9EB";
const IM_OUT = "#3A8FF7";

export const imChat: { id: number; from: "daniel" | "me"; text: string }[] = [
  { id: 1, from: "daniel", text: "It’s Daniel, from strategy." },
  { id: 2, from: "me", text: "if you’re here to fire me, do it by email. i’m good at email" },
  { id: 3, from: "daniel", text: "I have the version history. Your name is on all 41 edits." },
  { id: 4, from: "me", text: "why are you helping me" },
  { id: 5, from: "daniel", text: "He did it to me first." },
];

/* The app's Tail (messages/bubbles.tsx). */
function ImTail({ out }: { out: boolean }) {
  return (
    <svg
      aria-hidden
      width={17}
      height={13}
      viewBox="0 0 17 13"
      className={`absolute -bottom-[7px] ${out ? "right-[5px]" : "left-[5px]"}`}
      style={{ transform: out ? undefined : "scaleX(-1)", color: out ? IM_OUT : IM_IN }}
    >
      <path d="M0 5.6C5.5 5.8 10 4 12.7 0c.2 4.3 1.3 8 3.6 10.7.9 1.1.3 2.1-1 1.8C9.3 11.5 4.2 9 0 5.6z" fill="currentColor" />
    </svg>
  );
}

export function MessagesChat({ shown, typing }: { shown: number; typing: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-white" style={{ color: LABEL }}>
      <StatusBar tone="dark" left="11:24" />
      <header className="grid grid-cols-[1fr_auto_1fr] items-start px-[14px] pb-3" style={{ paddingTop: DEVICE.statusBarHeight }}>
        <span className="flex size-[44px] items-center justify-center rounded-full pr-[3px]" style={GLASS} aria-hidden>
          <Chevron size={27} />
        </span>
        <span className="flex flex-col items-center">
          <Avatar src="/demo/daniel.jpg" size={54} />
          <span className="relative -mt-[9px] flex items-center gap-[2px] rounded-full px-[12px] py-[5px]" style={GLASS}>
            <span className="text-[15px] leading-[19px] font-semibold">Daniel Reed</span>
            <span style={{ color: LABEL3 }}>
              <Chevron size={13} weight={2.8} dir="right" />
            </span>
          </span>
        </span>
        <span className="flex size-[44px] items-center justify-center justify-self-end rounded-full" style={GLASS} aria-hidden>
          <VideoIcon size={25} />
        </span>
      </header>
      <p className="pt-4 pb-[6px] text-center text-[11px]" style={{ color: LABEL2 }}>
        <span className="font-semibold">Today</span> 11:18 PM
      </p>
      <ol className="flex flex-1 flex-col px-[15px]">
        {imChat.slice(0, shown).map((m) => {
          const out = m.from === "me";
          return (
            <li key={m.id} className={`phone-pop mt-[9px] mb-[6px] flex ${out ? "justify-end" : ""}`}>
              <span className="relative max-w-[76%] rounded-[19px] px-[14px] py-[8px] text-[17px] leading-[22px]" style={{ background: out ? IM_OUT : IM_IN, color: out ? "#fff" : LABEL }}>
                <ImTail out={out} />
                <span className="relative">{m.text}</span>
              </span>
            </li>
          );
        })}
        {typing && (
          <li className="mt-2 flex">
            <span className="relative rounded-[19px] px-[14px] py-[13px]" style={{ background: IM_IN }} role="img" aria-label="typing">
              <ImTail out={false} />
              <TypingDots />
            </span>
          </li>
        )}
      </ol>
      <footer className="flex items-end gap-[9px] px-[14px] pt-2 pb-[28px]" aria-hidden>
        <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full" style={GLASS}>
          <svg width="23" height="23" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span className="flex min-h-[40px] flex-1 items-center justify-between rounded-[20px] px-[15px] text-[17px]" style={{ ...GLASS, color: LABEL3 }}>
          iMessage
          <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={1.9} style={{ color: LABEL2 }}>
            <path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3" />
          </svg>
        </span>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}
