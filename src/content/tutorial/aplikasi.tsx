import type { AppTutorial } from "./types";

/*
 * The app series: one page per app, like the YouTube playlist "Seri aplikasi" (plan and status in
 * youtube/seri-aplikasi.md, scripts in youtube/production/aplikasi/<app>/naskah.md). A section's id is
 * its block type, so the editor's help can link to /tutorial/aplikasi/<slug>#<block-type>.
 * Tutorials without sections are listed as "Segera hadir".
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
    summary: "Chat pribadi dan grup, foto, voice note, centang biru, pesan dihapus, status WA, video call, sampai nama kontak dan latar chat.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat wa", "fake chat whatsapp", "fake chat wa iphone",
    // "fake chat grup wa iphone", "fake chat whatsapp status", "fake status wa", "fake chat whatsapp pc", "template fake chat wa").
    heading: "Cara bikin fake chat WhatsApp: chat pribadi, grup, dan status",
    description:
      "Cara bikin fake chat WA di AU Studio: chat pribadi dan grup, foto, voice note, centang biru, pesan dihapus, fake status WA, sampai video call. Tampilan iPhone.",
    keywords: ["fake chat wa", "fake chat whatsapp", "cara bikin fake chat wa", "fake chat wa iphone", "fake chat grup wa", "fake status wa", "fake chat wa au"],
    intro:
      "Fake chat WhatsApp (fake chat WA) adalah simulasi tampilan chat WhatsApp untuk cerita fiksi seperti AU. Di AU Studio, kamu menulis percakapannya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone lengkap dengan centang biru, foto, voice note, sampai status WA. Panduan ini membahas semua fiturnya satu per satu, dari chat pribadi dan grup sampai trik pesan dihapus.",
    sections: [
      {
        id: "whatsapp",
        title: "Cara bikin fake chat WA pribadi",
        steps: [
          {
            title: "Tambah blok WhatsApp",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “whats”, lalu pilih <b>WhatsApp</b>. Di menu yang sama ada juga{" "}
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
                Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b> dan pilih satu orang untuk chat pribadi. Klik <b>Tambah pesan</b>, pilih
                pengirimnya, tulis isinya, lalu atur tanggal dan jamnya. HP preview di kanan langsung menampilkan fake chat WA di iPhone, lengkap dengan
                label “Hari ini” dan pemberitahuan enkripsi.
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
                <b>Kontak</b>: pilih tokoh yang kontaknya dibagikan, dan muncul tombol Kirim pesan. <b>Lagu</b>: tulis judul dan artis, lalu pilih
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
                Centang <b>Dibatalkan</b> di sebuah pesan, dan pesannya berubah jadi pesan yang dihapus. Pilih tokoh di{" "}
                <b>Indikator mengetik di akhir</b> supaya titik-titik mengetik muncul di bawah chat. Di <b>Keterangan di bawah nama</b>, pilih online
                atau terakhir dilihat pada jam tertentu.
              </>
            ),
            tip: "Trik cerita: pesan dihapus lalu lawan chat langsung mengetik bikin pembaca penasaran.",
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
                Di <b>Blokir</b>, pilih siapa yang memblokir siapa, atau nyalakan <b>Tampilkan pertanyaan “Blokir?” di atas chat</b> untuk adegan yang
                masih ragu-ragu.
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
                Buka menu <b>Karakter</b>, pilih pemilik HP, lalu tab <b>Kontak</b>. Isi nama tiap tokoh seperti tersimpan di HP itu, misalnya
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
                Pilih tokohnya, buka <b>Media sosial</b> → <b>Tambah akun</b> → WhatsApp, lalu isi <b>Bio</b>. Teks ini tampil sebagai info di profil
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
        a: "Tidak. AU Studio hanya membuat simulasi tampilan WhatsApp untuk karya fiksi seperti AU. Tidak ada pesan yang dikirim, dan tidak ada akun WhatsApp yang dipakai.",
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
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
      {
        q: "Bisa bikin fake chat grup WA?",
        a: "Bisa. Tambahkan dua orang atau lebih di Peserta, isi nama grupnya, dan kamu bisa menambah polling, anggota yang keluar, sampai grup yang hanya bisa diisi admin.",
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
    summary: "Emoji besar, foto, voice note, tapback, batal kirim, efek pesan, polling grup, sampai bubble hijau SMS.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat imessage", "fake imessage", "fake imessage for au",
    // "fake chat iphone", "bikin fake chat iphone", "aplikasi fake chat iphone", "imessage group chat fake", "fake sms iphone").
    heading: "Cara bikin fake chat iMessage iPhone: semua fitur lengkap",
    description:
      "Cara bikin fake chat iMessage untuk AU: bubble biru iPhone, foto, voice note, tapback, batal kirim, efek Hantaman, polling grup, sampai SMS bubble hijau.",
    keywords: ["fake chat imessage", "fake imessage", "fake imessage for au", "fake chat iphone", "bikin fake chat iphone", "fake chat imessage grup", "fake sms iphone"],
    intro:
      "Fake chat iMessage adalah simulasi chat Pesan (Messages) di iPhone untuk cerita fiksi seperti AU: bubble biru, tulisan Dibaca, tapback, sampai efek pesan. Di AU Studio, kamu menulis percakapannya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake chat iPhone ini satu per satu, dari chat pribadi sampai bubble hijau SMS.",
    sections: [
      {
        id: "imessage",
        title: "Cara bikin fake chat iMessage pribadi",
        steps: [
          {
            title: "Tambah blok iMessage",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “imess”, lalu pilih <b>iMessage</b>.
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
                <b>Mengheningkan pemberitahuan</b>: pilih lawan chat, dan chat menampilkan bahwa dia sedang membisukan pemberitahuan, lengkap dengan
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
                Untuk tokoh yang tidak memakai iPhone, nyalakan <b>SMS (hijau)</b> di bagian Peserta. Bubble pemilik HP berubah dari biru jadi hijau,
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
                Buka menu <b>Karakter</b>, pilih pemilik HP, lalu tab <b>Kontak</b>. Isi nama tiap tokoh seperti tersimpan di HP itu. Nama ini tampil di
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
                Pilih tokohnya, buka tab <b>Profil</b> → <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Messages.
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
        a: "Tidak. AU Studio hanya membuat simulasi tampilan Pesan (Messages) di iPhone untuk karya fiksi seperti AU. Tidak ada pesan yang dikirim.",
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
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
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
    summary: "Stiker besar, tulisan Dibaca, pesan dibatalkan, video call LINE, sampai grup dengan Pengumuman.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat line", "aplikasi fake chat line", "fake line chat",
    // "fake line chat generator", "fake video call line", "fake line call", "fake line message").
    heading: "Cara bikin fake chat LINE: chat, grup, dan video call",
    description:
      "Cara bikin fake chat LINE untuk AU: tulisan Dibaca, stiker besar, pesan dibatalkan, Pengumuman grup, fake video call LINE, sampai nama dan pesan status.",
    keywords: ["fake chat line", "aplikasi fake chat line", "fake line chat", "fake chat line au", "fake video call line", "fake line call", "fake chat grup line"],
    intro:
      "Fake chat LINE adalah simulasi tampilan chat LINE untuk cerita fiksi seperti AU: tulisan Dibaca, stiker besar, Pengumuman di grup, sampai riwayat video call. Di AU Studio, kamu menulis percakapannya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake chat LINE satu per satu, dari chat pribadi sampai nama dan pesan status akun LINE.",
    sections: [
      {
        id: "line",
        title: "Cara bikin fake chat LINE pribadi",
        steps: [
          {
            title: "Tambah blok LINE",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “line”, lalu pilih <b>LINE</b>.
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
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → LINE. Isi <b>Nama tampilan</b> dan{" "}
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
        a: "Tidak. AU Studio hanya membuat simulasi tampilan LINE untuk karya fiksi seperti AU. Tidak ada pesan yang dikirim, dan tidak ada akun LINE yang dipakai.",
      },
      {
        q: "Bisa bikin fake video call LINE?",
        a: "Bisa. Tambah blok Video call, ganti aplikasinya jadi LINE, lalu atur penelepon, status, dan durasinya. Untuk panggilan suara, pakai blok Telepon.",
      },
      {
        q: "Kenapa nama di chat LINE beda dengan nama kontak?",
        a: "Seperti di LINE asli, nama di chat mengikuti nama tampilan akun LINE tokoh itu. Atur di menu Karakter → Media sosial → akun LINE.",
      },
      {
        q: "Bisa bikin fake chat LINE dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok LINE-nya sama dengan versi laptop, termasuk semua pengaturan Advanced.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat LINE jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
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
    summary: "Angka 1 kuning, stiker besar, indikator mengetik, telepon, video call, sampai grup dengan Pengumuman.",
    // Google autocomplete Indonesia: fake chat kakaotalk, fake kakaotalk chat maker, generator, app, iOS.
    heading: "Cara bikin fake chat KakaoTalk: chat, grup, telepon, dan video call",
    description: "Cara bikin fake chat KakaoTalk untuk AU dengan angka 1 kuning, stiker, pesan suara, Pengumuman grup, telepon, video call, dan latar chat.",
    keywords: ["fake chat kakaotalk", "fake kakaotalk chat maker", "fake kakaotalk chat generator", "fake kakaotalk chat app", "kakaotalk fake chat ios", "fake video call kakaotalk"],
    intro: "Fake chat KakaoTalk adalah simulasi percakapan KakaoTalk untuk AU, lengkap dengan angka kuning saat pesan belum dibaca, stiker besar, dan Pengumuman grup. Di AU Studio, kamu bisa menulis chat pribadi maupun grup, membuat telepon dan video call, serta mengatur profil karakter dari laptop atau HP.",
    sections: [
      {
        id: "kakaotalk",
        title: "Cara bikin fake chat KakaoTalk pribadi",
        steps: [
          {
            title: "Tambah blok KakaoTalk",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “kakaotalk”, lalu pilih <b>KakaoTalk</b>.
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
            text: <>
              Pindah ke <b>Advanced</b>. Pada pesan pemilik HP, pilih status <b>Terkirim</b> supaya angka 1 kuning muncul. Pilih <b>Dibaca</b> supaya angkanya hilang.
              <br />Centang <b>Diedit</b> untuk pesan yang diubah, pilih <b>Membalas pesan</b> untuk membalas pesan tertentu, atau klik ikon senyum untuk memberi reaksi.
              <br />Centang <b>Dibatalkan</b> untuk menarik isi pesan. Ukuran file dokumen juga dapat diisi di Advanced.
            </>,
            shot: "aplikasi/kakaotalk/laptop-7",
            alt: "Pengaturan Advanced dan fake chat KakaoTalk dengan angka kuning, balasan, reaksi, pesan diedit dan dibatalkan",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Telepon KakaoTalk",
        steps: [{ title: "Bikin panggilan suara KakaoTalk", text: <>Tambah blok <b>Telepon</b>, pilih penelepon dan penerima, ganti <b>Aplikasi</b> menjadi KakaoTalk, lalu atur status dan durasinya.</>, shot: "aplikasi/kakaotalk/laptop-9", alt: "Editor panggilan suara KakaoTalk dan layar telepon" }],
      },
      {
        id: "video-call",
        title: "Fake video call KakaoTalk",
        steps: [{ title: "Bikin video call KakaoTalk", text: <>Tambah blok <b>Video call</b>, pilih penelepon dan penerima, pilih KakaoTalk di <b>Aplikasi</b>, lalu atur status dan durasinya.</>, shot: "aplikasi/kakaotalk/laptop-8", alt: "Editor video call KakaoTalk dengan layar panggilan video" }],
      },
      {
        id: "grup",
        title: "Fake chat grup KakaoTalk dan Pengumuman",
        steps: [
          { title: "Grup dan Pengumuman", text: <>Pilih dua orang atau lebih sebagai lawan chat, lalu beri nama grup. Di <b>Advanced</b>, centang <b>Pengumuman</b> di sebuah pesan agar menempel di atas chat. Angka kuning pada pesan pemilik HP menunjukkan jumlah anggota lain yang belum membaca. Aktifkan <b>Disematkan</b> untuk menaikkan chat ke atas daftar.</>, shot: "aplikasi/kakaotalk/laptop-10", alt: "Fake chat grup KakaoTalk Titipan Seoul dengan Pengumuman dan angka kuning" },
          { title: "Indikator mengetik", text: <>Di <b>Advanced</b>, pilih tokoh di <b>Indikator mengetik</b> agar titik-titik muncul di chat yang sedang berlangsung.</>, tip: "Indikator tampil saat blok tersebut menjadi blok terakhir yang sedang ditampilkan.", shot: "aplikasi/kakaotalk/laptop-11", alt: "Pengaturan indikator mengetik Rere di blok KakaoTalk" },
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
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → KakaoTalk. Isi <b>Nama tampilan</b> dan{" "}
                <b>Bio</b> sebagai pesan status.
              </>
            ),
            tip: "Nama dan pesan status akun KakaoTalk ditampilkan pada profil tokoh.",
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
        a: "Tidak. AU Studio hanya membuat simulasi tampilan KakaoTalk untuk karya fiksi seperti AU. Tidak ada pesan yang dikirim, dan tidak ada akun KakaoTalk yang dipakai.",
      },
      {
        q: "Bisa bikin fake video call KakaoTalk?",
        a: "Bisa. Tambah blok Video call, ganti aplikasinya jadi KakaoTalk, lalu atur penelepon, status, dan durasinya. Untuk panggilan suara, pakai blok Telepon.",
      },
      {
        q: "Apa arti angka 1 kuning di fake chat KakaoTalk?",
        a: "Angka 1 berarti lawan chat belum membaca pesan pemilik HP. Di grup, angkanya menunjukkan jumlah anggota lain yang belum membaca. Pilih status Dibaca untuk menghilangkan angka.",
      },
      {
        q: "Bisa bikin fake chat KakaoTalk dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok KakaoTalk-nya sama dengan versi laptop, termasuk semua pengaturan Advanced.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat KakaoTalk jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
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
    summary: "Post, carousel, reel, story dengan stiker, komentar, DM, notes, notifikasi follow, sampai profil.",
    sections: [
      {
        id: "instagram-post",
        title: "Post, reel, dan story",
        steps: [
          {
            title: "Post feed",
            text: (
              <>
                Klik <b>Tambah blok</b>, pilih <b>Post Instagram</b>, lalu pilih akunnya. Pilih foto, tulis caption, dan atur jamnya. Tambah foto lagi
                supaya jadi carousel.
              </>
            ),
          },
          {
            title: "Advanced",
            text: (
              <>
                Ukuran foto (kotak, potret, lanskap), lokasi, jumlah suka, komentar, dan yang membagikan, lagu, post kolaborasi, tandai orang, nama
                yang menyukai, siapa yang memposting ulang, khusus teman dekat, dan sembunyikan jumlah suka.
              </>
            ),
          },
          {
            title: "Komentar di post",
            text: (
              <>
                Pilih siapa yang berkomentar dan tulis isinya. Klik <b>Balas</b> untuk membuat balasan. Jumlah suka tiap komentar bisa diatur.
              </>
            ),
          },
          {
            title: "Reel",
            text: (
              <>
                Ganti <b>Jenis</b> jadi <b>Reel</b>. Di HP, tampilannya langsung layar penuh.
              </>
            ),
          },
          {
            title: "Story",
            text: (
              <>
                Pilih <b>Story</b>, ambil fotonya, dan tulis teksnya. Huruf, warna, latar, dan perataannya bisa diganti. Ada stiker mention, polling
                (lengkap dengan siapa yang memilih), musik, dan pertanyaan. Stikernya bisa digeser langsung di HP. Isi siapa yang sudah melihat dan
                jumlah penontonnya, atau nyalakan <b>Hanya teman dekat</b> supaya lingkarannya hijau.
              </>
            ),
          },
        ],
      },
      {
        id: "social-comments",
        title: "Komentar yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Kalau komentarnya muncul belakangan di cerita, pakai blok <b>Komentar</b>. Pilih postnya, lalu tulis komentarnya.
              </>
            ),
          },
        ],
      },
      {
        id: "direct-message",
        title: "DM Instagram",
        steps: [
          {
            title: "Tulis DM",
            text: (
              <>
                Tambah blok <b>Direct message</b> dan pilih lawan chatnya. Pesan bisa berupa teks, foto, pesan suara, stiker, atau postingan yang
                dibagikan.
              </>
            ),
          },
          {
            title: "Advanced",
            text: (
              <>
                Balas story lewat <b>Membalas story</b>, beri reaksi, jadikan balasan, atur status sampai <b>Dilihat</b>, tandai <b>Diedit</b>, atau
                centang <b>Dibatalkan</b> untuk pesan yang ditarik. Pilih tokoh di indikator mengetik.
              </>
            ),
          },
          {
            title: "Grup dan permintaan pesan",
            text: (
              <>
                Tambah orang lagi supaya jadi grup, lalu beri nama. Nyalakan <b>Permintaan pesan</b> untuk chat dari orang yang belum dikenal. Chat
                bisa disematkan atau dibisukan.
              </>
            ),
          },
        ],
      },
      {
        id: "instagram-note",
        title: "Notes",
        steps: [
          {
            title: "Notes",
            text: <>Tulis catatannya, lalu tambah note untuk tokoh lain. Note bisa diberi lagu, atau dibuat khusus teman dekat.</>,
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi follow",
        steps: [
          {
            title: "Mulai mengikuti",
            text: (
              <>
                Blok <b>Mulai mengikuti</b> membuat notifikasi follow. Pilih siapa yang mengikuti dan siapa yang diikuti.
              </>
            ),
          },
        ],
      },
      {
        id: "social-profile",
        title: "Profil",
        steps: [
          {
            title: "Buka profil",
            text: (
              <>
                Pakai blok <b>Buka profil</b> untuk menampilkan profil seseorang. Klik <b>Isi otomatis</b> supaya grid-nya langsung penuh.
              </>
            ),
          },
          {
            title: "Di menu Karakter",
            text: (
              <>
                Di <b>Media sosial</b>, isi bio, jumlah pengikut, dan yang diikuti. Nyalakan <b>Terverifikasi</b> untuk centang biru, atau jadikan
                akunnya privat. Foto profil Instagram bisa beda sendiri, dan deretan story di beranda bisa diisi.
              </>
            ),
            tip: CHARACTER_NOTE,
          },
        ],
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
    summary: "Post dengan foto dan statistik, utas, kutipan, polling, trending, DM, sampai profil dengan centang.",
    sections: [
      {
        id: "tweet",
        title: "Post",
        steps: [
          {
            title: "Tulis post",
            text: (
              <>
                Klik <b>Tambah blok</b>, cari <b>Tweet</b>, lalu pilih akunnya. Tulis isinya, tambahkan tagar, dan atur waktunya. Post lebih dari 280
                karakter dipotong di beranda dengan <b>Tampilkan lebih banyak</b>.
              </>
            ),
          },
          {
            title: "Media",
            text: (
              <>
                Klik kotak <b>Media</b> dan pilih gambarnya. Isi durasi supaya jadi video, atau nol untuk foto. Maksimal empat gambar.
              </>
            ),
          },
          {
            title: "Advanced",
            text: (
              <>
                Jumlah balasan, repost, kutipan, suka, tayangan, dan markah. <b>Di-repost oleh</b>, siapa yang boleh membalas, siapa yang menyukai,
                catatan komunitas, dan <b>Disematkan di profil</b>.
              </>
            ),
          },
          {
            title: "Balasan",
            text: (
              <>
                Klik <b>Tambah balasan</b>, pilih akunnya, lalu tulis. Tiap balasan punya waktu dan statistik sendiri, bisa pakai foto, dan bisa
                dibalas lagi lewat <b>Balas</b>.
              </>
            ),
          },
          {
            title: "Utas, kutipan, polling",
            text: (
              <>
                Untuk utas, tambah Tweet dengan akun yang sama dan pilih post pertama di <b>Membalas postingan</b>. Untuk mengutip, pilih{" "}
                <b>Mengutip postingan</b> di Advanced. Nyalakan <b>Polling</b> untuk sampai empat pilihan, jumlah suara, pemilih, dan{" "}
                <b>Berakhir pada</b>. <b>Dihapus penulisnya</b> membuat post menghilang.
              </>
            ),
          },
        ],
      },
      {
        id: "social-comments",
        title: "Balasan yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Tambah blok <b>Komentar</b> di adegan berikutnya, pilih X dan post tujuannya, lalu tambahkan komentarnya.
              </>
            ),
          },
        ],
      },
      {
        id: "x-trending",
        title: "Trending",
        steps: [
          {
            title: "Blok Trending",
            text: (
              <>
                Isi lokasi, waktu, judul topik, dan kategori. Di Advanced, isi jumlah post dan tren terkait. Tambah topik lain, lalu atur peringkat
                dengan panah. Ketuk topiknya di HP untuk melihat hasil pencarian.
              </>
            ),
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi pengikut",
        steps: [
          {
            title: "Mulai mengikuti",
            text: (
              <>
                Pilih blok <b>Mulai mengikuti</b>, lalu X. Notifikasinya muncul di HP tokoh yang diikuti.
              </>
            ),
          },
        ],
      },
      {
        id: "direct-message",
        title: "DM X",
        steps: [
          {
            title: "Tulis DM",
            text: (
              <>
                Tambah <b>Direct message</b>, pilih peserta dulu, baru ganti aplikasinya ke X. Pesan bisa berupa teks, postingan yang dibagikan, foto,
                video, pesan suara, stiker, lokasi, lagu, dokumen, atau <b>Info sistem</b>.
              </>
            ),
          },
          {
            title: "Advanced",
            text: (
              <>
                Balasan, status pengiriman, <b>Diedit</b>, reaksi, <b>Dibatalkan</b>, indikator mengetik, dan <b>Permintaan pesan</b>. Tambah peserta
                ketiga untuk grup DM. Percakapan bisa disematkan atau dibisukan.
              </>
            ),
          },
        ],
      },
      {
        id: "social-profile",
        title: "Profil",
        steps: [
          {
            title: "Buka profil",
            text: (
              <>
                Tambah <b>Buka profil</b>, pilih X dan akunnya. Klik <b>Isi otomatis</b> untuk postingan lama, atau <b>Tulis banyak</b>: satu baris jadi
                satu post.
              </>
            ),
          },
          {
            title: "Di menu Karakter",
            text: (
              <>
                Di <b>Media sosial</b>, isi handle, nama tampilan, bio, pengikut, dan yang diikuti. Nyalakan <b>Terverifikasi</b> (biru, emas, atau
                abu-abu) atau <b>Privat</b>. Isi foto sampul, lokasi, tautan, dan bulan bergabung.
              </>
            ),
            tip: CHARACTER_NOTE,
          },
        ],
      },
    ],
  },

  // Coming: listed in the grid as "Segera hadir" until their sections are written.
  { slug: "fake-chat-telegram", name: "Telegram", icons: ["telegram"], group: "Chat", blocks: ["telegram"] },
  { slug: "fake-chat-discord", name: "Discord", icons: ["discord"], group: "Chat", blocks: ["discord", "discord-message"] },
  { slug: "fake-chat-snapchat", name: "Snapchat", icons: ["snapchat"], group: "Chat", blocks: ["snapchat", "snap"] },
  { slug: "fake-tiktok", name: "TikTok", icons: ["tiktok"], group: "Media sosial", blocks: ["tiktok-video"] },
  { slug: "fake-threads", name: "Threads", icons: ["threads"], group: "Media sosial", blocks: ["threads-post"] },
  { slug: "fake-youtube", name: "YouTube", icons: ["youtube"], group: "Media sosial", blocks: ["youtube-video"] },
  { slug: "fake-facebook", name: "Facebook", icons: ["facebook"], group: "Media sosial", blocks: ["facebook-post"] },
  { slug: "fake-linkedin", name: "LinkedIn", icons: ["linkedin"], group: "Media sosial", blocks: ["linkedin", "linkedin-post", "linkedin-activity"] },
  { slug: "fake-pinterest", name: "Pinterest", icons: ["pinterest"], group: "Media sosial", blocks: ["pin", "pinterest-board"] },
  { slug: "fake-telepon-dan-video-call", name: "Telepon & video call", icons: ["phone", "facetime"], group: "Bawaan HP", blocks: ["phone-call", "video-call"] },
  { slug: "fake-notifikasi-dan-layar-kunci", name: "Notifikasi & layar kunci", icons: ["notification", "lock"], group: "Bawaan HP", blocks: ["notification", "lock-screen"] },
  { slug: "foto-dan-polaroid", name: "Foto & Polaroid", icons: ["photos", "polaroid"], group: "Bawaan HP", blocks: ["image", "polaroid"] },
  { slug: "fake-email-dan-browser", name: "Email & web", icons: ["gmail", "safari"], group: "Bawaan HP", blocks: ["email", "browser", "news-article"] },
  { slug: "catatan-dan-memo-suara", name: "Catatan & memo suara", icons: ["notes", "voicememos"], group: "Bawaan HP", blocks: ["note", "voice-memo"] },
  { slug: "kalender-pengingat-dan-alarm", name: "Kalender, pengingat & alarm", icons: ["calendar", "reminders", "clock"], group: "Bawaan HP", blocks: ["calendar-event", "reminder", "alarm"] },
  { slug: "fake-lokasi", name: "Lokasi", icons: ["maps"], group: "Bawaan HP", blocks: ["location"] },
  { slug: "fake-gojek-grab", name: "Gojek / Grab", icons: ["ride"], group: "Sehari-hari", blocks: ["ride", "ride-trip", "food-order"] },
  { slug: "fake-belanja-online", name: "Belanja online", icons: ["shop"], group: "Sehari-hari", blocks: ["shop", "product", "shop-order"] },
  { slug: "simulasi-bukti-pembayaran", name: "Bukti pembayaran", icons: ["bca", "gopay"], group: "Sehari-hari", blocks: ["payment-receipt"] },
  { slug: "fake-chat-tinder-bumble", name: "Tinder / Bumble", icons: ["dating"], group: "Sehari-hari", blocks: ["dating", "dating-match"] },
  { slug: "lagu-dan-playlist", name: "Lagu & playlist", icons: ["music"], group: "Sehari-hari", blocks: ["song", "playlist"] },
  { slug: "fake-chat-chatgpt", name: "ChatGPT", icons: ["assistant"], group: "Sehari-hari", blocks: ["ai-chat"] },
  { slug: "fake-zoom-meeting", name: "Zoom", icons: ["meet"], group: "Sehari-hari", blocks: ["meeting"] },
];

export const readyApps = appTutorials.filter((a) => a.sections?.length);
