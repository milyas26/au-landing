import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Avatar, DEVICE, HomeBar, StatusBar } from "./iphone";

/*
 * Four screens from the demo project "Unit Sebelah" (app/src/lib/demo/demo-project.ts),
 * drawn the way the app's simulator draws them, in iOS points (393 × 852).
 * Photos are the demo project's own assets, copied to public/demo.
 */

const LABEL = "#000000";
const LABEL2 = "rgba(60,60,67,0.6)";
const SEPARATOR = "rgba(60,60,67,0.29)";
const BAR = "rgba(249,249,249,0.94)";
const FILL = "rgba(118,118,128,0.12)";

/* ---------------- Lock screen ---------------- */

const lockNotifications: { app: AppIconId; title: string; body: string; time: string; avatar?: string }[] = [
  { app: "line", title: "Rere 💘", body: "KAMU UDAH MAKAN BELUM", time: "11 mnt lalu", avatar: "/demo/avRere.jpg" },
  { app: "mail", title: "People Lumbung", body: "Pengumuman: Head of Design baru mulai Senin", time: "21.10" },
  { app: "weather", title: "Cuaca", body: "Hujan diperkirakan sampai pukul 01.00", time: "20.00" },
];

export function LockScreen({ shown }: { shown: number }) {
  return (
    <div className="absolute inset-0 text-white" style={{ background: "url(/demo/wallKinanLock.jpg) center / cover #1b1a22" }}>
      <StatusBar tone="light" left="Hubbit Cell" />
      <div className="absolute inset-x-0 top-[62px] flex flex-col items-center">
        <svg width="16" height="20" viewBox="0 0 16 20" aria-hidden className="mb-[6px] opacity-90" fill="currentColor">
          <path d="M3 8V5.5a5 5 0 0 1 10 0V8h.5A2.5 2.5 0 0 1 16 10.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 0 17.5v-7A2.5 2.5 0 0 1 2.5 8H3Zm2 0h6V5.5a3 3 0 0 0-6 0V8Z" />
        </svg>
        <p className="text-[20px] font-semibold tracking-[-0.2px] opacity-90">Kamis, 19 November · 24° Hujan</p>
        <p className="mt-[-6px] font-semibold tabular-nums" style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: -2, fontFamily: '"SF Pro Rounded", -apple-system, system-ui' }}>
          22.41
        </p>
      </div>

      <ul className="absolute inset-x-[10px] bottom-[120px] flex flex-col gap-[8px]">
        {lockNotifications.slice(0, shown).map((n) => (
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
                <span className="truncate font-semibold">{n.avatar ? n.title : n.app === "mail" ? "Mail" : n.title}</span>
                <span className="shrink-0 text-[13px]" style={{ color: LABEL2 }}>
                  {n.time}
                </span>
              </span>
              <span className="line-clamp-2 block">
                {!n.avatar && n.app === "mail" && <span className="font-semibold">{n.title} </span>}
                {n.body}
              </span>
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

/* ---------------- Gojek driver chat ---------------- */

const GOJEK = "#00AA13";

export type DriverMessage =
  | { id: number; from: "driver" | "me"; kind: "text"; text: string; time: string; reply?: string }
  | { id: number; from: "driver"; kind: "photo"; text: string; time: string; src: string }
  | { id: number; from: "me"; kind: "voice"; seconds: number; time: string };

export const driverChat: DriverMessage[] = [
  { id: 1, from: "driver", kind: "text", text: "Mbak, saya sudah di lobi Tower B. Kata satpam boleh langsung naik ke lantai 12 ya 🙏", time: "23.08" },
  { id: 2, from: "me", kind: "text", text: "iya pak naik aja, makasih", time: "23.09" },
  { id: 3, from: "driver", kind: "photo", src: "/demo/imgDoor1208.jpg", text: "Sudah saya taruh depan pintu 1208 sesuai alamat ya mbak", time: "23.12" },
  { id: 4, from: "me", kind: "text", text: "1208?", reply: "Sudah saya taruh depan pintu 1208…", time: "23.13" },
  { id: 5, from: "me", kind: "text", text: "PAK SAYA 1207", time: "23.13" },
  { id: 6, from: "driver", kind: "text", text: "Waduh mbak, di aplikasi tertulis 1208 🙏 saya sudah turun, ada orderan lagi", time: "23.14" },
  { id: 7, from: "me", kind: "voice", seconds: 9, time: "23.15" },
];

function Chevron({ color }: { color: string }) {
  return (
    <svg width="13" height="21" viewBox="0 0 13 21" aria-hidden>
      <path d="M11 2 3 10.5 11 19" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* A fixed waveform for the voice note: same bars every render, so the server and client agree. */
const WAVE = [6, 10, 16, 9, 20, 14, 22, 12, 8, 18, 24, 15, 10, 19, 13, 7, 16, 21, 11, 6, 14, 9];

export function DriverChat({ shown, typing }: { shown: number; typing: boolean }) {
  const visible = driverChat.slice(0, shown);
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#f2f4f3", color: LABEL }}>
      <StatusBar tone="dark" left="23.15" />
      <header
        className="relative z-30 flex items-center gap-2 pr-4 pb-[8px] pl-2"
        style={{ paddingTop: DEVICE.statusBarHeight, background: BAR, borderBottom: `0.5px solid ${SEPARATOR}`, backdropFilter: "blur(20px)" }}
      >
        <span className="flex items-center px-2">
          <Chevron color={GOJEK} />
        </span>
        <Avatar src="/demo/avJoko.jpg" size={36} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[17px] leading-[21px] font-semibold">Pak Joko</span>
          <span className="block truncate text-[12px] leading-[15px]" style={{ color: LABEL2 }}>
            {typing ? "sedang mengetik…" : "Driver GoFood"}
          </span>
        </span>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill={GOJEK}>
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
        </svg>
      </header>

      {/* Anchored to the bottom, like a chat scrolled to its newest message. */}
      <ol className="flex flex-1 flex-col justify-end gap-[6px] overflow-hidden px-3 pt-2 pb-3">
        <li className="mx-auto mb-2 rounded-full bg-black/20 px-[10px] py-[2px] text-[12px] text-white">Kamis, 19 Nov</li>
        {visible.map((m, i) => {
          const out = m.from === "me";
          const next = visible[i + 1];
          const lastOfGroup = !next || next.from !== m.from;
          return (
            <li key={m.id} className={`phone-pop flex items-end gap-[6px] ${out ? "flex-row-reverse" : ""}`}>
              {!out && (lastOfGroup ? <Avatar src="/demo/avJoko.jpg" size={28} /> : <span className="w-[28px] shrink-0" />)}
              <span className={`flex max-w-[72%] flex-col ${out ? "items-end" : "items-start"}`}>
                <Bubble m={m} out={out} />
                {lastOfGroup && (
                  <span className="mt-[2px] px-1 text-[11px] tabular-nums" style={{ color: "rgba(0,0,0,0.45)" }}>
                    {m.time}
                  </span>
                )}
              </span>
            </li>
          );
        })}
        {typing && (
          <li className="flex items-end gap-[6px]">
            <Avatar src="/demo/avJoko.jpg" size={28} />
            <span className="flex gap-1 rounded-[16px] bg-white px-3 py-[12px]" aria-label="sedang mengetik">
              {[0, 1, 2].map((d) => (
                <span key={d} className="typing-dot size-[7px] rounded-full bg-black/50" style={{ animationDelay: `${d * 150}ms` }} />
              ))}
            </span>
          </li>
        )}
      </ol>

      <footer className="flex items-center gap-3 px-3 pt-[7px] pb-[34px]" style={{ background: BAR, borderTop: `0.5px solid ${SEPARATOR}`, color: LABEL2 }} aria-hidden>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={GOJEK} strokeWidth="2" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="flex h-[34px] flex-1 items-center rounded-full px-3 text-[15px]" style={{ background: FILL, color: "rgba(60,60,67,0.3)" }}>
          Tulis pesan ke driver…
        </span>
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke={GOJEK} strokeWidth="2" strokeLinecap="round">
          <rect x="6" y="2" width="8" height="13" rx="4" />
          <path d="M2 11a8 8 0 0 0 16 0M10 19v3" />
        </svg>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

function Bubble({ m, out }: { m: DriverMessage; out: boolean }) {
  const style = { background: out ? GOJEK : "#fff", color: out ? "#fff" : "#1d1d1f", borderRadius: 16 };
  if (m.kind === "photo")
    return (
      <span className="block w-[240px] overflow-hidden" style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
        <img src={m.src} alt="Martabak di depan pintu 1208" className="block h-[210px] w-full object-cover" />
        <span className="block px-3 py-[7px] text-[15px] leading-[20px]">{m.text}</span>
      </span>
    );
  if (m.kind === "voice")
    return (
      <span className="flex items-center gap-[10px] px-3 py-[9px]" style={style} aria-label={`Pesan suara ${m.seconds} detik`}>
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" aria-hidden>
          <path d="M1 1.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 1 1.5Z" />
        </svg>
        <span className="flex h-[24px] items-center gap-[2px]">
          {WAVE.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-current" style={{ height: h, opacity: i < 6 ? 1 : 0.55 }} />
          ))}
        </span>
        <span className="text-[13px] tabular-nums">0:0{m.seconds}</span>
      </span>
    );
  return (
    <span className="block px-3 py-[7px] text-[15px] leading-[20px] break-words" style={style}>
      {m.reply && (
        <span className="mb-1 block border-l-2 border-current pl-2 text-[13px] leading-[17px] opacity-80">
          <span className="block font-semibold">Pak Joko</span>
          📷 {m.reply}
        </span>
      )}
      {m.text}
    </span>
  );
}

/* ---------------- Facebook group post ---------------- */

const FB = "#1877F2";

type FbComment = { id: number; name: string; avatar: string; text: string; time: string; reply?: boolean };

export const oldComments: FbComment[] = [
  { id: 1, name: "Harun Siregar", avatar: "/demo/avHarun.jpg", text: "Terima kasih Mas Bagas, warga baru sudah aktif 👍", time: "23.45" },
  { id: 2, name: "Bagas Mahendra", avatar: "/demo/avBagas.jpg", text: "Sama-sama pak. Semoga pemiliknya cepat ketemu.", time: "23.46", reply: true },
];
export const newComments: FbComment[] = [
  { id: 3, name: "Kinanti Prameswari", avatar: "/demo/avKinan.jpg", text: "Mas, itu punya saya 🙏 maaf alamatnya salah ketik. Boleh saya ambil sekarang?", time: "00.12" },
  { id: 4, name: "Bagas Mahendra", avatar: "/demo/avBagas.jpg", text: "Boleh. Saya taruh di depan pintu 1207, saya ketuk dua kali.", time: "00.13", reply: true },
];

export function FacebookPost({ shown }: { shown: number }) {
  const comments = [...oldComments, ...newComments.slice(0, shown)];
  return (
    <div className="absolute inset-0 flex flex-col bg-white" style={{ color: "#050505" }}>
      <StatusBar tone="dark" left="00.13" />
      <header className="relative z-30 flex items-center gap-3 bg-white px-3 pb-[10px]" style={{ paddingTop: DEVICE.statusBarHeight, borderBottom: "0.5px solid #dadde1" }}>
        <Chevron color="#050505" />
        <span className="min-w-0 flex-1 truncate text-[17px] font-semibold">Warga Kemuning Tower B</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#050505" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </header>

      {/* Scrolled down to the comments, so the newest ones are in view. */}
      <div className="flex flex-1 flex-col justify-end overflow-hidden">
        <article>
          <div className="flex items-center gap-[10px] px-3 pt-3">
            <Avatar src="/demo/avBagas.jpg" size={40} />
            <span className="min-w-0 flex-1 leading-[18px]">
              <span className="block text-[15px] font-semibold">Bagas Mahendra</span>
              <span className="block text-[13px]" style={{ color: "#65676B" }}>
                31 mnt · 👥
              </span>
            </span>
            <span className="text-[20px] leading-none tracking-[1px]" style={{ color: "#65676B" }} aria-hidden>
              ···
            </span>
          </div>
          <p className="px-3 pt-2 pb-3 text-[15px] leading-[20px]">
            Selamat malam warga Tower B. Ada martabak manis keju cokelat dan martabak telor di depan unit 1208. Bukan punya saya. Pemiliknya silakan
            ambil, masih hangat. 🙏
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
          <img src="/demo/imgMartabak.jpg" alt="Martabak manis dan martabak telor dalam kotak" className="block h-[230px] w-full object-cover" />
          <div className="flex items-center justify-between px-3 py-[10px] text-[14px]" style={{ color: "#65676B" }}>
            <span className="flex items-center gap-[6px]">
              <span className="flex -space-x-[3px] text-[13px]" aria-hidden>
                <span className="grid size-[18px] place-items-center rounded-full ring-2 ring-white" style={{ background: FB }}>
                  👍
                </span>
                <span className="grid size-[18px] place-items-center rounded-full bg-[#F7B125] ring-2 ring-white">😆</span>
                <span className="grid size-[18px] place-items-center rounded-full bg-[#F33E58] ring-2 ring-white">❤️</span>
              </span>
              87
            </span>
            <span>{comments.length} komentar · 3 kali dibagikan</span>
          </div>
          <div className="mx-3 flex justify-around border-y py-[6px] text-[14px] font-semibold" style={{ borderColor: "#ced0d4", color: "#65676B" }} aria-hidden>
            <span>👍 Suka</span>
            <span>💬 Komentari</span>
            <span>↗ Bagikan</span>
          </div>
        </article>

        <ul className="flex flex-col gap-[10px] px-3 pt-3 pb-3">
          {comments.map((c) => (
            <li key={c.id} className={`flex gap-2 ${c.reply ? "pl-[46px]" : ""} ${c.id > 2 ? "phone-pop phone-flash rounded-[18px]" : ""}`}>
              <Avatar src={c.avatar} size={c.reply ? 28 : 34} />
              <span className="min-w-0">
                <span className="block rounded-[18px] px-3 py-2 text-[15px] leading-[19px]" style={{ background: "#F0F2F5" }}>
                  <span className="block text-[13px] font-semibold">{c.name}</span>
                  {c.text}
                </span>
                <span className="mt-[3px] flex gap-4 pl-3 text-[12px] font-semibold" style={{ color: "#65676B" }}>
                  <span className="font-normal">{c.time}</span>
                  <span>Suka</span>
                  <span>Balas</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <footer className="flex items-center gap-2 border-t px-3 pt-[8px] pb-[34px]" style={{ borderColor: "#dadde1" }} aria-hidden>
        <Avatar src="/demo/avKinan.jpg" size={32} />
        <span className="flex h-[36px] flex-1 items-center rounded-full px-3 text-[15px]" style={{ background: "#F0F2F5", color: "#65676B" }}>
          Tulis komentar…
        </span>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

/* ---------------- Narration story card (time skip, "Kertas") ---------------- */

const SERIF = 'ui-serif, "New York", "Iowan Old Style", Palatino, Georgia, serif';
/* Fine paper grain, the app's grainImage(0.07). */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export function StoryCard() {
  const ink = "#3a332d";
  const soft = "rgba(58,51,45,0.5)";
  const rule = "rgba(58,51,45,0.22)";
  return (
    <div className="absolute inset-0" style={{ background: "#f4efe6", color: ink }}>
      <span aria-hidden className="absolute inset-0" style={{ backgroundImage: GRAIN }} />
      <div className="phone-card-in relative flex h-full flex-col items-center justify-center px-[7.5%] pb-[8%] text-center">
        <span className="text-[11px] font-semibold tracking-[0.24em] uppercase" style={{ color: soft }}>
          Lompatan waktu
        </span>
        <span className="mt-5 flex w-full items-center gap-4">
          <span aria-hidden className="h-px flex-1" style={{ background: rule }} />
          <span className="max-w-[78%] text-[30px] leading-[38px] italic" style={{ fontFamily: SERIF }}>
            Dua ketukan. Pintu 1207 terbuka tepat setelah pintu 1208 tertutup.
          </span>
          <span aria-hidden className="h-px flex-1" style={{ background: rule }} />
        </span>
        <span className="absolute bottom-[48px] text-[12px]" style={{ color: soft }}>
          Ketuk untuk menutup
        </span>
      </div>
      <HomeBar tone="dark" />
    </div>
  );
}

/* ---------------- WhatsApp chat (scene "Hadiah tanpa nama", Kinan's phone) ---------------- */

const WA = { tint: "#1daa61", chatBg: "#efe7de", out: "#d9fdd3", in: "#ffffff", meta: "rgba(0,0,0,0.45)", read: "#53bdeb" };

export type WaMessage =
  | { id: number; from: "bagas" | "me"; kind: "text"; text: string; time: string; reaction?: string }
  | { id: number; from: "bagas"; kind: "photo"; src: string; text: string; time: string }
  | { id: number; from: "bagas"; kind: "voice"; seconds: number; time: string };

export const waChat: WaMessage[] = [
  { id: 1, from: "bagas", kind: "photo", src: "/demo/imgPlant1208.jpg", text: "Ada tanaman tanpa nama di depan pintu saya.", time: "19.00" },
  { id: 2, from: "bagas", kind: "text", text: "Tulisan di kartunya mirip sticky note yang kamu tempel di file Figma tadi siang.", time: "19.01" },
  { id: 3, from: "me", kind: "text", text: "itu font tulisan tangan yang umum mas", time: "19.02" },
  { id: 4, from: "bagas", kind: "voice", seconds: 6, time: "19.03" },
  { id: 5, from: "bagas", kind: "text", text: "Terima kasih, Kinan. Maafnya diterima. Dua-duanya.", time: "19.03" },
  { id: 6, from: "me", kind: "text", text: "sama-sama mas 🙏", time: "19.04", reaction: "🌿" },
];

/* WhatsApp's read receipt: two blue ticks. */
function Ticks() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" aria-label="dibaca" fill="none" stroke={WA.read} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m1 6 3 3 6-8M7 8l1 1 6-8" />
    </svg>
  );
}

export function WhatsAppChat({ shown, typing }: { shown: number; typing: boolean }) {
  const visible = waChat.slice(0, shown);
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: WA.chatBg, color: "#111b21" }}>
      {/* The doodle wallpaper, reduced to the app's faint dot pattern. */}
      <span aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(120,100,80,0.09) 1.5px, transparent 1.5px)", backgroundSize: "18px 18px" }} />
      <StatusBar tone="dark" left="19.04" />
      <header
        className="relative z-30 flex items-center gap-2 pr-4 pb-[8px] pl-2"
        style={{ paddingTop: DEVICE.statusBarHeight, background: BAR, borderBottom: `0.5px solid ${SEPARATOR}`, backdropFilter: "blur(20px)" }}
      >
        <span className="flex items-center gap-1 px-1 text-[17px]" style={{ color: "#007AFF" }}>
          <Chevron color="#007AFF" />
          <span className="tabular-nums">2</span>
        </span>
        <Avatar src="/demo/avBagas.jpg" size={36} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[16px] leading-[20px] font-semibold">Bagas Mahendra</span>
          <span className="block truncate text-[12px] leading-[15px]" style={{ color: LABEL2 }}>
            {typing ? "mengetik…" : "online"}
          </span>
        </span>
        <span className="flex items-center gap-5" style={{ color: "#007AFF" }} aria-hidden>
          <svg width="26" height="18" viewBox="0 0 26 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <rect x="1" y="2" width="16" height="14" rx="3.5" />
            <path d="m17 7.5 7-4v11l-7-4" />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1L6.6 10.8Z" />
          </svg>
        </span>
      </header>

      <ol className="relative flex flex-1 flex-col justify-end gap-[3px] overflow-hidden px-3 pt-2 pb-3">
        <li className="mx-auto mb-2 rounded-[8px] px-[10px] py-[3px] text-[12px] font-medium shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]" style={{ background: "rgba(255,255,255,0.92)", color: "#54656f" }}>
          Rabu
        </li>
        {visible.map((m, i) => {
          const out = m.from === "me";
          const prev = visible[i - 1];
          const firstOfGroup = !prev || prev.from !== m.from;
          return (
            <li key={m.id} className={`phone-pop flex ${out ? "justify-end pr-[6px]" : "justify-start pl-[6px]"} ${firstOfGroup && i > 0 ? "mt-[6px]" : ""} ${m.kind === "text" && m.reaction ? "mb-[14px]" : ""}`}>
              <WaBubble m={m} out={out} tail={firstOfGroup} />
            </li>
          );
        })}
        {typing && (
          <li className="mt-[6px] flex pl-[6px]">
            <span className="relative flex gap-1 rounded-[8px] rounded-tl-none px-3 py-[12px] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]" style={{ background: WA.in }} aria-label="mengetik">
              <WaTail out={false} />
              {[0, 1, 2].map((d) => (
                <span key={d} className="typing-dot size-[7px] rounded-full bg-black/45" style={{ animationDelay: `${d * 150}ms` }} />
              ))}
            </span>
          </li>
        )}
      </ol>

      <footer className="relative flex items-center gap-3 px-3 pt-[7px] pb-[34px]" style={{ background: BAR, borderTop: `0.5px solid ${SEPARATOR}` }} aria-hidden>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
        <span className="h-[34px] flex-1 rounded-full border bg-white" style={{ borderColor: "rgba(60,60,67,0.18)" }} />
        <svg width="24" height="22" viewBox="0 0 24 22" fill="none" stroke="#007AFF" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M3 6h4l2-3h6l2 3h4v13H3V6Z" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
        <svg width="18" height="24" viewBox="0 0 20 24" fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round">
          <rect x="6" y="2" width="8" height="13" rx="4" />
          <path d="M2 11a8 8 0 0 0 16 0M10 19v3" />
        </svg>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

/* The app's BubbleTail (variant "whatsapp", app/src/features/simulator/apps/shared/ui.tsx): on the first bubble of a run. */
function WaTail({ out }: { out: boolean }) {
  return (
    <svg
      aria-hidden
      width={8}
      height={13}
      viewBox="0 0 8 13"
      className={`pointer-events-none absolute top-0 ${out ? "-right-[8px]" : "-left-[8px]"}`}
      style={{ transform: out ? undefined : "scaleX(-1)", color: out ? WA.out : WA.in, filter: "drop-shadow(0 1px 0.5px rgba(0,0,0,0.13))" }}
    >
      <path d="M0 0H6.6C7.7 0 8.3 1.3 7.6 2.2L0 13Z" fill="currentColor" />
    </svg>
  );
}

function WaBubble({ m, out, tail }: { m: WaMessage; out: boolean; tail: boolean }) {
  const radius = tail ? (out ? "8px 0 8px 8px" : "0 8px 8px 8px") : "8px";
  const base = { background: out ? WA.out : WA.in, borderRadius: radius, boxShadow: "0 1px 0.5px rgba(0,0,0,0.13)" };
  const meta = (
    <span className="ml-2 inline-flex translate-y-[3px] items-center gap-[3px] align-bottom text-[11px] tabular-nums" style={{ color: WA.meta }}>
      {m.time}
      {out && <Ticks />}
    </span>
  );
  if (m.kind === "photo")
    return (
      <span className="relative block w-[250px] p-[3px]" style={base}>
        {tail && <WaTail out={out} />}
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
        <img src={m.src} alt="Tanaman dalam pot dengan kartu tulisan tangan" className="block h-[260px] w-full rounded-[6px] object-cover" />
        <span className="block px-[6px] pt-[5px] pb-[3px] text-[16px] leading-[21px]">
          {m.text}
          {meta}
        </span>
      </span>
    );
  if (m.kind === "voice")
    return (
      <span className="relative flex w-[250px] items-center gap-[10px] py-[8px] pr-[10px] pl-[8px]" style={base} aria-label={`Pesan suara ${m.seconds} detik`}>
        {tail && <WaTail out={out} />}
        <Avatar src="/demo/avBagas.jpg" size={40} />
        <svg width="14" height="16" viewBox="0 0 14 16" fill="#54656f" aria-hidden>
          <path d="M1 1.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 1 1.5Z" />
        </svg>
        <span className="flex flex-1 flex-col gap-[3px]">
          <span className="flex h-[22px] items-center gap-[2px]">
            {WAVE.slice(0, 18).map((h, i) => (
              <span key={i} className="w-[3px] rounded-full" style={{ height: Math.max(4, h * 0.85), background: "#b4bbbf" }} />
            ))}
          </span>
          <span className="flex justify-between text-[11px] tabular-nums" style={{ color: WA.meta }}>
            <span>0:0{m.seconds}</span>
            <span>{m.time}</span>
          </span>
        </span>
      </span>
    );
  return (
    <span className="relative block max-w-[300px] px-[8px] pt-[6px] pb-[7px] text-[16px] leading-[21px]" style={base}>
      {tail && <WaTail out={out} />}
      {m.text}
      {meta}
      {m.reaction && (
        <span className="absolute -bottom-[16px] left-2 rounded-full bg-white px-[5px] py-[1px] text-[13px] shadow-[0_1px_2px_rgba(0,0,0,0.2)]">{m.reaction}</span>
      )}
    </span>
  );
}

/* ---------------- Spotify Now Playing (scene "Tetangga 1208", Bagas's phone) ---------------- */

const SPOTIFY_GREEN = "#1ED760";
/*
 * A real song (the owner's choice): Peterpan, "Menghapus Jejakmu", single from Hari yang Cerah (2007), 3:04.
 * No lyrics and no album art on the landing, both are copyrighted; the cover is the demo project's own photo.
 */
export const SONG = {
  title: "Menghapus Jejakmu",
  artist: "Peterpan",
  album: "Hari yang Cerah",
  year: 2007,
  durationSec: 184,
  startSec: 64,
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function SpotifyNowPlaying({ position }: { position: number }) {
  const d = SONG;
  const icon = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    // Spotify tints Now Playing from the cover art; this is the cover's teal fading into Spotify black.
    <div className="absolute inset-0 overflow-hidden px-6 text-white" style={{ background: "linear-gradient(180deg,#2c4f55 0%,#18292c 48%,#121212 100%)", paddingTop: DEVICE.statusBarHeight + 4 }}>
      <StatusBar tone="light" left="23.58" />
      <header className="flex items-center justify-between">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden {...icon}>
          <path d="m6 9 6 6 6-6" />
        </svg>
        <span className="text-center text-[12px] leading-[16px]">
          <span className="block tracking-[0.06em] text-white/70">MEMUTAR DARI</span>
          <span className="font-semibold">Spotify</span>
        </span>
        <span className="text-[22px] leading-none" aria-hidden>
          ···
        </span>
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
      <img src="/demo/imgSongCover.jpg" alt="Foto jalan basah malam hari" className="mt-8 aspect-square w-full rounded-[8px] object-cover shadow-[0_20px_50px_rgba(0,0,0,0.5)]" />
      <div className="mt-6 flex items-center justify-between">
        <span className="min-w-0">
          <span className="block truncate text-[22px] font-bold">{d.title}</span>
          <span className="block truncate text-[16px] text-white/70">{d.artist}</span>
        </span>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-label="Disukai" fill={SPOTIFY_GREEN}>
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" />
        </svg>
      </div>
      <div className="mt-5 h-[4px] rounded-full bg-white/25">
        <div className="h-full rounded-full bg-white" style={{ width: `${(position / d.durationSec) * 100}%` }} />
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-white/60 tabular-nums">
        <span>{clock(position)}</span>
        <span>-{clock(d.durationSec - position)}</span>
      </div>
      <div className="mt-3 flex items-center justify-between" aria-hidden>
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ color: SPOTIFY_GREEN }} {...icon}>
          <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
        </svg>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M6 5h2v14H6zM20 5v14L9 12z" />
        </svg>
        <span className="flex size-16 items-center justify-center rounded-full bg-white text-black">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="black">
            <path d="M7 4h4v16H7zM13 4h4v16h-4z" />
          </svg>
        </span>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
          <path d="M16 5h2v14h-2zM4 5v14l11-7z" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 24 24" {...icon}>
          <path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />
        </svg>
      </div>
      <section className="mt-8 rounded-[10px] p-4" style={{ background: "#3d6a70" }}>
        <p className="text-[14px] font-bold">Tentang lagu ini</p>
        <p className="mt-2 text-[20px] leading-[26px] font-bold">{d.artist}</p>
        <p className="mt-1 text-[15px] text-white/75">
          Dari album {d.album} · {d.year}
        </p>
      </section>
      <HomeBar tone="light" />
    </div>
  );
}
