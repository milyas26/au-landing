import type { AppTutorial } from "./types";
import { additionalAppTutorials } from "./aplikasi-lanjutan";

/*
 * The app series: one page per app, like the YouTube playlist "Seri aplikasi" (plan and status in
 * youtube/seri-aplikasi.md, scripts in youtube/production/aplikasi/<app>/naskah.md). A section's id is
 * its block type, so the editor's help can link to /tutorial/aplikasi/<slug>#<block-type>.
 */
export const appGroupsOrder = ["Chat", "Media sosial", "Bawaan HP", "Sehari-hari"] as const;

const CHARACTER_NOTE = "Pengaturan karakter berlaku di semua blok aplikasi itu. Jangan lupa klik Simpan.";

export const appTutorials: AppTutorial[] = [
  {
    slug: "fake-chat-whatsapp",
    youtube: "L8WoOZ4MIIY",
    name: "WhatsApp",
    icons: ["whatsapp"],
    group: "Chat",
    blocks: ["whatsapp", "whatsapp-status"],
    summary: "Chat pribadi dan grup, foto, voice note, centang biru, pesan dihapus, status WA, video call, dan nama kontak dan latar chat.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat wa", "fake chat whatsapp", "fake chat wa iphone",
    // "fake chat grup wa iphone", "fake chat whatsapp status", "fake status wa", "fake chat whatsapp pc", "template fake chat wa").
    heading: "Cara bikin fake chat WhatsApp: chat pribadi, grup, dan status",
    description:
      "Cara bikin fake chat WA di AU Studio: chat pribadi dan grup, foto, voice note, centang biru, pesan dihapus, fake status WA, dan video call. Tampilan iPhone.",
    keywords: ["fake chat wa", "fake chat whatsapp", "cara bikin fake chat wa", "fake chat wa iphone", "fake chat grup wa", "fake status wa", "fake chat wa au"],
    intro:
      "Mau bikin fake chat WhatsApp (fake chat WA) buat AU-mu? Di AU Studio, kamu tinggal mengetik percakapannya dan chat-nya langsung tampil di layar iPhone. Centang biru, voice note, pesan dihapus, dan status WA juga bisa kamu atur. Kalau baru pertama kali, mulai dari chat pribadi dulu. Chat grup, telepon, dan fitur lainnya ada di bawahnya.",
    sections: [
      {
        id: "whatsapp",
        title: "Cara bikin fake chat WA pribadi",
        steps: [
          {
            title: "Tambah blok WhatsApp",
            text: (
              <>
                Buka scene yang memakai HP karaktermu, klik <b>Tambah blok</b>, ketik “whats”, lalu pilih <b>WhatsApp</b>. Di menu yang sama ada juga{" "}
                <b>Status WhatsApp</b> dan <b>Video call</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-1",
            alt: "Menu Tambah blok dengan pencarian whats: blok WhatsApp, Status WhatsApp, dan Video call",
          },
          {
            title: "Pilih lawan chat dan tulis pesannya",
            text: (
              <>
                Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b> dan pilih satu orang untuk chat pribadi. Klik <b>Tambah pesan</b>, pilih pengirimnya, tulis isinya, lalu atur tanggal dan jamnya. Hasilnya langsung kelihatan di HP preview sebelah kanan. Label “Hari ini” dan pemberitahuan enkripsi muncul sendiri.
              </>
            ),
            tip: "Blok WhatsApp berikutnya di scene itu otomatis melanjutkan chat yang sama, jadi satu percakapan panjang bisa dipecah jadi beberapa layar.",
            shot: "aplikasi/whatsapp/laptop-2",
            alt: "Blok WhatsApp berisi tiga pesan antara Kinan dan Bagas, tampil sebagai fake chat WA di iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Foto, video, voice note, stiker, dan jenis pesan lain",
        steps: [
          {
            title: "Foto dan album",
            text: (
              <>
                Ganti <b>Jenis pesan</b> jadi <b>Foto</b>, pilih gambarnya, lalu tulis keterangan kalau perlu. Tambahkan foto kedua sampai keempat supaya jadi
                album. Isi <b>Foto lainnya</b> untuk menampilkan “+3” di foto terakhir, seperti album WhatsApp asli.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-3",
            alt: "Pesan foto martabak dan album empat foto dengan tanda +3 di fake chat WhatsApp",
          },
          {
            title: "Video, voice note, dan stiker",
            text: (
              <>
                <b>Video</b> memakai gambar sebagai cuplikan, lalu isi durasinya. <b>Pesan suara</b> (voice note) cukup diisi durasinya. <b>Stiker</b>{" "}
                tinggal pilih gambarnya, dan tampil tanpa balon chat.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-4",
            alt: "Pesan video berdurasi, voice note 0:14, dan stiker di fake chat WhatsApp",
          },
          {
            title: "Lokasi dan dokumen",
            text: (
              <>
                <b>Lokasi</b>: tulis nama tempatnya, lalu centang <b>Live</b> untuk lokasi terkini yang sedang dibagikan. <b>Dokumen</b>: tulis nama
                filenya, misalnya “Menu martabak.pdf”. Ukuran file dan jumlah halaman diisi di <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-5",
            alt: "Lokasi terkini Kemuning Tower B dan dokumen PDF tiga halaman di fake chat WhatsApp",
          },
          {
            title: "Kontak, lagu, dan info sistem",
            text: (
              <>
                <b>Kontak</b>: pilih karakter yang kontaknya dibagikan, dan muncul tombol Kirim pesan. <b>Lagu</b>: tulis judul dan artis, lalu pilih
                sampulnya. <b>Info sistem</b> adalah tulisan kecil di tengah chat, misalnya “Bagas menyematkan pesan”.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-6",
            alt: "Kontak Joko Susilo, kartu lagu, dan info sistem di tengah fake chat WhatsApp",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Centang biru, balasan, reaksi, dan pesan diteruskan",
        steps: [
          {
            title: "Pengaturan tiap pesan di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Di bawah tiap pesan ada pengaturan tambahan:
                <br />
                <b>Status</b>: Mengirim (ikon jam), Terkirim (satu centang), Diterima (dua centang abu), atau Dibaca (centang biru).
                <br />
                <b>Membalas pesan</b>: pesan tampil dengan kutipan pesan yang dibalas.
                <br />
                <b>Reaksi</b>: klik ikon senyum dan pilih emoji.
                <br />
                <b>Diedit</b>, <b>Diteruskan</b>, dan <b>Sekali lihat</b> untuk foto atau video yang hanya bisa dibuka sekali.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-7",
            alt: "Tab Advanced blok WhatsApp: status centang, balasan, reaksi hati, label Diedit, pesan diteruskan, dan foto sekali lihat",
          },
        ],
      },
      {
        id: "whatsapp-status",
        title: "Fake status WA dan balasan status",
        steps: [
          {
            title: "Bikin status WhatsApp",
            text: (
              <>
                Tambah blok <b>Status WhatsApp</b>, lalu pilih pembuat status dan waktunya. Jenisnya bisa <b>Teks berwarna</b> atau <b>Foto</b>. Untuk
                teks, pilih warna latar dan font (Sans, Serif, sampai tulisan tangan), lalu geser teksnya langsung di HP. Isi <b>Dilihat oleh</b> dan{" "}
                <b>Jumlah dilihat</b> untuk daftar yang sudah melihat.
              </>
            ),
            tip: "Daftar Dilihat oleh hanya tampil di HP pembuat status, sama seperti di WhatsApp.",
            shot: "aplikasi/whatsapp/laptop-8",
            alt: "Editor Status WhatsApp dengan teks berwarna hijau dan font Serif, tampil sebagai fake status WA di iPhone",
          },
          {
            title: "Balas status di chat",
            text: (
              <>
                Tambah blok WhatsApp, tulis pesannya, lalu di <b>Advanced</b> pilih statusnya di <b>Membalas status</b>. Di chat, pesan tampil dengan
                cuplikan status yang dibalas.
              </>
            ),
            tip: "Membalas status hanya ada di chat pribadi, dan hanya kalau lawan chat sudah punya status di cerita.",
            shot: "aplikasi/whatsapp/laptop-9",
            alt: "Pesan balasan status di fake chat WhatsApp, dengan cuplikan status Bagas di atasnya",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake chat grup WA dan polling",
        steps: [
          {
            title: "Bikin grup dan polling",
            text: (
              <>
                Tambahkan dua orang atau lebih di <b>Peserta</b>, dan chat-nya otomatis jadi grup. Isi nama grupnya. Untuk polling, ganti jenis pesan jadi{" "}
                <b>Polling</b>, tulis pertanyaannya, tambah pilihan, lalu pilih siapa saja yang memilih tiap pilihan. Nyalakan{" "}
                <b>Boleh pilih lebih dari satu</b> kalau perlu. Chat grup juga bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-10",
            alt: "Fake chat grup WA Warga Tower B dengan polling Patungan galon minggu ini",
          },
          {
            title: "Hanya admin dan anggota yang keluar",
            text: (
              <>
                Di <b>Advanced</b> → <b>Keadaan chat</b>, pilih anggota di <b>Sudah keluar dari grup</b>, dan chat menampilkan bahwa dia keluar. Nyalakan{" "}
                <b>Hanya admin yang bisa mengirim pesan</b> untuk grup pengumuman.
              </>
            ),
            tip: "Pemberitahuan hanya admin tampil di HP anggota lain, bukan di HP orang pertama di daftar peserta (pembuat grup).",
            shot: "aplikasi/whatsapp/laptop-11",
            alt: "Pengaturan Keadaan chat grup: Pak Joko sudah keluar dan Hanya admin yang bisa mengirim pesan",
          },
        ],
      },
      {
        id: "video-call",
        title: "Telepon dan video call WhatsApp",
        steps: [
          {
            title: "Video call dan telepon WA",
            text: (
              <>
                Tambah blok <b>Video call</b> atau <b>Telepon</b>, pilih penelepon dan penerimanya, lalu ganti <b>Aplikasi</b> jadi WhatsApp. Atur status
                panggilannya, misalnya Selesai, dan isi durasinya. Dialog bisa ditambahkan sebagai teks di bawah layar. Setelah itu, riwayat
                panggilannya ikut muncul di chat WhatsApp.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-12",
            alt: "Blok Video call dengan aplikasi WhatsApp: layar panggilan video berakhir dari Mas Bagas 1208",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Pesan dihapus, sedang mengetik, online, dan pesan sementara",
        steps: [
          {
            title: "Pesan dihapus dan sedang mengetik",
            text: (
              <>
                Centang <b>Dibatalkan</b> di sebuah pesan, dan pesannya berubah jadi pesan yang dihapus. Pilih karakter di{" "}
                <b>Indikator mengetik di akhir</b> supaya titik-titik mengetik muncul di bawah chat. Di <b>Keterangan di bawah nama</b>, pilih online
                atau terakhir dilihat pada jam tertentu.
              </>
            ),
            tip: "Coba ini: hapus satu pesan, lalu buat lawan chat-nya langsung mengetik. Pembaca pasti penasaran apa isinya.",
            shot: "aplikasi/whatsapp/laptop-13",
            alt: "Fake chat WA dengan pesan dihapus, pesan sementara 24 jam, riwayat video call, titik mengetik, dan draf di kolom ketik",
          },
          {
            title: "Pesan sementara dan draf",
            text: (
              <>
                Di <b>Keadaan chat</b>, nyalakan <b>Pesan sementara</b> (24 jam, 7 hari, atau 90 hari), dan pemberitahuannya muncul di chat.{" "}
                <b>Draf belum terkirim</b> menampilkan teks yang sudah diketik tapi belum dikirim di kolom ketik HP pemilik.
              </>
            ),
          },
          {
            title: "Blokir",
            text: (
              <>
                Di <b>Blokir</b>, pilih siapa yang memblokir siapa, atau nyalakan <b>Tampilkan pertanyaan “Blokir?” di atas chat</b> kalau karaktermu
                masih ragu.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-14",
            alt: "Pertanyaan Blokir Mas Bagas 1208 muncul di atas fake chat WhatsApp",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Nama kontak, foto profil, info, dan latar chat WA",
        steps: [
          {
            title: "Nama kontak di HP pemilik",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih pemilik HP, lalu tab <b>Kontak</b>. Isi nama tiap karakter seperti tersimpan di HP itu, misalnya
                “Mas Bagas 1208”. Matikan <b>Tersimpan</b> supaya yang tampil nomor teleponnya.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-15",
            alt: "Tab Kontak di ponsel Kinan: Bagas disimpan sebagai Mas Bagas 1208",
          },
          {
            title: "Info profil WhatsApp",
            text: (
              <>
                Pilih karakternya, buka <b>Media sosial</b> → <b>Tambah akun</b> → WhatsApp, lalu isi <b>Bio</b>. Teks ini tampil sebagai info di profil
                kontaknya.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-16",
            alt: "Akun WhatsApp Bagas dengan bio Di kantor sampai malam",
          },
          {
            title: "Foto profil khusus WhatsApp",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → WhatsApp. Foto ini hanya dipakai di WhatsApp; aplikasi
                lain tetap memakai foto utama.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-17",
            alt: "Foto profil per aplikasi: foto khusus WhatsApp untuk Bagas",
          },
          {
            title: "Latar chat WhatsApp",
            text: (
              <>
                Pilih pemilik HP, buka tab <b>Ponsel</b>, lalu di <b>Latar chat per aplikasi</b> pasang gambar untuk WhatsApp.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/whatsapp/laptop-18",
            alt: "Latar chat per aplikasi di ponsel Kinan: gambar latar untuk WhatsApp",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake chat WhatsApp ini terhubung ke WhatsApp asli?",
        a: "Tidak. Ini cuma simulasi tampilan WhatsApp untuk cerita fiksi, jadi tidak ada pesan yang dikirim, dan tidak ada akun WhatsApp yang dipakai.",
      },
      {
        q: "Bisa bikin fake chat WA dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok WhatsApp-nya sama dengan versi laptop, termasuk semua pengaturan Advanced.",
      },
      {
        q: "Tampilannya WhatsApp iPhone atau Android?",
        a: "iPhone. HP preview di AU Studio memakai tampilan iPhone, jadi fake chat WA-nya mengikuti tampilan WhatsApp di iOS.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat WA jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
      {
        q: "Bisa bikin fake chat grup WA?",
        a: "Bisa. Tambahkan dua orang atau lebih di Peserta, lalu isi nama grupnya. Di grup, kamu juga bisa bikin polling, menandai anggota yang sudah keluar, atau mengatur supaya cuma admin yang bisa kirim pesan.",
      },
    ],
  },
  {
    slug: "fake-chat-imessage",
    youtube: "p9lLqhD7NEE",
    name: "iMessage",
    icons: ["messages"],
    group: "Chat",
    blocks: ["imessage"],
    summary: "Bubble biru, tapback, batal kirim, efek pesan, polling grup, dan bubble hijau SMS.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat imessage", "fake imessage", "fake imessage for au",
    // "fake chat iphone", "bikin fake chat iphone", "aplikasi fake chat iphone", "imessage group chat fake", "fake sms iphone").
    heading: "Cara bikin fake chat iMessage iPhone: semua fitur lengkap",
    description:
      "Cara bikin fake chat iMessage untuk AU: bubble biru iPhone, foto, voice note, tapback, batal kirim, efek Hantaman, polling grup, dan SMS bubble hijau.",
    keywords: ["fake chat imessage", "fake imessage", "fake imessage for au", "fake chat iphone", "bikin fake chat iphone", "fake chat imessage grup", "fake sms iphone"],
    intro:
      "Fake chat iMessage pas buat AU yang karakternya sama-sama pakai iPhone. Bubble biru, tulisan Dibaca, tapback, dan efek pesannya bisa kamu atur sendiri di AU Studio, dari laptop atau HP. Butuh chat dengan karakter yang tidak pakai iPhone? Bubble hijau SMS juga ada.",
    sections: [
      {
        id: "imessage",
        title: "Cara bikin fake chat iMessage pribadi",
        steps: [
          {
            title: "Tambah blok iMessage",
            text: (
              <>
                Buka scene yang memakai HP karaktermu, klik <b>Tambah blok</b>, ketik “imess”, lalu pilih <b>iMessage</b>.
              </>
            ),
            shot: "aplikasi/imessage/laptop-1",
            alt: "Menu Tambah blok dengan pencarian imess dan pilihan blok iMessage",
          },
          {
            title: "Pilih lawan chat dan tulis pesannya",
            text: (
              <>
                Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b> dan pilih satu orang untuk chat pribadi. Klik <b>Tambah pesan</b>, pilih
                pengirimnya, tulis isinya, lalu atur tanggal dan jamnya. Pesan pemilik HP tampil sebagai bubble biru di kanan.
              </>
            ),
            tip: "Pesan yang isinya satu sampai tiga emoji saja tampil besar tanpa bubble, seperti di iPhone.",
            shot: "aplikasi/imessage/laptop-2",
            alt: "Blok iMessage berisi tiga pesan, tampil sebagai fake chat iMessage dengan emoji besar di iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Foto, video, voice note, stiker, dan jenis pesan lain",
        steps: [
          {
            title: "Foto dan video",
            text: (
              <>
                Ganti <b>Jenis pesan</b> jadi <b>Foto</b>, pilih gambarnya, lalu tulis keterangan kalau perlu. <b>Video</b> juga memakai gambar sebagai
                cuplikan, lalu isi durasinya.
              </>
            ),
            shot: "aplikasi/imessage/laptop-3",
            alt: "Pesan foto lorong dan video hujan berdurasi di fake chat iMessage",
          },
          {
            title: "Pesan suara dan stiker",
            text: (
              <>
                <b>Pesan suara</b> (voice note) cukup diisi durasinya. <b>Stiker</b> tinggal pilih gambarnya.
              </>
            ),
            shot: "aplikasi/imessage/laptop-4",
            alt: "Pesan suara 0:11 dan stiker di fake chat iMessage",
          },
          {
            title: "Lokasi dan dokumen",
            text: (
              <>
                <b>Lokasi</b>: tulis nama tempatnya, lalu centang <b>Live</b> kalau lokasinya dibagikan langsung. <b>Dokumen</b>: tulis nama filenya.
                Ukuran dan jumlah halaman diisi di <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/imessage/laptop-5",
            alt: "Lokasi Mas Bagas 1208 dan dokumen PDF Jadwal pemadaman di fake chat iMessage",
          },
          {
            title: "Lagu dan info sistem",
            text: (
              <>
                <b>Lagu</b>: tulis judul dan artis, lalu pilih sampulnya. <b>Info sistem</b> adalah tulisan kecil di tengah chat.
              </>
            ),
            shot: "aplikasi/imessage/laptop-6",
            alt: "Kartu lagu Lampu Kota dan info sistem di fake chat iMessage",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Tulisan Dibaca, tapback, balasan, dan batal kirim",
        steps: [
          {
            title: "Pengaturan tiap pesan di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Di bawah tiap pesan ada pengaturan tambahan:
                <br />
                <b>Status</b>: <b>Dibaca</b> menampilkan jam dibacanya, <b>Terkirim</b> tulisan Terkirim, dan <b>Tidak terkirim</b> tanda seru merah.
                <br />
                <b>Membalas pesan</b>: pesan tampil sebagai balasan untuk pesan lain.
                <br />
                <b>Tapback</b>: klik ikon senyum dan pilih emoji, misalnya hati.
                <br />
                <b>Diedit</b> untuk pesan yang sudah diubah, dan <b>Dibatalkan</b> untuk pesan yang batal dikirim: yang terlihat tinggal keterangannya.
              </>
            ),
            tip: "Tulisan Terkirim atau Dibaca hanya muncul di pesan terakhir pemilik HP, sama seperti di iPhone.",
            shot: "aplikasi/imessage/laptop-7",
            alt: "Tab Advanced blok iMessage: balasan, tapback hati, Diedit, pesan dibatalkan, dan pesan Tidak Terkirim dengan tanda seru merah",
          },
        ],
      },
      {
        id: "efek-pesan",
        title: "Efek pesan: Hantaman, Keras, Lembut, dan Tinta Tidak Terlihat",
        steps: [
          {
            title: "Pasang efek pesan",
            text: (
              <>
                Di <b>Advanced</b>, pilih efek di bawah pesan: <b>Hantaman</b>, <b>Keras</b>, atau <b>Lembut</b>. Klik <b>Putar Ulang</b> di HP untuk
                melihat animasinya. <b>Tinta Tidak Terlihat</b> menutup pesannya sampai diketuk.
              </>
            ),
            tip: "Pesan SMS tidak punya efek pesan dan tidak bisa diedit.",
            shot: "aplikasi/imessage/laptop-8",
            alt: "Efek Hantaman dan Tinta Tidak Terlihat di fake chat iMessage, dengan tombol Putar Ulang",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Mengheningkan pemberitahuan, sedang mengetik, dan draf",
        steps: [
          {
            title: "Keadaan chat",
            text: (
              <>
                Di <b>Advanced</b>, bagian bawah blok:
                <br />
                <b>Mengheningkan pemberitahuan</b>: pilih lawan chat, dan chat menampilkan bahwa dia sedang membisukan pemberitahuan, dan ada
                tombol Tetap Beri Tahu.
                <br />
                <b>Indikator mengetik di akhir</b>: titik-titik mengetik muncul di bawah chat.
                <br />
                <b>Draf belum terkirim</b>: teks yang sudah diketik tapi belum dikirim tampil di kolom ketik.
              </>
            ),
            shot: "aplikasi/imessage/laptop-9",
            alt: "Fake chat iMessage dengan keterangan Mas Bagas 1208 membisukan pemberitahuan, titik mengetik, dan draf di kolom ketik",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake chat grup iMessage dan polling",
        steps: [
          {
            title: "Bikin grup dan polling",
            text: (
              <>
                Tambahkan dua orang atau lebih di <b>Peserta</b>, lalu isi nama grupnya. Untuk polling, ganti jenis pesan jadi <b>Polling</b>, tambah
                pilihan, lalu pilih siapa saja yang memilih. Chat grup juga bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            tip: "Polling iMessage tidak punya pertanyaan. Tulis pertanyaannya sebagai pesan biasa sebelum polling.",
            shot: "aplikasi/imessage/laptop-10",
            alt: "Fake chat grup iMessage Lantai 12 dengan polling Masih di unit dan Udah di lobi",
          },
        ],
      },
      {
        id: "sms",
        title: "Bubble hijau SMS",
        steps: [
          {
            title: "Nyalakan SMS",
            text: (
              <>
                Untuk karakter yang tidak memakai iPhone, nyalakan <b>SMS (hijau)</b> di bagian Peserta. Bubble pemilik HP berubah dari biru jadi hijau,
                dan kolom ketiknya bertuliskan Pesan Teks · SMS.
              </>
            ),
            shot: "aplikasi/imessage/laptop-11",
            alt: "Fake SMS iPhone: chat dengan Joko Susilo memakai bubble hijau",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Nama kontak, foto profil, dan latar chat iMessage",
        steps: [
          {
            title: "Nama kontak di HP pemilik",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih pemilik HP, lalu tab <b>Kontak</b>. Isi nama tiap karakter seperti tersimpan di HP itu. Nama ini tampil di
                iMessage, WhatsApp, Telepon, dan FaceTime.
              </>
            ),
            shot: "aplikasi/imessage/laptop-12",
            alt: "Tab Kontak di ponsel Kinan: Bagas disimpan sebagai Mas Bagas 1208",
          },
          {
            title: "Foto profil khusus iMessage",
            text: (
              <>
                Pilih karakternya, buka tab <b>Profil</b> → <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Messages.
              </>
            ),
            shot: "aplikasi/imessage/laptop-13",
            alt: "Foto profil per aplikasi: foto khusus Messages untuk Bagas",
          },
          {
            title: "Latar chat iMessage",
            text: (
              <>
                Pilih pemilik HP, buka tab <b>Ponsel</b>, lalu di <b>Latar chat per aplikasi</b> pasang gambar untuk iMessage.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/imessage/laptop-14",
            alt: "Latar chat per aplikasi di ponsel Kinan: gambar latar untuk iMessage",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake chat iMessage ini terhubung ke iMessage asli?",
        a: "Tidak. Ini cuma simulasi tampilan Pesan (Messages) di iPhone untuk cerita fiksi, jadi tidak ada pesan yang dikirim.",
      },
      {
        q: "Bisa bikin fake chat iMessage dari HP Android?",
        a: "Bisa. AU Studio berjalan di browser, jadi bisa dibuka dari HP Android, iPhone, atau laptop. Versi HP ada di go.hubbit.city, dan blok iMessage-nya sama.",
      },
      {
        q: "Bagaimana cara bikin bubble hijau seperti SMS?",
        a: "Nyalakan SMS (hijau) di bagian Peserta blok iMessage. Bubble pemilik HP berubah jadi hijau, seperti chat dengan HP yang tidak memakai iMessage.",
      },
      {
        q: "Bisa bikin fake chat grup iMessage?",
        a: "Bisa. Tambahkan dua orang atau lebih di Peserta dan isi nama grupnya. Grup iMessage juga bisa diberi polling.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat iMessage jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
    ],
  },
  {
    slug: "fake-chat-line",
    youtube: "Bh4eVRNyFoY",
    name: "LINE",
    icons: ["line"],
    group: "Chat",
    blocks: ["line", "video-call"],
    summary: "Tulisan Dibaca, stiker besar, pesan dibatalkan, video call, dan grup dengan Pengumuman.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat line", "aplikasi fake chat line", "fake line chat",
    // "fake line chat generator", "fake video call line", "fake line call", "fake line message").
    heading: "Cara bikin fake chat LINE: chat, grup, dan video call",
    description:
      "Cara bikin fake chat LINE untuk AU: tulisan Dibaca, stiker besar, pesan dibatalkan, Pengumuman grup, fake video call LINE, dan nama dan pesan status.",
    keywords: ["fake chat line", "aplikasi fake chat line", "fake line chat", "fake chat line au", "fake video call line", "fake line call", "fake chat grup line"],
    intro:
      "Banyak AU yang ceritanya jalan di LINE, dari grup kelas sampai chat dengan gebetan. Di sini kamu belajar bikin fake chat LINE: tulisan Dibaca, stiker besar, pesan yang dibatalkan, Pengumuman di grup, dan video call. Tulis pesannya di laptop atau HP, dan chat-nya langsung tampil di layar iPhone.",
    sections: [
      {
        id: "line",
        title: "Cara bikin fake chat LINE pribadi",
        steps: [
          {
            title: "Tambah blok LINE",
            text: (
              <>
                Buka scene yang memakai HP karaktermu, klik <b>Tambah blok</b>, ketik “line”, lalu pilih <b>LINE</b>.
              </>
            ),
            shot: "aplikasi/line/laptop-1",
            alt: "Menu Tambah blok dengan pencarian line dan pilihan blok LINE",
          },
          {
            title: "Pilih lawan chat dan tulis pesannya",
            text: (
              <>
                Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b> dan pilih satu orang untuk chat pribadi. Klik <b>Tambah pesan</b>, pilih
                pengirimnya, tulis isinya, lalu atur tanggal dan jamnya. Pesan pemilik HP tampil sebagai bubble hijau di kanan, seperti di LINE.
              </>
            ),
            shot: "aplikasi/line/laptop-2",
            alt: "Blok LINE berisi tiga pesan antara Kinan dan Rere, tampil sebagai fake chat LINE di iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Foto, video, voice note, stiker, dan jenis pesan lain",
        steps: [
          {
            title: "Foto dan video",
            text: (
              <>
                Ganti <b>Jenis pesan</b> jadi <b>Foto</b>, pilih gambarnya, lalu tulis keterangan kalau perlu. <b>Video</b> juga memakai gambar sebagai
                cuplikan, lalu isi durasinya.
              </>
            ),
            shot: "aplikasi/line/laptop-3",
            alt: "Pesan foto martabak dan video hujan di fake chat LINE",
          },
          {
            title: "Voice note dan stiker besar",
            text: (
              <>
                <b>Pesan suara</b> (voice note) cukup diisi durasinya. <b>Stiker</b> tinggal pilih gambarnya, dan tampil besar tanpa bubble, khas LINE.
              </>
            ),
            shot: "aplikasi/line/laptop-4",
            alt: "Voice note 0:09 dan stiker besar di fake chat LINE",
          },
          {
            title: "Lokasi dan dokumen",
            text: (
              <>
                <b>Lokasi</b>: tulis nama tempatnya, lalu centang <b>Live</b> kalau orangnya sedang di jalan. <b>Dokumen</b>: tulis nama filenya.
                Ukuran dan jumlah halaman diisi di <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/line/laptop-5",
            alt: "Lokasi Live Kafe Teras Kemuning dan dokumen PDF 12 halaman di fake chat LINE",
          },
          {
            title: "Lagu dan info sistem",
            text: (
              <>
                <b>Lagu</b>: tulis judul dan artis, lalu pilih sampulnya. <b>Info sistem</b> adalah tulisan kecil di tengah chat, misalnya “Rere mengganti
                latar chat”.
              </>
            ),
            shot: "aplikasi/line/laptop-6",
            alt: "Kartu lagu Lampu Kota dan info sistem di fake chat LINE",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Tulisan Dibaca, balasan, reaksi, dan pesan dibatalkan",
        steps: [
          {
            title: "Pengaturan tiap pesan di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Di bawah tiap pesan ada pengaturan tambahan:
                <br />
                <b>Status</b>: tulisan <b>Dibaca</b> di samping pesan pemilik HP hanya muncul kalau statusnya Dibaca. Pilih Terkirim supaya tulisannya
                hilang.
                <br />
                <b>Membalas pesan</b>: pesan tampil dengan kutipan pesan yang dibalas.
                <br />
                <b>Reaksi</b>: klik ikon senyum dan pilih emoji.
                <br />
                <b>Diedit</b> untuk pesan yang sudah diubah, dan <b>Dibatalkan</b> untuk pesan yang ditarik: chat menampilkan keterangan pesan dibatalkan.
              </>
            ),
            shot: "aplikasi/line/laptop-7",
            alt: "Tab Advanced blok LINE: pesan tanpa tulisan Dibaca, balasan, reaksi tertawa, Diedit, dan pesan dibatalkan",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake video call LINE dan riwayatnya di chat",
        steps: [
          {
            title: "Bikin video call LINE",
            text: (
              <>
                Tambah blok <b>Video call</b> (atau <b>Telepon</b> untuk panggilan suara), pilih penelepon dan penerimanya, lalu ganti <b>Aplikasi</b>{" "}
                jadi LINE. Atur statusnya, misalnya Selesai, dan isi durasinya. Dialog bisa ditambahkan sebagai teks di bawah layar.
              </>
            ),
            shot: "aplikasi/line/laptop-8",
            alt: "Layar video call LINE yang berakhir dengan Renata Wijaya, durasi 3:24",
          },
          {
            title: "Riwayat panggilan di chat",
            text: (
              <>
                Setelah blok video call, blok LINE berikutnya di chat yang sama otomatis menampilkan riwayatnya, misalnya “Panggilan video 3:24”.
              </>
            ),
            tip: "Riwayat panggilan muncul di chat pribadi, untuk panggilan yang selesai, tak terjawab, atau ditolak.",
            shot: "aplikasi/line/laptop-9",
            alt: "Riwayat Panggilan video 3:24 di tengah fake chat LINE",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake chat grup LINE dan Pengumuman",
        steps: [
          {
            title: "Grup, Pengumuman, dan jumlah pembaca",
            text: (
              <>
                Tambahkan dua orang atau lebih di <b>Peserta</b>, lalu isi nama grupnya. Di <b>Advanced</b>, centang <b>Pengumuman</b> di sebuah pesan,
                dan pesan itu menempel di bilah atas chat. Di grup, isi <b>Dibaca</b> untuk mengatur pesan sudah dibaca berapa orang. Chat grup juga
                bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            tip: "Kalau beberapa pesan dicentang Pengumuman, yang tampil pesan terakhir.",
            shot: "aplikasi/line/laptop-10",
            alt: "Fake chat grup LINE Anak Tower B dengan Pengumuman Jumat makan bareng di bilah atas",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Nama, pesan status, foto profil, dan latar chat LINE",
        steps: [
          {
            title: "Nama dan pesan status LINE",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih karakternya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → LINE. Isi <b>Nama tampilan</b> dan{" "}
                <b>Bio</b> sebagai pesan status.
              </>
            ),
            tip: "Nama di chat LINE mengikuti nama tampilan akun LINE ini, bukan nama kontak di HP.",
            shot: "aplikasi/line/laptop-11",
            alt: "Akun LINE Renata Wijaya dengan nama tampilan Rere dan pesan status jangan ganggu, lagi deadline",
          },
          {
            title: "Foto profil khusus LINE",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → LINE.
              </>
            ),
            shot: "aplikasi/line/laptop-12",
            alt: "Foto profil per aplikasi: foto khusus LINE untuk Rere",
          },
          {
            title: "Latar chat LINE",
            text: (
              <>
                Pilih pemilik HP, buka tab <b>Ponsel</b>, lalu di <b>Latar chat per aplikasi</b> pasang gambar untuk LINE.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/line/laptop-13",
            alt: "Latar chat per aplikasi di ponsel Kinan: gambar langit untuk LINE",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake chat LINE ini terhubung ke LINE asli?",
        a: "Tidak. Ini cuma simulasi tampilan LINE untuk cerita fiksi, jadi tidak ada pesan yang dikirim, dan tidak ada akun LINE yang dipakai.",
      },
      {
        q: "Bisa bikin fake video call LINE?",
        a: "Bisa. Tambah blok Video call, ganti aplikasinya jadi LINE, lalu atur penelepon, status, dan durasinya. Untuk panggilan suara, pakai blok Telepon.",
      },
      {
        q: "Kenapa nama di chat LINE beda dengan nama kontak?",
        a: "Seperti di LINE asli, nama di chat mengikuti nama tampilan akun LINE karakter itu. Atur di menu Karakter → Media sosial → akun LINE.",
      },
      {
        q: "Bisa bikin fake chat LINE dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok LINE-nya sama dengan versi laptop, termasuk semua pengaturan Advanced.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat LINE jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
    ],
  },
  {
    slug: "fake-chat-kakaotalk",
    youtube: "skBNFf6eNgo",
    name: "KakaoTalk",
    icons: ["kakaotalk"],
    group: "Chat",
    blocks: ["kakaotalk", "phone-call", "video-call"],
    summary: "Angka 1 kuning, stiker besar, indikator mengetik, telepon, video call, dan grup dengan Pengumuman.",
    // Google autocomplete Indonesia: fake chat kakaotalk, fake kakaotalk chat maker, generator, app, iOS.
    heading: "Cara bikin fake chat KakaoTalk: chat, grup, telepon, dan video call",
    description: "Cara bikin fake chat KakaoTalk untuk AU dengan angka 1 kuning, stiker, pesan suara, Pengumuman grup, telepon, video call, dan latar chat.",
    keywords: ["fake chat kakaotalk", "fake kakaotalk chat maker", "fake kakaotalk chat generator", "fake kakaotalk chat app", "kakaotalk fake chat ios", "fake video call kakaotalk"],
    intro: "Kalau AU-mu berlatar Korea, chat-nya hampir pasti di KakaoTalk. Di AU Studio, kamu bisa bikin fake chat KakaoTalk dengan angka 1 kuning untuk pesan yang belum dibaca, stiker besar, dan Pengumuman grup. Telepon dan video call KakaoTalk juga bisa, dari laptop atau HP.",
    sections: [
      {
        id: "kakaotalk",
        title: "Cara bikin fake chat KakaoTalk pribadi",
        steps: [
          {
            title: "Tambah blok KakaoTalk",
            text: (
              <>
                Buka scene yang memakai HP karaktermu, klik <b>Tambah blok</b>, ketik “kakaotalk”, lalu pilih <b>KakaoTalk</b>.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-1",
            alt: "Menu Tambah blok dengan pencarian kakaotalk dan pilihan blok KakaoTalk",
          },
          {
            title: "Pilih lawan chat dan tulis pesannya",
            text: (
              <>
                Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b> dan pilih satu orang untuk chat pribadi. Klik <b>Tambah pesan</b>, pilih
                pengirimnya, tulis isinya, lalu atur tanggal dan jamnya. Pesan pemilik HP tampil dalam balon kuning di kanan.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-2",
            alt: "Blok KakaoTalk berisi tiga pesan antara Kinan dan Rere, tampil sebagai fake chat KakaoTalk di iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Foto, video, voice note, stiker, dan jenis pesan lain",
        steps: [
          {
            title: "Foto dan video",
            text: (
              <>
                Ganti <b>Jenis pesan</b> jadi <b>Foto</b>, pilih gambarnya, lalu tulis keterangan kalau perlu. <b>Video</b> juga memakai gambar sebagai
                cuplikan, lalu isi durasinya.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-3",
            alt: "Pesan foto Myeongdong dan video di fake chat KakaoTalk",
          },
          {
            title: "Voice note dan stiker besar",
            text: (
              <>
                <b>Pesan suara</b> (voice note) cukup diisi durasinya. <b>Stiker</b> tinggal pilih gambarnya, dan tampil besar tanpa bubble, khas KakaoTalk.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-4",
            alt: "Voice note dan stiker besar di fake chat KakaoTalk",
          },
          {
            title: "Lokasi dan dokumen",
            text: (
              <>
                <b>Lokasi</b>: tulis nama tempatnya, lalu centang <b>Live</b> kalau orangnya sedang di jalan. <b>Dokumen</b>: tulis nama filenya.
                Ukuran file diisi di <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-5",
            alt: "Lokasi Live Myeongdong, Seoul dan dokumen PDF di fake chat KakaoTalk",
          },
          {
            title: "Lagu dan info sistem",
            text: (
              <>
                <b>Lagu</b>: tulis judul dan artis, lalu pilih sampulnya. <b>Info sistem</b> adalah tulisan kecil di tengah chat, misalnya “Rere mengganti
                foto profil”.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-6",
            alt: "Kartu lagu Salju Pertama dan info sistem di fake chat KakaoTalk",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Angka 1 kuning, balasan, reaksi, dan pesan dibatalkan",
        steps: [
          {
            title: "Angka 1 kuning dan pengaturan pesan di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Di pesan pemilik HP, pilih status <b>Terkirim</b> supaya angka 1 kuning muncul. Kalau pesannya sudah dibaca, pilih <b>Dibaca</b> dan angkanya hilang.<br />Centang <b>Diedit</b> untuk pesan yang sudah diubah. Untuk membalas pesan tertentu, pilih pesannya di <b>Membalas pesan</b>. Reaksi ditambahkan lewat ikon senyum.<br />Centang <b>Dibatalkan</b> untuk pesan yang ditarik. Ukuran file dokumen juga diisi di sini.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-7",
            alt: "Pengaturan Advanced dan fake chat KakaoTalk dengan angka kuning, balasan, reaksi, pesan diedit dan dibatalkan",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Telepon KakaoTalk",
        steps: [{ title: "Bikin panggilan suara KakaoTalk", text: (
              <>
                Tambah blok <b>Telepon</b>, pilih penelepon dan penerimanya, lalu ganti <b>Aplikasi</b> jadi KakaoTalk. Terakhir, atur status dan durasinya.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-9", alt: "Editor panggilan suara KakaoTalk dan layar telepon" }],
      },
      {
        id: "video-call",
        title: "Fake video call KakaoTalk",
        steps: [{ title: "Bikin video call KakaoTalk", text: (
              <>
                Tambah blok <b>Video call</b>, pilih penelepon dan penerimanya, lalu pilih KakaoTalk di <b>Aplikasi</b>. Status dan durasinya diatur di blok yang sama.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-8", alt: "Editor video call KakaoTalk dengan layar panggilan video" }],
      },
      {
        id: "grup",
        title: "Fake chat grup KakaoTalk dan Pengumuman",
        steps: [
          { title: "Grup dan Pengumuman", text: (
              <>
                Pilih dua orang atau lebih sebagai lawan chat, lalu beri nama grupnya. Mau ada pesan yang menempel di atas chat? Centang <b>Pengumuman</b> di pesan itu lewat <b>Advanced</b>. Di grup, angka kuning di pesan pemilik HP menunjukkan berapa anggota yang belum membaca. Nyalakan <b>Disematkan</b> supaya grupnya ada di atas daftar chat.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-10", alt: "Fake chat grup KakaoTalk Titipan Seoul dengan Pengumuman dan angka kuning" },
          { title: "Indikator mengetik", text: (
              <>
                Di <b>Advanced</b>, pilih siapa yang sedang mengetik di <b>Indikator mengetik</b>. Titik-titiknya muncul di bawah chat.
              </>
            ), tip: "Tanda mengetik hanya muncul kalau blok ini yang terakhir ditampilkan.", shot: "aplikasi/kakaotalk/laptop-11", alt: "Pengaturan indikator mengetik Rere di blok KakaoTalk" },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Nama, pesan status, foto profil, dan latar chat KakaoTalk",
        steps: [
          {
            title: "Nama dan pesan status KakaoTalk",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih karakternya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → KakaoTalk. Isi <b>Nama tampilan</b> dan{" "}
                <b>Bio</b> sebagai pesan status.
              </>
            ),
            tip: "Keduanya tampil di profil KakaoTalk karakter itu.",
            shot: "aplikasi/kakaotalk/laptop-12",
            alt: "Akun KakaoTalk Renata Wijaya dengan nama tampilan Rere dan pesan status lagi di Seoul",
          },
          {
            title: "Foto profil khusus KakaoTalk",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → KakaoTalk.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-13",
            alt: "Foto profil per aplikasi: foto khusus KakaoTalk untuk Rere",
          },
          {
            title: "Latar chat KakaoTalk",
            text: (
              <>
                Pilih pemilik HP, buka tab <b>Ponsel</b>, lalu di <b>Latar chat per aplikasi</b> pasang gambar untuk KakaoTalk.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/kakaotalk/laptop-14",
            alt: "Latar chat per aplikasi di ponsel Kinan: gambar latar Seoul untuk KakaoTalk",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake chat KakaoTalk ini terhubung ke KakaoTalk asli?",
        a: "Tidak. Ini cuma simulasi tampilan KakaoTalk untuk cerita fiksi, jadi tidak ada pesan yang dikirim, dan tidak ada akun KakaoTalk yang dipakai.",
      },
      {
        q: "Bisa bikin fake video call KakaoTalk?",
        a: "Bisa. Tambah blok Video call, ganti aplikasinya jadi KakaoTalk, lalu atur penelepon, status, dan durasinya. Untuk panggilan suara, pakai blok Telepon.",
      },
      {
        q: "Apa arti angka 1 kuning di fake chat KakaoTalk?",
        a: "Artinya lawan chat belum membaca pesan pemilik HP. Di grup, angkanya menunjukkan berapa anggota yang belum membaca. Kalau mau angkanya hilang, pilih status Dibaca.",
      },
      {
        q: "Bisa bikin fake chat KakaoTalk dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok KakaoTalk-nya sama dengan versi laptop, termasuk semua pengaturan Advanced.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat KakaoTalk jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
    ],
  },
  {
    slug: "fake-instagram",
    youtube: "JZdf614K1wM",
    name: "Instagram",
    icons: ["instagram"],
    group: "Media sosial",
    blocks: ["instagram-post", "social-comments", "direct-message", "instagram-note", "social-follow", "social-profile"],
    summary: "Post, carousel, reel, story dengan stiker, komentar, DM, Notes, notifikasi follow, dan profil.",
    // Keywords: Google Indonesia autocomplete (fake Instagram post, chat, comment, story maker, fake chat Instagram iOS).
    heading: "Cara bikin fake Instagram untuk AU: post, story, DM, dan profil",
    description: "Cara bikin fake Instagram untuk AU: fake chat DM, post feed, carousel, reel, story dengan polling, komentar, Notes, notifikasi follow, dan profil.",
    keywords: ["fake instagram", "fake instagram post", "fake chat instagram", "fake instagram chat maker", "fake instagram story maker", "fake instagram comment", "fake chat instagram ios", "fake instagram dm"],
    intro: "AU jarang cuma chat. Ada post yang di-like jam dua pagi, story yang sengaja dibuat supaya dilihat satu orang, atau DM yang tidak dibalas. Di AU Studio, kamu bisa bikin fake Instagram untuk semua itu: post, reel, story, komentar, DM, Notes, dan profil karaktermu. Pilih bagian yang kamu butuhkan di bawah.",
    sections: [
      {
        id: "instagram-post",
        title: "Cara bikin fake post Instagram, carousel, reel, dan story",
        steps: [
          {
            title: "Tambah blok Post Instagram",
            text: (
              <>
                Buka scene-nya, klik <b>Tambah blok</b>, cari “instagram”, lalu pilih <b>Post Instagram</b>. Pilih siapa yang mengunggah di <b>Akun</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-1",
            alt: "Menu Tambah blok dengan pencarian Instagram dan pilihan Post Instagram",
          },
          {
            title: "Post feed dan carousel",
            text: (
              <>
                Di <b>Jenis</b>, pilih <b>Post feed</b>. Pilih gambarnya, tulis <b>Caption</b>, lalu atur waktunya. Kalau gambarnya lebih dari satu, post-nya otomatis jadi carousel.
              </>
            ),
            shot: "aplikasi/instagram/laptop-2",
            alt: "Editor post feed Bagas dengan dua gambar dan caption, dan preview Instagram",
          },
          {
            title: "Ukuran foto dan detail post di Advanced",
            text: (
              <>
                Di <b>Advanced</b>, pilih ukuran fotonya: 1:1, 4:5, atau 3:2. Lokasi, jumlah suka, komentar, posting ulang, dan dibagikan juga diisi di sini. Kamu bisa menambahkan lagu, akun kolaborasi, dan orang yang ditandai, juga memilih siapa yang menyukai atau memposting ulang. Kalau perlu, nyalakan <b>Hanya teman dekat</b> atau <b>Sembunyikan jumlah suka</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-3",
            alt: "Pengaturan Advanced post Instagram: rasio, lokasi, statistik, lagu, dan kolaborasi",
          },
          {
            title: "Komentar di post",
            text: (
              <>
                Klik <b>Tambah komentar</b>, pilih penulisnya, lalu tulis isinya. Untuk membalas sebuah komentar, klik <b>Balas</b>. <b>Jumlah suka</b> bisa diisi di tiap komentar.
              </>
            ),
            shot: "aplikasi/instagram/laptop-4",
            alt: "Komentar Rere dan balasan Bagas pada post Instagram",
          },
          {
            title: "Reel",
            text: (
              <>
                Tambah blok <b>Post Instagram</b> lagi, lalu ganti <b>Jenis</b> jadi <b>Reel</b>. Pilih gambarnya dan isi caption. Di HP preview, reel-nya tampil satu layar penuh.
              </>
            ),
            shot: "aplikasi/instagram/laptop-5",
            alt: "Editor Reel Pak Joko dan layar reel Instagram",
          },
          {
            title: "Story Instagram",
            text: (
              <>
                Pilih <b>Story</b> di <b>Jenis</b>, lalu tambahkan gambarnya. Caption yang kamu tulis muncul sebagai teks di atas story.
              </>
            ),
            shot: "aplikasi/instagram/laptop-6",
            alt: "Editor Story Kinan dengan foto martabak dan teks",
          },
          {
            title: "Stiker dan pengaturan story",
            text: (
              <>
                Font, warna, latar, dan perataan teks diatur di <b>Advanced</b>. Di situ juga ada stiker: pilih karakter di <b>Sebut orang (stiker @)</b>, isi lagunya, atau bikin <b>Stiker polling</b> dan tentukan siapa memilih apa. Geser stikernya langsung di HP preview. Isi <b>Dilihat oleh</b> dan <b>Jumlah penonton</b> untuk daftar penontonnya. Mau lingkaran hijau? Nyalakan <b>Hanya teman dekat</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-7",
            alt: "Story Instagram dengan pengaturan Advanced dan stiker mention, musik, dan polling",
          },
          {
            title: "Jawab pertanyaan di story",
            text: (
              <>
                Di <b>Jawab pertanyaan</b>, isi judul stiker dan pertanyaan yang masuk, lalu tulis jawabannya di <b>Caption</b>. Nama penanyanya boleh diisi sebagai catatan buat kamu sendiri.
              </>
            ),
            shot: "aplikasi/instagram/laptop-8",
            alt: "Story Rere dengan kartu pertanyaan dan jawabannya",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake komentar Instagram yang muncul belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Ada komentar yang baru muncul di tengah cerita? Tambah blok <b>Komentar</b> di titik itu, pilih Instagram dan post-nya, lalu tulis komentar dan balasannya.
              </>
            ),
            shot: "aplikasi/instagram/laptop-9",
            alt: "Editor Komentar yang merujuk ke post Instagram Bagas",
          },
        ],
      },
      {
        id: "direct-message",
        title: "Cara bikin fake chat DM Instagram",
        steps: [
          {
            title: "Tulis DM dan pilih jenis pesan",
            text: (
              <>
                Tambah blok <b>Direct message</b>, pilih Instagram, lalu pilih lawan chatnya. Klik <b>Tambah pesan</b>, tentukan pengirim dan jamnya. Pesannya bisa berupa teks, foto, pesan suara, stiker, atau postingan yang dibagikan.
              </>
            ),
            shot: "aplikasi/instagram/laptop-10",
            alt: "Editor Direct message dengan teks dan berbagai jenis pesan Instagram",
          },
          {
            title: "Balas story dan detail chat di Advanced",
            text: (
              <>
                Di <b>Advanced</b>, pilih story yang dibalas di <b>Membalas story</b>. Untuk membalas satu pesan, pakai <b>Membalas pesan</b>, dan untuk reaksi, klik ikon senyum. Status <b>Dibaca</b> menampilkan tulisan Dilihat. <b>Diedit</b>, <b>Dibatalkan</b>, dan <b>Indikator mengetik</b> juga ada di sini.
              </>
            ),
            shot: "aplikasi/instagram/laptop-11",
            alt: "Advanced DM Instagram dengan balasan, reaksi, pesan diedit, dan indikator mengetik",
          },
          {
            title: "Fake chat grup Instagram",
            text: (
              <>
                Tambahkan dua orang atau lebih sebagai lawan chat, isi nama grupnya, lalu tulis pesannya. Grupnya bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-12",
            alt: "Editor grup DM Instagram Anak Tower B dengan tiga karakter",
          },
          {
            title: "Permintaan pesan",
            text: (
              <>
                Untuk DM dari orang yang belum dikenal, nyalakan <b>Permintaan pesan</b> dan pilih pengirimnya. Di HP penerima, chat itu masuk sebagai permintaan.
              </>
            ),
            shot: "aplikasi/instagram/laptop-13",
            alt: "Simulasi permintaan pesan Instagram dari Pak Joko",
          },
        ],
      },
      {
        id: "instagram-note",
        title: "Fake Instagram Notes",
        steps: [
          {
            title: "Notes dengan lagu dan teman dekat",
            text: (
              <>
                Tambah blok <b>Notes Instagram</b> dan pilih akun yang menulisnya. Isinya paling panjang 60 karakter. Kamu bisa menambah note dari akun lain, memasang lagu, atau menyalakan <b>Hanya teman dekat</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-14",
            alt: "Instagram Direct dengan Notes Kinan, Rere, dan Bagas",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi follow Instagram",
        steps: [
          {
            title: "Mulai mengikuti",
            text: (
              <>
                Tambah blok <b>Mulai mengikuti</b> dan pilih Instagram. Tentukan siapa yang mengikuti dan siapa yang diikuti, lalu atur waktunya.
              </>
            ),
            shot: "aplikasi/instagram/laptop-15",
            alt: "Editor notifikasi follow Instagram dari Bagas kepada Kinan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake profil Instagram",
        steps: [
          {
            title: "Buka profil dan isi grid",
            text: (
              <>
                Tambah blok <b>Buka profil</b>, lalu pilih Instagram dan karakter yang profilnya dibuka. Grid-nya masih kosong? Klik <b>Isi otomatis</b> untuk mengisinya dengan foto-foto lama.
              </>
            ),
            shot: "aplikasi/instagram/laptop-16",
            alt: "Preview profil Instagram Bagas dengan grid foto",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Akun, foto profil, dan deretan story Instagram",
        steps: [
          {
            title: "Nama akun, bio, pengikut, dan centang biru",
            text: (
              <>
                Di menu <b>Karakter</b>, pilih karakternya, lalu buka <b>Media sosial</b> → <b>Tambah akun</b> → Instagram. Isi handle, nama tampilan, bio, serta jumlah pengikut dan yang diikuti. <b>Terverifikasi</b> memunculkan centang biru, dan <b>Privat</b> membuat akunnya terkunci.
              </>
            ),
            shot: "aplikasi/instagram/laptop-17",
            alt: "Pengaturan akun Instagram Bagas dengan bio dan centang biru",
          },
          {
            title: "Foto profil khusus Instagram",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Instagram, lalu pilih gambarnya.
              </>
            ),
            shot: "aplikasi/instagram/laptop-18",
            alt: "Foto profil khusus Instagram untuk Bagas",
          },
          {
            title: "Isi deretan story di beranda",
            text: (
              <>
                Pilih karakter pemilik HP, lalu buka akun Instagram-nya di <b>Media sosial</b>. Lewat <b>Isi deretan story</b>, karakter lain tampil di deretan story sebagai story yang sudah dilihat. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-19",
            alt: "Pengaturan Isi deretan story pada akun Instagram Kinan",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake Instagram di AU Studio terhubung ke Instagram asli?",
        a: "Tidak. Semua post, story, DM, dan akunnya cuma simulasi untuk cerita fiksi, jadi tidak ada yang dikirim ke Instagram asli.",
      },
      {
        q: "Bagaimana cara bikin fake chat Instagram atau fake DM?",
        a: "Tambah blok Direct message, pilih Instagram dan lawan chatnya, lalu tulis pesannya. Chat grup, balasan story, reaksi, dan tanda sedang mengetik juga bisa.",
      },
      {
        q: "Bisa membuat fake Instagram Story dengan polling?",
        a: "Bisa. Pilih Story di blok Post Instagram, lalu buka Advanced. Polling, mention, lagu, dan daftar penonton ada di situ.",
      },
      {
        q: "Bisa bikin fake Instagram dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok dan pengaturan Instagram-nya sama dengan versi laptop.",
      },
      {
        q: "Bagaimana cara mengunduh fake Instagram jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
    ],
  },
  {
    slug: "fake-tweet-x",
    youtube: "IUvOJ_A6MGM",
    name: "X",
    icons: ["x"],
    group: "Media sosial",
    blocks: ["tweet", "social-comments", "x-trending", "social-follow", "direct-message", "social-profile"],
    summary: "Post dengan foto dan statistik, utas, kutipan, polling, trending, DM, dan profil dengan centang.",
    // Google autocomplete Indonesia: fake tweet iPhone, generator, web, fake Twitter untuk AU, post, chat.
    heading: "Cara bikin fake tweet X (Twitter) untuk AU: post, thread, dan DM",
    description: "Cara bikin fake tweet X atau Twitter untuk AU: post dengan foto, thread, kutipan, polling, trending, fake chat DM, dan profil dengan centang biru.",
    keywords: ["fake tweet", "fake tweet generator", "fake tweet iphone", "fake tweet web", "fake twitter untuk au", "fake twitter post", "fake twitter generator", "fake twitter chat", "fake tweet ios"],
    intro: "Fake tweet sering jadi pembuka AU: satu cuitan, balasan yang makin ramai, lalu semua orang ikut komentar. Di AU Studio, kamu bisa bikin fake Twitter post dengan foto, thread, quote, polling, dan trending. Fake chat DM dan profil X karaktermu juga bisa. Tulis di editor, dan hasilnya langsung tampil di layar iPhone.",
    sections: [
      {
        id: "tweet",
        title: "Cara bikin fake tweet X (Twitter)",
        steps: [
          {
            title: "Tambah blok Tweet",
            text: (
              <>
                Buka scene yang memakai HP karaktermu, klik <b>Tambah blok</b>, cari “tweet”, lalu pilih <b>Tweet</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-1",
            alt: "Menu Tambah blok dengan pencarian Tweet dan pilihan blok X",
          },
          {
            title: "Tulis post dengan foto",
            text: (
              <>
                Pilih siapa yang menulis di <b>Akun</b>, tulis cuitan dan tagarnya di <b>Isi</b>, lalu atur waktunya. Untuk foto, klik kotak <b>Media</b> dan pilih gambarnya. Satu post bisa memuat sampai empat foto.
              </>
            ),
            shot: "aplikasi/x/laptop-2",
            alt: "Editor Tweet Bagas dengan dua foto tanaman dan tampilan post X",
          },
          {
            title: "Atur statistik di Advanced",
            text: (
              <>
                Di <b>Advanced</b>, isi jumlah <b>Balasan</b>, <b>Repost</b>, <b>Kutipan</b>, <b>Suka</b>, <b>Dilihat</b>, dan <b>Markah</b>. Kalau ada karakter yang me-repost, pilih namanya di <b>Di-repost oleh</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-3",
            alt: "Advanced Tweet dengan statistik dan preview postingan X",
          },
          {
            title: "Izin membalas, catatan komunitas, dan sematkan post",
            text: (
              <>
                Di <b>Yang bisa membalas</b>, pilih semua orang, akun yang diikuti penulis, akun terverifikasi, atau akun yang disebut. Karakter yang kamu pilih di <b>Disukai oleh</b> muncul di notifikasi penulisnya. Mau ada koreksi dari pembaca lain? Isi <b>Catatan komunitas</b>. Supaya post-nya ada di paling atas profil, nyalakan <b>Disematkan di profil</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-4",
            alt: "Pengaturan Advanced X untuk catatan komunitas, izin membalas, dan post disematkan",
          },
          {
            title: "Tambah balasan dan balas komentar",
            text: (
              <>
                Di bagian <b>Balasan</b>, klik <b>Tambah balasan</b>, pilih penulisnya, lalu tulis isinya. Tanggal, jam, statistik, dan fotonya bisa diatur di tiap balasan. Klik <b>Balas</b> untuk membalas balasan tertentu. Di HP preview, ketuk <b>Relevan</b> untuk mengurutkannya.
              </>
            ),
            shot: "aplikasi/x/laptop-5",
            alt: "Balasan Kinan dan balasan Bagas pada detail fake tweet",
          },
          {
            title: "Post panjang lebih dari 280 karakter",
            text: (
              <>
                Tulis saja langsung di blok Tweet. Kalau lewat dari 280 karakter, di beranda teksnya terpotong dan ada tombol <b>Tampilkan lebih banyak</b> untuk membaca sisanya.
              </>
            ),
            shot: "aplikasi/x/laptop-6",
            alt: "Fake tweet X berisi cerita panjang di editor dan beranda",
          },
          {
            title: "Media video",
            text: (
              <>
                Pilih satu gambar di <b>Media</b>, lalu isi <b>Durasi video (detik)</b>. Gambarnya tampil seperti video. Untuk foto biasa, biarkan durasinya nol.
              </>
            ),
            shot: "aplikasi/x/laptop-7",
            alt: "Editor Tweet dengan satu gambar tanaman dan durasi video",
          },
          {
            title: "Bikin thread atau utas Twitter",
            text: (
              <>
                Tambah blok <b>Tweet</b> lagi dari akun yang sama, lalu pilih post pertamanya di <b>Membalas postingan</b>. Dua post itu tampil sebagai utas. Kalau penulisnya orang lain, post-nya tampil sebagai balasan biasa.
              </>
            ),
            shot: "aplikasi/x/laptop-8",
            alt: "Editor utas dengan Tweet Bagas yang membalas postingan sebelumnya",
          },
          {
            title: "Kutip atau hapus tweet",
            text: (
              <>
                Untuk quote tweet, tulis post baru lalu pilih post yang dikutip di <b>Mengutip postingan</b> (ada di Advanced). Untuk tweet yang dihapus, nyalakan <b>Dihapus penulisnya</b> dan atur waktunya. Setelah jam itu, post-nya hilang dari cerita.
              </>
            ),
            shot: "aplikasi/x/laptop-9",
            alt: "Editor quote tweet Rere dengan pengaturan kutipan dan penghapusan",
          },
          {
            title: "Bikin polling Twitter",
            text: (
              <>
                Tulis pertanyaannya di <b>Isi</b>, nyalakan <b>Polling</b> di Advanced, lalu isi dua sampai empat pilihan. Jumlah suara dan siapa memilih apa juga kamu yang tentukan. Satu karakter cuma bisa memilih satu jawaban. Waktu tutupnya diisi di <b>Berakhir pada</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-10",
            alt: "Polling fake tweet Kinan dengan pilihan Bagas, Rere, dan Pak Joko",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Balasan fake tweet yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Kalau balasannya baru datang belakangan, tambah blok <b>Komentar</b> di bagian cerita itu. Pilih X dan post yang dibalas, lalu tulis balasannya.
              </>
            ),
            shot: "aplikasi/x/laptop-11",
            alt: "Editor Komentar X yang merujuk ke tweet tanaman Bagas",
          },
        ],
      },
      {
        id: "x-trending",
        title: "Bikin fake trending X (Twitter)",
        steps: [
          {
            title: "Trending X",
            text: (
              <>
                Tambah blok <b>Trending X</b>, lalu isi lokasi, waktu, nama topik, dan kategorinya. Jumlah post dan tren terkait diisi di <b>Advanced</b>. Urutan peringkatnya bisa diubah dengan tombol panah. Di HP preview, ketuk salah satu topik untuk melihat hasil pencariannya.
              </>
            ),
            shot: "aplikasi/x/laptop-12",
            alt: "Editor Trending X dan daftar tren #TanamanKemuning di Indonesia",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi pengikut di X",
        steps: [
          {
            title: "Mulai mengikuti",
            text: (
              <>
                Tambah blok <b>Mulai mengikuti</b> dan pilih X. Tentukan siapa yang mengikuti dan siapa yang diikuti, lalu atur waktunya. Notifikasinya masuk ke HP karakter yang diikuti.
              </>
            ),
            shot: "aplikasi/x/laptop-13",
            alt: "Notifikasi Bagas mulai mengikuti Kinan di X",
          },
        ],
      },
      {
        id: "direct-message",
        title: "Cara bikin fake chat DM X (Twitter)",
        steps: [
          {
            title: "Tulis DM dan bagikan post",
            text: (
              <>
                Tambah blok <b>Direct message</b>, pilih pesertanya, lalu pilih X di <b>Aplikasi</b>. Klik <b>Tambah pesan</b>, pilih pengirimnya, dan tulis pesannya. Mau membagikan tweet yang sudah kamu buat? Ganti jenis pesannya jadi <b>Postingan</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-14",
            alt: "Editor DM X dengan pesan pribadi dan tweet yang dibagikan",
          },
          {
            title: "Foto, video, pesan suara, dan stiker",
            text: (
              <>
                Untuk <b>Foto</b>, pilih gambarnya dan isi keterangan kalau perlu. <b>Video</b> memakai gambar sebagai cuplikan, lalu isi durasinya. <b>Pesan suara</b> cukup diisi durasi, dan <b>Stiker</b> cukup dipilih gambarnya.
              </>
            ),
            shot: "aplikasi/x/laptop-15",
            alt: "DM X berisi foto tanaman, video, pesan suara, dan stiker",
          },
          {
            title: "Lokasi, lagu, dokumen, dan info sistem",
            text: (
              <>
                <b>Lokasi</b>: isi nama tempatnya. <b>Lagu</b>: tulis judul dan artisnya. <b>Dokumen</b>: isi nama filenya, sedangkan ukuran dan jumlah halamannya diisi di Advanced. <b>Info sistem</b> dipakai untuk keterangan seperti panggilan tak terjawab.
              </>
            ),
            shot: "aplikasi/x/laptop-16",
            alt: "DM X dengan lokasi, lagu, dokumen, dan info sistem",
          },
          {
            title: "Balasan, reaksi, status, dan indikator mengetik",
            text: (
              <>
                Di <b>Advanced</b>, kamu bisa memilih pesan yang dibalas, mengatur status pengiriman, dan memberi reaksi lewat ikon senyum. Centang <b>Diedit</b> untuk pesan yang diubah atau <b>Dibatalkan</b> untuk pesan yang ditarik. Siapa yang sedang mengetik dipilih di <b>Indikator mengetik</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-17",
            alt: "Advanced DM X berisi balasan, reaksi, pesan diedit dan indikator mengetik",
          },
          {
            title: "Permintaan pesan",
            text: (
              <>
                Nyalakan <b>Permintaan pesan</b> untuk DM dari orang asing. Penerimanya melihat permintaan dulu sebelum chat-nya diterima.
              </>
            ),
            shot: "aplikasi/x/laptop-18",
            alt: "Simulasi permintaan pesan DM X dari Pak Joko",
          },
          {
            title: "Grup DM X",
            text: (
              <>
                Tambahkan dua orang atau lebih sebagai lawan chat, lalu beri nama grupnya. Grupnya bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-19",
            alt: "Editor grup DM X Penjaga Tanaman dengan tiga peserta",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake profil X (Twitter)",
        steps: [
          {
            title: "Buka profil dan postingan lama",
            text: (
              <>
                Tambah blok <b>Buka profil</b>, lalu pilih X dan karakternya. Supaya profilnya tidak kosong, klik <b>Isi otomatis</b> untuk menambahkan post lama tanpa membuat blok baru. Kamu juga bisa mengunggah foto, memilih dari aset, atau memakai <b>Tulis banyak</b>: satu baris jadi satu post.
              </>
            ),
            shot: "aplikasi/x/laptop-20",
            alt: "Halaman profil X Bagas dan daftar postingan lama di editor",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Akun X, centang biru, dan foto profil",
        steps: [
          {
            title: "Akun, centang verifikasi, dan sampul",
            text: (
              <>
                Buka <b>Karakter</b> → <b>Media sosial</b> → akun X. Isi handle, nama tampilan, bio, dan jumlah pengikutnya. Kalau akunnya terverifikasi, nyalakan <b>Terverifikasi</b> dan pilih centang biru, emas, atau abu-abu. Untuk akun gembok, nyalakan <b>Privat</b>. Foto sampul, lokasi, tautan, dan bulan bergabung juga bisa diisi.
              </>
            ),
            shot: "aplikasi/x/laptop-21",
            alt: "Pengaturan akun X Bagas dengan centang biru, bio, pengikut dan sampul",
          },
          {
            title: "Foto profil khusus X",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → X, lalu pilih gambarnya. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-22",
            alt: "Pengaturan foto profil X khusus Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake tweet di AU Studio terhubung ke X asli?",
        a: "Tidak. Semua post, profil, dan DM-nya cuma simulasi untuk cerita fiksi, jadi tidak ada yang diposting ke X asli.",
      },
      {
        q: "Bagaimana cara membuat fake Twitter thread atau utas?",
        a: "Buat beberapa blok Tweet dari akun yang sama, lalu pilih post sebelumnya di Membalas postingan. Semuanya tampil sebagai satu utas.",
      },
      {
        q: "Bisa bikin fake tweet dengan foto dan polling?",
        a: "Bisa. Foto ditambahkan lewat Media. Untuk polling, nyalakan Polling di Advanced, lalu isi pilihan, jumlah suara, dan waktu tutupnya.",
      },
      {
        q: "Bisa membuat fake tweet dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok Tweet, Direct message, dan pengaturan profil X-nya sama dengan versi laptop.",
      },
      {
        q: "Bagaimana cara menyimpan fake tweet jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, lalu pilih ukurannya. Mau sekalian satu bab? Buka Preview, pilih Satu bab, dan semua gambarnya terunduh dalam satu file ZIP.",
      },
    ],
  },

  ...additionalAppTutorials,
];

export const readyApps = appTutorials;
