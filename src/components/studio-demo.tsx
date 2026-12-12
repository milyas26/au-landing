"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";

/*
 * A small working copy of the studio: pick a block on the left, the phone on
 * the right shows it. Content is taken from the app's demo project
 * "Unit Sebelah" (app/src/lib/demo/demo-project.ts), scene "Martabak jam sebelas".
 */

type BlockId = "lock" | "chat" | "comments" | "narration";

const blocks: { id: BlockId; icon: AppIconId; kind: string; label: string; time: string }[] = [
  { id: "lock", icon: "lock", kind: "Layar kunci", label: "Layar kunci Kinan", time: "22.41" },
  { id: "chat", icon: "gojek", kind: "Chat", label: "Chat driver: salah unit", time: "23.08" },
  { id: "comments", icon: "facebook", kind: "Komentar", label: "Kinan mengaku di grup warga", time: "00.12" },
  { id: "narration", icon: "narration", kind: "Narasi", label: "Dua ketukan", time: "00.31" },
];

type Message = { from: "them" | "me"; text: string; time: string };

const driverChat: Message[] = [
  { from: "them", text: "Mbak, saya sudah di lobi Tower B. Kata satpam boleh langsung naik ke lantai 12 ya 🙏", time: "23.08" },
  { from: "me", text: "iya pak naik aja, makasih", time: "23.09" },
  { from: "them", text: "Sudah saya taruh depan pintu 1208 sesuai alamat ya mbak", time: "23.12" },
  { from: "me", text: "1208?", time: "23.13" },
  { from: "me", text: "PAK SAYA 1207", time: "23.13" },
  { from: "them", text: "Waduh mbak, di aplikasi tertulis 1208 🙏 saya sudah turun, ada orderan lagi", time: "23.14" },
];

const lockNotifications: { app: AppIconId; title: string; body: string; time: string }[] = [
  { app: "line", title: "Rere 💘", body: "KAMU UDAH MAKAN BELUM", time: "22.30" },
  { app: "mail", title: "People Lumbung", body: "Pengumuman: Head of Design baru mulai Senin", time: "21.10" },
  { app: "weather", title: "Cuaca", body: "Hujan diperkirakan sampai pukul 01.00", time: "20.00" },
];

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}

export function StudioDemo() {
  const [active, setActive] = useState<BlockId>("chat");
  const [playKey, setPlayKey] = useState(0);

  const select = (id: BlockId) => {
    setActive(id);
    setPlayKey((k) => k + 1);
  };

  return (
    <div className="grid gap-6 rounded-[28px] border border-border bg-surface p-4 shadow-float sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
      {/* Editor side: the scene's blocks, in story order. */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3">
          <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,oklch(0.6_0.17_268),oklch(0.7_0.17_25))] text-sm font-bold text-white">
            US
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Unit Sebelah · Bab 1</p>
            <p className="font-bold">Martabak jam sebelas</p>
          </div>
        </div>
        <ul className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 md:flex-col md:overflow-visible md:pb-0" aria-label="Blok di adegan ini">
          {blocks.map((b) => {
            const selected = b.id === active;
            return (
              <li key={b.id} className="shrink-0 md:shrink">
                <button
                  type="button"
                  onClick={() => select(b.id)}
                  aria-pressed={selected}
                  aria-controls="demo-phone"
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-all ${
                    selected
                      ? "border-brand bg-brand-soft"
                      : "border-transparent bg-background hover:-translate-y-0.5 hover:border-border"
                  }`}
                >
                  <AppIcon app={b.icon} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                      {b.kind}
                      <span className="tabular-nums font-medium">{b.time}</span>
                    </span>
                    <span className="block truncate text-sm font-semibold">{b.label}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto hidden pt-6 text-sm leading-relaxed text-muted-foreground md:block">
          👆 Klik blok di atas. Di studio, apa pun yang Anda ketik di editor langsung muncul di ponsel.
        </p>
      </div>

      {/* Simulator side. */}
      <div className="flex justify-center">
        <Phone>
          <div id="demo-phone" aria-live="polite" className="h-full">
            {active === "lock" && <LockScreen key={playKey} />}
            {active === "chat" && <DriverChat key={playKey} onReplay={() => setPlayKey((k) => k + 1)} />}
            {active === "comments" && <Comments key={playKey} />}
            {active === "narration" && <NarrationCard key={playKey} />}
          </div>
        </Phone>
      </div>
    </div>
  );
}

export function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative h-[540px] w-[264px] shrink-0 rounded-[46px] bg-[oklch(0.22_0.02_275)] p-[9px] shadow-[0_0_0_2px_oklch(0.4_0.03_275)] sm:w-[280px] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[38px] bg-surface">
        <div aria-hidden className="absolute top-2.5 left-1/2 z-20 h-[24px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
        {children}
        <div aria-hidden className="absolute bottom-1.5 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-black/60" />
      </div>
    </div>
  );
}

function StatusBar({ time, light }: { time: string; light?: boolean }) {
  return (
    <div className={`flex h-12 items-end justify-between px-7 pb-1.5 text-[13px] font-bold ${light ? "text-white" : ""}`}>
      <span className="tabular-nums">{time}</span>
      <span aria-hidden className="text-[10px] tracking-tight">
        ●●●● 4G
      </span>
    </div>
  );
}

function LockScreen() {
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(170deg,oklch(0.62_0.15_268)_0%,oklch(0.68_0.16_330)_55%,oklch(0.78_0.14_45)_100%)] text-white">
      <StatusBar time="22.41" light />
      <div className="mt-4 text-center">
        <p className="text-sm font-semibold opacity-90">Kamis</p>
        <p className="text-[64px] leading-none font-bold tabular-nums tracking-tight">22.41</p>
      </div>
      <ul className="mt-auto mb-10 flex flex-col gap-2 px-3">
        {lockNotifications.map((n, i) => (
          <li
            key={n.title}
            className="pop-in flex gap-2.5 rounded-2xl bg-white/25 p-3 backdrop-blur-md"
            style={{ animationDelay: `${i * 180}ms` }}
          >
            <AppIcon app={n.app} size={34} />
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-xs">
                <span className="font-bold">{n.title}</span>
                <span className="opacity-85">{n.time}</span>
              </span>
              <span className="block truncate text-[13px] leading-snug">{n.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DriverChat({ onReplay }: { onReplay: () => void }) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(1);
  const total = driverChat.length;
  const visible = reduced ? total : shown;
  const done = visible >= total;

  useEffect(() => {
    if (reduced || shown >= total) return;
    const delay = driverChat[shown].from === "me" ? 900 : 1500;
    const id = window.setTimeout(() => setShown((n) => n + 1), delay);
    return () => window.clearTimeout(id);
  }, [shown, total, reduced]);

  return (
    <div className="flex h-full flex-col bg-[oklch(0.97_0.02_150)]">
      <StatusBar time="23.14" />
      <div className="flex items-center gap-2.5 border-b border-black/5 bg-surface px-4 pb-2.5">
        <span aria-hidden className="grid size-9 place-items-center rounded-full bg-[oklch(0.85_0.12_150)] text-xs font-bold text-[oklch(0.3_0.08_150)]">
          PJ
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-bold leading-tight">Pak Joko</span>
          <span className="block truncate text-[11px] text-muted-foreground">Driver · Martabak Bangka Bang Udin</span>
        </span>
      </div>
      <ol className="flex flex-1 flex-col justify-end gap-1.5 overflow-hidden px-3 pt-3 pb-2">
        {driverChat.slice(0, visible).map((m, i) => (
          <li
            key={i}
            className={`pop-in max-w-[80%] rounded-[18px] px-3 py-1.5 text-[13px] leading-snug ${
              m.from === "me"
                ? "self-end rounded-br-md bg-[oklch(0.55_0.15_150)] text-white"
                : "self-start rounded-bl-md bg-surface shadow-[0_1px_1px_oklch(0_0_0/0.06)]"
            }`}
          >
            {m.text}
            <span className="ml-2 align-bottom text-[10px] tabular-nums opacity-75">{m.time}</span>
          </li>
        ))}
        {!done && (
          <li aria-label="sedang mengetik" className="flex gap-1 self-start rounded-2xl bg-surface px-3 py-2.5">
            {[0, 1, 2].map((d) => (
              <span key={d} className="typing-dot size-1.5 rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 150}ms` }} />
            ))}
          </li>
        )}
      </ol>
      <div className="flex h-12 items-start justify-center px-3">
        {done && !reduced && (
          <button
            type="button"
            onClick={onReplay}
            className="min-h-9 rounded-full bg-surface px-4 text-xs font-semibold text-foreground shadow-card hover:bg-brand-soft"
          >
            ↻ Putar ulang
          </button>
        )}
      </div>
    </div>
  );
}

function Comments() {
  const comments = [
    { who: "Kinanti Prameswari", initials: "KP", color: "oklch(0.85 0.09 20)", text: "Mas, itu punya saya 🙏 maaf alamatnya salah ketik. Boleh saya ambil sekarang?", likes: 9, reply: false },
    { who: "Bagas Mahendra", initials: "BM", color: "oklch(0.85 0.08 250)", text: "Boleh. Saya taruh di depan pintu 1207, saya ketuk dua kali.", likes: 15, reply: true },
  ];
  return (
    <div className="flex h-full flex-col bg-surface">
      <StatusBar time="00.12" />
      <div className="flex items-center gap-2 border-b border-black/5 px-4 pb-2.5">
        <AppIcon app="facebook" size={26} />
        <span className="text-sm font-bold">Warga Kemuning Tower B</span>
      </div>
      <div className="px-4 pt-3">
        <p className="text-[13px] leading-snug">
          <b>Bagas Mahendra</b> · Selamat malam warga Tower B. Ada martabak di depan unit 1208. Bukan punya saya. Pemiliknya silakan ambil 🙏
        </p>
        <div className="mt-2 grid h-28 place-items-center rounded-xl bg-[linear-gradient(135deg,oklch(0.85_0.1_70),oklch(0.75_0.13_40))] text-3xl">🥞</div>
      </div>
      <ul className="mt-3 flex flex-col gap-3 px-4">
        {comments.map((c, i) => (
          <li key={c.who} className={`pop-in flex gap-2 ${c.reply ? "pl-8" : ""}`} style={{ animationDelay: `${i * 500}ms` }}>
            <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-bold" style={{ background: c.color }}>
              {c.initials}
            </span>
            <span className="min-w-0">
              <span className="block rounded-2xl bg-bubble-in px-3 py-2 text-[12.5px] leading-snug">
                <b className="block text-[12px]">{c.who}</b>
                {c.text}
              </span>
              <span className="mt-0.5 block pl-3 text-[10px] font-semibold text-muted-foreground">Suka · Balas · 👍 {c.likes}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NarrationCard() {
  return (
    <div className="flex h-full flex-col bg-[oklch(0.96_0.03_80)]">
      <StatusBar time="00.31" />
      <div className="flex flex-1 flex-col justify-center px-7">
        <p className="pop-in font-serif text-2xl leading-snug text-[oklch(0.35_0.05_60)] italic">
          Dua ketukan. Pintu 1207 terbuka tepat setelah pintu 1208 tertutup.
        </p>
        <p className="mt-5 text-xs font-semibold text-[oklch(0.5_0.05_60)]">lompat waktu ⏩</p>
      </div>
    </div>
  );
}
