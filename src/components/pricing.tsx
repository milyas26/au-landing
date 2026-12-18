import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { APP_URL, CONTACT, START_URL } from "@/components/site-footer";
import { APP_COUNT } from "@/lib/app-catalog";
import type { Lang } from "@/lib/i18n";

/*
 * Plans after launch, in rupiah. Mirrors PLANS and FIRST_MONTH_DISCOUNT in
 * app/src/features/account/plans.ts: change both together. Shown during
 * prelaunch too, because the payment gateway's review asks for product prices.
 */
const PLAN_PRICES = [
  { id: "free", price: 0, first: null, days: 0 },
  { id: "plus", price: 24_900, first: 19_900, days: 30 },
  { id: "pro", price: 34_900, first: 24_900, days: 30 },
  { id: "annual", price: 299_000, first: null, days: 365 },
] as const;

/*
 * A small line drawing per plan, growing with it: one phone (Free), a phone and
 * a post (Plus), a fan of screens (Pro), a year on a calendar (Tahunan). Drawn
 * here so the tiers read as "more screens to write with", not as a logo wall.
 */
function PlanArt({ plan, dark }: { plan: (typeof PLAN_PRICES)[number]["id"]; dark?: boolean }) {
  const line = dark ? "#ffffff" : "var(--brand)";
  const fill = dark ? "rgb(255 255 255 / 0.35)" : "color-mix(in oklch, var(--brand) 35%, transparent)";
  const paper = dark ? "rgb(255 255 255 / 0.14)" : "var(--surface)";
  const accent = dark ? "oklch(0.78 0.13 35)" : "var(--coral)";
  const stroke = { stroke: line, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

  const phone = (x: number, y: number, rotate = 0, bubbles = true) => (
    <g transform={`rotate(${rotate} ${x + 14} ${y + 24})`}>
      <rect x={x} y={y} width="28" height="48" rx="6" fill={paper} {...stroke} />
      {bubbles && (
        <>
          <rect x={x + 5} y={y + 10} width="14" height="6" rx="3" fill={fill} />
          <rect x={x + 9} y={y + 20} width="14" height="6" rx="3" fill={accent} />
          <rect x={x + 5} y={y + 30} width="11" height="6" rx="3" fill={fill} />
        </>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 96 64" width="96" height="64" aria-hidden className="overflow-visible">
      {plan === "free" && phone(2, 8)}
      {plan === "plus" && (
        <>
          {phone(2, 8)}
          <g transform="rotate(8 46 34)">
            <rect x="30" y="16" width="32" height="34" rx="5" fill={paper} {...stroke} />
            <path d="M34 44l8-9 6 6 4-4 6 7" fill="none" {...stroke} />
            <circle cx="53" cy="25" r="3" fill={accent} />
          </g>
        </>
      )}
      {plan === "pro" && (
        <>
          {phone(4, 10, -14, false)}
          {phone(36, 10, 14, false)}
          {phone(20, 6)}
        </>
      )}
      {plan === "annual" && (
        <>
          <rect x="2" y="10" width="52" height="46" rx="7" fill={paper} {...stroke} />
          <path d="M2 22h52" {...stroke} />
          <path d="M14 5v10M42 5v10" {...stroke} />
          <text x="28" y="47" textAnchor="middle" fontSize="17" fontWeight="800" fill={accent}>
            365
          </text>
        </>
      )}
    </svg>
  );
}

/* Dividers between the light columns: one column on phones, two on tablets, four on desktop. */
const LINES = ["", "border-t sm:border-t-0 sm:border-l", "border-t lg:border-t-0 lg:border-l", "border-t sm:border-l"];

/* Full plan comparison, in the app. */
const PRICING_URL = `${APP_URL}/harga`;

const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

/*
 * Prelaunch (decided 2026-12-14, PRELAUNCH in app/src/features/account/plans.ts and api/src/contracts/plans.ts):
 * every account gets every app and feature, with no workspace limit, until launch. The free card leads;
 * the plans and prices after launch follow it.
 */

const sample: AppIconId[] = ["whatsapp", "messages", "instagram", "x", "tiktok", "line", "telegram", "facebook", "ride", "dating", "music", "bca"];

/* The icons above count as apps too: the rest is what's left of the catalog. */
const more = APP_COUNT - sample.length;

const words = {
  id: {
    title: "Masa prelaunch",
    price: "Rp0",
    all: "semua fitur",
    sampleLabel: "Contoh aplikasi yang terbuka",
    more: `dan ${more} lainnya`,
    included: [
      `Semua ${APP_COUNT} simulasi aplikasi, dari WhatsApp sampai myBCA`,
      "Workspace tanpa batas",
      "Mode Preview dan putar otomatis",
      "Unduh PNG dalam berbagai ukuran, atau satu bab sekaligus sebagai ZIP",
      "Ekspor dan impor JSON",
      "Tersimpan di akun Google, bisa dibuka di perangkat lain",
    ],
    cta: "Mulai menulis, gratis",
    plansTitle: "Paket setelah peluncuran",
    plansLead: "Harga dalam Rupiah. Semua paket dibayar sekali untuk masa tertentu, tanpa perpanjang otomatis. Selama prelaunch, semuanya masih gratis.",
    plans: {
      free: { name: "Gratis", per: "selamanya", text: "WhatsApp, Telepon, Catatan, Kalender, Jam, dan aplikasi dasar iPhone lainnya. Maksimal 2 workspace." },
      plus: { name: "Plus", per: "/ 30 hari", text: "Semua isi Gratis, ditambah iMessage, FaceTime, Safari, Instagram, X, TikTok, layar kunci, dan notifikasi." },
      pro: { name: "Pro", per: "/ 30 hari", text: "Semua aplikasi, termasuk Telegram, Discord, myBCA, GoPay, dan aplikasi yang baru ditambahkan." },
      annual: { name: "Tahunan", per: "/ 365 hari", text: "Semua aplikasi Pro selama setahun penuh, dengan sekali bayar." },
    },
    first: (n: number) => `Pembelian pertama ${rupiah(n)}`,
    details: "Lihat detail paket",
    monthly: (n: number) => `Setara ${rupiah(n)} per bulan`,
    about: {
      title: "Tentang usaha kami",
      body: [
        "AU Studio dikelola oleh Hubbit, usaha perangkat lunak di Jakarta Selatan. AU Studio adalah aplikasi web untuk menulis cerita AU (alternate universe) dalam bentuk layar aplikasi ponsel simulasi: chat, unggahan media sosial, telepon, notifikasi, dan lainnya. Setiap layar bisa diunduh sebagai gambar PNG untuk diunggah ke X atau Instagram.",
        "Yang kami jual adalah akses digital: paket Plus, Pro, dan Tahunan yang membuka lebih banyak simulasi aplikasi di akun AU Studio. Tidak ada barang fisik yang dikirim.",
      ],
      contact: "Kontak",
    },
    notes: [
      {
        emoji: "🗓️",
        title: "Sampai kapan?",
        text: "Sampai peluncuran resmi. Tanggalnya belum ditentukan. Setelah itu berlaku paket dan harga di bawah.",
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
    ],
  },
  en: {
    title: "Prelaunch",
    price: "$0",
    all: "every feature",
    sampleLabel: "Some of the apps included",
    more: `and ${more} more`,
    included: [
      `All ${APP_COUNT} app simulations, from WhatsApp to myBCA`,
      "Unlimited workspaces",
      "Preview mode and autoplay",
      "PNG downloads in several sizes, or a whole chapter at once as a ZIP",
      "JSON export and import",
      "Saved to your Google account, open on any device",
    ],
    cta: "Start writing, free",
    plansTitle: "Plans after launch",
    plansLead: "Prices in Indonesian rupiah. Every plan is paid once for a set period and never renews automatically. During prelaunch everything is still free.",
    plans: {
      free: { name: "Free", per: "forever", text: "WhatsApp, Phone, Notes, Calendar, Clock and the other basic iPhone apps. Up to 2 workspaces." },
      plus: { name: "Plus", per: "/ 30 days", text: "Everything in Free, plus iMessage, FaceTime, Safari, Instagram, X, TikTok, lock screens and notifications." },
      pro: { name: "Pro", per: "/ 30 days", text: "Every app, including Telegram, Discord, myBCA, GoPay and newly added apps." },
      annual: { name: "Annual", per: "/ 365 days", text: "Every Pro app for a whole year, paid once." },
    },
    first: (n: number) => `First purchase ${rupiah(n)}`,
    details: "See plan details",
    monthly: (n: number) => `About ${rupiah(n)} a month`,
    about: {
      title: "About our business",
      body: [
        "AU Studio is run by Hubbit, a software business in South Jakarta. AU Studio is a web app for writing AU (alternate universe) stories as simulated phone app screens: chats, social media posts, calls, notifications and more. Every screen downloads as a PNG image to post on X or Instagram.",
        "What we sell is digital access: the Plus, Pro and Annual plans unlock more app simulations in an AU Studio account. Nothing physical is shipped.",
      ],
      contact: "Contact",
    },
    notes: [
      {
        emoji: "🗓️",
        title: "Until when?",
        text: "Until the official launch. The date hasn’t been set. After that, the plans and prices below apply.",
      },
      {
        emoji: "🔒",
        title: "Are my stories safe after prelaunch?",
        text: "Yes. Every workspace you write stays in your account and can still be opened, previewed and downloaded.",
      },
      {
        emoji: "🙋",
        title: "Do I need a card or a payment?",
        text: "No. You can even try it without an account; sign in with Google to write more and keep your stories in your account.",
      },
    ],
  },
};

export function Pricing({ lang = "id" }: { lang?: Lang }) {
  const w = words[lang];
  return (
    <>
    <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <article className="flex flex-col rounded-[28px] border-2 border-coral bg-coral-soft p-7 sm:p-8">
        <h3 className="text-xl font-extrabold">{w.title}</h3>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-5xl font-extrabold tracking-tight">{w.price}</span>
          <span className="text-2xl font-extrabold text-[oklch(0.48_0.17_28)]">{w.all}</span>
        </p>
        <ul className="mt-6 flex flex-wrap items-center gap-2" aria-label={w.sampleLabel}>
          {sample.map((id) => (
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
          href={START_URL}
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

    <div className="mt-20">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h3 className="text-3xl font-extrabold tracking-tight">{w.plansTitle}</h3>
        <p className="max-w-xl text-muted-foreground">{w.plansLead}</p>
      </div>

      {/* One price list, not four floating cards: the plans nest, so they read left to right as steps up. */}
      <ol className="mt-8 grid overflow-hidden rounded-[28px] border border-border bg-surface shadow-card sm:grid-cols-2 lg:grid-cols-4">
        {PLAN_PRICES.map((plan, i) => {
          const p = w.plans[plan.id];
          // The annual pass is the anchor (cheapest per month), so it is the one dark column.
          const anchor = plan.id === "annual";
          return (
            <li
              key={plan.id}
              className={
                anchor
                  ? "flex flex-col bg-foreground p-6 text-white sm:p-7"
                  : `flex flex-col border-border p-6 sm:p-7 ${LINES[i]}`
              }
            >
              <PlanArt plan={plan.id} dark={anchor} />
              <h4 className={`mt-4 text-sm font-bold tracking-wide uppercase ${anchor ? "text-white/70" : "text-muted-foreground"}`}>{p.name}</h4>
              <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-[30px] leading-none font-extrabold tracking-tight tabular-nums">{rupiah(plan.price)}</span>
                <span className={`text-sm ${anchor ? "text-white/60" : "text-muted-foreground"}`}>{p.per}</span>
              </p>
              <p className={`mt-3 text-sm font-semibold empty:hidden lg:min-h-5 lg:empty:block ${anchor ? "text-[oklch(0.78_0.13_35)]" : "text-[oklch(0.48_0.17_28)]"}`}>
                {plan.first ? w.first(plan.first) : anchor ? w.monthly(Math.round(plan.price / 12 / 100) * 100) : ""}
              </p>
              <p className={`mt-4 mb-6 border-t pt-4 text-sm leading-relaxed ${anchor ? "border-white/15 text-white/75" : "border-border text-muted-foreground"}`}>{p.text}</p>
              {/* The app's pricing page holds the full comparison: which apps each plan opens. */}
              <a
                href={PRICING_URL}
                className={`mt-auto flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-bold transition-colors ${
                  anchor ? "bg-white text-foreground hover:bg-white/90" : "border-2 border-border hover:border-brand hover:text-brand"
                }`}
              >
                {w.details}
              </a>
            </li>
          );
        })}
      </ol>

    </div>
    </>
  );
}

/* Who sells what: asked for by the payment gateway's review, and plain useful for buyers. */
export function AboutBusiness({ lang = "id" }: { lang?: Lang }) {
  const a = words[lang].about;
  return (
    <div className="rounded-[28px] border border-border bg-surface p-7 shadow-card sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight">{a.title}</h2>
      {a.body.map((text) => (
        <p key={text.slice(0, 24)} className="mt-4 leading-relaxed text-muted-foreground">
          {text}
        </p>
      ))}
      <p className="mt-5 text-sm">
        <b>{a.contact}:</b>{" "}
        <a href={`mailto:${CONTACT.email}`} className="underline underline-offset-2 hover:text-brand">
          {CONTACT.email}
        </a>{" "}
        ·{" "}
        <a href={CONTACT.whatsapp} rel="noopener" className="underline underline-offset-2 hover:text-brand">
          WhatsApp {CONTACT.phoneLabel}
        </a>{" "}
        · {CONTACT.address}
      </p>
    </div>
  );
}
