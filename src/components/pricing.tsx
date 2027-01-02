import { studioUrl, type Lang } from "@/lib/i18n";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Bubble } from "@/components/bubble";
import { APP_COUNT } from "@/lib/app-catalog";

/*
 * Prelaunch (decided 2026-12-14, PRELAUNCH in app/src/features/account/plans.ts and api/src/contracts/plans.ts):
 * every account gets every app and feature, with up to 5 workspaces (PRELAUNCH_PROJECT_LIMIT), until launch. Since 2026-12-18 the
 * post-launch plans and prices are shown too (PRICES_PUBLIC in the app), so nobody is surprised at launch.
 * Prices mirror PLANS in app/src/features/account/plans.ts: change both together. `price` is the first purchase of a
 * plan (FIRST_PURCHASE_DISCOUNT), `full` the normal one; English shows dollars (USD_PRICES) (user, 2026-12-31).
 */

const sample: Record<Lang, AppIconId[]> = {
  id: ["whatsapp", "messages", "instagram", "x", "tiktok", "line", "telegram", "facebook", "ride", "dating", "music", "bca"],
  en: ["whatsapp", "messages", "instagram", "x", "tiktok", "line", "telegram", "facebook", "discord", "dating", "music", "linkedin"],
};

const more = APP_COUNT - sample.en.length;

const words = {
  id: {
    title: "Masa prelaunch",
    price: "Rp0",
    all: "semua fitur",
    sampleLabel: "Beberapa aplikasi yang bisa dipakai",
    more: `dan ${more} lainnya`,
    included: [
      `Semua ${APP_COUNT} simulasi aplikasi, dari WhatsApp sampai myBCA`,
      "Sampai 5 workspace per akun",
      "Mode Preview untuk memutar cerita",
      "Unduh PNG per layar, atau satu bab sekaligus dalam file ZIP",
      "Ekspor dan impor workspace",
      "Cerita tersimpan di akunmu, bisa dibuka di HP dan laptop",
    ],
    cta: "Mulai menulis, gratis",
    notes: [
      {
        emoji: "🗓️",
        title: "Sampai kapan?",
        text: "Sampai peluncuran resmi, dan tanggalnya belum kami tentukan. Setelah itu harganya mengikuti paket di bawah. Paket Free tetap gratis selamanya.",
      },
      {
        emoji: "🔒",
        title: "Setelah prelaunch, ceritaku gimana?",
        text: "Tetap ada di akunmu. Semua workspace masih bisa kamu buka, putar, dan unduh.",
      },
      {
        emoji: "🙋",
        title: "Harus bayar dulu?",
        text: "Nggak. Tanpa akun pun kamu sudah bisa mencoba. Masuk dengan Google kalau mau menulis lebih banyak dan menyimpan ceritamu.",
      },
    ],
  },
  en: {
    title: "Prelaunch",
    price: "$0",
    all: "every feature",
    sampleLabel: "Some of the apps included",
    more: `and ${more} more`,
    included: [
      `All ${APP_COUNT} app simulations, from WhatsApp to LinkedIn`,
      "Up to 5 workspaces per account",
      "Preview mode and autoplay",
      "PNG downloads in several sizes, or a whole chapter at once as a ZIP",
      "Workspace export and import",
      "Stories saved to your account, open on your phone and laptop",
    ],
    cta: "Start writing, free",
    notes: [
      {
        emoji: "🗓️",
        title: "Until when?",
        text: "Until the official launch. The date hasn’t been set. The plans below take effect at launch. Free stays free forever.",
      },
      {
        emoji: "🔒",
        title: "Are my stories safe after prelaunch?",
        text: "Yes. Every workspace you write stays in your account and can still be opened, previewed and downloaded.",
      },
      {
        emoji: "🙋",
        title: "Do I have to pay first?",
        text: "No. You can try it without an account. Sign in with Google when you want to write more and keep your stories.",
      },
    ],
  },
};

interface LaunchPlan {
  name: string;
  /** Who the plan is for, in the landing's serif aside voice. */
  forWho: string;
  price: string;
  /** The normal price, struck through beside the first-purchase one. */
  full?: string;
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

// The Free watermark (and Plus without it) is left out on purpose until launch.
function getLaunchPlans(en: boolean): LaunchPlan[] {
  return [
    {
      name: "Free",
      forWho: en ? "For experimenting and writing WhatsApp stories." : "Buat coba-coba dan cerita chat WhatsApp.",
      price: en ? "$0" : "Rp0",
      note: en ? "Free forever" : "Gratis selamanya",
      features: [
        en ? "WhatsApp and Phone" : "WhatsApp dan Telepon",
        en ? "Notifications, lock screen and Photos" : "Notifikasi, layar kunci, dan Foto",
        en ? "Notes, Calendar and other basic apps" : "Catatan, Kalender, dan aplikasi dasar",
        en ? "Up to 2 workspaces" : "Maksimal 2 workspace",
        en ? "Preview and PNG downloads" : "Preview dan unduh PNG",
      ],
      bubble: "bg-bubble-in text-foreground",
      status: en ? "Still free after launch" : "Tetap gratis setelah peluncuran",
    },
    {
      name: "Plus",
      forWho: en ? "For stories on Instagram, X, TikTok or LINE." : "Buat cerita yang mampir ke Instagram, X, TikTok, atau LINE.",
      price: en ? "$2.99" : "Rp9.900",
      full: en ? "$4.99" : "Rp19.900",
      per: en ? "/ month" : "/ bulan",
      note: en ? "One payment, no automatic renewal" : "Sekali bayar, tanpa perpanjang otomatis",
      more: en ? "Everything in Free, plus:" : "Semua isi Free, ditambah:",
      features: [
        "iMessage, Instagram, X, TikTok, Threads",
        en ? "LINE and KakaoTalk" : "LINE dan KakaoTalk",
        en ? "ChatGPT, Safari and Gmail" : "ChatGPT, Safari, dan Gmail",
        en ? "Up to 10 workspaces" : "Maksimal 10 workspace",
      ],
      bubble: "bg-brand-soft text-brand",
      status: en ? "Free during prelaunch" : "Gratis selama prelaunch",
    },
    {
      name: "Pro",
      forWho: en ? "For transfers, dating, rides and shopping." : "Buat scene transfer, kencan, ojol, dan belanja.",
      price: en ? "$4.99" : "Rp19.900",
      full: en ? "$7.99" : "Rp34.900",
      per: en ? "/ month" : "/ bulan",
      note: en ? "One payment, no automatic renewal" : "Sekali bayar, tanpa perpanjang otomatis",
      more: en ? "Everything in Plus, plus:" : "Semua isi Plus, ditambah:",
      features: [
        en ? "myBCA, OVO and GoPay" : "myBCA, OVO, dan GoPay",
        "Bumble/Tinder, Gojek/Grab, Shopee",
        en ? "Telegram, Discord, YouTube and more" : "Telegram, Discord, YouTube, dan lainnya",
        en ? "All new apps" : "Semua aplikasi baru",
        en ? "Unlimited workspaces" : "Workspace tanpa batas",
      ],
      bubble: "bg-brand text-white",
      status: en ? "Free during prelaunch" : "Gratis selama prelaunch",
    },
    {
      name: en ? "Annual" : "Tahunan",
      forWho: en ? "For writers who create AUs all year." : "Buat yang nulis AU sepanjang tahun.",
      price: en ? "$29.99" : "Rp199.000",
      full: en ? "$59.99" : "Rp299.000",
      per: en ? "/ year" : "/ tahun",
      note: en ? "Equivalent to $2.50 per month" : "Setara Rp16.600 per bulan",
      more: en ? "Everything in Pro for a full year:" : "Semua isi Pro, setahun penuh:",
      features: [
        en ? `All ${APP_COUNT} app simulations` : `Semua ${APP_COUNT} simulasi aplikasi`,
        en ? "All new apps" : "Semua aplikasi baru",
        en ? "One payment for 12 months" : "Satu kali bayar untuk 12 bulan",
      ],
      bubble: "bg-coral text-white",
      status: en ? "Free during prelaunch" : "Gratis selama prelaunch",
      featured: true,
    },
  ];
}

function PlanCard({ p, en }: { p: LaunchPlan; en: boolean }) {
  const dark = p.featured;
  return (
    <li
      className={`relative flex flex-col rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-1 ${
        dark ? "bg-[oklch(0.23_0.035_275)] text-white shadow-float lg:-my-4 lg:py-10" : "border border-border bg-surface shadow-card"
      }`}
    >
      {dark && (
        <span className="absolute -top-3 right-6 rounded-full bg-[oklch(0.86_0.13_85)] px-3 py-1 text-xs font-bold text-[oklch(0.3_0.06_70)] shadow-card">
          {en ? "Best value" : "Paling hemat"}
        </span>
      )}
      <h4>
        <span className={`inline-block -rotate-2 rounded-[0.6em] rounded-bl-[0.15em] px-3 py-1 text-lg font-extrabold ${p.bubble}`}>{p.name}</span>
      </h4>
      <p className={`mt-3 font-serif lg:min-h-12 text-[15px] leading-snug italic ${dark ? "text-white/75" : "text-foreground/70"}`}>{p.forWho}</p>

      {p.full && (
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
          <s className={`text-lg font-semibold tabular-nums ${dark ? "text-white/65" : "text-muted-foreground"}`}>
            <span className="sr-only">{en ? "Regular price" : "Harga normal"} </span>
            {p.full}
          </s>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${dark ? "bg-white/12 ring-1 ring-white/15" : "bg-brand-soft text-brand"}`}>
            {en ? "First purchase" : "Pembelian pertama"}
          </span>
        </p>
      )}
      <p className={`flex flex-wrap items-baseline gap-x-1.5 ${p.full ? "mt-1" : "mt-4"}`}>
        <span className="text-[34px] leading-tight font-extrabold tracking-tight tabular-nums">{p.price}</span>
        {p.per && <span className={`text-sm ${dark ? "text-white/65" : "text-muted-foreground"}`}>{p.per}</span>}
      </p>
      <p className={`mt-1 text-sm ${dark ? "text-white/75" : "text-muted-foreground"}`}>{p.note}</p>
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
function LaunchPlans({ lang }: { lang: Lang }) {
  const en = lang === "en";
  return (
    <div className="mt-24">
      <h3 className="text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
        {en ? "Plans after" : "Paket setelah"} <Bubble tone="brand">prelaunch.</Bubble>
      </h3>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {en ? "These prices apply at launch. The promo price is for your first purchase of each plan, then the regular price applies. Pay once, with no automatic renewal." : "Biar nggak kaget nanti, ini harganya setelah peluncuran resmi. Harga promo berlaku untuk pembelian pertama tiap paket, berikutnya harga normal. Semua paket dibayar sekali dan nggak diperpanjang otomatis."}
      </p>
      <ul className="mt-12 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {getLaunchPlans(en).map((p) => (
          <PlanCard key={p.name} p={p} en={en} />
        ))}
      </ul>
      <div className="mt-10 flex flex-col items-start gap-4 rounded-[28px] bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <span>
          <span className="block font-bold">{en ? "Want to compare plans?" : "Mau lihat rincian tiap paket?"}</span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {en ? "The pricing page lists apps by plan, compares features and answers payment questions." : "Daftar aplikasi per paket, perbandingan lengkap, dan tanya jawab soal pembayaran ada di halaman Harga."}
          </span>
        </span>
        <a
          href={studioUrl(lang, "pricing")}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-2xl bg-brand px-5 font-bold text-white transition-transform hover:-translate-y-0.5"
        >
          {en ? "View plan details" : "Lihat detail paket"} <span aria-hidden>→</span>
        </a>
      </div>
    </div>
  );
}

export function Pricing({ lang }: { lang: Lang }) {
  return (
    <>
      <PrelaunchOffer lang={lang} />
      <LaunchPlans lang={lang} />
    </>
  );
}

function PrelaunchOffer({ lang = "id" }: { lang?: Lang }) {
  const w = words[lang];
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <article className="flex flex-col rounded-[28px] border-2 border-coral bg-coral-soft p-7 sm:p-8">
        <h3 className="text-xl font-extrabold">{w.title}</h3>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-5xl font-extrabold tracking-tight">{w.price}</span>
          <span className="text-2xl font-extrabold text-[oklch(0.48_0.17_28)]">{w.all}</span>
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label={w.sampleLabel}>
          {sample[lang].map((id) => (
            <li key={id}>
              <AppIcon app={id} size={40} />
            </li>
          ))}
          <li className="pl-1 text-sm font-semibold">{w.more}</li>
        </ul>
        <ul className="mt-6 grid gap-2 text-[15px] font-medium sm:grid-cols-2">
          {w.included.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden className="font-bold text-[oklch(0.48_0.17_28)]">
                ✓
              </span>
              {t}
            </li>
          ))}
        </ul>
        <a
          href={studioUrl(lang, "start")}
          className="mt-8 flex min-h-13 items-center justify-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5 lg:mt-auto"
        >
          {w.cta}
        </a>
      </article>

      <div className="flex flex-col gap-4">
        {w.notes.map((f) => (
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
