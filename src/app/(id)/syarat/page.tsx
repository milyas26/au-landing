import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan · AU Studio by Hubbit",
  description: "Aturan pemakaian AU Studio: akun, karya, paket, dan batas tanggung jawab.",
  alternates: pageAlternates("terms", "id"),
  openGraph: { url: "/syarat", images: [OG_IMAGE] },
};

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      title="Syarat & Ketentuan"
      updated="31 Desember 2026"
      intro={
        <p>
          Halaman ini mengatur pemakaian AU Studio di hubbit.city dan app.hubbit.city. AU Studio diselenggarakan oleh{" "}
          Hubbit. Dengan masuk atau memakai AU Studio, kamu menyetujui syarat di bawah.
        </p>
      }
    >
      <h2>1. Apa itu AU Studio</h2>
      <p>
        AU Studio adalah studio menulis untuk cerita AU (alternate universe) yang diceritakan lewat layar ponsel. Kamu menyusun karakter, bab,
        scene, dan blok, lalu simulator iPhone menampilkannya sebagai chat, unggahan media sosial, telepon, notifikasi, dan layar lain yang
        bisa diunduh sebagai gambar.
      </p>
      <p>
        Semua tampilan di simulator adalah simulasi untuk keperluan fiksi. AU Studio tidak berafiliasi dengan, disponsori, atau disetujui oleh
        Apple, Meta (WhatsApp, Instagram, Facebook, Messenger, Threads), X, TikTok, Google (YouTube), LINE, Kakao, Telegram, Discord,
        Snapchat, LinkedIn, Pinterest, Gojek, Grab, Shopee, Bumble, Tinder, Zoom, OpenAI, atau pemilik merek lain yang tampil. Nama dan
        logo tersebut milik pemiliknya masing-masing.
      </p>

      <h2>2. Akun</h2>
      <ul>
        <li>Kamu masuk dengan akun Google. Akun AU Studio dibuat otomatis saat pertama kali masuk.</li>
        <li>Workspace demo bisa dibuka tanpa akun. Isinya hanya bisa dilihat, tidak bisa diubah.</li>
        <li>
          Di versi laptop, kamu juga bisa menulis tanpa akun, dengan batas satu workspace berisi satu bab, satu scene, dan 5 blok. Workspace
          ini hanya tersimpan di browser yang kamu pakai sampai kamu memindahkannya ke akun.
        </li>
        <li>Untuk menulis lebih dari batas itu, atau membuat workspace di versi HP, kamu perlu masuk dengan akun.</li>
        <li>Kalau kamu berusia di bawah 18 tahun, gunakan AU Studio dengan sepengetahuan dan izin orang tua atau wali.</li>
        <li>Jaga akses ke akun Google-mu. Aktivitas dari akunmu dianggap aktivitasmu.</li>
      </ul>

      <h2>3. Karyamu</h2>
      <ul>
        <li>Cerita, karakter, teks, dan gambar yang kamu buat atau unggah tetap milikmu.</li>
        <li>
          Kamu memberi kami izin terbatas untuk menyimpan, memproses, dan menampilkan karyamu kepadamu, hanya sejauh yang diperlukan agar AU
          Studio berjalan (misalnya menyinkronkan workspace antar perangkat dan membuat gambar unduhan).
        </li>
        <li>Kami tidak memakai karyamu untuk promosi tanpa izinmu.</li>
        <li>Kamu bertanggung jawab memastikan kamu berhak memakai gambar dan materi yang kamu unggah.</li>
      </ul>

      <h2>4. Pemakaian yang tidak diperbolehkan</h2>
      <p>AU Studio dibuat untuk fiksi. Kamu tidak boleh memakainya untuk:</p>
      <ul>
        <li>
          membuat tangkapan layar palsu yang disajikan sebagai bukti nyata, misalnya untuk menipu, memeras, memfitnah, atau menyebarkan
          hoaks;
        </li>
        <li>menyamar sebagai orang atau lembaga nyata dengan tujuan menyesatkan;</li>
        <li>merundung, melecehkan, atau menyebarkan data pribadi orang lain;</li>
        <li>konten seksual yang melibatkan anak, atau konten lain yang melanggar hukum Indonesia;</li>
        <li>mengganggu, membebani, atau mencoba membobol layanan.</li>
      </ul>
      <p>
        Kalau karaktermu terinspirasi dari orang nyata, tulis dengan jelas bahwa ceritamu adalah fiksi saat membagikannya. Kami dapat menangguhkan
        akun yang melanggar bagian ini.
      </p>

      <h2>5. Paket dan pembayaran</h2>
      <ul>
        <li>
          <b>Masa prelaunch:</b> sampai peluncuran resmi, semua aplikasi dan fitur gratis untuk semua akun, maksimal 5 workspace per akun. Ketentuan
          paket di bawah berlaku setelah prelaunch berakhir.
        </li>
        <li>
          Paket Gratis berlaku selamanya dan tidak memerlukan pembayaran. Isinya mencakup WhatsApp, notifikasi, layar kunci, dan aplikasi dasar
          iPhone seperti Telepon, Foto, Catatan, dan Kalender, dengan batas jumlah workspace dan watermark kecil pada gambar yang diunduh.
        </li>
        <li>
          Paket Plus memuat maksimal 10 workspace. Paket Pro dan Tahunan tidak dibatasi untuk pemakaian wajar; untuk mencegah penyalahgunaan,
          satu akun dapat menyimpan paling banyak 200 workspace.
        </li>
        <li>Akun baru mendapat masa coba Pro selama 7 hari tanpa kartu.</li>
        <li>
          Paket berbayar dibayar sekali untuk masa tertentu dan <b>tidak diperpanjang otomatis</b>. Harga dan isi paket tertera di halaman
          Harga di dalam app saat kamu membeli. Harga promo berlaku untuk pembelian pertama tiap paket (Plus, Pro, dan Tahunan) di tiap akun. Pembelian berikutnya memakai harga normal.
        </li>
        <li>Pembayaran diproses oleh mitra pembayaran resmi. AU Studio tidak menyimpan data kartu atau rekeningmu.</li>
        <li>
          Setelah masa paket berakhir, workspace-mu tetap ada. Blok dari aplikasi yang tidak termasuk paketmu tetap tampil dan bisa diunduh,
          tapi tidak bisa diedit.
        </li>
        <li>Kode kreator dan bonus referral mengikuti aturan yang tertera di halaman Referral di dalam app.</li>
        <li>
          Pengembalian dana diatur di <Link href="/refund">Kebijakan Refund</Link>.
        </li>
      </ul>

      <h2>6. Ketersediaan layanan</h2>
      <p>
        Kami berusaha menjaga AU Studio tetap berjalan, tapi tidak menjamin layanan selalu tersedia tanpa gangguan. Fitur dapat berubah,
        ditambah, atau dihentikan. Simpan salinan karyamu secara berkala lewat fitur Export Workspace.
      </p>

      <h2>7. Batas tanggung jawab</h2>
      <p>
        AU Studio disediakan sebagaimana adanya. Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul
        dari pemakaian layanan, termasuk kehilangan data yang tersimpan hanya di browser. Kami juga tidak bertanggung jawab atas cara kamu atau
        orang lain memakai gambar yang dibuat dengan AU Studio.
      </p>

      <h2>8. Menghentikan pemakaian</h2>
      <p>
        Kamu bisa menghapus akun kapan saja dari halaman Akun. Kami dapat menangguhkan atau menutup akun yang melanggar syarat ini. Cara kami
        menangani data setelah akun dihapus dijelaskan di <Link href="/privasi">Kebijakan Privasi</Link>.
      </p>

      <h2>9. Perubahan syarat</h2>
      <p>
        Kami dapat memperbarui syarat ini. Tanggal di atas halaman menunjukkan versi terbaru. Kalau perubahannya penting, kami memberi tahu
        lewat app sebelum berlaku.
      </p>

      <h2>10. Hukum dan kontak</h2>
      <p>
        Syarat ini tunduk pada hukum Republik Indonesia. Pertanyaan tentang syarat ini bisa dikirim ke <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
