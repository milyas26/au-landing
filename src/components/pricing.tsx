import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { APP_URL } from "@/components/site-footer";

/*
 * Prices and app tiers mirror app/src/features/account/plans.ts (PLANS, APP_TIERS).
 * Change them there first, then here.
 */

const freeApps: AppIconId[] = ["whatsapp", "phone", "notes", "lock", "notification", "calendar", "reminders", "clock", "camera", "weather", "maps", "voicememos", "settings"];

/* Each paid plan is a one-time pass, so they are drawn as tickets, not as a subscription table. */
const passes: {
  name: string;
  price: string;
  /** Normal price, when `price` is a first-purchase offer. */
  full?: string;
  days: string;
  note: string;
  apps: AppIconId[];
  more?: string;
  best?: string;
}[] = [
  {
    name: "Plus",
    price: "Rp19.900",
    full: "Rp24.900",
    days: "30 hari",
    note: "Tambah iMessage, FaceTime, Safari, Foto, Mail, dan media sosial utama.",
    apps: ["messages", "facetime", "safari", "photos", "mail", "instagram", "x", "tiktok", "threads"],
    best: "Diskon bulan pertama. Pembelian berikutnya Rp24.900.",
  },
  {
    name: "Pro",
    price: "Rp24.900",
    full: "Rp34.900",
    days: "30 hari",
    note: "Semua aplikasi, termasuk aplikasi yang ditambahkan nanti.",
    apps: ["telegram", "line", "kakaotalk", "discord", "facebook", "youtube", "ride", "dating"],
    more: "+8 lagi",
    best: "Diskon bulan pertama. Pembelian berikutnya Rp34.900.",
  },
  {
    name: "Tahunan",
    price: "Rp299.000",
    days: "365 hari",
    note: "Semua aplikasi selama setahun penuh.",
    apps: ["messages", "instagram", "x", "telegram", "line", "facebook"],
    more: "dan semua aplikasi lain",
    // 299.000 / 12 = 24.917; Pro for 12 months = 408.800 with the first-month discount, so 27% less.
    best: "Setara Rp24.900 per bulan, hemat lebih dari 25% dibanding Pro bulanan.",
  },
];

const facts: { emoji: string; title: string; text: string }[] = [
  { emoji: "🧾", title: "Sekali bayar", text: "Tidak ada langganan dan tidak diperpanjang otomatis. Habis masanya, beli lagi kalau perlu." },
  { emoji: "🎟️", title: "7 hari Pro untuk akun baru", text: "Langsung aktif saat pertama masuk, tanpa kartu. Pakai kode kreator teman, jadi 14 hari." },
  { emoji: "💳", title: "Bayar pakai yang ada", text: "QRIS, OVO, DANA, ShopeePay, virtual account BCA, BNI, BRI, Mandiri, atau di Alfamart dan Indomaret." },
  { emoji: "🔒", title: "Workspace tetap aman", text: "Saat paket berakhir, semua cerita tetap ada. Blok dari aplikasi berbayar terkunci dari edit, tapi tetap bisa di-preview dan diunduh." },
];

export function Pricing() {
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
      {/* Free: the offer itself, so it gets the most room. */}
      <article className="flex flex-col rounded-[28px] border-2 border-coral bg-coral-soft p-7 sm:p-8">
        <h3 className="text-xl font-extrabold">Gratis</h3>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="text-5xl font-extrabold tracking-tight">Rp0</span>
          <span className="text-2xl font-extrabold text-[oklch(0.48_0.17_28)]">selamanya</span>
        </p>
        <p className="mt-3 text-lg leading-relaxed">
          Bukan masa coba. WhatsApp, Telepon, Catatan, dan aplikasi dasar iPhone lain bisa kamu pakai tanpa bayar, kapan pun, untuk 2 workspace.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Aplikasi gratis">
          {freeApps.map((id) => (
            <li key={id}>
              <AppIcon app={id} size={40} />
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-col gap-2 text-[15px] font-medium">
          {["Preview cerita blok demi blok", "Unduh PNG dalam semua ukuran", "Ekspor dan impor JSON", "Tersimpan di akunmu, bisa dibuka di perangkat lain"].map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden className="font-bold text-[oklch(0.48_0.17_28)]">
                ✓
              </span>
              {t}
            </li>
          ))}
        </ul>
        <a
          href={APP_URL}
          className="mt-8 flex min-h-13 items-center justify-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5 lg:mt-auto"
        >
          Mulai menulis, gratis
        </a>
      </article>

      {/* Paid passes. */}
      <div className="flex flex-col gap-4">
        {passes.map((p) => (
          <article key={p.name} className="relative flex flex-col overflow-hidden rounded-[24px] border border-border bg-surface shadow-card sm:flex-row">
            <div className="flex-1 p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h3 className="text-lg font-extrabold">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.note}</p>
              </div>
              <ul className="mt-4 flex flex-wrap items-center gap-1.5" aria-label={`Aplikasi di paket ${p.name}`}>
                {p.apps.map((id) => (
                  <li key={id}>
                    <AppIcon app={id} size={30} />
                  </li>
                ))}
                {p.more && <li className="pl-1 text-xs font-semibold text-muted-foreground">{p.more}</li>}
              </ul>
              {p.best && <p className="mt-3 text-sm font-semibold text-brand">{p.best}</p>}
            </div>
            {/* Ticket stub: a perforated edge between the plan and its price. */}
            <div className="relative flex shrink-0 flex-row items-center justify-between gap-1 border-t-2 border-dashed border-border bg-brand-soft px-5 py-4 sm:w-44 sm:flex-col sm:items-start sm:justify-center sm:border-t-0 sm:border-l-2 sm:px-6">
              <span aria-hidden className="absolute -top-3 -left-3 size-6 rounded-full bg-background" />
              <span aria-hidden className="absolute -top-3 -right-3 size-6 rounded-full bg-background sm:top-auto sm:right-auto sm:-bottom-3 sm:-left-3" />
              <span className="flex flex-wrap items-baseline gap-x-2">
                {p.full && <s className="text-sm font-semibold text-muted-foreground">{p.full}</s>}
                <span className="text-2xl font-extrabold tracking-tight">{p.price}</span>
              </span>
              <span className="text-sm font-semibold text-muted-foreground">sekali bayar · {p.days}</span>
            </div>
          </article>
        ))}
        <a href={`${APP_URL}/harga`} className="flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:underline">
          Lihat rincian aplikasi tiap paket di studio
        </a>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
        {facts.map((f) => (
          <li key={f.title} className="flex gap-3 rounded-2xl bg-surface p-4">
            <span aria-hidden className="text-2xl">
              {f.emoji}
            </span>
            <span>
              <span className="block font-bold">{f.title}</span>
              <span className="block text-sm leading-relaxed text-muted-foreground">{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
