import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Bubble } from "@/components/bubble";
import { APP_URL, START_URL } from "@/components/site-footer";
import { APP_COUNT } from "@/lib/app-catalog";

/** The pricing page with every plan in detail; phones get Lite's (see studio-link-by-device). */
const PRICING_URL = `${APP_URL}/harga`;

/*
 * Prelaunch (decided 2026-12-14, PRELAUNCH in app/src/features/account/plans.ts and api/src/contracts/plans.ts):
 * every account gets every app and feature, with up to 5 workspaces (PRELAUNCH_PROJECT_LIMIT), until launch. Since 2026-12-18 the
 * post-launch plans and prices are shown too (PRICES_PUBLIC in the app), so nobody is surprised at launch.
 * Prices mirror PLANS in app/src/features/account/plans.ts: change both together. The first-purchase
 * prices (FIRST_MONTH_DISCOUNT) stay off this page until prelaunch ends (decided 2026-12-18).
 */

const sample: AppIconId[] = ["whatsapp", "messages", "instagram", "x", "tiktok", "line", "telegram", "facebook", "ride", "dating", "music", "bca"];

const included = [
  `Semua ${APP_COUNT} simulasi aplikasi, dari WhatsApp sampai myBCA`,
  "Sampai 5 workspace per akun",
  "Mode Preview dan putar otomatis",
  "Unduh PNG dalam berbagai ukuran, atau satu bab sekaligus sebagai ZIP",
  "Ekspor dan impor JSON",
  "Tersimpan di akun Google, bisa dibuka di perangkat lain",
];

interface LaunchPlan {
  name: string;
  /** Who the plan is for, in the landing's serif aside voice. */
  forWho: string;
  price: string;
  per?: string;
  note: string;
  more?: string;
  features: string[];
  /** The plan's name sits in a chat bubble; the bubble gets louder up the tiers. */
  bubble: string;
  /** Line at the foot of the card, after an unread dot. */
  status: string;
  featured?: boolean;
}

const launchPlans: LaunchPlan[] = [
  {
    name: "Free",
    forWho: "Buat coba-coba dan cerita chat WhatsApp.",
    price: "Rp0",
    note: "Gratis selamanya",
    features: ["WhatsApp dan Telepon", "Notifikasi, layar kunci, dan Foto", "Catatan, Kalender, dan aplikasi dasar", "Maksimal 2 workspace", "Unduh PNG dengan watermark kecil"],
    bubble: "bg-bubble-in text-foreground",
    status: "Tetap gratis setelah peluncuran",
  },
  {
    name: "Plus",
    forWho: "Buat cerita yang mampir ke Instagram, X, TikTok, atau LINE.",
    price: "Rp19.900",
    per: "/ 30 hari",
    note: "Sekali bayar, tanpa perpanjang otomatis",
    more: "Semua isi Free, ditambah:",
    features: ["iMessage, Instagram, X, TikTok, Threads", "LINE dan KakaoTalk", "ChatGPT, Safari, dan Gmail", "Maksimal 10 workspace, tanpa watermark"],
    bubble: "bg-brand-soft text-brand",
    status: "Gratis selama prelaunch",
  },
  {
    name: "Pro",
    forWho: "Buat adegan transfer, kencan, ojol, dan belanja.",
    price: "Rp34.900",
    per: "/ 30 hari",
    note: "Sekali bayar, tanpa perpanjang otomatis",
    more: "Semua isi Plus, ditambah:",
    features: ["myBCA, OVO, dan GoPay", "Bumble/Tinder, Gojek/Grab, Shopee", "Telegram, Discord, YouTube, dan lainnya", "Semua aplikasi baru", "Workspace tanpa batas"],
    bubble: "bg-brand text-white",
    status: "Gratis selama prelaunch",
  },
  {
    name: "Tahunan",
    forWho: "Buat yang nulis AU sepanjang tahun.",
    price: "Rp299.000",
    per: "/ 365 hari",
    note: "Setara Rp24.900 per bulan",
    more: "Semua isi Pro, setahun penuh:",
    features: [`Semua ${APP_COUNT} simulasi aplikasi`, "Semua aplikasi baru", "Satu kali bayar untuk 12 bulan"],
    bubble: "bg-coral text-white",
    status: "Gratis selama prelaunch",
    featured: true,
  },
];

/** Twelve months of Pro bought monthly, minus the annual pass: Rp34.900 × 12 − Rp299.000. */
const ANNUAL_SAVING = "Rp119.800";

function PlanCard({ p }: { p: LaunchPlan }) {
  const dark = p.featured;
  return (
    <li
      className={`relative flex flex-col rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-1 ${
        dark ? "bg-[oklch(0.23_0.035_275)] text-white shadow-float lg:-my-4 lg:py-10" : "border border-border bg-surface shadow-card"
      }`}
    >
      {dark && (
        <span className="absolute -top-3 right-6 rounded-full bg-[oklch(0.86_0.13_85)] px-3 py-1 text-xs font-bold text-[oklch(0.3_0.06_70)] shadow-card">
          Paling hemat
        </span>
      )}
      <h4>
        <span className={`inline-block -rotate-2 rounded-[0.6em] rounded-bl-[0.15em] px-3 py-1 text-lg font-extrabold ${p.bubble}`}>{p.name}</span>
      </h4>
      <p className={`mt-3 font-serif lg:min-h-12 text-[15px] leading-snug italic ${dark ? "text-white/75" : "text-foreground/70"}`}>{p.forWho}</p>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-1.5">
        <span className="text-[34px] leading-tight font-extrabold tracking-tight tabular-nums">{p.price}</span>
        {p.per && <span className={`text-sm ${dark ? "text-white/65" : "text-muted-foreground"}`}>{p.per}</span>}
      </p>
      <p className={`mt-1 text-sm ${dark ? "text-white/75" : "text-muted-foreground"}`}>{p.note}</p>
      {dark && (
        <p className="mt-3 inline-flex self-start rounded-full bg-white/12 px-3 py-1 text-xs font-semibold ring-1 ring-white/15">
          Hemat {ANNUAL_SAVING} per tahun
        </p>
      )}

      <div className={`mt-5 border-t pt-5 ${dark ? "border-white/15" : "border-border"}`}>
        {p.more && <p className="mb-2.5 text-sm font-semibold">{p.more}</p>}
        <ul className="grid gap-2.5 text-sm">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span
                aria-hidden
                className={`mt-px grid size-[18px] shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                  dark ? "bg-white/15 text-white" : "bg-brand-soft text-brand"
                }`}
              >
                ✓
              </span>
              <span className={dark ? "text-white/90" : undefined}>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <p
        className={`mt-auto flex items-center gap-2 pt-6 text-[13px] font-semibold ${
          dark ? "text-white/85" : "text-[oklch(0.48_0.17_28)]"
        }`}
      >
        <span aria-hidden className="size-2 shrink-0 rounded-full bg-coral" />
        {p.status}
      </p>
    </li>
  );
}

/** The plans that start at launch, shown now so the prices are known in advance. */
function LaunchPlans() {
  return (
    <div className="mt-24">
      <h3 className="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
        Paket setelah <Bubble tone="brand">prelaunch.</Bubble>
      </h3>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Biar nggak kaget nanti: ini harganya setelah peluncuran resmi. Semua paket sekali bayar, tanpa kartu dan tanpa perpanjang otomatis.
      </p>
      <ul className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {launchPlans.map((p) => (
          <PlanCard key={p.name} p={p} />
        ))}
      </ul>
      <div className="mt-10 flex flex-col items-start gap-4 rounded-[28px] bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <span>
          <span className="block font-bold">Mau lihat rincian tiap paket?</span>
          <span className="mt-1 block text-sm text-muted-foreground">
            Daftar aplikasi per paket, perbandingan lengkap, dan tanya jawab soal pembayaran ada di halaman Harga.
          </span>
        </span>
        <a
          href={PRICING_URL}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-2xl bg-brand px-5 font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          Lihat detail paket <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

export function Pricing() {
  return (
    <>
      <PrelaunchOffer />
      <LaunchPlans />
    </>
  );
}

function PrelaunchOffer() {
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <article className="flex flex-col rounded-[28px] border-2 border-coral bg-coral-soft p-7 sm:p-8">
        <h3 className="text-xl font-extrabold">Masa prelaunch</h3>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-5xl font-extrabold tracking-tight">Rp0</span>
          <span className="text-2xl font-extrabold text-[oklch(0.48_0.17_28)]">semua fitur</span>
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label="Contoh aplikasi yang terbuka">
          {sample.map((id) => (
            <li key={id}>
              <AppIcon app={id} size={40} />
            </li>
          ))}
          <li className="pl-1 text-sm font-semibold">dan 25 lainnya</li>
        </ul>
        <ul className="mt-6 grid gap-2 text-[15px] font-medium sm:grid-cols-2">
          {included.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden className="font-bold text-[oklch(0.48_0.17_28)]">
                ✓
              </span>
              {t}
            </li>
          ))}
        </ul>
        <a
          href={START_URL}
          className="mt-8 flex min-h-13 items-center justify-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5 lg:mt-auto"
        >
          Mulai menulis, gratis
        </a>
      </article>

      <div className="flex flex-col gap-4">
        {[
          {
            emoji: "🗓️",
            title: "Sampai kapan?",
            text: "Sampai peluncuran resmi. Tanggalnya belum ditentukan. Setelah itu berlaku paket di bawah ini, dan paket Free tetap gratis selamanya.",
          },
          {
            emoji: "🔒",
            title: "Ceritaku aman setelah prelaunch?",
            text: "Aman. Semua workspace yang kamu tulis tetap tersimpan di akunmu dan tetap bisa dibuka, di-preview, dan diunduh.",
          },
          {
            emoji: "🙋",
            title: "Perlu kartu atau pembayaran?",
            text: "Tidak. Kamu bahkan bisa mencoba tanpa akun; masuk dengan Google untuk menulis lebih banyak dan menyimpan cerita di akun.",
          },
        ].map((f) => (
          <article key={f.title} className="flex gap-3 rounded-[24px] border border-border bg-surface p-5 shadow-card">
            <span aria-hidden className="text-2xl">
              {f.emoji}
            </span>
            <span>
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
