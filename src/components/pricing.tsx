import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { START_URL } from "@/components/site-footer";
import { APP_COUNT } from "@/lib/app-catalog";
import type { Lang } from "@/lib/i18n";

/*
 * Prelaunch (decided 2026-12-14, PRELAUNCH in app/src/features/account/plans.ts and api/src/contracts/plans.ts):
 * every account gets every app and feature, with no workspace limit, until launch. No prices are shown;
 * when paid plans start, this section goes back to listing them.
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
    notes: [
      {
        emoji: "🗓️",
        title: "Sampai kapan?",
        text: "Sampai peluncuran resmi. Tanggalnya belum ditentukan. Kalau nanti ada paket berbayar, informasinya akan diumumkan di halaman ini.",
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
    notes: [
      {
        emoji: "🗓️",
        title: "Until when?",
        text: "Until the official launch. The date hasn’t been set. If paid plans come later, they will be announced on this page.",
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
  );
}
