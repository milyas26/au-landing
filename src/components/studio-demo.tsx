"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { IPhone } from "@/components/phone/iphone";
import {
  DriverChat,
  driverChat,
  FacebookPost,
  LockScreen,
  newComments,
  SONG,
  SpotifyNowPlaying,
  StoryCard,
  waChat,
  WhatsAppChat,
} from "@/components/phone/screens";

/*
 * A small working copy of the studio: pick a block on the left, the phone on
 * the right plays it the way the studio's autoplay does. Content and photos
 * come from the app's demo project "Unit Sebelah" (app/src/lib/demo/demo-project.ts).
 */

type BlockId = "lock" | "chat" | "song" | "comments" | "narration" | "whatsapp";

import type { Lang } from "@/lib/i18n";

const blocks: { id: BlockId; icon: AppIconId; kind: string; label: string; time: string; screen: string }[] = [
  { id: "lock", icon: "lock", kind: "Layar kunci", label: "Layar kunci Kinan", time: "22:41", screen: "Layar kunci iPhone Kinan dengan tiga notifikasi" },
  { id: "chat", icon: "gojek", kind: "Chat", label: "Chat driver: salah unit", time: "23:08", screen: "Chat Gojek antara Kinan dan driver Joko Susilo" },
  { id: "song", icon: "music", kind: "Lagu", label: "Bagas memutar Menghapus Jejakmu", time: "23:58", screen: "Spotify memutar Menghapus Jejakmu dari Peterpan di ponsel Bagas" },
  { id: "comments", icon: "facebook", kind: "Komentar", label: "Kinan mengaku di grup warga", time: "00:12", screen: "Postingan Bagas di grup Facebook warga dengan komentar baru" },
  { id: "narration", icon: "narration", kind: "Narasi", label: "Dua ketukan", time: "00:31", screen: "Kartu narasi lompatan waktu" },
  { id: "whatsapp", icon: "whatsapp", kind: "Chat · Bab 3", label: "Ketahuan dari tulisan tangan", time: "19:00", screen: "Chat WhatsApp antara Kinan dan Bagas" },
];

/* English labels for the same blocks, in the same order. The phone screens show the demo story as written, in Indonesian. */
const blocksEn: Pick<(typeof blocks)[number], "kind" | "label" | "screen">[] = [
  { kind: "Lock screen", label: "Kinan’s lock screen", screen: "Kinan’s iPhone lock screen with three notifications" },
  { kind: "Chat", label: "Driver chat: wrong unit", screen: "Gojek chat between Kinan and the driver Joko Susilo" },
  { kind: "Song", label: "Bagas plays Menghapus Jejakmu", screen: "Spotify playing Menghapus Jejakmu by Peterpan on Bagas’s phone" },
  { kind: "Comments", label: "Kinan confesses in the residents’ group", screen: "Bagas’s post in the residents’ Facebook group with new comments" },
  { kind: "Narration", label: "Two knocks", screen: "Narration card for a time skip" },
  { kind: "Chat · Chapter 3", label: "Given away by her handwriting", screen: "WhatsApp chat between Kinan and Bagas" },
];

const words = {
  id: { workspace: "Workspace demo · Unit Sebelah", chapter: "Bab 1 · Salah Alamat", list: "Blok di scene ini", hint: "👆 Klik blok di atas. Di studio, yang kamu ketik langsung muncul di ponsel. Mode Preview memutarnya seperti ini.", replay: "↻ Putar ulang" },
  en: { workspace: "Demo workspace · Unit Sebelah", chapter: "Chapter 1 · Wrong Address", list: "Blocks in this scene", hint: "👆 Click a block above. In the studio, whatever you type in the editor shows up on the phone right away, and Preview mode plays it like this.", replay: "↻ Replay" },
};

/* Pauses before each step of a block's playback, in ms (studio autoplay at 1x feels like this). */
const steps: Record<BlockId, number[]> = {
  lock: [350, 450, 450],
  chat: driverChat.slice(1).map((m) => (m.from === "me" ? 900 : 1600)),
  comments: newComments.map((_, i) => (i === 0 ? 700 : 1500)),
  narration: [],
  // The song plays on: one step per second for a while.
  song: Array.from({ length: 30 }, () => 1000),
  whatsapp: waChat.slice(1).map((m) => (m.from === "me" ? 900 : 1500)),
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}

/** How many steps of the block have played. Reduced motion shows the end state at once. */
function usePlayback(id: BlockId, playKey: number) {
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState({ key: `${id}:${playKey}`, step: 0 });
  const key = `${id}:${playKey}`;
  const step = state.key === key ? state.step : 0;
  const total = steps[id].length;

  useEffect(() => {
    if (reduced || step >= total) return;
    const t = window.setTimeout(() => setState({ key, step: step + 1 }), steps[id][step]);
    return () => window.clearTimeout(t);
  }, [reduced, step, total, id, key]);

  return { step: reduced ? total : step, total };
}

export function StudioDemo({ lang = "id" }: { lang?: Lang }) {
  const w = words[lang];
  const shown = lang === "en" ? blocks.map((b, i) => ({ ...b, ...blocksEn[i] })) : blocks;
  const [active, setActive] = useState<BlockId>("chat");
  const [playKey, setPlayKey] = useState(0);
  const { step, total } = usePlayback(active, playKey);
  const current = shown.find((b) => b.id === active)!;

  const select = (id: BlockId) => {
    setActive(id);
    setPlayKey((k) => k + 1);
  };

  return (
    <div className="grid gap-6 rounded-[28px] border border-border bg-surface p-4 shadow-float sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
      {/* Editor side: the scene's blocks, in story order. */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
          <img src="/demo/cover-264.webp" alt="" width={44} height={44} className="size-11 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{w.workspace}</p>
            <p className="font-bold">{w.chapter}</p>
          </div>
        </div>
        <ul className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 md:flex-col md:overflow-visible md:pb-0" aria-label={w.list}>
          {shown.map((b) => {
            const selected = b.id === active;
            return (
              <li key={b.id} className="shrink-0 md:shrink">
                <button
                  type="button"
                  onClick={() => select(b.id)}
                  aria-pressed={selected}
                  aria-controls="demo-phone"
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-all ${
                    selected ? "border-brand bg-brand-soft" : "border-transparent bg-background hover:-translate-y-0.5 hover:border-border"
                  }`}
                >
                  <AppIcon app={b.icon} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                      {b.kind}
                      <span className="font-medium tabular-nums">{b.time}</span>
                    </span>
                    <span className="block truncate text-sm font-semibold">{b.label}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto hidden pt-6 text-sm leading-relaxed text-muted-foreground md:block">
          {w.hint}
        </p>
      </div>

      {/* Simulator side. */}
      <div className="flex flex-col items-center gap-3">
        <div id="demo-phone" aria-live="polite">
          <IPhone label={current.screen} music={active === "song" ? SONG.cover : undefined}>
            {active === "lock" && <LockScreen key={playKey} shown={step} />}
            {active === "chat" && (
              <DriverChat key={playKey} shown={1 + step} typing={step < total && driverChat[1 + step]?.from === "driver"} />
            )}
            {active === "song" && <SpotifyNowPlaying key={playKey} position={SONG.startSec + step} />}
            {active === "comments" && <FacebookPost key={playKey} shown={step} />}
            {active === "whatsapp" && (
              <WhatsAppChat key={playKey} shown={1 + step} typing={step < total && waChat[1 + step]?.from === "bagas"} />
            )}
            {active === "narration" && <StoryCard key={playKey} />}
          </IPhone>
        </div>
        <button
          type="button"
          onClick={() => setPlayKey((k) => k + 1)}
          className="min-h-11 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-foreground hover:border-brand hover:text-brand"
        >
          {w.replay}
        </button>
      </div>
    </div>
  );
}
