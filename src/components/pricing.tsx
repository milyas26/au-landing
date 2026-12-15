import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { START_URL } from "@/components/site-footer";
import { APP_COUNT } from "@/lib/app-catalog";

/*
 * Prelaunch (decided 2026-12-14, PRELAUNCH in app/src/features/account/plans.ts and api/src/contracts/plans.ts):
 * every account gets every app and feature, with no workspace limit, until launch. No prices are shown;
 * when paid plans start, this section goes back to listing them.
 */

const sample: AppIconId[] = ["whatsapp", "messages", "instagram", "x", "tiktok", "line", "telegram", "facebook", "ride", "dating", "music", "bca"];

const included = [
  `Semua ${APP_COUNT} simulasi aplikasi, dari WhatsApp sampai myBCA`,
  "Workspace tanpa batas",
  "Mode Preview dan putar otomatis",
  "Unduh PNG dalam berbagai ukuran, atau satu bab sekaligus sebagai ZIP",
  "Ekspor dan impor JSON",
  "Tersimpan di akun Google, bisa dibuka di perangkat lain",
];

export function Pricing() {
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
