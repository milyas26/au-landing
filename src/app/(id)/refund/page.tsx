import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Kebijakan Refund · AU Studio by Hubbit",
  description: "Kapan pembayaran paket AU Studio bisa dikembalikan, dan cara mengajukannya.",
  alternates: pageAlternates("refund", "id"),
  openGraph: { url: "/refund", images: [OG_IMAGE] },
};

export default function RefundPage() {
  return (
    <LegalPage
      page="refund"
      title="Kebijakan Refund"
      updated="14 Desember 2026"
      intro={
        <p>
          Paket berbayar AU Studio dibayar sekali dan tidak diperpanjang otomatis, jadi tidak ada tagihan yang muncul tanpa kamu sadari. Halaman
          ini menjelaskan kapan pembayaran bisa dikembalikan.
        </p>
      }
    >
      <h2>1. Coba dulu sebelum membeli</h2>
      <p>
        Selama masa prelaunch, semua aplikasi dan fitur gratis untuk semua akun, jadi tidak ada yang perlu dibeli. Setelah prelaunch, paket
        Gratis berlaku selamanya, dan setiap akun baru mendapat masa coba Pro 7 hari tanpa kartu. Gunakan masa itu untuk memastikan AU
        Studio cocok sebelum membeli paket.
      </p>

      <h2>2. Pembayaran yang dikembalikan</h2>
      <p>Kami mengembalikan dana penuh kalau:</p>
      <ul>
        <li>kamu tertagih dua kali untuk pembelian yang sama;</li>
        <li>pembayaranmu berhasil, tapi paket tidak aktif di akunmu dan kami tidak bisa mengaktifkannya;</li>
        <li>kamu tertagih karena kesalahan sistem kami.</li>
      </ul>
      <p>
        Kalau pembayaran gagal atau dibatalkan di halaman pembayaran tapi saldomu sudah terpotong, dana biasanya kembali otomatis dari penyedia
        pembayaran. Kalau belum kembali, hubungi kami.
      </p>

      <h2>3. Yang tidak dikembalikan</h2>
      <ul>
        <li>Paket yang sudah aktif dan bisa dipakai, termasuk sisa hari yang tidak terpakai.</li>
        <li>Pembelian yang dibatalkan karena berubah pikiran setelah paket aktif.</li>
        <li>Akun yang ditangguhkan karena melanggar Syarat & Ketentuan.</li>
      </ul>

      <h2>4. Cara mengajukan</h2>
      <ol>
        <li>
          Kirim email ke <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a> dari alamat email akun AU Studio-mu, paling lambat 7 hari setelah pembayaran.
        </li>
        <li>Sertakan nama paket, tanggal pembayaran, nomor pesanan atau bukti bayar dari halaman pembayaran, dan alasan pengajuan.</li>
        <li>Kami memeriksa dan membalas dalam 3 hari kerja.</li>
        <li>
          Kalau disetujui, dana dikembalikan lewat metode pembayaran semula bila memungkinkan, atau ke rekening atas namamu, paling lambat 14
          hari kerja. Paket yang dibayar dengan dana tersebut dinonaktifkan.
        </li>
      </ol>
    </LegalPage>
  );
}
