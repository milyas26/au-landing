import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Kebijakan Privasi · AU Studio by Hubbit",
  description: "Data apa yang disimpan AU Studio, untuk apa, siapa yang memprosesnya, dan cara menghapusnya.",
  alternates: pageAlternates("privacy", "id"),
  openGraph: { url: "/privasi", images: [OG_IMAGE] },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      page="privacy"
      title="Kebijakan Privasi"
      updated="21 Desember 2026"
      intro={
        <p>
          Halaman ini menjelaskan data yang dikumpulkan AU Studio, untuk apa data itu dipakai, dan pilihan yang kamu punya. Pengendali data
          adalah Hubbit. Kebijakan ini disusun mengikuti UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
        </p>
      }
    >
      <h2>1. Data yang kami kumpulkan</h2>
      <h3>Saat kamu masuk dengan Google</h3>
      <ul>
        <li>Nama, alamat email, dan foto profil akun Google-mu.</li>
        <li>Foto profil lain kalau kamu menggantinya sendiri di halaman Akun.</li>
      </ul>
      <h3>Karyamu</h3>
      <ul>
        <li>Workspace, bab, scene, karakter, blok, dan catatan yang kamu tulis.</li>
        <li>Gambar yang kamu unggah ke workspace.</li>
      </ul>
      <h3>Paket dan pembayaran</h3>
      <ul>
        <li>Paket yang kamu beli, jumlah, waktu, status pembayaran, dan metode pembayaran yang kamu pilih di halaman pembayaran.</li>
        <li>Kode kreator yang kamu pakai atau bagikan, dan bonus yang dihasilkannya.</li>
        <li>Kami tidak menerima atau menyimpan nomor kartu, rekening, atau PIN.</li>
      </ul>
      <h3>Data teknis</h3>
      <ul>
        <li>Log server seperti alamat IP, waktu, dan alamat yang diminta, untuk keamanan dan mencari penyebab gangguan.</li>
        <li>
          Penyimpanan browser (IndexedDB dan local storage) untuk salinan kerja workspace, status masuk, dan preferensi tampilan. Data ini
          tersimpan di perangkatmu.
        </li>
        <li>
          Statistik kunjungan, seperti halaman yang dibuka, situs asal, negara, dan jenis perangkat, untuk tahu bagian mana yang dipakai dan
          perlu diperbaiki. Statistik ini dicatat dengan Umami di server kami sendiri, tanpa cookie, tidak terhubung ke akunmu, dan tidak
          dibagikan ke pihak lain.
        </li>
      </ul>
      <p>
        AU Studio tidak memakai iklan, pelacak iklan, atau alat analitik pihak ketiga, dan tidak menjual data pribadimu.
      </p>

      <h2>2. Untuk apa data dipakai</h2>
      <ul>
        <li>Membuat dan menjalankan akunmu.</li>
        <li>Menyimpan dan menyinkronkan workspace antar perangkat.</li>
        <li>Mengaktifkan paket, memproses pembayaran, dan menghitung bonus referral.</li>
        <li>Mengirim pengingat di dalam app, misalnya saat paketmu hampir berakhir.</li>
        <li>Menjaga keamanan layanan dan menangani laporan pelanggaran.</li>
      </ul>

      <h2>3. Pihak yang ikut memproses</h2>
      <ul>
        <li>Google (Firebase Authentication), untuk proses masuk dengan Google.</li>
        <li>Penyedia layanan pembayaran berizin, untuk memproses pembayaran.</li>
        <li>Penyedia server dan penyimpanan cloud yang kami sewa, untuk menyimpan akun, workspace, gambar, dan cadangannya.</li>
        <li>Cloudflare, untuk menyajikan situs hubbit.city dan app.hubbit.city.</li>
      </ul>
      <p>Data hanya dibagikan ke pihak lain kalau diwajibkan hukum.</p>

      <h2>4. Tanpa masuk</h2>
      <p>
        Kalau kamu belum masuk, workspace hanya tersimpan di browser yang kamu pakai dan tidak dikirim ke server kami. Menghapus data browser
        berarti menghapus workspace tersebut.
      </p>

      <h2>5. Berapa lama data disimpan</h2>
      <ul>
        <li>Selama akunmu aktif.</li>
        <li>
          Saat kamu menghapus akun dari halaman Akun, akunmu dinonaktifkan dan workspace-nya tidak bisa dibuka. Kamu bisa memulihkannya dengan
          masuk lagi memakai akun Google yang sama.
        </li>
        <li>
          Untuk penghapusan permanen, kirim permintaan ke <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a> dari alamat email akunmu.
        </li>
        <li>Catatan pembayaran dapat disimpan lebih lama bila diwajibkan aturan perpajakan atau akuntansi.</li>
      </ul>

      <h2>6. Hakmu</h2>
      <p>Kamu berhak:</p>
      <ul>
        <li>mengakses dan mendapat salinan datamu (workspace bisa diekspor sendiri sebagai file .hubbit untuk diimpor lagi di AU Studio; salinan dalam format yang bisa dibaca di luar AU Studio, seperti JSON, bisa diminta lewat email di bawah);</li>
        <li>memperbaiki data yang tidak akurat;</li>
        <li>meminta penghapusan data;</li>
        <li>menarik persetujuan dengan berhenti memakai dan menghapus akun.</li>
      </ul>
      <p>
        Ajukan permintaan ke <a href="mailto:hubbit.city@gmail.com">hubbit.city@gmail.com</a>. Kami membalas paling lambat 3 x 24 jam sesuai UU PDP.
      </p>

      <h2>7. Keamanan</h2>
      <p>
        Koneksi ke AU Studio memakai HTTPS, dan data di server dicadangkan secara berkala. Tidak ada sistem yang sepenuhnya
        aman. Kalau terjadi kebocoran yang berdampak padamu, kami memberi tahu sesuai ketentuan hukum.
      </p>

      <h2>8. Perubahan kebijakan</h2>
      <p>Kami dapat memperbarui kebijakan ini. Tanggal di atas halaman menunjukkan versi terbaru.</p>
    </LegalPage>
  );
}
