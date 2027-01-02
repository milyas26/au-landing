import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Avatar, DEVICE, HomeBar, StatusBar } from "@/components/phone/iphone";

/*
 * Six screens from the demo project "Unit Sebelah" (app/src/lib/demo/demo-project.ts),
 * drawn the way the app's simulator draws them (app/src/features/simulator), in iOS
 * points (393 × 852). Photos are the demo project's own assets, copied to public/demo.
 * When the app's screens change, compare against them in the studio and update here.
 */

/* iOS colours, light mode (app/src/features/simulator/simulator.css). */
const LABEL = "#000000";
const LABEL2 = "rgba(60,60,67,0.6)";
const LABEL3 = "rgba(60,60,67,0.3)";
const SEPARATOR = "rgba(60,60,67,0.22)";
const BAR = "rgba(249,249,249,0.94)";
const FILL = "rgba(118,118,128,0.12)";

/* Stroke icons in the app's Lucide style. */
const stroke = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Chevron({ size = 26, weight = 2.2, dir = "left" }: { size?: number; weight?: number; dir?: "left" | "down" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...stroke} strokeWidth={weight}>
      <path d={dir === "left" ? "m15 18-6-6 6-6" : "m6 9 6 6 6-6"} />
    </svg>
  );
}

const PHONE_PATH =
  "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z";

/* ---------------- Lock screen ---------------- */

const lockNotifications: { app: AppIconId; title: string; body: string; time: string; avatar?: string }[] = [
  { app: "line", title: "Rere 💘", body: "KAMU UDAH MAKAN BELUM", time: "11 mnt lalu", avatar: "/demo/avRere.jpg" },
  { app: "mail", title: "People Lumbung", body: "Pengumuman: Head of Design baru mulai Senin", time: "1 jam lalu" },
  { app: "weather", title: "Cuaca", body: "Hujan diperkirakan sampai pukul 01.00", time: "2 jam lalu" },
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
          22:41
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

/* ---------------- Gojek driver chat (the app's chat kit, ride theme) ---------------- */

const GOJEK = "#00AA13";

export type DriverMessage =
  | { id: number; from: "driver" | "me"; kind: "text"; text: string; time: string; reply?: string }
  | { id: number; from: "driver"; kind: "photo"; text: string; time: string; src: string }
  | { id: number; from: "me"; kind: "voice"; seconds: number; time: string };

export const driverChat: DriverMessage[] = [
  { id: 1, from: "driver", kind: "text", text: "Mbak, saya sudah di lobi Tower B. Kata satpam boleh langsung naik ke lantai 12 ya 🙏", time: "23:08" },
  { id: 2, from: "me", kind: "text", text: "iya pak naik aja, makasih", time: "23:09" },
  { id: 3, from: "driver", kind: "photo", src: "/demo/imgDoor1208.jpg", text: "Sudah saya taruh depan pintu 1208 sesuai alamat ya mbak", time: "23:12" },
  { id: 4, from: "me", kind: "text", text: "1208?", reply: "Sudah saya taruh depan pintu 1208 sesuai alamat ya mbak", time: "23:13" },
  { id: 5, from: "me", kind: "text", text: "PAK SAYA 1207", time: "23:13" },
  { id: 6, from: "driver", kind: "text", text: "Waduh mbak, di aplikasi tertulis 1208 🙏 saya sudah turun, ada orderan lagi", time: "23:14" },
  { id: 7, from: "me", kind: "voice", seconds: 9, time: "23:15" },
];

/* A fixed waveform: same bars every render, so the server and client agree. */
const WAVE = [6, 10, 16, 9, 20, 14, 22, 12, 8, 18, 24, 15, 10, 19, 13, 7, 16, 21, 11, 6, 14, 9];

export function DriverChat({ shown, typing }: { shown: number; typing: boolean }) {
  const visible = driverChat.slice(0, shown);
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: "#f2f4f3", color: LABEL }}>
      <StatusBar tone="dark" left="23:15" />
      {/* Solid header, then the order bar with the plate, as in RideApp's theme. */}
      <header className="relative z-30 flex items-center gap-1 bg-white pr-3 pb-[8px] pl-1" style={{ paddingTop: DEVICE.statusBarHeight, borderBottom: `0.5px solid ${SEPARATOR}` }}>
        <span style={{ color: GOJEK }}>
          <Chevron size={30} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[17px] leading-[21px] font-semibold">Joko Susilo</span>
          {typing && <span className="block text-[12px] opacity-70">sedang mengetik…</span>}
        </span>
        <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden {...stroke} strokeWidth={2} style={{ color: GOJEK }}>
          <path d={PHONE_PATH} />
        </svg>
      </header>
      <div className="relative z-20 flex items-center gap-3 border-b border-zinc-100 bg-white px-4 py-2 text-[13px]">
        <span className="min-w-0 flex-1 truncate text-zinc-500">GoFood · Martabak Bangka Bang Udin</span>
        <span className="rounded-md border border-zinc-300 px-2 py-px font-bold tracking-wide text-zinc-900">B 4471 TJK</span>
      </div>

      {/* Anchored to the bottom, like a chat scrolled to its newest message. */}
      {/* Rows laid out like the app's KitMessage: photo on a run's first message, a 78% column, time under its last. */}
      <ol className="flex flex-1 flex-col justify-end overflow-hidden px-3 pt-2 pb-3">
        {visible.map((m, i) => {
          const out = m.from === "me";
          const prev = visible[i - 1];
          const next = visible[i + 1];
          const first = !prev || prev.from !== m.from;
          const last = !next || next.from !== m.from;
          return (
            <li key={m.id} className={`phone-pop flex items-end gap-2 ${out ? "justify-end" : "justify-start"} ${first ? "mt-[10px]" : "mt-[3px]"}`}>
              {!out && <span className="w-[34px] shrink-0 self-start">{first && <Avatar src="/demo/avJoko.jpg" size={34} />}</span>}
              <span className={`flex max-w-[78%] flex-col ${out ? "items-end" : "items-start"}`}>
                {/* min-w-0: a long one-line reply quote truncates instead of stretching the bubble. */}
                <span className="relative min-w-0 max-w-full">
                  <DriverBubble m={m} out={out} />
                </span>
                {last && (
                  <span className="mt-[2px] px-1 text-[11px] tabular-nums" style={{ color: LABEL2 }}>
                    {m.time}
                  </span>
                )}
              </span>
            </li>
          );
        })}
        {typing && (
          <li className="mt-2 flex items-end gap-2">
            <Avatar src="/demo/avJoko.jpg" size={28} />
            <span className="flex gap-1 rounded-[18px] bg-white px-3 py-[10px]" role="img" aria-label="sedang mengetik">
              {[0, 1, 2].map((d) => (
                <span key={d} className="typing-dot size-[7px] rounded-full bg-black/50" style={{ animationDelay: `${d * 150}ms` }} />
              ))}
            </span>
          </li>
        )}
      </ol>

      <footer className="flex flex-wrap items-center gap-3 px-3 pt-[7px] pb-[34px]" style={{ background: BAR, borderTop: `0.5px solid ${SEPARATOR}`, color: LABEL2 }} aria-hidden>
        <div className="-mx-3 flex w-[calc(100%+24px)] gap-2 overflow-hidden px-3 pb-[2px]">
          {["Oke, saya tunggu ya", "Saya sudah di lokasi", "Sesuai titik ya, Pak", "Terima kasih"].map((q) => (
            <span key={q} className="shrink-0 rounded-full border px-3 py-[6px] text-[13px] font-medium" style={{ borderColor: GOJEK, color: GOJEK }}>
              {q}
            </span>
          ))}
        </div>
        <svg width="24" height="24" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
          <path d="M12 5v14M5 12h14" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
        </svg>
        <span className="flex h-[34px] flex-1 items-center rounded-full px-3 text-[15px]" style={{ background: FILL, color: LABEL3 }}>
          Tulis pesan ke driver…
          <svg width="20" height="20" viewBox="0 0 24 24" className="ml-auto" {...stroke} strokeWidth={2} style={{ color: LABEL2 }}>
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
          </svg>
        </span>
        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
        </svg>
      </footer>
      <HomeBar tone="dark" />
    </div>
  );
}

function DriverBubble({ m, out }: { m: DriverMessage; out: boolean }) {
  const style = { background: out ? GOJEK : "#fff", color: out ? "#fff" : "#1d1d1f", borderRadius: 16 };
  if (m.kind === "photo")
    return (
      <span className="block w-[220px] overflow-hidden" style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
        <img src={m.src} alt="Martabak di depan pintu 1208" width={304} height={566} className="block max-h-[300px] w-full object-cover" />
        <span className="block px-3 py-2 text-[15px] leading-[20px]">{m.text}</span>
      </span>
    );
  if (m.kind === "voice")
    return (
      <span className="flex items-center gap-[10px] px-3 py-2" style={style} role="img" aria-label={`Pesan suara ${m.seconds} detik`}>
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
        <span className="mb-1 block border-l-2 border-current pl-2 text-[13px] opacity-75">
          <b>Joko</b>
          <span className="block truncate">{m.reply}</span>
        </span>
      )}
      {m.text}
    </span>
  );
}

/* ---------------- Facebook post (PostDetail, Bagas's phone) ---------------- */

type FbComment = { id: number; name: string; avatar: string; text: string; time: string; reply?: boolean };

export const oldComments: FbComment[] = [
  { id: 1, name: "Harun Siregar", avatar: "/demo/avHarun.jpg", text: "Terima kasih Mas Bagas, warga baru sudah aktif 👍", time: "28 mnt" },
  { id: 2, name: "Bagas Mahendra", avatar: "/demo/avBagas.jpg", text: "Sama-sama pak. Semoga pemiliknya cepat ketemu.", time: "27 mnt", reply: true },
];
export const newComments: FbComment[] = [
  { id: 3, name: "Kinanti Prameswari", avatar: "/demo/avKinan.jpg", text: "Mas, itu punya saya 🙏 maaf alamatnya salah ketik. Boleh saya ambil sekarang?", time: "1 mnt" },
  { id: 4, name: "Bagas Mahendra", avatar: "/demo/avBagas.jpg", text: "Boleh. Saya taruh di depan pintu 1207, saya ketuk dua kali.", time: "Baru saja", reply: true },
];

export function FacebookPost({ shown }: { shown: number }) {
  const comments = [...oldComments, ...newComments.slice(0, shown)];
  return (
    <div className="absolute inset-0 flex flex-col bg-white" style={{ color: LABEL }}>
      <StatusBar tone="dark" left="00:13" />
      <header className="relative z-30 bg-white px-2 py-2 text-[17px] font-semibold" style={{ marginTop: DEVICE.statusBarHeight }}>
        <span className="flex items-center gap-1">
          <Chevron /> Postingan Bagas
        </span>
      </header>

      {/* Scrolled down to the comments, so the newest ones are in view. */}
      <div className="flex flex-1 flex-col justify-end overflow-hidden">
        <article className="mb-2">
          <div className="flex items-start gap-2 px-3 pt-3">
            <Avatar src="/demo/avBagas.jpg" size={40} />
            <div className="min-w-0 flex-1 text-[15px] leading-[19px]">
              <p>
                <b>Bagas Mahendra</b> di <b>Kemuning Tower B</b> ▸ <span className="font-semibold">Warga Kemuning Tower B</span>
              </p>
              <p className="flex items-center gap-[5px] text-[13px]" style={{ color: LABEL2 }}>
                31 mnt ·
                <svg width="12" height="12" viewBox="0 0 24 24" aria-label="Grup" {...stroke} strokeWidth={2.2}>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </p>
            </div>
            <span className="flex gap-4 pt-[2px]" style={{ color: LABEL2 }} aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5" cy="12" r="1.6" />
                <circle cx="12" cy="12" r="1.6" />
                <circle cx="19" cy="12" r="1.6" />
              </svg>
              <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </span>
          </div>
          <p className="px-3 pt-2 text-[15px] leading-[20px]">
            Selamat malam warga Tower B. Ada martabak manis keju cokelat dan martabak telor di depan unit 1208. Bukan punya saya. Pemiliknya silakan
            ambil, masih hangat (sudah saya amankan dari tampias hujan). 🙏
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
          <img src="/demo/imgMartabak.jpg" alt="Martabak manis dan martabak telor dalam kotak" className="mt-2 block h-[260px] w-full object-cover" />
          <div className="flex items-center gap-[6px] px-3 py-[10px] text-[14px]" style={{ color: LABEL2 }}>
            <span className="flex -space-x-[4px]" aria-hidden>
              {[
                ["😆", "#F7B125"],
                ["👍", "#1877F2"],
                ["❤️", "#F33E58"],
              ].map(([e, bg]) => (
                <span key={e} className="flex size-[20px] items-center justify-center rounded-full border-2 border-white text-[10px]" style={{ background: bg }}>
                  {e}
                </span>
              ))}
            </span>
            87
            <span className="ml-auto">{comments.length} komentar · 3 kali dibagikan</span>
          </div>
          <footer className="flex justify-around border-t px-3 py-[2px] text-[14px] font-medium" style={{ borderColor: SEPARATOR, color: LABEL2 }} aria-hidden>
            <span className="flex items-center gap-2 py-2">
              <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                <path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z" />
              </svg>
              Suka
            </span>
            <span className="flex items-center gap-2 py-2">
              <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              Komentari
            </span>
            <span className="flex items-center gap-2 py-2">
              <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
              </svg>
              Bagikan
            </span>
          </footer>
        </article>
        <p className="flex items-center justify-between px-3 pb-2 text-[14px] font-semibold" style={{ color: LABEL2 }}>
          Paling relevan <Chevron size={16} dir="down" />
        </p>

        <ul className="flex flex-col gap-3 px-3 pb-4">
          {comments.map((c) => (
            <li key={c.id} className={`flex gap-2 ${c.reply ? "ml-[36px]" : ""} ${c.id > 2 ? "phone-pop phone-flash rounded-[18px]" : ""}`}>
              <Avatar src={c.avatar} size={c.reply ? 26 : 34} />
              <span className="min-w-0">
                <span className="block rounded-[18px] px-3 py-2" style={{ background: FILL }}>
                  <span className="block text-[13px] font-semibold">{c.name}</span>
                  <span className="block text-[15px] leading-[19px]">{c.text}</span>
                </span>
                <span className="mt-1 flex gap-3 pl-3 text-[12px] font-semibold" style={{ color: LABEL2 }}>
                  <span>{c.time}</span>
                  <span>Suka</span>
                  <span>Balas</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <footer className="flex items-center gap-2 border-t bg-white px-3 pt-2 pb-[30px]" style={{ borderColor: SEPARATOR }} aria-hidden>
        <Avatar src="/demo/avBagas.jpg" size={32} />
        <span className="flex h-[38px] flex-1 items-center rounded-full px-4 text-[15px]" style={{ background: FILL, color: LABEL2 }}>
          Tulis komentar…
          <svg width="20" height="20" viewBox="0 0 24 24" className="ml-auto" {...stroke} strokeWidth={2}>
            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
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
    <div className="absolute inset-0" style={{ background: "radial-gradient(130% 80% at 50% 0%, #fbf8f2 0%, #f4efe6 55%, #ebe3d6 100%)", color: ink }}>
      <span aria-hidden className="absolute inset-0" style={{ backgroundImage: GRAIN }} />
      <StatusBar tone="dark" left="00:31" />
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

const WA = { tint: "#1b8755", badge: "#1daa61", out: "#d9fdd3", in: "#ffffff", meta: "rgba(0,0,0,0.45)", read: "#007bfc", chip: "rgba(255,255,255,0.94)" };
/* senderColor() gives every contact a name colour; Bagas's in the demo is this one. */
const BAGAS_COLOR = "#B8860B";

/* The app's glass surface (ios/glass.ts). */
const GLASS = {
  background: "rgba(255,255,255,0.84)",
  boxShadow: "0 0 0 0.5px rgba(0,0,0,0.06), 0 2px 10px rgba(0,0,0,0.08)",
  backdropFilter: "blur(18px) saturate(1.6)",
} as const;

export type WaMessage =
  | { id: number; from: "bagas" | "me"; kind: "text"; text: string; time: string; reaction?: string; reply?: string }
  | { id: number; from: "bagas"; kind: "photo"; src: string; text: string; time: string }
  | { id: number; from: "bagas"; kind: "voice"; seconds: number; time: string };

export const waChat: WaMessage[] = [
  { id: 1, from: "bagas", kind: "photo", src: "/demo/imgPlant1208.jpg", text: "Ada tanaman tanpa nama di depan pintu saya.", time: "19:00" },
  { id: 2, from: "bagas", kind: "text", text: "Tulisan di kartunya mirip sticky note yang kamu tempel di file Figma tadi siang.", time: "19:02" },
  {
    id: 3,
    from: "me",
    kind: "text",
    text: "itu font tulisan tangan yang umum mas",
    time: "19:04",
    reply: "Tulisan di kartunya mirip sticky note yang kamu tempel di file Figma tadi siang.",
  },
  { id: 4, from: "bagas", kind: "voice", seconds: 6, time: "19:06" },
  { id: 5, from: "bagas", kind: "text", text: "Terima kasih, Kinan. Maafnya diterima. Dua-duanya.", time: "19:08" },
  { id: 6, from: "me", kind: "text", text: "sama-sama mas 🙏", time: "19:10", reaction: "🌿" },
];

/* WhatsApp's read receipt (parts.tsx TickIcon). */
function Ticks() {
  return (
    <svg width="17" height="11" viewBox="0 0 18.4 12" aria-label="Dibaca" style={{ color: WA.read }}>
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
      <StatusBar tone="dark" left="19:10" />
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
          <Avatar src="/demo/avBagas.jpg" size={34} />
          <span className="min-w-0">
            <span className="block truncate text-[15px] leading-[18px] font-semibold">Bagas Mahendra</span>
            <span className="block truncate text-[11.5px] leading-[14px]" style={{ color: typing ? WA.tint : LABEL2 }}>
              {typing ? "sedang mengetik…" : "online"}
            </span>
          </span>
        </span>
        <span className="flex h-[42px] shrink-0 items-center gap-[14px] rounded-full px-[13px]" style={GLASS} aria-hidden>
          <svg width="24" height="24" viewBox="0 0 24 24" {...stroke} strokeWidth={1.7}>
            <path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 11" />
            <rect x="2" y="6" width="14" height="12" rx="2" />
          </svg>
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
              className={`phone-pop flex ${out ? "justify-end" : "justify-start"} ${first ? "mt-[7px]" : "mt-[2px]"} ${m.kind === "text" && m.reaction ? "mb-[18px]" : ""}`}
            >
              <WaBubble m={m} out={out} last={last && !typing} />
              {m.kind === "photo" && (
                <span aria-hidden className="ml-[8px] flex size-[30px] shrink-0 items-center justify-center self-center rounded-full" style={{ background: WA.chip, color: LABEL2 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.8 4.2 22 11.6l-8.2 7.4v-4.5c-5.3 0-8.9 1.6-11.8 5.2.9-5.6 4.4-10.2 11.8-11.1z" />
                  </svg>
                </span>
              )}
            </li>
          );
        })}
        {typing && (
          <li className="mt-[6px] flex">
            <span className="relative rounded-[18px] px-[14px] py-[10px]" style={{ background: WA.in }} role="img" aria-label="sedang mengetik">
              <WaTail out={false} />
              <span className="flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="typing-dot size-[7px] rounded-full" style={{ background: LABEL2, animationDelay: `${d * 150}ms` }} />
                ))}
              </span>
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
  const flush = m.kind === "photo";
  const shell = `relative min-w-0 rounded-[18px] shadow-[0_1px_0.5px_rgba(0,0,0,0.09)] ${flush ? "" : "max-w-[80%] px-[12px] pt-[6px] pb-[7px]"}`;
  const bg = { background: out ? WA.out : WA.in };

  let content: React.ReactNode;
  if (m.kind === "photo") {
    content = (
      <div className="relative overflow-hidden rounded-[18px]">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
        <img src={m.src} alt="Tanaman dalam pot dengan kartu tulisan tangan" width={510} height={640} className="block max-h-[320px] w-[250px] object-cover" />
        <div className="w-[250px] px-[12px] pt-[6px] pb-[7px]">
          <p className="relative text-[16px] leading-[21px]">
            {m.text}
            {corner}
          </p>
        </div>
      </div>
    );
  } else if (m.kind === "voice") {
    content = (
      <div className="flex w-[264px] items-center gap-[11px] pt-[3px]" role="img" aria-label={`Pesan suara ${m.seconds} detik`}>
        <span className="flex w-[22px] shrink-0 justify-center" style={{ color: LABEL2 }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5Z" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="relative flex h-[26px] items-center justify-between" aria-hidden>
            {Array.from({ length: 34 }, (_, i) => 3 + ((i * 7 + 5) % 18)).map((h, i) => (
              <span key={i} className="w-[2px] rounded-full" style={{ height: h, background: LABEL3 }} />
            ))}
            <span className="absolute size-[12px] rounded-full" style={{ left: -4, background: WA.read }} />
          </span>
          <span className="flex items-center justify-between text-[11px] leading-[14px] tabular-nums" style={{ color: WA.meta }}>
            0:0{m.seconds}
            {stamp}
          </span>
        </span>
        <span className="relative shrink-0">
          <Avatar src="/demo/avBagas.jpg" size={44} />
          <span className="absolute -bottom-px -left-[5px]" style={{ color: WA.read }}>
            <WaMic size={17} />
          </span>
        </span>
      </div>
    );
  } else {
    content = (
      <>
        {m.reply && (
          <div className="-mx-[5px] mt-[2px] mb-[5px] flex overflow-hidden rounded-[10px]" style={{ background: FILL }}>
            <span className="w-[4px] shrink-0" style={{ background: BAGAS_COLOR }} />
            <span className="min-w-0 flex-1 px-[8px] py-[5px] text-[13.5px] leading-[18px]">
              <span className="block truncate font-semibold" style={{ color: BAGAS_COLOR }}>
                Bagas Mahendra
              </span>
              <span className="line-clamp-2" style={{ color: LABEL2 }}>
                {m.reply}
              </span>
            </span>
          </div>
        )}
        <p className="relative text-[16px] leading-[21px] break-words">
          {m.text}
          {corner}
        </p>
      </>
    );
  }

  return (
    <div className={shell} style={bg}>
      {last && <WaTail out={out} />}
      {content}
      {m.kind === "text" && m.reaction && (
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

/* ---------------- Spotify Now Playing (Bagas's phone) ---------------- */

const SPOTIFY_GREEN = "#1ED760";
/* The app tints Now Playing with the cover's average colour × 0.55 (useCoverColor); for imgSongCover that is this. */
const COVER_TINT = "rgb(22, 28, 29)";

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
  cover: "/demo/imgSongCover.jpg",
};

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function SpotifyNowPlaying({ position }: { position: number }) {
  const d = SONG;
  const pct = (position / d.durationSec) * 100;
  return (
    <div
      className="absolute inset-0 overflow-hidden px-6 text-white"
      style={{ background: `linear-gradient(to bottom, ${COVER_TINT} 0%, #121212 85%)`, paddingTop: DEVICE.statusBarHeight + 4 }}
    >
      <StatusBar tone="light" left="23:58" />
      <header className="flex items-center justify-between">
        <Chevron size={28} dir="down" />
        <span className="min-w-0 text-center text-[11px] leading-[14px]">
          <span className="block text-white/70">Diputar dari album</span>
          <span className="block truncate font-bold">{d.album}</span>
        </span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
      <img src={d.cover} alt="Foto jalan basah malam hari" className="mt-8 aspect-square w-full rounded-[6px] object-cover shadow-[0_12px_40px_rgba(0,0,0,0.5)]" />
      <div className="mt-7 flex items-center justify-between gap-3">
        <span className="min-w-0">
          <span className="block truncate text-[22px] leading-[27px] font-bold">{d.title}</span>
          <span className="block truncate text-[16px] text-white/70">{d.artist}</span>
        </span>
        <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full" style={{ background: SPOTIFY_GREEN }} role="img" aria-label="Tersimpan">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      </div>
      <div className="relative mt-5 h-[4px] rounded-full bg-white/25">
        <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
        <span className="absolute top-1/2 size-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" style={{ left: `${pct}%` }} />
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-white/60 tabular-nums">
        <span>{clock(position)}</span>
        <span>-{clock(d.durationSec - position)}</span>
      </div>
      <div className="mt-2 flex items-center justify-between" aria-hidden>
        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={2} style={{ color: SPOTIFY_GREEN }}>
          <path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h1.97a4 4 0 0 0 3.3-1.7l5.46-8.6A4 4 0 0 1 16.03 6H22M2 6h1.97a4 4 0 0 1 3.6 2.2M22 18h-5.97a4 4 0 0 1-3.3-1.8l-.36-.45" />
        </svg>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
          <path d="M6 5h2v14H6zM20 5v14L9 12z" />
        </svg>
        <span className="flex size-[68px] items-center justify-center rounded-full bg-white text-black">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="black">
            <path d="M7 4h4v16H7zM13 4h4v16h-4z" />
          </svg>
        </span>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
          <path d="M16 5h2v14h-2zM4 5v14l11-7z" />
        </svg>
        <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
          <path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3" />
        </svg>
      </div>
      <div className="mt-6 flex items-center justify-between text-white/80" aria-hidden>
        <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <circle cx="12" cy="14" r="4" />
          <path d="M12 6h.01" />
        </svg>
        <span className="flex items-center gap-6">
          <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          <svg width="22" height="22" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
            <path d="M21 15V6M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM12 12H3M16 6H3M12 18H3" />
          </svg>
        </span>
      </div>
      {/* The app shows lyrics here; a real song's lyrics can't be reproduced, so this card says what it is. */}
      <section className="mt-6 rounded-[10px] p-4" style={{ background: "rgb(67, 70, 71)" }}>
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
