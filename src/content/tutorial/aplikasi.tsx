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
    // Keywords: Google Indonesia autocomplete (fake Instagram post, chat, comment, story maker, fake chat Instagram iOS).
    heading: "Cara bikin fake Instagram untuk AU: post, story, DM, dan profil",
    description: "Cara bikin fake Instagram untuk AU: fake chat DM, post feed, carousel, reel, story dengan polling, komentar, Notes, notifikasi follow, dan profil.",
    keywords: ["fake instagram", "fake instagram post", "fake chat instagram", "fake instagram chat maker", "fake instagram story maker", "fake instagram comment", "fake chat instagram ios", "fake instagram dm"],
    intro: "Fake Instagram adalah simulasi tampilan Instagram untuk cerita fiksi seperti AU. Di AU Studio, kamu bisa membuat fake chat DM Instagram, post feed, carousel, reel, story dengan stiker, komentar, Notes, notifikasi follow hingga profil karakter. Pilih blok yang kamu perlukan dan hasilnya langsung tampil di layar iPhone.",
    sections: [
      {
        id: "instagram-post",
        title: "Cara bikin fake post Instagram, carousel, reel, dan story",
        steps: [
          {
            title: "Tambah blok Post Instagram",
            text: (
              <>
                Buka scene, klik <b>Tambah blok</b>, cari “instagram”, lalu pilih <b>Post Instagram</b>. Pilih tokoh di <b>Akun</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-1",
            alt: "Menu Tambah blok dengan pencarian Instagram dan pilihan Post Instagram",
          },
          {
            title: "Post feed dan carousel",
            text: (
              <>
                Pilih <b>Post feed</b> di <b>Jenis</b>, pilih gambar, tulis <b>Caption</b>, lalu atur waktu. Tambahkan gambar kedua dan seterusnya agar tampil sebagai carousel.
              </>
            ),
            shot: "aplikasi/instagram/laptop-2",
            alt: "Editor post feed Bagas dengan dua gambar dan caption, serta preview Instagram",
          },
          {
            title: "Ukuran foto dan detail post di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Pilih ukuran 1:1, 4:5, atau 3:2. Isi lokasi, jumlah suka, komentar, posting ulang, dan dibagikan. Tambahkan lagu, akun kolaborasi, orang yang ditandai, nama yang menyukai, dan yang memposting ulang. Aktifkan <b>Hanya teman dekat</b> atau <b>Sembunyikan jumlah suka</b> jika diperlukan.
              </>
            ),
            shot: "aplikasi/instagram/laptop-3",
            alt: "Pengaturan Advanced post Instagram: rasio, lokasi, statistik, lagu, dan kolaborasi",
          },
          {
            title: "Komentar di post",
            text: (
              <>
                Klik <b>Tambah komentar</b>, pilih penulisnya, dan tulis komentar. Klik <b>Balas</b> untuk membuat balasan, lalu isi <b>Jumlah suka</b> masing-masing komentar.
              </>
            ),
            shot: "aplikasi/instagram/laptop-4",
            alt: "Komentar Rere dan balasan Bagas pada post Instagram",
          },
          {
            title: "Reel",
            text: (
              <>
                Buat blok <b>Post Instagram</b> lagi, lalu ganti <b>Jenis</b> menjadi <b>Reel</b>. Pilih gambar dan isi caption. Hasilnya tampil dalam layar reel.
              </>
            ),
            shot: "aplikasi/instagram/laptop-5",
            alt: "Editor Reel Pak Joko dan layar reel Instagram",
          },
          {
            title: "Story Instagram",
            text: (
              <>
                Pilih <b>Story</b> di <b>Jenis</b>. Tambahkan gambar dan tulis caption sebagai teks yang muncul di story.
              </>
            ),
            shot: "aplikasi/instagram/laptop-6",
            alt: "Editor Story Kinan dengan foto martabak dan teks",
          },
          {
            title: "Stiker dan pengaturan story",
            text: (
              <>
                Di <b>Advanced</b>, atur font, warna, latar, dan perataan teks. Pilih tokoh di <b>Sebut orang (stiker @)</b>, isi lagu, buat <b>Stiker polling</b> dengan pilihan dan pemilihnya. Stiker dapat digeser di layar HP preview. Atur <b>Dilihat oleh</b> dan <b>Jumlah penonton</b>. Aktifkan <b>Hanya teman dekat</b> untuk lingkaran hijau.
              </>
            ),
            shot: "aplikasi/instagram/laptop-7",
            alt: "Story Instagram dengan pengaturan Advanced dan stiker mention, musik, dan polling",
          },
          {
            title: "Jawab pertanyaan di story",
            text: (
              <>
                Pada <b>Jawab pertanyaan</b>, isi judul stiker dan pertanyaan yang dijawab. Tulis jawabannya di <b>Caption</b>. Nama penanya dapat diisi untuk catatan cerita.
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
                Tambah blok <b>Komentar</b>, pilih Instagram dan post yang dituju. Tambahkan komentar serta balasan ketika komentar tersebut muncul dalam cerita.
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
                Tambah blok <b>Direct message</b>, pilih Instagram, lalu pilih lawan chat. Klik <b>Tambah pesan</b>. Jenis pesan mencakup teks, foto, pesan suara, stiker, dan postingan yang dibagikan. Pilih pengirim dan atur jam pesan.
              </>
            ),
            shot: "aplikasi/instagram/laptop-10",
            alt: "Editor Direct message dengan teks dan berbagai jenis pesan Instagram",
          },
          {
            title: "Balas story dan detail chat di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Di <b>Membalas story</b>, pilih story yang dituju. Pakai <b>Membalas pesan</b> untuk kutipan dan ikon senyum untuk reaksi. Pilih status <b>Dibaca</b> agar tampil Dilihat, centang <b>Diedit</b> atau <b>Dibatalkan</b>, dan pilih tokoh di <b>Indikator mengetik</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-11",
            alt: "Advanced DM Instagram dengan balasan, reaksi, pesan diedit, dan indikator mengetik",
          },
          {
            title: "Fake chat grup Instagram",
            text: (
              <>
                Tambahkan dua orang atau lebih sebagai lawan chat, isi nama grup, lalu tulis pesannya. Chat dapat <b>Disematkan</b> atau di-<b>Bisu</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-12",
            alt: "Editor grup DM Instagram Anak Tower B dengan tiga tokoh",
          },
          {
            title: "Permintaan pesan",
            text: (
              <>
                Untuk membuat chat dari orang yang belum dikenal, aktifkan <b>Permintaan pesan</b> dan pilih tokoh pengirimnya. Penerima melihat permintaan di Instagram.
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
                Tambah blok <b>Notes Instagram</b> dan pilih akun penulis. Isi catatan hingga 60 karakter. Tambah note untuk tokoh lain, masukkan judul dan artis lagu, atau aktifkan <b>Hanya teman dekat</b>.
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
                Tambah blok <b>Mulai mengikuti</b>, pilih Instagram, lalu pilih siapa yang mengikuti dan siapa yang diikuti. Atur waktunya.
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
                Tambah blok <b>Buka profil</b>, pilih Instagram dan tokoh yang akan dibuka profilnya. Klik <b>Isi otomatis</b> untuk mengisi grid foto lama tokoh.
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
                Di menu <b>Karakter</b>, pilih tokoh lalu buka <b>Media sosial</b> → <b>Tambah akun</b> → Instagram. Isi handle, nama tampilan, bio, pengikut, dan diikuti. Aktifkan <b>Terverifikasi</b> atau <b>Privat</b> sesuai cerita.
              </>
            ),
            shot: "aplikasi/instagram/laptop-17",
            alt: "Pengaturan akun Instagram Bagas dengan bio dan centang biru",
          },
          {
            title: "Foto profil khusus Instagram",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b>, klik <b>Tambah foto</b>, pilih Instagram, lalu pilih gambar.
              </>
            ),
            shot: "aplikasi/instagram/laptop-18",
            alt: "Foto profil khusus Instagram untuk Bagas",
          },
          {
            title: "Isi deretan story di beranda",
            text: (
              <>
                Pilih tokoh pemilik HP kemudian buka <b>Media sosial</b> dan akun Instagramnya. Isi <b>Isi deretan story</b> untuk menampilkan karakter lain sebagai story yang sudah dilihat. Klik <b>Simpan</b> setelah selesai.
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
        a: "Tidak. Semua post, story, DM dan akun adalah simulasi untuk karya fiksi seperti AU. Tidak ada yang dikirim ke Instagram asli.",
      },
      {
        q: "Bagaimana cara bikin fake chat Instagram atau fake DM?",
        a: "Tambah blok Direct message, pilih Instagram dan lawan chat, lalu tambah pesan. Kamu juga bisa membuat chat grup, balasan story, reaksi, dan indikator mengetik.",
      },
      {
        q: "Bisa membuat fake Instagram Story dengan polling?",
        a: "Bisa. Pilih Story di blok Post Instagram kemudian buka Advanced untuk menambah polling, mention, lagu, dan daftar penonton.",
      },
      {
        q: "Bisa bikin fake Instagram dari HP?",
        a: "Bisa. Buka AU Studio Lite di go.hubbit.city. Blok dan pengaturan Instagram sama dengan versi laptop.",
      },
      {
        q: "Bagaimana cara mengunduh fake Instagram jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview, pilih ukuran gambar yang sesuai, atau gunakan Preview → Satu bab untuk mengunduh seluruh bab dalam file ZIP.",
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
    // Google autocomplete Indonesia: fake tweet iPhone, generator, web, fake Twitter untuk AU, post, chat.
    heading: "Cara bikin fake tweet X (Twitter) untuk AU: post, thread, dan DM",
    description: "Cara bikin fake tweet X atau Twitter untuk AU: post dengan foto, thread, kutipan, polling, trending, fake chat DM, dan profil dengan centang biru.",
    keywords: ["fake tweet", "fake tweet generator", "fake tweet iphone", "fake tweet web", "fake twitter untuk au", "fake twitter post", "fake twitter generator", "fake twitter chat", "fake tweet ios"],
    intro: "Fake tweet adalah simulasi postingan X (Twitter) untuk cerita fiksi seperti AU. Di AU Studio, kamu bisa membuat fake Twitter post dengan foto, balasan, thread, kutipan, polling, daftar trending, serta fake chat DM dan profil tokoh. Tulis isi ceritanya di editor dan hasilnya langsung tampil di layar iPhone.",
    sections: [
      {
        id: "tweet",
        title: "Cara bikin fake tweet X (Twitter)",
        steps: [
          {
            title: "Tambah blok Tweet",
            text: (
              <>
                Buka scene di HP tokohmu, klik <b>Tambah blok</b>, cari “tweet”, lalu pilih <b>Tweet</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-1",
            alt: "Menu Tambah blok dengan pencarian Tweet dan pilihan blok X",
          },
          {
            title: "Tulis post dengan foto",
            text: (
              <>
                Pilih tokoh di <b>Akun</b>, tulis postingan dan tagar di <b>Isi</b>, lalu atur waktunya. Klik kotak <b>Media</b> dan pilih gambar. Satu postingan bisa memiliki sampai empat foto.
              </>
            ),
            shot: "aplikasi/x/laptop-2",
            alt: "Editor Tweet Bagas dengan dua foto tanaman dan tampilan post X",
          },
          {
            title: "Atur statistik di Advanced",
            text: (
              <>
                Pindah ke <b>Advanced</b>. Isi jumlah <b>Balasan</b>, <b>Repost</b>, <b>Kutipan</b>, <b>Suka</b>, <b>Dilihat</b>, dan <b>Markah</b>. Pilih tokoh di <b>Di-repost oleh</b> untuk menampilkan repost.
              </>
            ),
            shot: "aplikasi/x/laptop-3",
            alt: "Advanced Tweet dengan statistik dan preview postingan X",
          },
          {
            title: "Izin membalas, catatan komunitas, dan sematkan post",
            text: (
              <>
                Di <b>Yang bisa membalas</b>, pilih semua orang, akun yang diikuti penulis, akun terverifikasi, atau akun yang disebut. Pilih <b>Disukai oleh</b> untuk memunculkan notifikasi bagi penulisnya. Isi <b>Catatan komunitas</b>, dan aktifkan <b>Disematkan di profil</b> jika post harus muncul paling atas.
              </>
            ),
            shot: "aplikasi/x/laptop-4",
            alt: "Pengaturan Advanced X untuk catatan komunitas, izin membalas, dan post disematkan",
          },
          {
            title: "Tambah balasan dan balas komentar",
            text: (
              <>
                Di bagian <b>Balasan</b>, klik <b>Tambah balasan</b>, pilih penulisnya dan isi teks. Atur tanggal, jam, statistik, dan foto tiap balasan. Klik <b>Balas</b> untuk membalas balasan tertentu. Di HP, ketuk <b>Relevan</b> untuk mengurutkan balasan.
              </>
            ),
            shot: "aplikasi/x/laptop-5",
            alt: "Balasan Kinan dan balasan Bagas pada detail fake tweet",
          },
          {
            title: "Post panjang lebih dari 280 karakter",
            text: (
              <>
                Tulis isi panjang di blok Tweet. Saat lebih dari 280 karakter, di beranda pembaca dapat mengetuk <b>Tampilkan lebih banyak</b> untuk membaca teks selengkapnya.
              </>
            ),
            shot: "aplikasi/x/laptop-6",
            alt: "Fake tweet X berisi cerita panjang di editor dan beranda",
          },
          {
            title: "Media video",
            text: (
              <>
                Pilih satu gambar pada <b>Media</b>, lalu isi <b>Durasi video (detik)</b> untuk menampilkannya sebagai simulasi video. Isi nol untuk foto biasa.
              </>
            ),
            shot: "aplikasi/x/laptop-7",
            alt: "Editor Tweet dengan satu gambar tanaman dan durasi video",
          },
          {
            title: "Bikin thread atau utas Twitter",
            text: (
              <>
                Tambah blok <b>Tweet</b> lagi dari akun penulis yang sama. Di <b>Membalas postingan</b>, pilih postingan pertama agar tampil sebagai utas. Pilih penulis lain jika ingin menampilkan balasan dari orang lain.
              </>
            ),
            shot: "aplikasi/x/laptop-8",
            alt: "Editor utas dengan Tweet Bagas yang membalas postingan sebelumnya",
          },
          {
            title: "Kutip atau hapus tweet",
            text: (
              <>
                Untuk membuat quote tweet, tulis isi postingan baru lalu pilih <b>Mengutip postingan</b> di Advanced. Aktifkan <b>Dihapus penulisnya</b> dan atur waktunya agar post menghilang pada waktu tersebut dalam cerita.
              </>
            ),
            shot: "aplikasi/x/laptop-9",
            alt: "Editor quote tweet Rere dengan pengaturan kutipan dan penghapusan",
          },
          {
            title: "Bikin polling Twitter",
            text: (
              <>
                Tulis pertanyaan di <b>Isi</b>, aktifkan <b>Polling</b> di Advanced, lalu isi dua hingga empat pilihan, jumlah suara, dan pemilihnya. Satu karakter hanya dapat memilih satu jawaban. Atur waktu penutupan di <b>Berakhir pada</b>.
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
                Tambah blok <b>Komentar</b> pada bagian cerita berikutnya. Pilih X dan postingan yang dituju, lalu tulis balasan.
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
                Tambah blok <b>Trending X</b>. Isi lokasi, waktu, nama topik, dan kategori. Di <b>Advanced</b>, isi jumlah post dan tren terkait. Tambah atau pindahkan topik dengan panah untuk mengatur peringkat. Ketuk topik di HP preview untuk melihat hasil pencarian.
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
                Tambah blok <b>Mulai mengikuti</b>, pilih X, lalu pilih siapa yang mengikuti dan siapa yang diikuti. Atur waktu. Notifikasi muncul di HP tokoh yang diikuti.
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
                Tambah blok <b>Direct message</b>, pilih peserta, lalu pilih X di <b>Aplikasi</b>. Klik <b>Tambah pesan</b>, pilih pengirim, isi pesan dan jamnya. Pilih jenis <b>Postingan</b> untuk membagikan tweet yang sudah dibuat.
              </>
            ),
            shot: "aplikasi/x/laptop-14",
            alt: "Editor DM X dengan pesan pribadi dan tweet yang dibagikan",
          },
          {
            title: "Foto, video, pesan suara, dan stiker",
            text: (
              <>
                Pilih jenis <b>Foto</b> dan gambarnya, isi keterangan bila perlu. Untuk <b>Video</b>, pilih gambar pratinjau dan durasinya. <b>Pesan suara</b> diisi durasi. Pilih gambar untuk <b>Stiker</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-15",
            alt: "DM X berisi foto tanaman, video, pesan suara, dan stiker",
          },
          {
            title: "Lokasi, lagu, dokumen, dan info sistem",
            text: (
              <>
                Pilih <b>Lokasi</b> dan isi nama tempat, atau <b>Lagu</b> dan tulis judul serta artis. Untuk <b>Dokumen</b>, isi nama file, ukuran dan halaman di Advanced. Pakai <b>Info sistem</b> untuk keterangan seperti panggilan tak terjawab.
              </>
            ),
            shot: "aplikasi/x/laptop-16",
            alt: "DM X dengan lokasi, lagu, dokumen, dan info sistem",
          },
          {
            title: "Balasan, reaksi, status, dan indikator mengetik",
            text: (
              <>
                Di <b>Advanced</b>, pilih pesan yang dibalas, atur status pengiriman, centang <b>Diedit</b>, klik ikon senyum untuk memberi reaksi, atau centang <b>Dibatalkan</b> untuk menarik pesan. Pilih tokoh pada <b>Indikator mengetik</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-17",
            alt: "Advanced DM X berisi balasan, reaksi, pesan diedit dan indikator mengetik",
          },
          {
            title: "Permintaan pesan",
            text: (
              <>
                Aktifkan <b>Permintaan pesan</b> pada chat dari orang asing. Penerima akan melihat permintaan pesan sebelum menerima percakapan.
              </>
            ),
            shot: "aplikasi/x/laptop-18",
            alt: "Simulasi permintaan pesan DM X dari Pak Joko",
          },
          {
            title: "Grup DM X",
            text: (
              <>
                Tambahkan dua orang atau lebih sebagai lawan chat dan beri nama grup. Percakapan bisa <b>Disematkan</b> atau di-<b>Bisu</b>.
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
                Tambah blok <b>Buka profil</b>, pilih X, lalu pilih tokoh. Klik <b>Isi otomatis</b> untuk menambah postingan lama tanpa blok baru. Atau unggah foto, pilih aset, dan gunakan <b>Tulis banyak</b> untuk membuat satu post per baris.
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
                Buka <b>Karakter</b> → <b>Media sosial</b> → akun X. Isi handle, nama tampilan, bio, jumlah pengikut dan diikuti. Aktifkan <b>Terverifikasi</b> dan pilih centang biru, emas, atau abu-abu, atau aktifkan <b>Privat</b>. Isi foto sampul, lokasi, tautan, serta bulan bergabung.
              </>
            ),
            shot: "aplikasi/x/laptop-21",
            alt: "Pengaturan akun X Bagas dengan centang biru, bio, pengikut dan sampul",
          },
          {
            title: "Foto profil khusus X",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → X dan pilih gambar. Klik <b>Simpan</b> setelah selesai.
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
        a: "Tidak. Semua postingan, profil dan DM dibuat sebagai simulasi untuk cerita fiksi seperti AU. Tidak ada yang diposting ke X asli.",
      },
      {
        q: "Bagaimana cara membuat fake Twitter thread atau utas?",
        a: "Buat beberapa blok Tweet dengan akun penulis yang sama, lalu pilih postingan sebelumnya di Membalas postingan. Post akan tampil sebagai utas.",
      },
      {
        q: "Bisa bikin fake tweet dengan foto dan polling?",
        a: "Bisa. Tambahkan foto melalui Media, atau aktifkan Polling di Advanced untuk menentukan pilihan, suara, dan waktu berakhir.",
      },
      {
        q: "Bisa membuat fake tweet dari HP?",
        a: "Bisa. Buka AU Studio Lite di go.hubbit.city. Blok Tweet, Direct message dan pengaturan profil X sama dengan versi laptop.",
      },
      {
        q: "Bagaimana cara menyimpan fake tweet jadi gambar?",
        a: "Klik Unduh PNG pada HP preview dan pilih ukuran gambar. Untuk seluruh bab sekaligus, gunakan Preview → Satu bab dan unduh sebagai ZIP.",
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
