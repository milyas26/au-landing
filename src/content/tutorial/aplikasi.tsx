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
    summary: "Chat pribadi dan grup, semua jenis pesan, centang, pesan dihapus, status, sampai nama kontak dan latar chat.",
    sections: [
      {
        id: "whatsapp",
        title: "Chat pribadi",
        steps: [
          {
            title: "Tulis chat-nya",
            text: (
              <>
                Klik <b>Tambah blok</b>, pilih <b>WhatsApp</b>, lalu pilih lawan chatnya. Klik <b>Tambah pesan</b>, pilih pengirimnya, lalu tulis
                isinya. Jam tiap pesan bisa kamu atur.
              </>
            ),
          },
          {
            title: "Jenis pesan",
            text: (
              <>
                Selain teks, pesan bisa berupa <b>Foto</b> (tambah foto lagi jadi album), video, pesan suara (isi durasinya), stiker, lokasi (centang{" "}
                <b>Live</b> kalau sedang di jalan), dokumen, kontak, lagu (judul, artis, dan sampul), dan <b>Info sistem</b> untuk tulisan kecil di
                tengah chat.
              </>
            ),
          },
          {
            title: "Advanced per pesan",
            text: (
              <>
                Centang bisa terkirim, diterima, atau dibaca. Ada juga <b>Diedit</b>, reaksi, balasan untuk pesan lain, ukuran dan jumlah halaman
                dokumen, <b>Diteruskan</b>, dan <b>Sekali lihat</b> untuk foto.
              </>
            ),
          },
          {
            title: "Keadaan chat",
            text: (
              <>
                Di bagian bawah, atur lawan chat sedang online atau terakhir dilihat jam berapa, nyalakan pesan sementara, tulis draf yang belum
                dikirim, atau munculkan pertanyaan blokir.
              </>
            ),
            tip: "Trik cerita: centang Dibatalkan supaya pesannya jadi dihapus, lalu pilih lawan chat di Indikator mengetik. Dihapus, lalu mengetik lagi.",
          },
          {
            title: "Grup",
            text: (
              <>
                Tambahkan orang ke blok WhatsApp, lalu beri nama grupnya. Di grup ada polling (pertanyaan, pilihan, dan siapa yang memilih), pengaturan
                hanya admin yang boleh mengirim pesan, dan anggota yang keluar. Chat bisa disematkan atau dibisukan.
              </>
            ),
          },
        ],
      },
      {
        id: "whatsapp-status",
        title: "Status WhatsApp",
        steps: [
          {
            title: "Bikin status",
            text: (
              <>
                Tambah blok <b>Status WhatsApp</b> dan pilih pembuatnya. Isinya bisa teks berwarna atau foto. Siapa saja yang sudah melihat juga bisa
                diisi.
              </>
            ),
          },
          {
            title: "Balas status",
            text: (
              <>
                Tambah blok WhatsApp, tulis pesannya, lalu di <b>Advanced</b> pilih statusnya di <b>Membalas status</b>.
              </>
            ),
            tip: "Membalas status hanya ada di chat pribadi, dan hanya kalau lawan chat sudah punya status.",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pengaturan di menu Karakter",
        steps: [
          {
            title: "Nama kontak, latar, foto, info",
            text: (
              <>
                Di tab <b>Kontak</b>, atur nama tokoh di HP pemilik. Di tab <b>Ponsel</b>, ganti latar chat. Tokoh juga bisa punya foto khusus
                WhatsApp, dan info profil lewat <b>Media sosial</b> → <b>Tambah akun</b> → WhatsApp.
              </>
            ),
            tip: CHARACTER_NOTE,
          },
        ],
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
    summary: "Emoji besar, tapback, batal kirim, efek pesan, polling, sampai bubble hijau SMS.",
    sections: [
      {
        id: "imessage",
        title: "Chat iMessage",
        steps: [
          {
            title: "Tulis chat-nya",
            text: (
              <>
                Klik <b>Tambah blok</b>, pilih <b>iMessage</b>, lalu pilih lawan chatnya. Klik <b>Tambah pesan</b>, pilih pengirimnya, lalu tulis
                isinya, dan atur jamnya. Pesan yang isinya emoji saja tampil besar.
              </>
            ),
          },
          {
            title: "Jenis pesan",
            text: (
              <>
                Foto dengan keterangan, video (pakai gambar dan durasi), pesan suara, stiker, lokasi (centang <b>Live</b> kalau dibagikan langsung),
                dokumen, lagu, dan <b>Info sistem</b>.
              </>
            ),
          },
          {
            title: "Advanced per pesan",
            text: (
              <>
                Status <b>Tidak terkirim</b> memunculkan tanda seru merah, <b>Dibaca</b> menampilkan jam dibacanya. Ada juga <b>Diedit</b>,{" "}
                <b>Membalas pesan</b>, tapback, ukuran dan jumlah halaman dokumen, dan <b>Dibatalkan</b> untuk pesan yang batal dikirim.
              </>
            ),
          },
          {
            title: "Efek pesan",
            text: (
              <>
                Pilih <b>Hantaman</b>, <b>Keras</b>, atau <b>Lembut</b>, lalu klik <b>Putar Ulang</b> di HP. <b>Tinta Tidak Terlihat</b> menutup
                pesannya sampai diketuk.
              </>
            ),
          },
          {
            title: "Keadaan chat",
            text: (
              <>
                Pilih tokoh di <b>Mengheningkan pemberitahuan</b>, pilih siapa yang sedang mengetik di <b>Indikator mengetik</b>, atau tulis draf yang
                belum berani dikirim.
              </>
            ),
          },
          {
            title: "Grup, polling, dan SMS",
            text: (
              <>
                Tambahkan orang lalu beri nama grupnya. Polling iMessage tidak punya pertanyaan: isi pilihannya dan siapa yang memilih. Untuk tokoh yang
                tidak pakai iPhone, nyalakan <b>SMS</b> dan bubble-nya jadi hijau. Chat bisa disematkan atau dibisukan.
              </>
            ),
            tip: "SMS tidak punya efek pesan dan tidak bisa diedit.",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pengaturan di menu Karakter",
        steps: [
          {
            title: "Nama kontak, latar, foto",
            text: (
              <>
                Di tab <b>Kontak</b>, atur nama tokoh di HP pemilik. Di tab <b>Ponsel</b>, ganti latar chat. Tokoh juga bisa punya foto khusus iMessage.
              </>
            ),
            tip: CHARACTER_NOTE,
          },
        ],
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
    sections: [
      {
        id: "line",
        title: "Chat LINE",
        steps: [
          {
            title: "Tulis chat-nya",
            text: (
              <>
                Klik <b>Tambah blok</b>, pilih <b>LINE</b>, lalu pilih lawan chatnya. Klik <b>Tambah pesan</b>, pilih pengirimnya, tulis isinya, dan
                atur jamnya.
              </>
            ),
          },
          {
            title: "Jenis pesan",
            text: (
              <>
                Foto dengan keterangan, video (pakai gambar dan durasi), pesan suara, stiker yang tampil besar khas LINE, lokasi (centang <b>Live</b>),
                dokumen, lagu, dan <b>Info sistem</b>.
              </>
            ),
          },
          {
            title: "Advanced per pesan",
            text: (
              <>
                Tulisan <b>Dibaca</b> hanya muncul kalau statusnya Dibaca. Ada juga <b>Diedit</b>, <b>Membalas pesan</b>, reaksi, ukuran dan jumlah
                halaman dokumen, dan <b>Dibatalkan</b> untuk pesan yang ditarik.
              </>
            ),
          },
          {
            title: "Grup dan Pengumuman",
            text: (
              <>
                Tambahkan orang lalu beri nama grupnya. Centang <b>Pengumuman</b> supaya pesannya menempel di atas chat. Di grup, kamu bisa mengatur
                pesan sudah dibaca berapa orang. Chat bisa disematkan atau dibisukan.
              </>
            ),
          },
        ],
      },
      {
        id: "video-call",
        title: "Video call LINE",
        steps: [
          {
            title: "Telepon dan riwayatnya",
            text: (
              <>
                Tambah blok <b>Video call</b>, pilih penelepon dan penerimanya, lalu ganti aplikasinya jadi LINE. Ganti statusnya jadi <b>Selesai</b>{" "}
                dan isi durasinya: riwayatnya langsung masuk ke chat.
              </>
            ),
            tip: "Riwayat telepon muncul di chat pribadi, untuk panggilan yang selesai, tak terjawab, atau ditolak.",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pengaturan di menu Karakter",
        steps: [
          {
            title: "Nama, pesan status, foto, latar",
            text: (
              <>
                Di <b>Media sosial</b>, tambah akun LINE lalu isi nama dan pesan statusnya. Di <b>Profil</b>, pasang foto khusus LINE. Di{" "}
                <b>Ponsel</b>, ganti latar chat.
              </>
            ),
            tip: "Nama di chat LINE mengikuti nama akun LINE, bukan nama kontak.",
          },
        ],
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
    summary: "Angka 1 kuning untuk pesan yang belum dibaca, stiker besar, indikator mengetik, telepon, sampai grup dengan Pengumuman.",
    sections: [
      {
        id: "kakaotalk",
        title: "Chat KakaoTalk",
        steps: [
          {
            title: "Tulis chat-nya",
            text: (
              <>
                Klik <b>Tambah blok</b>, pilih <b>KakaoTalk</b>, lalu pilih lawan chatnya. Klik <b>Tambah pesan</b>, pilih pengirimnya, tulis isinya,
                dan atur jamnya.
              </>
            ),
          },
          {
            title: "Jenis pesan",
            text: (
              <>
                Foto dengan keterangan, video, pesan suara, stiker yang tampil besar tanpa balon chat, lokasi (centang <b>Live</b>), dokumen, lagu, dan{" "}
                <b>Info sistem</b>.
              </>
            ),
          },
          {
            title: "Angka 1 kuning",
            text: (
              <>
                Ganti status pesan jadi <b>Terkirim</b>, dan angka 1 kuning muncul: artinya belum dibaca. Ganti ke <b>Dibaca</b>, angkanya hilang. Di
                grup, angkanya menghitung berapa orang yang belum membaca.
              </>
            ),
          },
          {
            title: "Advanced lainnya",
            text: (
              <>
                <b>Diedit</b>, <b>Membalas pesan</b>, reaksi, ukuran dokumen, dan <b>Dibatalkan</b>. Pilih tokoh di <b>Indikator mengetik</b> supaya
                titik-titiknya muncul.
              </>
            ),
          },
          {
            title: "Grup dan Pengumuman",
            text: (
              <>
                Tambahkan orang lalu beri nama grupnya. Centang <b>Pengumuman</b> supaya pesannya menempel di atas chat. Chat yang disematkan naik ke
                paling atas.
              </>
            ),
          },
        ],
      },
      {
        id: "phone-call",
        title: "Telepon dan video call KakaoTalk",
        steps: [
          {
            title: "Telepon",
            text: (
              <>
                Tambah blok <b>Telepon</b> atau <b>Video call</b>, pilih penelepon dan penerimanya, lalu ganti aplikasinya jadi KakaoTalk.
              </>
            ),
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pengaturan di menu Karakter",
        steps: [
          {
            title: "Nama, pesan status, foto, latar",
            text: (
              <>
                Di <b>Media sosial</b>, tambah akun KakaoTalk lalu isi nama dan pesan statusnya. Di <b>Profil</b>, pasang foto khusus KakaoTalk. Di{" "}
                <b>Ponsel</b>, ganti latar chat.
              </>
            ),
            tip: CHARACTER_NOTE,
          },
        ],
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
