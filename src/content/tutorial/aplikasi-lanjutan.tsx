import Link from "next/link";
import type { AppTutorial } from "./types";

/** Tutorials for the remaining AU Studio applications. Screenshots come from the example story. Keywords use relevant Google Indonesia autocomplete and feature-specific search phrases. */
export const additionalAppTutorials: AppTutorial[] = [
  {
    slug: "fake-chat-telegram",
    youtube: "1D0tGBSGEME",
    name: "Telegram",
    icons: ["telegram"],
    group: "Chat",
    heading: "Cara bikin fake chat Telegram untuk AU: chat, grup, channel dan call",
    description: "Cara bikin fake chat Telegram untuk AU: foto, video bulat, voice note, polling, centang, pesan tersemat, grup, channel, telepon dan profil.",
    keywords: ["fake chat telegram", "fake telegram chat", "fake chat telegram iphone", "fake chat telegram maker", "fake chat grup telegram", "fake telegram channel", "fake video call telegram", "fake telegram poll"],
    summary: "Chat pribadi, grup, channel, semua jenis pesan, status, telepon, video call, profil dan latar chat.",
    intro: "Fake chat Telegram adalah simulasi percakapan Telegram untuk karya fiksi seperti AU. Di AU Studio, kamu dapat membuat chat pribadi atau grup, siaran channel, polling, video bulat, voice note, centang, pesan yang diteruskan, panggilan serta profil karakter. Tulis percakapannya di editor laptop atau HP, lalu lihat hasilnya di layar iPhone simulasi.",
    blocks: ["telegram", "phone-call", "video-call", "notification"],
    sections: [
      {
        id: "telegram",
        title: "Cara membuat fake chat Telegram pribadi",
        steps: [
          {
            title: "Tambah blok Telegram",
            text: (<>
              Buka scene dari sudut pandang pemilik HP, klik <b>Tambah blok</b>, ketik “telegram”, lalu pilih <b>Telegram</b>.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-1",
            alt: "Pilihan Telegram pada menu Tambah blok",
          },
          {
            title: "Tulis percakapan pribadi",
            text: (<>
              Di <b>Peserta</b>, pilih satu lawan bicara. Pemilik HP otomatis ikut. Klik <b>Tambah pesan</b>, pilih pengirim dan jenis Teks, lalu isi pesan dan waktunya. Untuk memindahkan atau menghapus pesan, gunakan panah dan ikon sampah. Tekan ⌘/Ctrl + Enter di kolom pesan untuk menambah pesan berikutnya.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-2",
            alt: "Editor Telegram berisi percakapan pribadi Kinan dan Rere",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Semua jenis pesan Telegram",
        steps: [
          {
            title: "Foto dan video",
            text: (<>
              Di <b>Jenis pesan</b>, pilih <b>Foto</b> atau <b>Video</b>. Pilih gambar sebagai foto atau cuplikan video, isi keterangan jika perlu, dan atur durasi video dalam detik.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-3",
            alt: "Pesan foto martabak dan video di Telegram",
          },
          {
            title: "Video bulat dan voice note",
            text: (<>
              Pilih Video dan isi durasi, lalu di Advanced centang <b>Video bulat</b> untuk bentuk video message khas Telegram. Untuk <b>Pesan suara</b>, pilih pengirim dan isi durasi tanpa perlu mengunggah rekaman.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-4",
            alt: "Video bulat dan pesan suara Telegram dengan durasi",
          },
          {
            title: "Stiker dan kartu lagu",
            text: (<>
              Pilih <b>Stiker</b>, unggah atau pilih gambar stiker dan isi teks bila perlu. Untuk <b>Lagu</b>, tulis judul dan artis dengan format judul — artis dan pilih gambar sampul.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-5",
            alt: "Stiker dan kartu lagu Lampu Kota di chat Telegram",
          },
          {
            title: "Dokumen dan kartu kontak",
            text: (<>
              Pilih <b>Dokumen</b>, tulis nama file, lalu di Advanced isi <b>Ukuran</b> serta <b>Halaman</b>. Untuk <b>Kontak</b>, pilih karakter yang akan dibagikan, atau isi nama kontak jika tidak memilih karakter.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-6",
            alt: "Dokumen Daftar Titipan.pdf dan kontak Pak Joko di Telegram",
          },
          {
            title: "Lokasi biasa, lokasi live dan info sistem",
            text: (<>
              Pilih <b>Lokasi</b> dan isi nama tempat. Centang <b>Live</b> untuk menunjukkan lokasi sedang bergerak. Untuk pemberitahuan di tengah percakapan, pilih <b>Info sistem</b> dan tulis isinya.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-7",
            alt: "Kartu lokasi biasa, lokasi live dan info sistem di Telegram",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Centang, balasan, reaksi dan pengaturan Advanced",
        steps: [
          {
            title: "Centang satu, centang dua dan pesan mengirim",
            text: (<>
              Pindah ke <b>Advanced</b>. Pada pesan pemilik HP, pilih <b>Mengirim (jam)</b>, <b>Terkirim (satu centang)</b>, atau <b>Dibaca (dua centang)</b>. Di Telegram, dua centang menunjukkan pesan sudah dibaca.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-8",
            alt: "Tiga status pesan Telegram: dibaca, terkirim dan mengirim",
          },
          {
            title: "Membalas pesan dan menambahkan reaksi",
            text: (<>
              Pada pesan kedua atau berikutnya, pilih pesan sebelumnya di <b>Membalas pesan</b>. Klik ikon tambah reaksi, pilih karakter dan emoji. Klik emoji yang telah ditambahkan untuk menghapusnya.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-9",
            alt: "Balasan Kinan dengan kutipan pesan dan reaksi emoji Telegram",
          },
          {
            title: "Teruskan dan sematkan pesan",
            text: (<>
              Centang <b>Diteruskan</b>, isi <b>Diteruskan dari</b> dengan nama orang atau channel. Centang <b>Disematkan</b> pada pesan penting supaya muncul di bilah di bawah judul chat; pesan terakhir yang disematkan tampil di sana.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-10",
            alt: "Pesan diteruskan dari Info Kemuning dan bilah Pesan Tersemat",
          },
          {
            title: "Pesan diedit dan dibatalkan",
            text: (<>
              Centang <b>Diedit</b> untuk menampilkan keterangan pesan yang sudah diubah. Centang <b>Dibatalkan</b> untuk menghapus pesan dari tampilan Telegram.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-11",
            alt: "Editor Telegram dengan pesan diedit dan dibatalkan; pesan yang ditarik tidak muncul pada preview",
          },
          {
            title: "Status online dan terakhir dilihat",
            text: (<>
              Di bawah daftar pesan, buka <b>Keterangan di bawah nama</b>. Pilih Otomatis, Online, Terakhir dilihat atau Terakhir dilihat baru-baru ini. Jika memilih waktu tertentu, isi <b>Terakhir dilihat pada</b>.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-12",
            alt: "Pengaturan waktu terakhir dilihat Telegram di Advanced",
          },
          {
            title: "Indikator mengetik",
            text: (<>
              Pada <b>Indikator mengetik di akhir</b>, pilih karakter selain pemilik HP. Keterangan mengetik muncul ketika blok itu ditampilkan. Pilih Tidak ada bila tokoh berhenti mengetik.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-13",
            alt: "Pengaturan indikator mengetik Rere pada blok Telegram",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake chat grup Telegram, polling dan daftar obrolan",
        steps: [
          {
            title: "Buat grup dan beri nama",
            text: (<>
              Tambah blok Telegram, pilih minimal dua orang sebagai lawan chat, lalu isi <b>Nama grup</b>. Tulis pesan dari anggota yang berbeda; nama pengirim dan warna pembeda akan muncul di grup.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-14",
            alt: "Grup Telegram Warga Tower B dengan tiga peserta",
          },
          {
            title: "Buat polling dalam grup",
            text: (<>
              Pilih jenis <b>Polling</b>, isi pertanyaannya, lalu tambah pilihan serta tentukan siapa yang memilih masing-masing. Aktifkan <b>Boleh pilih lebih dari satu</b> agar tokoh bisa memilih beberapa jawaban; jika dimatikan satu orang hanya bisa memilih satu.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-15",
            alt: "Polling Telegram grup dengan dua pilihan dan pemilih",
          },
          {
            title: "Sematkan dan bisukan obrolan",
            text: (<>
              Di bagian pengaturan peserta, aktifkan <b>Disematkan</b> supaya obrolan berada di atas daftar chat, atau <b>Bisu</b> untuk membisukan obrolan. Ketuk kembali di HP preview untuk melihat daftar obrolan.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-16",
            alt: "Daftar obrolan Telegram dengan grup disematkan dan dibisukan",
          },
        ],
      },
      {
        id: "channel",
        title: "Bikin fake channel Telegram",
        steps: [
          {
            title: "Channel dan postingan siaran",
            text: (<>
              Aktifkan <b>Channel (siaran satu arah)</b>, pilih pemilik channel sebagai peserta pertama dan anggota lainnya bila perlu. Isi Nama channel, Deskripsi channel, dan Jumlah pelanggan. Tulis pesan sebagai siaran; di Advanced isi <b>Jumlah dilihat</b> per post, reaksi atau pesan tersemat. Jika jumlah dilihat dikosongkan, simulator menghitungnya dari pelanggan.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-17",
            alt: "Channel Info Kemuning dengan pengumuman, pelanggan, tayangan dan reaksi",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Fake telepon Telegram",
        steps: [
          {
            title: "Panggilan suara Telegram",
            text: (<>
              Pilih <b>Telepon</b>, tentukan penelepon, penerima dan aplikasi Telegram. Pilih status masuk, keluar, berlangsung, selesai, tidak terjawab atau ditolak. Di Advanced, isi durasi detik serta dialog jika diperlukan.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-18",
            alt: "Editor panggilan suara Telegram yang selesai",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake video call Telegram",
        steps: [
          {
            title: "Bikin panggilan video",
            text: (<>
              Pilih <b>Video call</b>, tentukan penelepon dan penerima, pilih Telegram, lalu atur status dan waktu. Isi durasi dan baris <b>Dialog</b> untuk caption saat panggilan berlangsung.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-19",
            alt: "Panggilan video Telegram dengan dialog caption",
          },
          {
            title: "Riwayat panggilan di chat",
            text: (<>
              Setelah panggilan selesai, ditolak atau tak terjawab, buka lagi chat yang sama. Panggilan yang sudah terjadi ditampilkan sebagai bagian dari riwayat chat jika melibatkan peserta itu. Ketuk tab Panggilan dari daftar obrolan untuk melihat riwayat panggilan.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-20",
            alt: "Riwayat panggilan Telegram dan percakapan lanjutan",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Info kontak, profil, dan latar chat Telegram",
        steps: [
          {
            title: "Lihat info kontak dan media",
            text: (<>
              Di HP preview, ketuk nama lawan bicara di atas chat untuk melihat foto profil, nama, status, username, nomor fiktif, bio serta daftar media yang dibagikan. Untuk grup atau channel, layar info menampilkan detail anggota atau pelanggan dan deskripsi channel.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-21",
            alt: "Layar info kontak Telegram Rere",
          },
          {
            title: "Atur akun Telegram dan bio",
            text: (<>
              Di menu <b>Karakter</b>, pilih tokohnya, buka <b>Media sosial</b>, klik Tambah akun dan pilih Telegram. Isi Handle, Nama tampilan dan Bio. Di Profil, isi nomor telepon fiktif bila dibutuhkan; gunakan nomor contoh seperti 0841.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-22",
            alt: "Pengaturan akun Telegram Rere di menu Karakter",
          },
          {
            title: "Foto khusus Telegram",
            text: (<>
              Di tab <b>Profil</b>, pilih Foto profil per aplikasi, klik Tambah foto, lalu Telegram dan pilih gambar. Foto ini dipakai khusus untuk Telegram.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-23",
            alt: "Foto profil Telegram khusus Rere",
          },
          {
            title: "Latar chat Telegram",
            text: (<>
              Pilih tokoh pemilik HP, buka tab <b>Ponsel</b>, cari Latar chat per aplikasi dan pasang gambar Telegram. Pengaturan itu berlaku di semua percakapan Telegram pada HP milik tokoh tersebut. Klik <b>Simpan</b> jika sudah selesai.
            </>),
            shot: "aplikasi/fake-chat-telegram/laptop-24",
            alt: "Pengaturan latar chat Telegram pada ponsel Kinan",
          },
        ],
      },
      {
        id: "notification",
        title: "Fake notifikasi Telegram di layar HP",
        steps: [
          {
            title: "Notifikasi pesan Telegram",
            text: <>Tambah blok <b>Notifikasi</b>, pilih Telegram dan tipe Chat, lalu pilih pengirim serta isi pesan dan waktunya. Notifikasi juga dapat ditambahkan pada blok Lock screen untuk menampilkan beberapa pesan sekaligus.</>,
            shot: "aplikasi/fake-chat-telegram/laptop-25",
            alt: "Notifikasi chat Telegram dari Rere di HP preview",
          },
        ],
      },
    ],
    faq: [
      { q: "Apakah fake chat Telegram di AU Studio terhubung ke Telegram asli?", a: "Tidak. Semua pesan, channel, panggilan dan profil adalah simulasi untuk cerita fiksi. Tidak ada pesan yang dikirim ke Telegram asli." },
      { q: "Apa beda grup dan channel Telegram?", a: "Grup berisi beberapa peserta yang mengirim pesan. Channel merupakan siaran satu arah dengan jumlah pelanggan dan tayangan post yang dapat diisi." },
      { q: "Bisa bikin video bulat, polling dan pesan tersemat Telegram?", a: "Bisa. Pilih jenis Video dan centang Video bulat di Advanced. Untuk polling, pilih Polling sebagai jenis pesan. Centang Disematkan pada pesan penting untuk menampilkan bilah pesan tersemat." },
      { q: "Bisa membuat fake chat Telegram dari HP?", a: "Bisa. Buka AU Studio Lite di go.hubbit.city. Pengaturan blok Telegram sama dengan versi laptop." },
      { q: "Bagaimana cara mengunduh simulasi Telegram?", a: "Klik Unduh PNG di HP preview dan pilih ukuran gambar. Untuk mengunduh semua layar dalam satu bab, gunakan Preview → Satu bab dan simpan file ZIP." },
    ],
  },
  {
    slug: "fake-chat-discord",
    youtube: "F9yLwzynF2U",
    name: "Discord",
    icons: ["discord"],
    group: "Chat",
    heading: "Cara bikin fake chat Discord untuk AU: server, channel, voice dan DM",
    description: "Cara bikin fake chat Discord untuk AU: server teks dan suara, role warna, anggota, profil, DM, grup, foto, voice note, balasan dan reaksi.",
    keywords: ["fake chat discord", "fake discord dm", "fake discord message", "fake discord server", "fake chat discord maker", "fake discord chat editor", "fake discord voice channel", "fake discord profile"],
    summary: "Server, channel teks dan suara, peran, status anggota, DM, jenis pesan, grup, profil dan notifikasi.",
    intro: "Fake chat Discord adalah simulasi server dan percakapan Discord untuk AU, misalnya cerita mabar, komunitas atau teman online. AU Studio menyediakan pengaturan server, channel teks, voice channel, role berwarna, status anggota, profil, DM pribadi dan grup. Isi adegannya di editor, lalu lihat hasilnya langsung di HP preview.",
    blocks: ["discord-message", "discord", "notification"],
    sections: [
      {
        id: "server-discord",
        title: "Cara bikin fake server Discord di halaman Detail",
        steps: [
          {
            title: "Tambah server dan channel teks",
            text: (<>
              Buka <b>Detail</b>, gulir ke Server Discord, klik <b>Tambah server</b>, isi nama server, dan pilih ikon. Pada bagian Channel, klik tombol + Channel, pilih Teks dan beri nama seperti umum atau cari-tim. Gunakan ikon sampah untuk menghapus channel yang tidak diperlukan.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-1",
            alt: "Pengaturan server Markas Mabar beserta ikon dan channel teks",
          },
          {
            title: "Peran, warna dan status anggota",
            text: (<>
              Di bagian <b>Peran (warna nama)</b>, tambah peran seperti Admin atau Support, tentukan warna nama. Di <b>Anggota dan perannya</b>, pilih karakter, peran, status Online, Idle, Jangan ganggu atau Offline, serta <b>Status kustom</b>.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-2",
            alt: "Pengaturan peran Discord dan anggota dengan status serta warna",
          },
          {
            title: "Voice channel Discord dan indikator berbicara",
            text: (<>
              Tambah Channel, pilih <b>Suara</b> dan beri nama. Pilih siapa yang ada di dalam voice channel, lalu di <b>Sedang bicara</b> pilih karakter yang aktif berbicara atau Tidak ada yang bicara. Ketuk channel suara di HP preview untuk melihat daftar peserta dan penanda hijau.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-3",
            alt: "Pengaturan voice channel, peserta dan karakter yang sedang berbicara",
          },
        ],
      },
      {
        id: "discord-message",
        title: "Chat channel Discord",
        steps: [
          {
            title: "Pilih blok Chat channel Discord",
            text: (<>
              Buka scene dari sudut pandang tokoh, klik <b>Tambah blok</b>, cari “discord”, lalu pilih <b>Chat channel Discord</b>. Siapkan server dulu di Detail agar tersedia di pemilih.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-4",
            alt: "Menu Tambah blok menampilkan DM Discord dan Chat channel Discord",
          },
          {
            title: "Pilih server, channel dan tulis pesan",
            text: (<>
              Pilih Server dan Channel teks, lalu klik <b>Tambah pesan</b>. Pilih tokoh penulis, atur waktu serta isi pesan. Gunakan panah untuk mengubah urutan dan ikon sampah untuk menghapusnya. Tambahkan blok baru dengan channel sama ketika perlu melanjutkan percakapan pada waktu berbeda.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-5",
            alt: "Pesan tiga anggota di channel teks umum Discord",
          },
          {
            title: "Balasan dan reaksi pada channel teks",
            text: (<>
              Buka <b>Advanced</b>, pilih pesan sebelumnya di <b>Membalas</b>. Di <b>Reaksi</b>, tuliskan emoji diikuti jumlah reaksi, misalnya 🔥3 😭1, pisahkan dengan spasi. Pesan menampilkan kutipan dan angka reaksi.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-6",
            alt: "Advanced chat channel Discord dengan kutipan balasan serta jumlah reaksi",
          },
          {
            title: "Lihat daftar anggota server",
            text: (<>
              Ketuk ikon anggota pada header channel untuk menampilkan daftar anggota berdasarkan peran dan status. Anggota offline tampil terpisah.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-7",
            alt: "Daftar anggota Discord dikelompokkan berdasarkan peran",
          },
          {
            title: "Buka profil anggota server",
            text: (<>
              Ketuk nama atau foto tokoh di channel atau daftar anggota untuk membuka profil. Nama, handle, bio, peran, warna, status dan foto mengikuti pengaturan server serta karakter.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-8",
            alt: "Profil Discord Bagas dengan role Support Andalan dan status kustom",
          },
        ],
      },
      {
        id: "discord",
        title: "Cara bikin fake DM Discord",
        steps: [
          {
            title: "Pesan pribadi Discord",
            text: (<>
              Tambah blok <b>DM Discord</b>, pilih lawan bicara di Peserta. Pemilik HP otomatis ikut. Klik <b>Tambah pesan</b>, pilih pengirim dan waktu, lalu tulis teks. Kamu juga bisa menambah pesan dengan ⌘/Ctrl + Enter di kolom pesan.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-9",
            alt: "Percakapan pribadi Discord Bagas dan Rere",
          },
          {
            title: "Foto dan video",
            text: (<>
              Pilih Foto atau Video pada <b>Jenis pesan</b>, pilih gambar dari aset, tambahkan keterangan. Untuk Video, atur durasi dalam detik supaya tampil sebagai simulasi klip.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-10",
            alt: "Pesan foto martabak dan video dalam DM Discord",
          },
          {
            title: "Pesan suara dan stiker",
            text: (<>
              Pilih <b>Pesan suara</b> dan isi durasi. Untuk <b>Stiker</b>, pilih gambar stiker atau isi teks jika dibutuhkan.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-11",
            alt: "Pesan suara dan stiker dalam DM Discord",
          },
          {
            title: "Lokasi dan lagu",
            text: (<>
              Pilih <b>Lokasi</b>, isi nama tempat dan centang Live jika lokasi bergerak. Untuk <b>Lagu</b>, isi judul — artis dan pilih sampul.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-12",
            alt: "DM Discord berisi lokasi dan kartu lagu",
          },
          {
            title: "Dokumen dan info sistem",
            text: (<>
              Pilih <b>Dokumen</b>, isi nama file, ukuran dan jumlah halaman di Advanced. Pilih <b>Info sistem</b> untuk membuat keterangan peristiwa.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-13",
            alt: "DM Discord dengan dokumen dan info sistem",
          },
          {
            title: "Balasan, reaksi, status dan pesan diubah",
            text: (<>
              Di <b>Advanced</b>, pilih Membalas pesan untuk mengutip pesan sebelumnya. Gunakan ikon tambah reaksi untuk memilih karakter dan emoji. Isi status pengiriman; Discord tidak menampilkan centang baca seperti WhatsApp. Centang Diedit atau Dibatalkan untuk mengubah keadaan pesan.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-14",
            alt: "Advanced DM Discord dengan balasan, reaksi dan pesan dibatalkan",
          },
          {
            title: "Indikator mengetik",
            text: (<>
              Pada <b>Indikator mengetik di akhir</b>, pilih lawan bicara yang sedang mengetik. Pilih Tidak ada untuk menghentikannya.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-15",
            alt: "Pengaturan penulis indikator mengetik pada DM Discord",
          },
          {
            title: "Grup DM Discord",
            text: (<>
              Tambah blok DM Discord, pilih dua orang atau lebih sebagai lawan chat, beri nama grup dan susun percakapan dari masing-masing anggota. Aktifkan Disematkan dan Bisu sesuai alur cerita.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-16",
            alt: "Grup Discord Tim Ranked dengan tiga tokoh",
          },
          {
            title: "Daftar pesan pribadi Discord",
            text: (<>
              Di HP preview, kembali ke daftar server lalu ketuk ikon Pesan langsung untuk melihat DM dan grup yang sudah dibuat.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-17",
            alt: "Daftar pesan pribadi dan grup DM Discord",
          },
        ],
      },
      {
        id: "notification",
        title: "Notifikasi Discord",
        steps: [
          {
            title: "Notifikasi pesan Discord",
            text: (<>
              Pilih blok <b>Notifikasi</b>, tentukan tipe Chat, aplikasi Discord, waktu, pengirim serta isi pesan. Untuk menampilkan beberapa notifikasi sekaligus, gunakan blok Lock screen.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-18",
            alt: "Notifikasi chat Discord dari Rere di HP preview",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Profil, foto dan latar Discord",
        steps: [
          {
            title: "Nama akun Discord dan bio",
            text: (<>
              Pilih menu <b>Karakter</b>, buka tokoh yang diinginkan, pilih Media sosial, klik Tambah akun dan pilih Discord. Isi Handle, Nama tampilan dan Bio untuk profilnya. Peran dan status Discord diatur pada server di menu Detail.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-19",
            alt: "Akun Discord Bagas dengan handle dan bio",
          },
          {
            title: "Foto khusus Discord",
            text: (<>
              Di tab <b>Profil</b>, bagian Foto profil per aplikasi, klik Tambah foto dan pilih Discord. Pilih foto karakter yang ingin ditampilkan di aplikasi tersebut.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-20",
            alt: "Foto profil khusus Discord di menu Karakter Bagas",
          },
          {
            title: "Latar chat Discord",
            text: (<>
              Pilih pemilik HP, buka tab <b>Ponsel</b>, bagian Latar chat per aplikasi, dan tambahkan gambar Discord. Klik Simpan untuk menyimpan perubahan.
            </>),
            shot: "aplikasi/fake-chat-discord/laptop-21",
            alt: "Pengaturan latar DM Discord pada ponsel Bagas",
          },
        ],
      },
    ],
    faq: [
      { q: "Apakah fake Discord ini terhubung ke Discord asli?", a: "Tidak. Semua server, profil, channel dan pesan merupakan simulasi untuk cerita fiksi seperti AU." },
      { q: "Bagaimana cara membuat server dan voice channel Discord untuk AU?", a: "Buka Detail, tambah server, lalu buat channel teks dan suara. Untuk voice channel, pilih peserta dan siapa yang sedang bicara." },
      { q: "Apa beda Chat channel Discord dan DM Discord?", a: "Chat channel menampilkan pesan dalam channel teks di server, dengan role, status anggota, balasan dan jumlah reaksi. DM Discord digunakan untuk pesan pribadi atau grup." },
      { q: "Bisa membuat fake chat Discord dari HP?", a: "Bisa. Buka AU Studio Lite di go.hubbit.city. Blok Discord dan pengaturan yang tersedia sama dengan versi laptop." },
      { q: "Bagaimana cara mengunduh fake Discord?", a: "Klik Unduh PNG di HP preview dan pilih ukuran gambar. Untuk mengunduh satu bab, gunakan Preview → Satu bab dan simpan file ZIP." },
    ],
  },
  {
    slug: "fake-chat-snapchat",
    youtube: "Uz82uAlwAWw",
    name: "Snapchat",
    icons: ["snapchat"],
    group: "Chat",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake snapchat", "fake snapchat streak", "fake snapchat streak screenshot",
    // "fake snapchat story", "fake snapchat screenshot", "snapchat fake group chat", "fake snapchat text caption").
    heading: "Cara bikin fake Snapchat: chat, streak, Snap, dan Story",
    description:
      "Cara bikin fake Snapchat untuk AU: chat dengan streak 🔥 dan emoji teman, Snap foto dan video, tangkapan layar, Story dengan penonton, sampai chat grup.",
    keywords: ["fake snapchat", "fake snapchat chat", "fake snapchat streak", "fake snapchat story", "fake snapchat screenshot", "snapchat fake group chat", "fake snapchat text caption"],
    summary: "Chat dengan streak dan emoji teman, Snap foto dan video, tangkapan layar, Story, chat hilang, sampai grup.",
    intro:
      "Fake Snapchat adalah simulasi tampilan Snapchat untuk cerita fiksi seperti AU: chat yang hilang setelah dilihat, streak 🔥, emoji teman, Snap yang dibuka atau di-screenshot, sampai Story. Di AU Studio, kamu menulis semuanya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake Snapchat satu per satu.",
    blocks: ["snapchat", "snap"],
    sections: [
      {
        id: "snapchat",
        title: "Cara bikin fake chat Snapchat dengan streak",
        steps: [
          {
            title: "Tambah blok Chat Snapchat",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “snap”, lalu pilih <b>Chat Snapchat</b>. Blok <b>Snap</b> untuk
                foto dan video ada di menu yang sama.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-1",
            alt: "Menu Tambah blok dengan pencarian snap: Chat Snapchat dan Snap",
          },
          {
            title: "Peserta, streak, emoji teman, dan chat hilang",
            text: (
              <>
                Pilih lawan chat di <b>Peserta</b>, lalu tulis pesannya. Di baris yang sama, isi <b>Streak 🔥</b> (jumlah hari), nyalakan{" "}
                <b>Hampir habis ⌛</b> kalau streak-nya mau putus, dan pilih <b>Emoji teman</b>, misalnya 💛 Saling #1. <b>Chat hilang</b> mengatur kapan
                chat terhapus: setelah dilihat, 24 jam, 7 hari, atau tidak pernah.
              </>
            ),
            tip: "Streak dan emoji teman tampil di daftar chat dan di profil teman.",
            shot: "aplikasi/fake-chat-snapchat/laptop-2",
            alt: "Blok Chat Snapchat dengan streak 128, emoji teman Saling #1, dan Chat hilang 24 jam",
          },
        ],
      },
      {
        id: "snap",
        title: "Fake Snap: foto, video, tangkapan layar, dan Story",
        steps: [
          {
            title: "Kirim Snap foto",
            text: (
              <>
                Tambah blok <b>Snap</b>. Pilih <b>Pengirim</b>, penerima di <b>Dikirim ke</b>, lalu foto Snap-nya. Tulis <b>Teks di atas foto</b>, dan
                atur <b>Timer (detik)</b>: 0 berarti tanpa batas. Snap yang belum dibuka tampil sebagai “Snap Baru” di daftar chat penerima.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-3",
            alt: "Snap foto martabak dari Rere, tampil sebagai Snap Baru di daftar chat Snapchat Kinan",
          },
          {
            title: "Dibuka dan tangkapan layar",
            text: (
              <>
                Di <b>Advanced</b>, pilih <b>Status di penerima</b>: Terkirim belum dibuka, Sudah dibuka, Diputar ulang, atau Tertunda (belum berteman).
                Nyalakan <b>Penerima mengambil tangkapan layar</b>, dan chat pengirim menampilkan pemberitahuan screenshot. <b>Disimpan di chat</b>{" "}
                menyimpan Snap-nya di chat.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-4",
            alt: "Snap yang sudah dibuka dan di-screenshot: Renata mengambil tangkapan layar Snap",
          },
          {
            title: "Snap video dan teks besar",
            text: (
              <>
                Ganti <b>Jenis</b> jadi <b>Video dengan suara</b> (ikon ungu) atau <b>Video tanpa suara</b> (ikon merah, seperti foto). Di{" "}
                <b>Gaya teks</b>, pilih <b>Strip gelap</b> khas Snapchat atau <b>Teks besar</b>, lalu geser teksnya langsung di HP.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-5",
            alt: "Snap video dengan suara dan teks besar, tampil di chat sebagai Snap yang diputar ulang",
          },
          {
            title: "Snap ke Story",
            text: (
              <>
                Kosongkan <b>Dikirim ke</b> dan nyalakan <b>Ke Story (24 jam)</b>, atau nyalakan <b>Juga ke Story</b> untuk Snap yang dikirim ke teman
                sekaligus. Di <b>Advanced</b>, isi <b>Sudah dilihat oleh</b>: daftar penonton tampil saat pengirim membuka Story-nya sendiri.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-6",
            alt: "Fake Snapchat Story milik Kinan dengan teks hujan terus dan 2 penonton",
          },
        ],
      },
      {
        id: "pesan",
        title: "Pesan disimpan, dihapus, dan sedang mengetik",
        steps: [
          {
            title: "Jenis pesan dan pengaturannya",
            text: (
              <>
                Selain teks, pesan di chat Snapchat bisa berupa foto, video, voice note, stiker, lokasi, lagu, atau dokumen. Di <b>Advanced</b>, centang{" "}
                <b>Disimpan</b> supaya pesan tidak hilang, <b>Diedit</b> untuk pesan yang diubah, dan <b>Dibatalkan</b> untuk pesan yang dihapus:
                chat menampilkan “Kamu menghapus Chat”. Pilih tokoh di <b>Indikator mengetik di akhir</b> untuk tanda sedang mengetik.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-7",
            alt: "Chat Snapchat dengan foto yang disimpan, voice note, stiker, pesan Diedit, Kamu menghapus Chat, dan tanda mengetik",
          },
        ],
      },
      {
        id: "layar-snapchat",
        title: "Daftar chat dan profil teman",
        steps: [
          {
            title: "Daftar chat dengan streak",
            text: (
              <>
                Di HP preview, buka tab Chat Snapchat. Tiap baris menampilkan status terakhir (Snap Baru, Sedang mengetik, Dibuka), waktu, jumlah
                streak 🔥, dan emoji teman.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-8",
            alt: "Fake daftar chat Snapchat: Renata Wijaya sedang mengetik dengan streak 128 dan emoji kuning",
          },
          {
            title: "Profil teman",
            text: (
              <>
                Ketuk nama teman di bagian atas chat untuk membuka profilnya: tombol Snap, Chat, Telepon, Video, foto yang <b>Disimpan di Chat</b>, dan
                Charms seperti jumlah hari streak dan Besties.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-9",
            alt: "Profil Snapchat Renata Wijaya dengan Disimpan di Chat dan Charms 128 hari streak",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake chat grup Snapchat",
        steps: [
          {
            title: "Bikin grup",
            text: (
              <>
                Tambahkan dua orang atau lebih di <b>Peserta</b>, lalu isi nama grupnya. Nama pengirim tampil berwarna di atas tiap pesan, seperti di
                Snapchat.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-10",
            alt: "Fake chat grup Snapchat Kos Lama dengan pesan dari Rere, Bagas, dan Kinan",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Akun Snapchat, foto profil, dan latar chat",
        steps: [
          {
            title: "Akun Snapchat",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → Snapchat. Isi username (handle), nama
                tampilan, dan <b>Snapscore</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-11",
            alt: "Akun Snapchat Renata Wijaya dengan handle rere.wjy, nama tampilan Rere, dan Snapscore",
          },
          {
            title: "Foto profil khusus Snapchat",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Snapchat.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-12",
            alt: "Foto profil per aplikasi: foto khusus Snapchat untuk Rere",
          },
          {
            title: "Latar chat Snapchat",
            text: (
              <>
                Pilih pemilik HP, buka tab <b>Ponsel</b>, lalu di <b>Latar chat per aplikasi</b> pasang gambar untuk Chat Snapchat. Jangan lupa klik{" "}
                <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-13",
            alt: "Latar chat per aplikasi di ponsel Kinan: gambar untuk Chat Snapchat",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake Snapchat ini terhubung ke Snapchat asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan Snapchat untuk karya fiksi seperti AU. Tidak ada Snap atau chat yang dikirim.",
      },
      {
        q: "Bagaimana cara bikin fake streak Snapchat?",
        a: "Di blok Chat Snapchat, isi Streak 🔥 dengan jumlah harinya. Nyalakan Hampir habis ⌛ kalau streak-nya hampir putus. Angkanya tampil di daftar chat dan di profil teman.",
      },
      {
        q: "Bisa bikin pemberitahuan screenshot Snapchat?",
        a: "Bisa. Di blok Snap, buka Advanced, pilih status Sudah dibuka, lalu nyalakan Penerima mengambil tangkapan layar. Chat pengirim menampilkan pemberitahuannya.",
      },
      {
        q: "Bisa bikin fake Snapchat Story?",
        a: "Bisa. Tambah blok Snap, nyalakan Ke Story (24 jam), lalu isi Sudah dilihat oleh untuk daftar penontonnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake Snapchat jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-tiktok",
    youtube: "KHrBSOWZ6Ko",
    name: "TikTok",
    icons: ["tiktok"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake tiktok", "fake tiktok video", "fake tiktok post", "fake tiktok comment",
    // "fake tiktok comment section", "fake tiktok comment reply", "fake tiktok dm", "fake tiktok profile", "fake tiktok for au").
    heading: "Cara bikin fake TikTok: video, komentar, DM, dan profil",
    description:
      "Cara bikin fake TikTok untuk AU: video FYP dengan like dan komentar, balasan komentar, mode foto, video balasan, DM TikTok, notifikasi follow, sampai profil.",
    keywords: ["fake tiktok", "fake tiktok video", "fake tiktok post", "fake tiktok comment", "fake tiktok dm", "fake tiktok profile", "fake tiktok for au"],
    summary: "Video FYP dengan statistik, komentar dan balasan, mode foto, video balasan komentar, DM, notifikasi follow, sampai profil.",
    intro:
      "Fake TikTok adalah simulasi tampilan TikTok untuk cerita fiksi seperti AU: video di For You lengkap dengan like, komentar, dan repost, sampai DM dan profil kreator. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake TikTok satu per satu, dari video pertama sampai halaman profil.",
    blocks: ["tiktok-video"],
    sections: [
      {
        id: "tiktok-video",
        title: "Cara bikin fake video TikTok",
        steps: [
          {
            title: "Tambah blok Video TikTok",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “tiktok”, lalu pilih <b>Video TikTok</b>. Di menu yang sama ada{" "}
                <b>Direct message</b>, <b>Mulai mengikuti</b>, dan <b>Buka profil</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-1",
            alt: "Menu Tambah blok dengan pencarian tiktok: Direct message, Video TikTok, Mulai mengikuti, dan Buka profil",
          },
          {
            title: "Sampul, kreator, dan keterangan",
            text: (
              <>
                Pilih <b>Sampul</b> (gambar videonya), <b>Kreator</b>, dan <b>Waktu</b>. Tulis <b>Keterangan</b> lengkap dengan #tagar dan @nama
                pengguna. HP preview langsung menampilkan video di For You dengan nama kreator, keterangan, dan suaranya.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-2",
            alt: "Blok Video TikTok Bagas dengan sampul pintu unit 1208, tampil sebagai fake video TikTok di iPhone",
          },
          {
            title: "Suka, repost, dan statistik",
            text: (
              <>
                Di <b>Advanced</b>, isi <b>Suara</b>, <b>Lokasi</b>, dan angka <b>Interaksi</b>: suka, komentar, favorit, dibagikan, dan tayangan.
                Pilih tokoh di <b>Diposting ulang oleh</b> (tampil di atas nama kreator) dan <b>Disukai oleh</b> (kreatornya dapat notifikasi).
                Nyalakan <b>Disematkan di profil</b> untuk video yang dipin.
              </>
            ),
            tip: "Komentar 0 berarti sesuai jumlah komentar yang ditulis. Tayangan 0 dihitung dari jumlah suka.",
            shot: "aplikasi/fake-tiktok/laptop-3",
            alt: "Tab Advanced Video TikTok: Diposting ulang oleh Rere, Disukai oleh Kinan, dan pengaturan komentar",
          },
          {
            title: "Komentar dan balasannya",
            text: (
              <>
                Di bagian <b>Komentar</b>, klik <b>Tambah komentar</b>, pilih penulisnya, lalu tulis isinya. Klik <b>Balas</b> di sebuah komentar untuk
                membuat balasan. Di Advanced, atur jumlah suka tiap komentar, <b>Disukai kreator</b>, dan <b>Disematkan</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-4",
            alt: "Daftar komentar video TikTok: komentar Rere, balasan Bagas, dan komentar Kinan",
          },
          {
            title: "Mode foto",
            text: (
              <>
                Tambahkan gambar di <b>Foto tambahan</b>, dan videonya berubah jadi postingan mode foto yang bisa digeser.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-5",
            alt: "Postingan mode foto TikTok Kinan dengan tiga foto dan suara Lampu Kota",
          },
          {
            title: "Video balasan komentar",
            text: (
              <>
                Nyalakan <b>Balasan untuk komentar</b>, lalu pilih penulis dan isi komentarnya. Komentar itu tampil sebagai stiker di video, seperti
                video jawaban di TikTok.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-6",
            alt: "Video TikTok balasan komentar dengan stiker komentar INI KINAN BUKAN SIH",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake komentar TikTok yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Kalau komentar baru muncul di adegan berikutnya, tambah blok <b>Komentar</b>, pilih <b>TikTok</b> dan video yang dikomentari, lalu tulis
                komentarnya. HP preview membuka lembar komentar video itu, lengkap dengan jumlah komentarnya.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-7",
            alt: "Blok Komentar untuk video TikTok Bagas, tampil sebagai lembar 412 komentar di iPhone",
          },
        ],
      },
      {
        id: "direct-message",
        title: "Fake DM TikTok",
        steps: [
          {
            title: "Kirim pesan dan bagikan video",
            text: (
              <>
                Tambah blok <b>Direct message</b>, ganti <b>Aplikasi</b> jadi TikTok, lalu pilih lawan chat. Ganti jenis pesan jadi <b>Postingan</b> untuk
                membagikan video TikTok di cerita. DM TikTok juga punya <b>Runtunan 🔥</b>, <b>Permintaan pesan</b>, reaksi, dan balasan.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-8",
            alt: "Fake DM TikTok Kinan dan Bagas yang membagikan video, dengan reaksi tertawa",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi follow TikTok",
        steps: [
          {
            title: "Mulai mengikuti",
            text: (
              <>
                Tambah blok <b>Mulai mengikuti</b>, pilih TikTok, lalu tokoh yang mengikuti dan yang diikuti. Kalau yang diikuti pemilik HP, notifikasi
                “mulai mengikuti kamu” muncul di Kotak Masuk TikTok.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-9",
            alt: "Notifikasi Pengikut baru di TikTok: Bagas mulai mengikuti kamu",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake profil TikTok",
        steps: [
          {
            title: "Buka profil",
            text: (
              <>
                Tambah blok <b>Buka profil</b>, pilih TikTok dan tokohnya. Profil menampilkan jumlah mengikuti, pengikut, dan suka, bio, serta grid video.
                Klik <b>Isi otomatis</b> atau <b>Unggah banyak foto</b> untuk mengisi video lama tanpa membuat blok baru.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-10",
            alt: "Fake profil TikTok Bagas dengan 211 mengikuti, 12,3K pengikut, dan grid video",
          },
          {
            title: "Akun TikTok di menu Karakter",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → TikTok. Isi handle, nama tampilan, bio,
                tautan, jumlah pengikut, dan yang diikuti. Nyalakan <b>Terverifikasi</b> atau <b>Privat</b> kalau perlu.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-11",
            alt: "Akun TikTok Bagas: handle bagasmahendra, 12.300 pengikut, dan bio UI designer",
          },
          {
            title: "Foto profil khusus TikTok",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → TikTok. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-12",
            alt: "Foto profil per aplikasi: foto khusus TikTok untuk Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake TikTok ini terhubung ke TikTok asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan TikTok untuk karya fiksi seperti AU. Tidak ada video yang diunggah ke TikTok.",
      },
      {
        q: "Bagaimana cara bikin fake komentar TikTok?",
        a: "Tulis komentarnya di bagian Komentar blok Video TikTok, lalu klik Balas untuk balasan. Untuk komentar yang muncul belakangan di cerita, pakai blok Komentar dan pilih videonya.",
      },
      {
        q: "Bisa bikin fake DM TikTok?",
        a: "Bisa. Tambah blok Direct message dan ganti aplikasinya jadi TikTok. Pesannya bisa berupa teks, foto, atau video TikTok yang dibagikan.",
      },
      {
        q: "Bisa bikin fake profil TikTok lengkap dengan video?",
        a: "Bisa. Blok Buka profil menampilkan profil tokoh lengkap dengan grid videonya. Isi otomatis atau Unggah banyak foto menambahkan video lama tanpa membuat blok baru.",
      },
      {
        q: "Bagaimana cara menyimpan fake TikTok jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 4:5 untuk feed Instagram. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-threads",
    youtube: "HPDXPTyniJE",
    name: "Threads",
    icons: ["threads"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake threads", "fake threads post", "fake threads post generator",
    // "fake comment threads", "fake threads chat").
    heading: "Cara bikin fake Threads: post, utas balasan, polling, dan profil",
    description:
      "Cara bikin fake Threads untuk AU: post dengan foto dan topik, utas balasan, polling, kutipan, repost, notifikasi Aktivitas, sampai profil akun Threads.",
    keywords: ["fake threads", "fake threads post", "fake threads post generator", "fake comment threads", "fake threads au", "threads au"],
    summary: "Post dengan foto dan topik, utas balasan, polling, kutipan, repost, notifikasi Aktivitas, sampai profil.",
    intro:
      "Fake Threads adalah simulasi tampilan Threads untuk cerita fiksi seperti AU: post dengan foto, utas balasan yang bersambung, polling, sampai kutipan dan repost. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake Threads satu per satu, dari post pertama sampai halaman profil.",
    blocks: ["threads-post"],
    sections: [
      {
        id: "threads-post",
        title: "Cara bikin fake post Threads",
        steps: [
          {
            title: "Tambah blok Post Threads",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “threads”, lalu pilih <b>Post Threads</b>.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-1",
            alt: "Menu Tambah blok dengan pencarian threads: Post Threads dan Buka profil",
          },
          {
            title: "Akun, isi, dan foto",
            text: (
              <>
                Pilih <b>Akun</b> dan <b>Waktu</b>, lalu tulis <b>Isi</b> post-nya. Batasnya 500 karakter, seperti Threads asli. Tambahkan <b>Foto</b>{" "}
                kalau perlu. HP preview langsung menampilkan post di halaman Utas.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-2",
            alt: "Blok Post Threads milik Kinan dengan foto martabak, tampil sebagai fake post Threads di iPhone",
          },
          {
            title: "Topik, statistik, dan utas balasan",
            text: (
              <>
                Di <b>Advanced</b>, pilih <b>Topik</b> yang tampil di sebelah nama akun, misalnya “› Kehidupan Apartemen”, lalu isi angka suka, balasan,
                repost, dan kutipan. Pilih tokoh di <b>Disukai oleh</b>. Di <b>Utas balasan</b>, klik <b>Tambah balasan</b>, lalu klik <b>Balas</b>{" "}
                di sebuah balasan untuk balasan yang bersambung.
              </>
            ),
            tip: "Pemilik HP di Disukai oleh berarti tombol hatinya sudah merah.",
            shot: "aplikasi/fake-threads/laptop-3",
            alt: "Utas balasan Threads: balasan Bagas dan balasan Rere yang bersambung di bawahnya",
          },
          {
            title: "Polling",
            text: (
              <>
                Klik <b>Tambah polling</b>, isi pilihan dan jumlah suaranya, lalu atur <b>Sisa waktu (jam, 0 = selesai)</b>. Tandai <b>Pilihan saya</b>{" "}
                untuk pilihan pemilik HP: di HP tampil dengan tanda centang.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-4",
            alt: "Fake polling Threads Bagas: Manis keju 56% dengan centang dan Telor spesial 44%",
          },
          {
            title: "Kutipan dan repost",
            text: (
              <>
                Di <b>Mengutip post</b>, pilih post Threads lain di cerita, dan post itu tampil di dalam kutipan. Pilih tokoh di{" "}
                <b>Diposting ulang oleh</b> untuk keterangan “memposting ulang” di atas post.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-5",
            alt: "Post Threads Rere yang mengutip post Kinan beserta fotonya",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Balasan Threads yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Kalau balasan baru muncul di adegan berikutnya, tambah blok <b>Komentar</b>, pilih <b>Threads</b> dan post tujuannya, lalu tulis
                balasannya.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-6",
            alt: "Blok Komentar Threads: balasan Kinan muncul di bawah utas post-nya",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Notifikasi Aktivitas Threads",
        steps: [
          {
            title: "Mulai mengikuti dan Aktivitas",
            text: (
              <>
                Tambah blok <b>Mulai mengikuti</b>, pilih Threads, lalu tokoh yang mengikuti dan yang diikuti. Tab <b>Aktivitas</b> di HP pemilik
                mengumpulkan semuanya: yang mengikuti, mengutip, menyebut, dan membalas.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-7",
            alt: "Tab Aktivitas Threads: Bagas mengikuti Anda, Rere mengutip utas, dan balasan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake profil Threads",
        steps: [
          {
            title: "Buka profil",
            text: (
              <>
                Tambah blok <b>Buka profil</b>, pilih Threads dan tokohnya. Profil menampilkan nama, handle, bio, jumlah pengikut, serta tab Threads,
                Balasan, dan Repost. Klik <b>Isi otomatis</b>, <b>Unggah banyak foto</b>, atau <b>Tulis banyak</b> untuk mengisi post lama tanpa membuat
                blok baru.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-8",
            alt: "Fake profil Threads Bagas Mahendra dengan bio, 3.400 pengikut, dan post polling",
          },
          {
            title: "Akun Threads di menu Karakter",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → Threads. Isi handle, nama tampilan, bio, dan
                jumlah pengikut. Nyalakan <b>Terverifikasi</b> atau <b>Privat</b> kalau perlu.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-9",
            alt: "Akun Threads Bagas: handle bagasmahendra, 3.400 pengikut, dan bio",
          },
          {
            title: "Foto profil khusus Threads",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Threads. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-10",
            alt: "Foto profil per aplikasi: foto khusus Threads untuk Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake Threads ini terhubung ke Threads asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan Threads untuk karya fiksi seperti AU. Tidak ada post yang diunggah ke Threads.",
      },
      {
        q: "Bisa bikin utas balasan yang bersambung?",
        a: "Bisa. Di Utas balasan, klik Tambah balasan, lalu klik Balas di sebuah balasan. Balasan berikutnya tampil bersambung di bawahnya.",
      },
      {
        q: "Bisa bikin fake polling Threads?",
        a: "Bisa. Klik Tambah polling di blok Post Threads, isi pilihan dan jumlah suaranya, lalu atur sisa waktunya. Pilihan pemilik HP ditandai lewat Pilihan saya.",
      },
      {
        q: "Bisa bikin fake post Threads dari HP?",
        a: "Bisa. Buka AU Studio versi HP di go.hubbit.city. Blok Post Threads-nya sama dengan versi laptop.",
      },
      {
        q: "Bagaimana cara menyimpan fake Threads jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 4:5 untuk feed Instagram atau 9:16 untuk TikTok. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-youtube",
    youtube: "ns5tMUSw3kI",
    name: "YouTube",
    icons: ["youtube"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake youtube", "fake youtube comment", "fake youtube comment reply",
    // "fake youtube channel", "fake youtube video", "fake youtube shorts", "fake youtube live chat").
    heading: "Cara bikin fake YouTube: video, Shorts, live chat, dan komentar",
    description:
      "Cara bikin fake YouTube untuk AU: video dengan judul dan thumbnail, Shorts, siaran langsung dengan live chat dan Super Chat, komentar, sampai halaman kanal.",
    keywords: ["fake youtube", "fake youtube comment", "fake youtube channel", "fake youtube video", "fake youtube shorts", "fake youtube live chat"],
    summary: "Video, Shorts, siaran langsung dengan live chat dan Super Chat, komentar dan balasan, sampai halaman kanal.",
    intro:
      "Fake YouTube adalah simulasi tampilan YouTube untuk cerita fiksi seperti AU: video dengan judul dan thumbnail, Shorts, siaran langsung dengan live chat, sampai halaman kanal. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake YouTube satu per satu.",
    blocks: ["youtube-video"],
    sections: [
      {
        id: "youtube-video",
        title: "Cara bikin fake video YouTube",
        steps: [
          {
            title: "Tambah blok Video YouTube",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “youtube”, lalu pilih <b>Video YouTube</b>.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-1",
            alt: "Menu Tambah blok dengan pencarian youtube: Video YouTube dan Buka profil",
          },
          {
            title: "Thumbnail, kanal, judul, dan deskripsi",
            text: (
              <>
                Pilih <b>Thumbnail</b>, <b>Kanal</b>, dan <b>Jenis</b> (Video, Shorts, atau Siaran langsung). Tulis <b>Judul</b>, <b>Waktu</b>, dan{" "}
                <b>Deskripsi</b>. HP preview langsung menampilkan halaman video lengkap dengan tombol Subscribe dan jumlah subscriber kanal.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-2",
            alt: "Blok Video YouTube Room tour unit 1208, tampil sebagai fake video YouTube di iPhone",
          },
          {
            title: "Komentar, balasan, dan komentar disematkan",
            text: (
              <>
                Di <b>Komentar awal</b>, klik <b>Tambah komentar</b>, pilih penulisnya, lalu tulis isinya. Klik <b>Balas</b> untuk balasan. Di{" "}
                <b>Advanced</b>, isi jumlah suka tiap komentar, lalu centang <b>Disukai kreator</b> atau <b>Disematkan</b>. Isi juga angka{" "}
                <b>Tayangan</b>, <b>Suka</b>, dan <b>Durasi (detik)</b>.
              </>
            ),
            tip: "Komentar yang datang belakangan di cerita ditambah lewat blok Komentar.",
            shot: "aplikasi/fake-youtube/laptop-3",
            alt: "Komentar video YouTube dengan suka, balasan Bagas, serta centang Disukai kreator dan Disematkan",
          },
        ],
      },
      {
        id: "shorts-dan-live",
        title: "Fake YouTube Shorts dan siaran langsung",
        steps: [
          {
            title: "YouTube Shorts",
            text: (
              <>
                Ganti <b>Jenis</b> jadi <b>Shorts</b>. Di HP, video tampil layar penuh dengan tombol suka, komentar, bagikan, dan remix di samping,
                seperti Shorts asli.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-4",
            alt: "Fake YouTube Shorts layar penuh: POV martabak tetangga nyasar",
          },
          {
            title: "Siaran langsung, live chat, dan Super Chat",
            text: (
              <>
                Ganti <b>Jenis</b> jadi <b>Siaran langsung</b>. Komentar awal tampil sebagai live chat. Isi <b>Super Chat</b> di sebuah komentar,
                misalnya Rp50.000, dan komentar itu tampil berwarna di atas chat. Tayangan tampil sebagai jumlah yang sedang menonton.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-5",
            alt: "Fake live YouTube dengan label LIVE, live chat, dan Super Chat Rp50.000",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake komentar YouTube yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Tambah blok <b>Komentar</b>, pilih <b>YouTube</b> dan video yang dikomentari, lalu tulis komentarnya. HP preview membuka lembar komentar
                dengan tab Teratas dan Terbaru.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-6",
            alt: "Lembar komentar YouTube dengan komentar disematkan dan komentar baru dari Kinan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake channel YouTube",
        steps: [
          {
            title: "Buka kanal",
            text: (
              <>
                Tambah blok <b>Buka profil</b>, pilih YouTube dan kanalnya. Halaman kanal menampilkan banner, nama, handle, jumlah subscriber, bio, serta
                tab Beranda, Video, Shorts, dan Live. Klik <b>Isi otomatis</b>, <b>Unggah banyak foto</b>, atau <b>Pilih dari aset</b> untuk mengisi
                video lama tanpa membuat blok baru.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-7",
            alt: "Fake channel YouTube Bagas Mahendra dengan 52 rb subscriber, video live, dan daftar video",
          },
          {
            title: "Akun YouTube di menu Karakter",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → YouTube. Isi handle, nama tampilan, bio,{" "}
                <b>Subscriber</b>, <b>Banner channel</b>, dan <b>Tautan</b>. Nyalakan <b>Terverifikasi</b> untuk tanda centang.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-8",
            alt: "Akun YouTube Bagas: handle bagasmahendra, 52.000 subscriber, bio, dan Banner channel",
          },
          {
            title: "Foto profil khusus YouTube",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → YouTube. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-9",
            alt: "Foto profil per aplikasi: foto khusus YouTube untuk Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake YouTube ini terhubung ke YouTube asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan YouTube untuk karya fiksi seperti AU. Tidak ada video yang diunggah ke YouTube.",
      },
      {
        q: "Bagaimana cara bikin fake komentar YouTube?",
        a: "Tulis komentarnya di Komentar awal blok Video YouTube, lalu klik Balas untuk balasan. Untuk komentar yang muncul belakangan di cerita, pakai blok Komentar dan pilih videonya.",
      },
      {
        q: "Bisa bikin fake live chat YouTube dengan Super Chat?",
        a: "Bisa. Ganti jenis video jadi Siaran langsung, tulis komentarnya, lalu isi Super Chat di komentar yang mau diberi donasi, misalnya Rp50.000.",
      },
      {
        q: "Bisa bikin fake channel YouTube?",
        a: "Bisa. Isi akun YouTube tokohnya di menu Karakter (subscriber, bio, banner), lalu tambah blok Buka profil untuk menampilkan halaman kanalnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake YouTube jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau 16:9 untuk post gambar di X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-facebook",
    youtube: "0s8bdr6hvA0",
    name: "Facebook",
    icons: ["facebook", "messenger"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake facebook post", "fake facebook post and comments",
    // "fake facebook post for au", "fake facebook comment", "fake facebook group post", "fake facebook messenger chat", "fake fb post").
    heading: "Cara bikin fake post Facebook: grup, komentar, dan Messenger",
    description:
      "Cara bikin fake post Facebook untuk AU: post dengan foto atau latar warna, grup, tanggapan, komentar bertingkat, permintaan pertemanan, sampai chat Messenger.",
    keywords: ["fake facebook post", "fake facebook post and comments", "fake facebook post for au", "fake facebook comment", "fake facebook group post", "fake facebook messenger chat", "fake fb post"],
    summary: "Post dengan foto, tautan, atau latar warna, post di grup, tanggapan, komentar bertingkat, permintaan pertemanan, sampai Messenger.",
    intro:
      "Fake post Facebook adalah simulasi tampilan Facebook untuk cerita fiksi seperti AU: post di profil atau grup warga, tanggapan Suka sampai Haha, komentar bertingkat, sampai chat Messenger. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake Facebook satu per satu.",
    blocks: ["facebook-post"],
    sections: [
      {
        id: "facebook-post",
        title: "Cara bikin fake post Facebook",
        steps: [
          {
            title: "Tambah blok Postingan Facebook",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “facebook”, lalu pilih <b>Postingan Facebook</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-1",
            alt: "Menu Tambah blok dengan pencarian facebook dan pilihan Postingan Facebook",
          },
          {
            title: "Penulis, isi, dan latar warna",
            text: (
              <>
                Pilih <b>Penulis</b>, <b>Tempat postingan</b> (profil penulis atau grup), dan <b>Waktu</b>, lalu tulis <b>Isi postingan</b>. Untuk post
                tanpa foto dan tautan, pilih <b>Latar warna</b> (biru, ungu, merah, oranye, atau hijau): teksnya tampil besar di tengah, seperti status
                Facebook berwarna.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-2",
            alt: "Fake post Facebook Rere dengan latar ungu dan perasaan merasa geli, tampil di iPhone",
          },
          {
            title: "Tanggapan, bagikan, dan komentar bertingkat",
            text: (
              <>
                Di <b>Tanggapan dan bagikan</b>, isi jumlah tiap tanggapan: Suka, Super, Peduli, Haha, Wow, Sedih, dan Marah, lalu jumlah dibagikan.
                Di <b>Komentar</b>, klik <b>Tambah komentar</b>, lalu klik <b>Balas</b> untuk balasan bertingkat.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-3",
            alt: "Pengaturan tanggapan Facebook dan komentar Bagas dengan balasan Kinan",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake post grup Facebook",
        steps: [
          {
            title: "Post di grup dengan foto dan tandai teman",
            text: (
              <>
                Di <b>Tempat postingan</b>, pilih grupnya, misalnya Warga Kemuning Tower B. Tambahkan <b>Foto / album</b>, pilih tokoh di{" "}
                <b>Tandai teman</b>, lalu isi <b>Lokasi</b> dan <b>Perasaan</b> (misalnya “🙏 merasa berterima kasih”). Di HP, nama penulis tampil
                “bersama” teman yang ditandai, lengkap dengan lokasi dan nama grupnya.
              </>
            ),
            tip: "Post di grup memakai privasi grupnya.",
            shot: "aplikasi/fake-facebook/laptop-4",
            alt: "Fake post grup Facebook Bagas di Warga Kemuning Tower B dengan dua foto dan menandai Kinan",
          },
          {
            title: "Tautan dan privasi",
            text: (
              <>
                Isi <b>Tautan (opsional)</b> dan <b>Judul tautan</b> untuk membagikan link. Di <b>Siapa yang bisa melihat</b>, pilih <b>Publik</b>,{" "}
                <b>Teman</b>, atau <b>Hanya saya</b>: ikon kecilnya tampil di samping waktu post.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-5",
            alt: "Post Facebook Kinan dengan tautan Jadwal pemadaman air dan privasi Teman",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake komentar Facebook yang datang belakangan",
        steps: [
          {
            title: "Blok Komentar",
            text: (
              <>
                Tambah blok <b>Komentar</b>, pilih <b>Facebook</b> dan post yang dikomentari, lalu tulis komentarnya. HP preview menampilkan post itu
                dengan komentar barunya di bagian Paling relevan.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-6",
            alt: "Komentar Joko Susilo muncul di bawah post grup Bagas",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Permintaan pertemanan Facebook",
        steps: [
          {
            title: "Kirim permintaan pertemanan",
            text: (
              <>
                Tambah blok <b>Mulai mengikuti</b> dan pilih <b>Facebook (permintaan pertemanan)</b>, lalu tokoh yang mengirim dan yang menerima. Kalau
                penerimanya pemilik HP, tab <b>Teman</b> dan <b>Notifikasi</b> di beranda Facebook menampilkan tanda baru.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-7",
            alt: "Beranda Facebook di iPhone dengan tanda baru di tab Teman dan Notifikasi",
          },
        ],
      },
      {
        id: "messenger",
        title: "Fake chat Messenger",
        steps: [
          {
            title: "Chat Messenger",
            text: (
              <>
                Tambah blok <b>Direct message</b>, ganti <b>Aplikasi</b> jadi Messenger, lalu pilih lawan chat. Pilih <b>Warna chat</b> untuk bubble
                pemilik HP dan <b>Emoji cepat</b> di samping kolom ketik. Seperti chat lain, pesan bisa diberi reaksi, balasan, dan status.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-8",
            alt: "Fake chat Messenger Kinan dan Bagas dengan bubble ungu dan emoji cepat hati oranye",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Akun Facebook dan foto profil",
        steps: [
          {
            title: "Akun Facebook di menu Karakter",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → Facebook. Isi nama tampilan, bio,{" "}
                <b>Foto sampul</b>, <b>Status hubungan</b>, <b>Bekerja di</b>, dan <b>Sekolah / kampus</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-9",
            alt: "Akun Facebook Bagas dengan bio, Foto sampul, Status hubungan, Bekerja di, dan Sekolah",
          },
          {
            title: "Foto profil khusus Facebook",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Facebook. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-10",
            alt: "Foto profil per aplikasi: foto khusus Facebook untuk Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake post Facebook ini terhubung ke Facebook asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan Facebook untuk karya fiksi seperti AU. Tidak ada post yang diunggah ke Facebook.",
      },
      {
        q: "Bisa bikin fake post grup Facebook?",
        a: "Bisa. Di blok Postingan Facebook, pilih grupnya di Tempat postingan. Post grup memakai privasi grup dan menampilkan nama grup di atas post.",
      },
      {
        q: "Bagaimana cara bikin fake komentar Facebook?",
        a: "Tulis komentarnya di bagian Komentar blok Postingan Facebook, lalu klik Balas untuk balasan bertingkat. Untuk komentar yang muncul belakangan, pakai blok Komentar.",
      },
      {
        q: "Bisa bikin fake chat Messenger?",
        a: "Bisa. Tambah blok Direct message, ganti aplikasinya jadi Messenger, lalu atur warna chat dan emoji cepatnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake post Facebook jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 4:5 untuk feed Instagram atau 1:1 untuk feed Facebook. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-linkedin",
    youtube: "VX8fpjHo1Ww",
    name: "LinkedIn",
    icons: ["linkedin"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake linkedin post", "fake linkedin post generator", "fake linkedin message",
    // "fake linkedin profile", "fake linkedin chat", "fake linkedin notification").
    heading: "Cara bikin fake LinkedIn: post, notifikasi, dan pesan",
    description:
      "Cara bikin fake LinkedIn untuk AU: post profesional dengan reaksi dan komentar, notifikasi melihat profil, kerja baru, bergabung, sampai Pesan LinkedIn.",
    keywords: ["fake linkedin", "fake linkedin post", "fake linkedin message", "fake linkedin profile", "fake linkedin chat", "fake linkedin notification"],
    summary: "Post profesional dengan reaksi dan komentar, notifikasi melihat profil, kerja baru, bergabung, sampai Pesan LinkedIn.",
    intro:
      "Fake LinkedIn adalah simulasi tampilan LinkedIn untuk cerita fiksi seperti AU, terutama AU kantoran: post pengumuman kerja baru, notifikasi “melihat profil Anda”, sampai pesan dari rekruter. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake LinkedIn satu per satu.",
    blocks: ["linkedin", "linkedin-post", "linkedin-activity"],
    sections: [
      {
        id: "linkedin-post",
        title: "Cara bikin fake post LinkedIn",
        steps: [
          {
            title: "Tambah blok Post LinkedIn",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “linkedin”, lalu pilih <b>Post LinkedIn</b>. Di menu yang sama
                ada <b>Pesan LinkedIn</b> dan <b>Aktivitas profil LinkedIn</b>.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-1",
            alt: "Menu Tambah blok dengan pencarian linkedin: Pesan LinkedIn, Post LinkedIn, dan Aktivitas profil LinkedIn",
          },
          {
            title: "Penulis, isi, dan gambar",
            text: (
              <>
                Pilih <b>Penulis</b> dan <b>Waktu</b>, tulis <b>Isi post</b>, lalu tambahkan <b>Gambar (opsional)</b>. HP preview langsung menampilkan
                post LinkedIn lengkap dengan nama dan foto penulisnya.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-2",
            alt: "Blok Post LinkedIn Bagas soal pekerjaan baru di Lumbung, tampil dengan gambar di iPhone",
          },
          {
            title: "Reaksi, posting ulang, dan komentar",
            text: (
              <>
                Di <b>Advanced</b>, isi jumlah <b>Reaksi</b> dan <b>Posting ulang</b>. Di <b>Komentar</b>, klik <b>Tambah komentar</b>, pilih penulisnya,
                lalu tulis isinya.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-3",
            alt: "Komentar Rere dan Kinan di post LinkedIn Bagas",
          },
        ],
      },
      {
        id: "linkedin-activity",
        title: "Fake notifikasi LinkedIn",
        steps: [
          {
            title: "Melihat profil Anda",
            text: (
              <>
                Tambah blok <b>Aktivitas profil LinkedIn</b>, pilih <b>Jenis</b> = <b>Melihat profil</b>, lalu tokoh di <b>Siapa</b> dan{" "}
                <b>Profil yang dilihat</b>. Kalau yang dilihat pemilik HP, notifikasi “melihat profil Anda” muncul di tab Notifikasi.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-4",
            alt: "Notifikasi LinkedIn: Bagas Mahendra melihat profil Anda",
          },
          {
            title: "Kerja baru",
            text: (
              <>
                Pilih <b>Jenis</b> = <b>Kerja baru</b>, lalu isi <b>Perusahaan</b> dan <b>Jabatan</b>. Notifikasinya mengajak mengucapkan selamat,
                lengkap dengan tombol Beri selamat.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-5",
            alt: "Notifikasi LinkedIn: ucapkan selamat kepada Bagas atas posisi barunya sebagai Lead UI Designer di Lumbung",
          },
          {
            title: "Bergabung dengan perusahaan",
            text: (
              <>
                Pilih <b>Jenis</b> = <b>Bergabung dengan perusahaan</b>, lalu isi perusahaannya. Notifikasinya tampil sebagai “baru bergabung dengan…”.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-6",
            alt: "Notifikasi LinkedIn: Renata Wijaya baru bergabung dengan Studio Teras",
          },
        ],
      },
      {
        id: "linkedin",
        title: "Fake pesan LinkedIn",
        steps: [
          {
            title: "Pesan LinkedIn",
            text: (
              <>
                Tambah blok <b>Pesan LinkedIn</b>, pilih lawan chat di <b>Peserta</b>, lalu klik <b>Tambah pesan</b> dan tulis isinya. Di{" "}
                <b>Advanced</b>, atur status pesan, balasan, reaksi, Diedit, dan Dibatalkan.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-7",
            alt: "Fake pesan LinkedIn dari Bagas yang menawari Kinan posisi UI designer",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Profil LinkedIn di menu Karakter",
        steps: [
          {
            title: "Akun LinkedIn",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → LinkedIn. Isi nama tampilan, bio,{" "}
                <b>Headline</b>, <b>Perusahaan sekarang</b>, <b>Pendidikan</b>, dan <b>Riwayat kerja</b> (satu baris: Jabatan | Perusahaan | Tahun).
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-8",
            alt: "Akun LinkedIn Bagas dengan Headline, Perusahaan sekarang, Pendidikan, dan Riwayat kerja",
          },
          {
            title: "Foto profil khusus LinkedIn",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → LinkedIn. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-9",
            alt: "Foto profil per aplikasi: foto khusus LinkedIn untuk Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake LinkedIn ini terhubung ke LinkedIn asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan LinkedIn untuk karya fiksi seperti AU. Tidak ada post atau pesan yang dikirim.",
      },
      {
        q: "Bisa bikin notifikasi “melihat profil Anda” di LinkedIn?",
        a: "Bisa. Tambah blok Aktivitas profil LinkedIn, pilih jenis Melihat profil, lalu pilih pemilik HP sebagai profil yang dilihat.",
      },
      {
        q: "Bisa bikin fake pesan LinkedIn dari rekruter?",
        a: "Bisa. Tambah blok Pesan LinkedIn, pilih tokoh rekruternya sebagai peserta, lalu tulis pesannya seperti chat biasa.",
      },
      {
        q: "Bisa bikin AU kantoran dengan LinkedIn?",
        a: "Bisa. Gabungkan Post LinkedIn untuk pengumuman kerja baru, Aktivitas profil untuk notifikasi, dan Pesan LinkedIn untuk obrolan profesional antartokoh.",
      },
      {
        q: "Bagaimana cara menyimpan fake LinkedIn jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 4:5 untuk feed Instagram atau 16:9 untuk LinkedIn. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-pinterest",
    youtube: "sCvmK3PPnn8",
    name: "Pinterest",
    icons: ["pinterest"],
    group: "Media sosial",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake pinterest", "fake pinterest post", "fake pinterest board",
    // "fake pinterest board template", "fake pinterest account").
    heading: "Cara bikin fake Pinterest: papan moodboard dan Pin",
    description:
      "Cara bikin fake Pinterest untuk AU: papan moodboard dengan bagian dan kolaborator, papan rahasia, Pin dengan simpan, hati, komentar, dan tautan situs.",
    keywords: ["fake pinterest", "fake pinterest post", "fake pinterest board", "fake pinterest board template", "fake pinterest account", "moodboard pinterest au"],
    summary: "Papan moodboard dengan bagian dan kolaborator, papan rahasia, Pin dengan simpan, hati, komentar, dan tautan situs.",
    intro:
      "Fake Pinterest adalah simulasi tampilan Pinterest untuk cerita fiksi seperti AU: papan moodboard milik tokoh, Pin yang disimpan, sampai papan rahasia. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur fake Pinterest satu per satu.",
    blocks: ["pin", "pinterest-board"],
    sections: [
      {
        id: "pinterest-board",
        title: "Cara bikin fake papan Pinterest",
        steps: [
          {
            title: "Tambah blok Papan Pinterest",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “pinterest”, lalu pilih <b>Papan Pinterest</b>. Blok{" "}
                <b>Pin</b> ada di menu yang sama.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-1",
            alt: "Menu Tambah blok dengan pencarian pinterest: Pin dan Papan Pinterest",
          },
          {
            title: "Pemilik, nama papan, dan gambar",
            text: (
              <>
                Pilih <b>Pemilik</b>, isi <b>Nama papan</b> dan <b>Waktu</b>, lalu tambahkan gambar lewat <b>Tambah satu gambar</b> atau{" "}
                <b>Pilih dari aset</b>. Tiap gambar bisa diberi judul dan dimasukkan ke bagian papan. Sampul papan memakai Pin terbaru, lalu gambar
                teratas.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-2",
            alt: "Fake papan Pinterest Unit 1207 dengan bagian Kamar dan Dapur, tampil di iPhone",
          },
          {
            title: "Bagian papan, kolaborator, dan papan privat",
            text: (
              <>
                Di <b>Advanced</b>, klik <b>Tambah bagian</b> untuk kelompok di dalam papan, misalnya “Kamar” dan “Dapur”. Pilih tokoh di{" "}
                <b>Kolaborator</b> untuk papan kelompok: mereka dapat undangan di Kotak Masuk. Nyalakan <b>Papan privat</b> supaya hanya pemilik dan
                kolaborator yang bisa melihat. Isi juga <b>Deskripsi</b>.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-3",
            alt: "Pengaturan Advanced papan Pinterest: kolaborator Rere, deskripsi, dan bagian Kamar serta Dapur",
          },
          {
            title: "Papan rahasia",
            text: (
              <>
                Dengan <b>Papan privat</b> menyala, papan tampil dengan keterangan “Papan privat” di bawah namanya, cocok untuk adegan tokoh yang
                diam-diam menyimpan sesuatu.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-7",
            alt: "Fake papan Pinterest rahasia milik Kinan dengan keterangan Papan privat",
          },
        ],
      },
      {
        id: "pin",
        title: "Cara bikin fake Pin Pinterest",
        steps: [
          {
            title: "Gambar, pembuat, judul, dan papan",
            text: (
              <>
                Tambah blok <b>Pin</b>. Pilih <b>Gambar</b>, <b>Pembuat</b>, dan <b>Waktu</b>, lalu isi <b>Judul</b> dan <b>Deskripsi</b>. Isi{" "}
                <b>Disimpan ke papan</b> dengan nama yang sama dengan blok papan, dan Pin-nya ikut muncul di papan itu.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-4",
            alt: "Fake Pin Pinterest Martabak manis keju rumahan milik Kinan, tersimpan di papan Unit 1207",
          },
          {
            title: "Hati, simpan, tautan, dan komentar",
            text: (
              <>
                Di <b>Advanced</b>, isi <b>Hati</b>, <b>Jumlah komentar</b>, dan <b>Jumlah simpan</b> (hanya terlihat oleh pembuatnya, sebagai
                Performa Pin). <b>Tautan situs</b> memunculkan tombol Kunjungi situs. Pilih tokoh di <b>Disimpan oleh</b>: jadi pembaruan di Kotak
                Masuk pembuat. Tulis komentar di bagian <b>Komentar</b>.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-5",
            alt: "Pengaturan Pin: 45 hati, 8 komentar, 120 simpan, tautan situs, dan disimpan oleh Bagas",
          },
          {
            title: "Pin milik tokoh lain",
            text: (
              <>
                Kalau pembuat Pin bukan pemilik HP, Pin tampil dengan tombol <b>Simpan</b> merah dan kolom “Apa pendapat Anda?”, seperti saat melihat
                Pin orang lain.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-6",
            alt: "Pin Bagas Ide pintu unit minimalis dilihat dari HP Kinan, dengan tombol Simpan merah",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Akun Pinterest dan foto profil",
        steps: [
          {
            title: "Akun Pinterest",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu <b>Media sosial</b> → <b>Tambah akun</b> → Pinterest. Isi handle, nama tampilan, bio,
                jumlah pengikut, dan yang diikuti.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-8",
            alt: "Akun Pinterest Kinan: handle kinanprmswr, 410 pengikut, dan bio",
          },
          {
            title: "Foto profil khusus Pinterest",
            text: (
              <>
                Di tab <b>Profil</b>, buka <b>Foto profil per aplikasi</b> → <b>Tambah foto</b> → Pinterest. Jangan lupa klik <b>Simpan</b>.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-9",
            alt: "Foto profil per aplikasi: foto khusus Pinterest untuk Kinan",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake Pinterest ini terhubung ke Pinterest asli?",
        a: "Tidak. AU Studio hanya membuat simulasi tampilan Pinterest untuk karya fiksi seperti AU. Tidak ada Pin atau papan yang diunggah ke Pinterest.",
      },
      {
        q: "Bisa bikin fake papan Pinterest untuk moodboard tokoh?",
        a: "Bisa. Tambah blok Papan Pinterest, isi gambar-gambarnya, lalu kelompokkan ke bagian papan seperti Kamar atau Dapur.",
      },
      {
        q: "Bisa bikin papan Pinterest rahasia?",
        a: "Bisa. Nyalakan Papan privat di Advanced. Papan hanya terlihat oleh pemilik dan kolaboratornya.",
      },
      {
        q: "Bagaimana Pin bisa muncul di papan?",
        a: "Isi Disimpan ke papan di blok Pin dengan nama yang sama persis dengan nama papannya. Pin itu ikut tampil di papan tersebut.",
      },
      {
        q: "Bagaimana cara menyimpan fake Pinterest jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 3:4 untuk grid Instagram atau 9:16 untuk TikTok. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-telepon-dan-video-call",
    youtube: "R-TYzwQ1bD0",
    name: "Telepon & video call",
    icons: ["phone", "facetime"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake call iphone", "fake call iphone screen", "fake incoming call iphone",
    // "fake video call", "fake facetime", "fake facetime call", "fake missed call iphone", "fake missed call notification").
    heading: "Cara bikin fake call iPhone: telepon masuk, FaceTime, dan tak terjawab",
    description:
      "Cara bikin fake call iPhone untuk AU: telepon masuk, berdering, sedang berlangsung dengan dialog, tak terjawab, FaceTime, video call WhatsApp, dan notifikasi.",
    keywords: ["fake call iphone", "fake incoming call iphone", "fake video call", "fake facetime", "fake facetime call", "fake missed call iphone", "fake call au"],
    summary: "Telepon masuk, memanggil, sedang berlangsung dengan dialog, tak terjawab, daftar Terbaru, FaceTime, video call aplikasi chat, dan notifikasi.",
    intro:
      "Fake call iPhone adalah simulasi layar telepon dan video call di iPhone untuk cerita fiksi seperti AU: telepon masuk yang berdering, panggilan yang sedang berlangsung lengkap dengan dialog, panggilan tak terjawab, sampai FaceTime. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua status panggilan satu per satu.",
    blocks: ["phone-call", "video-call"],
    sections: [
      {
        id: "phone-call",
        title: "Cara bikin fake telepon iPhone",
        steps: [
          {
            title: "Tambah blok Telepon",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “call”, lalu pilih <b>Telepon</b> untuk panggilan suara atau{" "}
                <b>Video call</b> untuk panggilan video.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-1",
            alt: "Menu Tambah blok dengan pencarian call: Telepon dan Video call",
          },
          {
            title: "Telepon masuk",
            text: (
              <>
                Pilih <b>Penelepon</b>, <b>Penerima</b>, dan <b>Aplikasi</b> (Telepon), lalu pilih <b>Status</b> = <b>Panggilan masuk (berdering)</b>.
                Kalau penerimanya pemilik HP, layar telepon masuk iPhone tampil lengkap dengan tombol Tolak dan Terima.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-2",
            alt: "Fake telepon masuk iPhone dari Bagas Mahendra dengan tombol Tolak dan Terima",
          },
          {
            title: "Memanggil dan berdering",
            text: (
              <>
                Kalau pemilik HP yang menelepon, pilih <b>Memanggil</b> (masih menyambung) atau <b>Memanggil (berdering)</b> (telepon lawan bicara sudah
                berdering).
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-3",
            alt: "Layar memanggil iPhone: berdering ke Joko Susilo",
          },
          {
            title: "Sedang berlangsung dengan dialog",
            text: (
              <>
                Pilih <b>Sedang berlangsung</b> dan isi <b>Durasi (detik)</b>. Di <b>Dialog (teks tampil sebagai caption)</b>, klik <b>Tambah baris</b>,
                pilih pembicaranya, lalu tulis kalimatnya: dialognya tampil sebagai caption di layar telepon.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-4",
            alt: "Telepon Bagas sedang berlangsung 2:06 dengan caption dialog di layar iPhone",
          },
          {
            title: "Tak terjawab, ditolak, dan selesai",
            text: (
              <>
                Pilih <b>Tak terjawab</b>, <b>Ditolak</b>, atau <b>Selesai</b>. Layarnya menampilkan keterangan panggilan, misalnya “Panggilan tak
                terjawab”, dengan tombol Tutup dan Telepon lagi.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-5",
            alt: "Layar panggilan tak terjawab dari Renata Wijaya di iPhone",
          },
          {
            title: "Daftar panggilan Terbaru",
            text: (
              <>
                Buka app Telepon di HP preview. Semua blok telepon di cerita muncul di daftar <b>Terbaru</b>: panggilan tak terjawab berwarna merah, dan
                panggilan keluar diberi ikon panah.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-6",
            alt: "Daftar panggilan Terbaru iPhone dengan panggilan tak terjawab Renata Wijaya berwarna merah",
          },
        ],
      },
      {
        id: "video-call",
        title: "Cara bikin fake FaceTime dan video call",
        steps: [
          {
            title: "FaceTime dengan dua kamera",
            text: (
              <>
                Tambah blok <b>Video call</b> dan pilih <b>Aplikasi</b> = FaceTime. Di <b>Advanced</b>, pilih gambar untuk <b>Video lawan bicara</b>{" "}
                (layar besar) dan <b>Video pemilik ponsel</b> (kotak kecil). Kosong berarti memakai foto profil.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-7",
            alt: "Fake FaceTime iPhone dengan video Bagas di layar besar dan video Kinan di kotak kecil",
          },
          {
            title: "Kamera mati dan Audio FaceTime",
            text: (
              <>
                Nyalakan <b>Kamera lawan bicara mati</b> untuk layar dengan foto profil dan keterangan kamera mati. Nyalakan <b>Audio FaceTime</b> untuk
                panggilan suara lewat FaceTime.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-8",
            alt: "FaceTime dengan keterangan Kamera Renata mati",
          },
          {
            title: "Video call WhatsApp, Telegram, LINE, dan lainnya",
            text: (
              <>
                Ganti <b>Aplikasi</b> jadi WhatsApp, Telegram, LINE, Messenger, atau KakaoTalk, dan layarnya mengikuti tampilan aplikasi itu. Panggilan
                yang selesai, tak terjawab, atau ditolak juga muncul sebagai riwayat di chat aplikasinya.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-9",
            alt: "Layar video call WhatsApp yang berakhir dengan Bagas Mahendra",
          },
        ],
      },
      {
        id: "notifikasi-panggilan",
        title: "Fake notifikasi panggilan tak terjawab",
        steps: [
          {
            title: "Notifikasi panggilan",
            text: (
              <>
                Tambah blok <b>Notifikasi</b>, pilih <b>Tipe</b> = <b>Panggilan</b> dan aplikasinya, lalu tokoh di <b>Dari</b>. Di <b>Panggilan</b>, pilih
                Tak terjawab dan isi berapa kali. Kosongkan <b>Teks</b> supaya memakai kalimat bawaan aplikasinya.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-10",
            alt: "Banner notifikasi iPhone: Rere (2) tak terjawab",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah fake call ini benar-benar menelepon?",
        a: "Tidak. AU Studio hanya membuat simulasi layar telepon iPhone untuk karya fiksi seperti AU. Tidak ada panggilan yang dilakukan.",
      },
      {
        q: "Bagaimana cara bikin fake telepon masuk iPhone?",
        a: "Tambah blok Telepon, pilih penelepon dan penerimanya, lalu pilih status Panggilan masuk (berdering). Kalau penerimanya pemilik HP, layar telepon masuk tampil dengan tombol Tolak dan Terima.",
      },
      {
        q: "Bisa bikin fake FaceTime?",
        a: "Bisa. Tambah blok Video call, pilih aplikasi FaceTime, lalu pasang gambar untuk video lawan bicara dan video pemilik ponsel di Advanced.",
      },
      {
        q: "Bisa bikin notifikasi panggilan tak terjawab?",
        a: "Bisa. Pakai blok Notifikasi dengan tipe Panggilan, pilih Tak terjawab, dan isi jumlahnya. Banner-nya tampil di atas layar.",
      },
      {
        q: "Bagaimana cara menyimpan fake call jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-notifikasi-dan-layar-kunci",
    youtube: "7YsJB-v7abI",
    name: "Notifikasi & layar kunci",
    icons: ["notification", "lock"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake iphone notification", "fake notification iphone", "fake lock screen iphone",
    // "fake iphone lock screen notifications", "fake whatsapp notification iphone", "fake text message notification iphone", "fake lockscreen").
    heading: "Cara bikin fake notifikasi iPhone dan layar kunci",
    description:
      "Cara bikin fake notifikasi iPhone untuk AU: banner chat WhatsApp, grup, email, isi tersembunyi, sampai fake lock screen iPhone dengan tumpukan notifikasi.",
    keywords: ["fake iphone notification", "fake notification iphone", "fake lock screen iphone", "fake iphone lock screen notifications", "fake whatsapp notification iphone", "fake lockscreen"],
    summary: "Banner notifikasi chat, grup, panggilan, dan aplikasi, isi tersembunyi, sampai layar kunci dengan tumpukan, daftar, atau jumlah notifikasi.",
    intro:
      "Fake notifikasi iPhone adalah simulasi banner notifikasi dan layar kunci iPhone untuk cerita fiksi seperti AU: pesan WhatsApp yang masuk, email penting, sampai layar kunci yang penuh notifikasi. Di AU Studio, kamu menyusunnya dari laptop atau HP, dan hasilnya langsung tampil di layar iPhone. Panduan ini membahas semua fitur notifikasi dan fake lock screen iPhone.",
    blocks: ["notification", "lock-screen"],
    sections: [
      {
        id: "notification",
        title: "Cara bikin fake notifikasi iPhone",
        steps: [
          {
            title: "Tambah blok Notifikasi",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “notif”, lalu pilih <b>Notifikasi</b>. Blok <b>Lock screen</b>{" "}
                ada di menu yang sama.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-1",
            alt: "Menu Tambah blok dengan pencarian notif: Notifikasi dan Lock screen",
          },
          {
            title: "Notifikasi chat",
            text: (
              <>
                Pilih <b>Tipe</b> = <b>Chat</b>, <b>Aplikasi</b>, dan <b>Waktu</b>. Di <b>Dari</b>, pilih chat atau karakter, atau ketik nama apa saja,
                lalu tulis <b>Isi pesan</b>. Banner-nya muncul di atas layar HP, lengkap dengan foto pengirim.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-2",
            alt: "Fake notifikasi WhatsApp iPhone dari Bagas Mahendra di atas layar utama",
          },
          {
            title: "Notifikasi grup",
            text: (
              <>
                Pilih chat grup di <b>Dari</b>, lalu pengirimnya di sebelahnya. Banner menampilkan nama grup sebagai judul dan “Nama:” di depan pesan.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-3",
            alt: "Notifikasi grup WhatsApp Warga Tower B: Renata bertanya siapa yang pesan martabak",
          },
          {
            title: "Notifikasi aplikasi dan email",
            text: (
              <>
                Pilih <b>Tipe</b> = <b>Pemberitahuan</b> untuk notifikasi aplikasi. Isi <b>Judul</b> (kosong = nama app), <b>Subjudul</b> (misalnya
                subjek email), dan <b>Isi</b>. Nyalakan <b>Tetap tampil</b> supaya banner tidak menutup sendiri saat diambil gambarnya.
              </>
            ),
            tip: "Tipe Panggilan untuk notifikasi telepon tak terjawab dibahas di tutorial telepon dan video call.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-4",
            alt: "Notifikasi Mail dari Pengelola Tower B dengan subjudul Jadwal pemadaman listrik",
          },
          {
            title: "Sembunyikan isi",
            text: (
              <>
                Nyalakan <b>Sembunyikan isi</b>, dan banner hanya menampilkan nama app dan “Pemberitahuan”, seperti iPhone yang mengatur pratinjau
                notifikasi jadi tidak pernah. Cocok untuk pesan yang bikin penasaran.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-5",
            alt: "Notifikasi Pesan dengan isi tersembunyi: hanya Pesan dan Pemberitahuan",
          },
        ],
      },
      {
        id: "lock-screen",
        title: "Cara bikin fake lock screen iPhone",
        steps: [
          {
            title: "Jam dan daftar notifikasi",
            text: (
              <>
                Tambah blok <b>Lock screen</b>. Atur <b>Jam di layar</b>, lalu klik <b>Tambah notifikasi</b> untuk tiap notifikasi: tipe, aplikasi,
                waktu, pengirim, dan isinya. Tombol <b>Transfer masuk</b> (myBCA, OVO, GoPay) menambahkan notifikasi uang masuk dengan cepat.
              </>
            ),
            tip: "Notifikasi dari blok Notifikasi sebelumnya di scene yang sama ikut tampil di layar kunci.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-6",
            alt: "Fake lock screen iPhone pukul 23.00 dengan tumpukan notifikasi WhatsApp, Mail, dan Instagram",
          },
          {
            title: "Wallpaper dan tampilan notifikasi",
            text: (
              <>
                Di <b>Advanced</b>, pilih <b>Wallpaper</b> (kosong = wallpaper workspace), lalu <b>Tampilan notifikasi</b>: <b>Tumpukan</b> (bawaan
                iPhone, dikelompokkan per app), <b>Daftar</b>, atau <b>Jumlah</b>.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-7",
            alt: "Layar kunci iPhone dengan notifikasi dalam tampilan Daftar",
          },
          {
            title: "Tampilan Jumlah",
            text: (
              <>
                Dengan <b>Jumlah</b>, layar kunci hanya menampilkan angka notifikasi di bagian bawah, misalnya “8 Pemberitahuan”, untuk adegan HP yang
                dibiarkan tanpa dibuka.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-8",
            alt: "Layar kunci iPhone dengan tampilan Jumlah: 8 Pemberitahuan",
          },
          {
            title: "Wallpaper bawaan tiap tokoh",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu tab <b>Ponsel</b>. Pasang <b>Layar kunci</b> dan <b>Layar utama</b>: wallpaper ini
                dipakai di setiap scene yang memakai HP tokoh itu, kecuali blok Lock screen memilih wallpaper sendiri.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-9",
            alt: "Tab Ponsel Kinan dengan wallpaper Layar kunci dan Layar utama",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake notifikasi WhatsApp di iPhone?",
        a: "Tambah blok Notifikasi, pilih tipe Chat dan aplikasi WhatsApp, lalu pilih pengirimnya dan tulis isi pesannya. Banner-nya muncul di atas layar iPhone.",
      },
      {
        q: "Bisa bikin fake lock screen iPhone dengan banyak notifikasi?",
        a: "Bisa. Tambah blok Lock screen, atur jamnya, lalu tambahkan notifikasi satu per satu. Pilih tampilan Tumpukan, Daftar, atau Jumlah di Advanced.",
      },
      {
        q: "Bagaimana supaya banner tidak hilang saat diunduh?",
        a: "Nyalakan Tetap tampil di Advanced blok Notifikasi. Banner tidak menutup sendiri, jadi bisa diunduh sebagai gambar.",
      },
      {
        q: "Bisa bikin notifikasi dengan isi tersembunyi?",
        a: "Bisa. Nyalakan Sembunyikan isi, dan notifikasi hanya menampilkan nama aplikasi dan Pemberitahuan.",
      },
      {
        q: "Bagaimana cara menyimpan fake notifikasi jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "foto-dan-polaroid",
    youtube: "iuoeWoWOIlc",
    name: "Foto & Polaroid",
    icons: ["photos", "polaroid"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("polaroid frame online", "polaroid frame aesthetic online", "polaroid template",
    // "fake polaroid", "fake polaroid template", "fake iphone photos app").
    heading: "Cara bikin polaroid frame online dan foto galeri iPhone untuk AU",
    description:
      "Cara bikin polaroid frame online untuk AU: 7 gaya bingkai, 1 atau 2 foto, judul, tanggal, selotip, latar, plus foto dan video di app Foto iPhone.",
    keywords: ["polaroid frame online", "polaroid frame aesthetic online", "polaroid template", "fake polaroid", "fake iphone photos app", "foto au"],
    summary: "Polaroid dengan 7 gaya bingkai, 1 atau 2 foto, teks, latar, selotip, ornamen, plus foto dan video di app Foto iPhone.",
    intro:
      "Di AU Studio, foto bisa tampil dua cara: sebagai polaroid untuk momen spesial di cerita, atau sebagai foto di app Foto iPhone milik tokohmu. Polaroid frame online ini punya 7 gaya bingkai, bisa diisi satu atau dua foto, judul, dan tanggal. Panduan ini membahas semua fitur blok Polaroid dan blok Foto satu per satu, dari laptop atau HP.",
    blocks: ["polaroid", "image"],
    sections: [
      {
        id: "image",
        title: "Foto dan video di app Foto iPhone",
        steps: [
          {
            title: "Tambah blok Foto",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “foto”, lalu pilih <b>Foto</b>. Blok <b>Polaroid</b> ada di menu
                yang sama.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-1",
            alt: "Menu Tambah blok dengan pencarian foto: Foto dan Polaroid di bagian Media dan dokumen",
          },
          {
            title: "Foto, keterangan, lokasi, dan favorit",
            text: (
              <>
                Pilih fotonya, lalu isi <b>Keterangan</b>, <b>Diambil</b> (tanggal dan jam), dan <b>Lokasi</b>. Nyalakan <b>Favorit</b> untuk ikon hati
                penuh. HP preview menampilkan foto itu di app Foto iPhone, lengkap dengan lokasi dan waktunya di bagian atas.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-2",
            alt: "Foto hujan di app Foto iPhone dengan lokasi Jakarta Selatan dan favorit",
          },
          {
            title: "Video dan album",
            text: (
              <>
                Isi <b>Durasi video (detik)</b>, dan fotonya berubah jadi video dengan tombol putar dan durasinya. Isi <b>Album</b> untuk memasukkannya
                ke album tertentu, misalnya “Unit 1207”.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-3",
            alt: "Video 12 detik di app Foto iPhone, tersimpan di album Unit 1207",
          },
          {
            title: "Tersembunyi dan Baru Dihapus",
            text: (
              <>
                Di <b>Disimpan di</b>, pilih <b>Tersembunyi (terkunci)</b> untuk foto rahasia, atau <b>Baru Dihapus</b> untuk foto yang sudah dihapus
                tokohnya. Pilihan bawaan adalah Perpustakaan.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-4",
            alt: "Foto martabak yang disimpan di album Tersembunyi (terkunci)",
          },
          {
            title: "Foto yang baru dihapus",
            text: <>Foto di Baru Dihapus cocok untuk adegan tokoh yang menyesal, atau bukti yang hampir hilang.</>,
            shot: "aplikasi/foto-dan-polaroid/laptop-5",
            alt: "Foto pintu unit 1208 di album Baru Dihapus",
          },
        ],
      },
      {
        id: "polaroid",
        title: "Cara bikin polaroid frame online",
        steps: [
          {
            title: "Gaya bingkai, foto, dan teks",
            text: (
              <>
                Tambah blok <b>Polaroid</b>. Pilih <b>Gaya bingkai</b>: Polos, Instan, Klasik, Hitam, Photobooth, Film, atau Prangko. Pasang satu foto
                (memenuhi bingkai) atau dua foto. Isi <b>Teks kecil di atas</b> (misalnya “The Wedding of”), <b>Judul atau nama</b>, dan{" "}
                <b>Tanggal atau keterangan</b>. Semua teks boleh dikosongkan.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-6",
            alt: "Polaroid klasik dengan foto martabak, teks Tetangga sejak, judul Kinan dan Bagas, dan tanggal",
          },
          {
            title: "Dua foto, latar, kemiringan, dan selotip",
            text: (
              <>
                Dua foto tampil berdampingan, atau bertumpuk untuk gaya Photobooth. Di <b>Advanced</b>, pilih <b>Latar</b> (krem, merah muda, sage, biru,
                putih, atau malam), atur <b>Kemiringan</b> ke kiri atau kanan, lalu nyalakan <b>Selotip</b> di tepi atas.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-7",
            alt: "Polaroid photobooth dua foto bertumpuk di latar merah muda, miring dengan selotip",
          },
          {
            title: "Bingkai film dan ornamen sudut",
            text: (
              <>
                Gaya <b>Film</b> menampilkan foto seperti klise film. Nyalakan <b>Ornamen sudut</b> untuk sulur bunga di keempat sudut. Polaroid tampil
                memenuhi layar, siap diunduh sebagai gambar.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-8",
            alt: "Polaroid bingkai film berjudul Lampu Padam di latar malam dengan ornamen sudut",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bisa bikin polaroid frame online di AU Studio?",
        a: "Bisa. Tambah blok Polaroid, pilih salah satu dari 7 gaya bingkai, pasang satu atau dua foto, lalu isi judul dan tanggalnya. Hasilnya bisa diunduh sebagai gambar.",
      },
      {
        q: "Gaya polaroid apa saja yang tersedia?",
        a: "Polos, Instan, Klasik, Hitam, Photobooth, Film, dan Prangko, dengan 6 pilihan latar: krem, merah muda, sage, biru, putih, dan malam.",
      },
      {
        q: "Bisa bikin foto yang disembunyikan atau dihapus?",
        a: "Bisa. Di blok Foto, pilih Tersembunyi (terkunci) atau Baru Dihapus di Disimpan di.",
      },
      {
        q: "Bisa menampilkan video di app Foto?",
        a: "Bisa. Isi Durasi video (detik) di blok Foto, dan fotonya tampil sebagai video dengan durasinya.",
      },
      {
        q: "Bagaimana cara menyimpan polaroid jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 4:5 untuk feed Instagram atau 9:16 untuk Story. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-email-dan-browser",
    youtube: "xY73PWFFIGg",
    name: "Email & web",
    icons: ["gmail", "safari"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake email iphone", "fake iphone email screenshot", "fake gmail message",
    // "fake email message generator", "fake news article generator", "fake berita").
    heading: "Cara bikin fake email iPhone, Gmail, pencarian Google, dan artikel berita",
    description:
      "Cara bikin fake email iPhone dan Gmail untuk AU: lampiran, kotak masuk, email terkirim, plus fake pencarian Google, halaman web, dan artikel berita.",
    keywords: ["fake email iphone", "fake iphone email screenshot", "fake gmail message", "fake email message generator", "fake news article generator", "fake berita"],
    summary: "Email di Mail dan Gmail (lampiran, Cc, kotak masuk, terkirim), pencarian Google atau Bing, halaman web, dan artikel berita.",
    intro:
      "Fake email iPhone adalah simulasi email di app Mail atau Gmail untuk cerita fiksi seperti AU: pengumuman, surat penting, atau balasan yang ditunggu tokohmu. Di AU Studio, kamu juga bisa membuat simulasi pencarian Google, halaman web di Safari, dan artikel berita. Panduan ini membahas semua fitur blok Email, Browser, dan Artikel berita satu per satu.",
    blocks: ["email", "browser", "news-article"],
    sections: [
      {
        id: "email",
        title: "Cara bikin fake email iPhone dan Gmail",
        steps: [
          {
            title: "Email di app Mail",
            text: (
              <>
                Tambah blok <b>Email</b>, lalu pilih <b>Aplikasi</b> = <b>Mail</b>. Isi <b>Nama pengirim</b>, <b>Alamat pengirim</b>, <b>Kepada</b>,{" "}
                <b>Cc</b>, <b>Subjek</b>, <b>Waktu</b>, dan <b>Isi</b>. Nyalakan <b>Belum dibaca</b> dan <b>Dibenderai</b> untuk email yang belum dibuka
                dan ditandai.
              </>
            ),
            tip: "Email dengan subjek yang sama, atau diawali Re:, digabung jadi satu utas.",
            shot: "aplikasi/fake-email-dan-browser/laptop-2",
            alt: "Fake email iPhone di app Mail dari Pengelola Tower B tentang jadwal pemadaman listrik",
          },
          {
            title: "Email Gmail dengan lampiran",
            text: (
              <>
                Pilih <b>Aplikasi</b> = <b>Gmail</b>, lalu <b>Tab kotak masuk</b>: Utama, Sosial, Promosi, Info Terbaru, atau Forum. Klik{" "}
                <b>Tambah lampiran</b> untuk menambahkan file dengan nama, ukuran, dan gambarnya. Nyalakan <b>Penting</b> untuk penanda kuning Gmail.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-3",
            alt: "Fake email Gmail dari Bagas Mahendra dengan lampiran struk-martabak.jpg",
          },
          {
            title: "Email terkirim dan draf",
            text: (
              <>
                Di <b>Kotak mail</b>, pilih <b>Terkirim</b> atau <b>Draf</b> untuk email yang ditulis pemilik HP, atau <b>Spam</b> (Junk di Mail) untuk email sampah.
                Balasan dengan subjek “Re:” tampil dalam satu utas dengan email aslinya.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-4",
            alt: "Utas Gmail: email Bagas dan balasan Kinan di kotak Terkirim",
          },
        ],
      },
      {
        id: "browser",
        title: "Fake pencarian Google dan halaman web",
        steps: [
          {
            title: "Tambah blok Browser",
            text: (
              <>
                Klik <b>Tambah blok</b>, ketik “web”, lalu pilih <b>Browser</b>. Blok <b>Artikel berita</b> ada di bagian <b>Web & berita</b> yang sama.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-1",
            alt: "Menu Tambah blok dengan pencarian web: blok Browser di bagian Web dan berita",
          },
          {
            title: "Hasil pencarian Google",
            text: (
              <>
                Pilih <b>Hasil pencarian</b>, isi <b>Kata kunci</b>, lalu klik <b>Tambah hasil</b> untuk tiap hasil: judul, alamat situs, dan cuplikan.
                HP preview menampilkan halaman hasil pencarian Google di Safari.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-5",
            alt: "Fake pencarian Google martabak manis dekat Kemuning Tower dengan tiga hasil",
          },
          {
            title: "Mesin pencari, gambar, dan tab pribadi",
            text: (
              <>
                Di <b>Advanced</b>, pilih <b>Mesin pencari</b>: Google, Bing, DuckDuckGo, atau Yahoo. Tambahkan <b>Gambar di hasil pencarian</b>, lalu
                nyalakan <b>Tab pribadi</b> untuk Penelusuran Pribadi Safari yang berwarna gelap.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-6",
            alt: "Pencarian Bing di tab pribadi Safari dengan gambar di hasil pencarian",
          },
          {
            title: "Halaman web",
            text: (
              <>
                Pilih <b>Halaman web</b>, lalu isi <b>URL</b>, <b>Judul halaman</b>, dan <b>Isi halaman</b>. Kamu juga bisa memasang tangkapan layar
                halaman sebagai gantinya.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-7",
            alt: "Halaman web pengumuman pemadaman listrik Tower B di Safari",
          },
        ],
      },
      {
        id: "news-article",
        title: "Cara bikin fake artikel berita",
        steps: [
          {
            title: "Artikel berita",
            text: (
              <>
                Tambah blok <b>Artikel berita</b>. Isi <b>Media</b> (nama media fiktif), <b>Penulis</b>, <b>Terbit</b>, <b>Rubrik</b>, <b>Judul</b>,{" "}
                <b>Subjudul</b>, <b>Gambar</b> dengan keterangannya, <b>URL</b>, dan <b>Isi artikel</b>. Isi <b>Baca juga</b> dengan satu judul per
                baris untuk berita terkait di bawah artikel.
              </>
            ),
            tip: "Pakai nama media fiktif, bukan nama media sungguhan.",
            shot: "aplikasi/fake-email-dan-browser/laptop-8",
            alt: "Fake artikel berita Kabar Kota rubrik Megapolitan tentang warga apartemen saat pemadaman listrik",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake email iPhone?",
        a: "Tambah blok Email, pilih aplikasi Mail atau Gmail, lalu isi pengirim, penerima, subjek, waktu, dan isinya. Email tampil di HP preview seperti di iPhone.",
      },
      {
        q: "Bisa menambahkan lampiran di fake email?",
        a: "Bisa. Klik Tambah lampiran, lalu isi nama file, ukuran, dan gambarnya.",
      },
      {
        q: "Bisa bikin fake pencarian Google?",
        a: "Bisa. Tambah blok Browser, pilih Hasil pencarian, isi kata kunci, lalu tambahkan hasilnya. Mesin pencari bisa diganti ke Bing, DuckDuckGo, atau Yahoo.",
      },
      {
        q: "Bisa bikin fake artikel berita untuk AU?",
        a: "Bisa. Tambah blok Artikel berita, lalu isi media, judul, penulis, gambar, dan isinya. Pakai nama media fiktif.",
      },
      {
        q: "Bagaimana cara menyimpan fake email jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "catatan-dan-memo-suara",
    youtube: "6caLsPE79To",
    name: "Catatan & memo suara",
    icons: ["notes", "voicememos"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake iphone notes", "fake iphone notes app", "fake notes iphone",
    // "iphone notes app aesthetic", "fake voice memo", "fake voice memo iphone", "fake voice note").
    heading: "Cara bikin fake iPhone notes dan fake voice memo untuk AU",
    description:
      "Cara bikin fake iPhone notes untuk AU: daftar centang, teks tebal, gambar, catatan terkunci, plus fake voice memo iPhone dengan transkrip yang berjalan.",
    keywords: ["fake iphone notes", "fake iphone notes app", "fake notes iphone", "iphone notes app aesthetic", "fake voice memo", "fake voice memo iphone"],
    summary: "Catatan iPhone dengan daftar centang, format teks, gambar, folder, pin, dan kunci, plus memo suara dengan transkrip dan status merekam.",
    intro:
      "Fake iPhone notes adalah simulasi app Catatan iPhone untuk cerita fiksi seperti AU: daftar belanja, curhat, atau rahasia yang dikunci tokohmu. Di AU Studio, kamu juga bisa membuat fake voice memo iPhone dengan transkrip yang berjalan saat rekaman diputar. Panduan ini membahas semua fitur blok Catatan dan Rekaman suara, dari laptop atau HP.",
    blocks: ["note", "voice-memo"],
    sections: [
      {
        id: "note",
        title: "Cara bikin fake iPhone notes",
        steps: [
          {
            title: "Tambah blok Catatan",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “catat”, lalu pilih <b>Catatan</b> di bagian Media & dokumen.
                Blok <b>Rekaman suara</b> ada di bagian yang sama.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-1",
            alt: "Menu Tambah blok dengan pencarian catat: blok Catatan di bagian Media dan dokumen",
          },
          {
            title: "Daftar centang dan format teks",
            text: (
              <>
                Isi <b>Judul</b>, <b>Diubah</b>, dan <b>Isi catatan</b>. Tulis <b>[ ]</b> dan <b>[x]</b> untuk daftar centang, <b>-</b> untuk daftar
                biasa, <b>#</b> untuk judul bagian, <b>**tebal**</b>, dan <b>~~dicoret~~</b>. Di <b>Advanced</b>, nyalakan <b>Dipin</b> supaya catatan
                ada di atas daftar.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-2",
            alt: "Fake iPhone notes Belanja pindahan dengan judul bagian, daftar centang, teks tebal, dan teks dicoret",
          },
          {
            title: "Gambar dan folder",
            text: (
              <>
                Tambahkan <b>Gambar</b> ke catatan, lalu isi <b>Folder</b> untuk mengelompokkan catatan, misalnya “Tower B”. Kosong = folder Catatan
                bawaan.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-3",
            alt: "Catatan Tetangga 1208 di folder Tower B dengan dua gambar",
          },
          {
            title: "Catatan terkunci",
            text: (
              <>
                Nyalakan <b>Terkunci</b>, dan HP preview hanya menampilkan “Catatan ini dikunci.” Cocok untuk rahasia yang belum boleh dibaca pembaca.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-4",
            alt: "Catatan terkunci di iPhone: Catatan ini dikunci",
          },
        ],
      },
      {
        id: "voice-memo",
        title: "Cara bikin fake voice memo iPhone",
        steps: [
          {
            title: "Rekaman dan transkrip",
            text: (
              <>
                Tambah blok <b>Rekaman suara</b>. Isi <b>Judul</b>, <b>Waktu</b>, <b>Durasi (detik)</b>, dan <b>Lokasi</b>. Klik <b>Tambah baris</b>{" "}
                untuk transkrip: pilih siapa yang bicara, lalu tulis kalimatnya. Baris transkrip ikut berjalan saat rekaman diputar. Nyalakan{" "}
                <b>Favorit</b> untuk ikon hati.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-5",
            alt: "Fake voice memo iPhone Kemuning Tower B 3 dengan transkrip Kinan dan Bagas",
          },
          {
            title: "Masih merekam",
            text: (
              <>
                Nyalakan <b>Masih merekam</b>, dan HP preview menampilkan layar rekaman yang sedang berjalan: gelombang suara merah dan penghitung
                waktunya.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-6",
            alt: "Memo suara iPhone yang masih merekam dengan gelombang suara merah",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake iPhone notes?",
        a: "Tambah blok Catatan, lalu isi judul, waktu diubah, dan isinya. Catatan tampil di HP preview seperti app Catatan iPhone.",
      },
      {
        q: "Bisa bikin daftar centang di catatan?",
        a: "Bisa. Tulis [ ] untuk item yang belum dicentang dan [x] untuk yang sudah. Pakai - untuk daftar biasa dan # untuk judul bagian.",
      },
      {
        q: "Bisa bikin catatan yang terkunci?",
        a: "Bisa. Nyalakan Terkunci di Advanced blok Catatan, dan isinya tersembunyi di balik layar Catatan ini dikunci.",
      },
      {
        q: "Bisa bikin fake voice memo dengan transkrip?",
        a: "Bisa. Tambah baris transkrip di blok Rekaman suara, pilih siapa yang bicara, dan tulis kalimatnya. Baris ikut berjalan saat rekaman diputar.",
      },
      {
        q: "Bagaimana cara menyimpan fake notes jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "kalender-pengingat-dan-alarm",
    youtube: "MAZ29KypiVY",
    name: "Kalender, pengingat & alarm",
    icons: ["calendar", "reminders", "clock"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake alarm iphone", "fake iphone alarm screen", "fake iphone alarm clock",
    // "fake calendar events iphone", "iphone fake calendar app", "fake iphone reminder").
    heading: "Cara bikin fake alarm iPhone, acara kalender, dan pengingat untuk AU",
    description:
      "Cara bikin fake alarm iPhone yang berbunyi, fake calendar events iPhone dengan undangan Terima/Tolak, dan daftar pengingat dengan prioritas untuk AU.",
    keywords: ["fake alarm iphone", "fake iphone alarm screen", "fake iphone alarm clock", "fake calendar events iphone", "iphone fake calendar app", "fake iphone reminder"],
    summary: "Acara kalender dan undangan, daftar pengingat dengan tenggat dan prioritas, alarm yang aktif atau sedang berbunyi.",
    intro:
      "Fake alarm iPhone, acara kalender, dan pengingat adalah simulasi app bawaan iPhone untuk cerita fiksi seperti AU: jadwal kencan di Kalender, daftar tugas tokohmu, atau alarm yang berbunyi di pagi yang salah. Panduan ini membahas semua fitur blok Acara kalender, Pengingat, dan Alarm satu per satu, dari laptop atau HP.",
    blocks: ["calendar-event", "reminder", "alarm"],
    sections: [
      {
        id: "calendar-event",
        title: "Fake calendar events iPhone",
        steps: [
          {
            title: "Tambah blok Acara kalender",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “kalender”, lalu pilih <b>Acara kalender</b>. Blok{" "}
                <b>Pengingat</b> dan <b>Alarm</b> ada di bagian Telepon & sistem yang sama.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-1",
            alt: "Menu Tambah blok dengan pencarian kalender: blok Acara kalender",
          },
          {
            title: "Acara sendiri",
            text: (
              <>
                Isi <b>Judul acara</b>, <b>Mulai</b>, <b>Durasi (menit)</b>, dan <b>Lokasi</b>. Di <b>Advanced</b>, pilih <b>Warna kalender</b>,{" "}
                <b>Nama kalender</b>, <b>Ulangi</b> (setiap hari, minggu, bulan, atau tahun), dan <b>Peringatan</b>. Tambahkan{" "}
                <b>Orang yang diundang</b> dari daftar karakter, lalu tulis <b>Catatan</b>. Nyalakan <b>Seharian</b> untuk acara sepanjang hari.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-2",
            alt: "Fake calendar event iPhone Rapat warga Tower B dengan lokasi, kalender hijau, ulangi, peringatan, dan undangan",
          },
          {
            title: "Undangan dari karakter lain",
            text: (
              <>
                Di <b>Undangan dari</b>, pilih karakter yang mengundang. Pemilik ponsel melihat tombol <b>Terima</b>, <b>Mungkin</b>, dan <b>Tolak</b>.
                Atur <b>Jawaban pemilik ponsel</b> untuk menampilkan jawabannya.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-3",
            alt: "Undangan kalender Makan martabak bareng dari Bagas Mahendra dengan tombol Terima, Mungkin, Tolak",
          },
        ],
      },
      {
        id: "reminder",
        title: "Fake iPhone reminder",
        steps: [
          {
            title: "Daftar pengingat",
            text: (
              <>
                Tambah blok <b>Pengingat</b>, isi <b>Nama daftar</b>, dan pilih <b>Warna daftar</b>. Klik <b>Tambah item</b> untuk tiap tugas: centang
                kalau sudah selesai, isi <b>Tenggat</b>, catatan, <b>Prioritas</b> (! sampai !!!), dan <b>Dibenderai</b>.
              </>
            ),
            tip: "Blok dengan nama daftar yang sama memperbarui daftar yang sama, jadi tugas bisa dicentang di scene berikutnya.",
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-4",
            alt: "Daftar pengingat Pindahan dengan item selesai, tenggat, prioritas tinggi, dan bendera",
          },
        ],
      },
      {
        id: "alarm",
        title: "Cara bikin fake alarm iPhone",
        steps: [
          {
            title: "Alarm dan hari berulang",
            text: (
              <>
                Tambah blok <b>Alarm</b>. Isi <b>Jam alarm</b>, <b>Label</b>, dan <b>Waktu di cerita</b>. Pilih hari di <b>Ulangi setiap</b>, lalu atur{" "}
                <b>Aktif</b> dan <b>Bisa ditunda</b>. HP preview menampilkan daftar alarm di app Jam.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-5",
            alt: "Alarm iPhone 06.30 berlabel Kerja yang aktif di hari kerja",
          },
          {
            title: "Alarm yang sedang berbunyi",
            text: (
              <>
                Nyalakan <b>Sedang berbunyi</b> untuk layar alarm iPhone yang berbunyi, dengan tombol <b>Tunda</b> dan geser untuk berhenti. Matikan{" "}
                <b>Bisa ditunda</b> supaya hanya tombol berhenti yang muncul.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-6",
            alt: "Fake iPhone alarm screen 08.30 Cabut charger yang sedang berbunyi dengan tombol Tunda",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake alarm iPhone yang berbunyi?",
        a: "Tambah blok Alarm, isi jam dan labelnya, lalu nyalakan Sedang berbunyi di Advanced. HP preview menampilkan layar alarm dengan tombol Tunda.",
      },
      {
        q: "Bisa bikin undangan kalender dari karakter lain?",
        a: "Bisa. Di blok Acara kalender, pilih karakter di Undangan dari. Pemilik ponsel melihat tombol Terima, Mungkin, dan Tolak.",
      },
      {
        q: "Bisa mencentang pengingat di scene berikutnya?",
        a: "Bisa. Tambah blok Pengingat dengan nama daftar yang sama di scene berikutnya, lalu centang item yang sudah selesai.",
      },
      {
        q: "Bisa bikin alarm yang berulang setiap hari kerja?",
        a: "Bisa. Pilih harinya di Ulangi setiap, misalnya Senin sampai Jumat.",
      },
      {
        q: "Bagaimana cara menyimpan fake alarm jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-lokasi",
    youtube: "-ywreu9sMFM",
    name: "Lokasi",
    icons: ["maps"],
    group: "Bawaan HP",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake share location", "fake share live location", "fake share my location",
    // "cara fake share location", "fake google maps current location", "fake google maps route", "fake location iphone").
    heading: "Cara bikin fake share location dan lokasi live di peta untuk AU",
    description:
      "Cara bikin fake share location untuk AU: lokasi terkini, fake share live location dengan rute dan perkiraan sampai, notifikasi tiba, dan desain peta.",
    keywords: ["fake share location", "fake share live location", "fake share my location", "cara fake share location", "fake google maps route", "fake location iphone"],
    summary: "Lokasi terkini, lokasi live dengan rute, transportasi, jarak, dan perkiraan sampai, notifikasi sudah tiba, dan 6 desain peta.",
    intro:
      "Fake share location adalah simulasi berbagi lokasi di peta untuk cerita fiksi seperti AU: tokohmu mengirim lokasi kafe, berbagi lokasi live saat menjemput, atau tiba di depan apartemen. Di AU Studio, semuanya disusun dengan blok Lokasi dan tampil di app peta di HP preview. Panduan ini membahas semua fiturnya satu per satu, dari laptop atau HP.",
    blocks: ["location"],
    sections: [
      {
        id: "location",
        title: "Cara bikin fake share location",
        steps: [
          {
            title: "Tambah blok Lokasi",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “lokasi”, lalu pilih <b>Lokasi</b> di bagian Telepon & sistem.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-1",
            alt: "Menu Tambah blok dengan pencarian lokasi: blok Lokasi",
          },
          {
            title: "Lokasi terkini",
            text: (
              <>
                Pilih <b>Siapa</b> yang lokasinya ditampilkan, lalu isi <b>Waktu</b>, <b>Nama tempat</b>, <b>Alamat</b>, dan <b>Jenis tempat</b>{" "}
                (misalnya Kafe). HP preview menampilkan pin di peta dengan kartu tempatnya.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-2",
            alt: "Fake share location Renata Wijaya di Kopi Lantai Dua dengan pin di peta",
          },
        ],
      },
      {
        id: "live",
        title: "Fake share live location dan rute",
        steps: [
          {
            title: "Lokasi live dengan rute",
            text: (
              <>
                Nyalakan <b>Lokasi live</b>, lalu isi <b>Rute: tujuan</b>, <b>Perkiraan sampai (menit)</b>, <b>Naik apa</b> (mobil, jalan kaki,
                transportasi umum, sepeda, atau ojek dan taksi online), dan <b>Jarak (km)</b>. HP preview menampilkan Petunjuk Arah dan perkiraan
                tibanya.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-3",
            alt: "Fake share live location Bagas berjalan kaki ke Kemuning Tower B, 8 menit, 0,6 km",
          },
          {
            title: "Notifikasi sudah tiba",
            text: (
              <>
                Nyalakan <b>Sudah tiba (notifikasi)</b>, dan muncul notifikasi “Bagas tiba di Kemuning Tower B” di atas peta.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-4",
            alt: "Notifikasi Lacak: Bagas tiba di Kemuning Tower B",
          },
          {
            title: "Desain peta",
            text: (
              <>
                Di <b>Advanced</b>, pilih <b>Desain peta</b>: Kota, Tepi sungai, Bundaran, Perumahan, Pusat kota, atau Tepi laut. Desain ini berlaku
                untuk semua peta di workspace. Pilih <b>Unggah sendiri</b> untuk memakai gambar peta sendiri di blok ini saja.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-5",
            alt: "Desain peta Tepi sungai dengan rute ojek online Kinan ke Stasiun Tebet",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake share location?",
        a: "Tambah blok Lokasi, pilih tokohnya, lalu isi nama tempat dan alamatnya. Lokasinya tampil sebagai pin di peta HP preview.",
      },
      {
        q: "Bisa bikin fake share live location?",
        a: "Bisa. Nyalakan Lokasi live, lalu isi tujuan, perkiraan sampai, transportasi, dan jaraknya.",
      },
      {
        q: "Bisa menampilkan notifikasi tokoh sudah tiba?",
        a: "Bisa. Nyalakan Sudah tiba (notifikasi), dan notifikasi bahwa tokoh tiba di tempat itu muncul di atas peta.",
      },
      {
        q: "Bisa memakai gambar peta sendiri?",
        a: "Bisa. Di Desain peta, pilih Unggah sendiri. Gambar itu hanya dipakai di blok tersebut, sedangkan preset desain berlaku untuk semua peta di workspace.",
      },
      {
        q: "Bagaimana cara menyimpan fake lokasi jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-gojek-grab",
    youtube: "rWAuX3DeBa0",
    name: "Gojek / Grab",
    icons: ["ride"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat ojol", "fake grab", "fake grab booking", "fake grab driver",
    // "fake grab order", "ss orderan gojek", "ss pesan gojek").
    heading: "Cara bikin fake chat ojol, perjalanan Gojek / Grab, dan GoFood untuk AU",
    description:
      "Cara bikin fake chat ojol dan fake Grab booking untuk AU: chat driver, status perjalanan motor atau mobil, rating, pembatalan, dan GoFood untuk orang lain.",
    keywords: ["fake chat ojol", "fake grab", "fake grab booking", "fake grab driver", "fake grab order", "ss orderan gojek"],
    summary: "Chat driver, perjalanan motor atau mobil dengan status, tarif, tip, rating, dan pembatalan, GoFood untuk orang lain, tampilan Gojek atau Grab.",
    intro:
      "Fake chat ojol adalah simulasi chat dengan driver ojek online dan status perjalanannya untuk cerita fiksi seperti AU: driver yang menunggu di gerbang, perjalanan pulang yang canggung, atau makanan yang dikirim ke unit sebelah. Di AU Studio, tampilannya bisa Gojek atau Grab. Panduan ini membahas semua fitur chat driver, perjalanan, dan GoFood / GrabFood satu per satu.",
    blocks: ["ride", "ride-trip", "food-order"],
    sections: [
      {
        id: "ride",
        title: "Cara bikin fake chat ojol",
        steps: [
          {
            title: "Tiga blok ojol",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, lalu ketik “gojek”. Ada tiga blok: <b>Chat driver Gojek / Grab</b>,{" "}
                <b>Perjalanan Gojek / Grab</b>, dan <b>GoFood / GrabFood</b>.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-1",
            alt: "Menu Tambah blok dengan pencarian gojek: Chat driver, Perjalanan, dan GoFood / GrabFood",
          },
          {
            title: "Chat dengan driver",
            text: (
              <>
                Tambah blok <b>Chat driver Gojek / Grab</b>. Pilih driver di <b>Peserta</b> dari daftar karakter, lalu tulis pesannya satu per satu,
                termasuk foto, seperti di <Link href="fake-chat-whatsapp">fake chat WhatsApp</Link>. Balasan cepat driver tampil di bawah chat.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-2",
            alt: "Fake chat ojol dengan driver Joko Susilo: foto gerbang dan pesan Mbak saya sudah di depan",
          },
        ],
      },
      {
        id: "ride-trip",
        title: "Fake Grab booking dan perjalanan Gojek",
        steps: [
          {
            title: "Driver menuju lokasi",
            text: (
              <>
                Tambah blok <b>Perjalanan Gojek / Grab</b>. Pilih <b>Penumpang</b>, isi <b>Asal</b> dan <b>Tujuan</b>, lalu data driver: <b>Foto
                driver</b>, <b>Nama driver</b>, <b>Plat nomor (fiktif)</b>, <b>Kendaraan</b>, dan <b>Jenis</b> (motor atau mobil). Di <b>Status</b>,
                pilih Mencari driver, Driver menuju lokasi, Driver sudah di titik jemput, Dalam perjalanan, Selesai, atau Dibatalkan.
              </>
            ),
            tip: "Pakai plat nomor fiktif, bukan plat kendaraan sungguhan.",
            shot: "aplikasi/fake-gojek-grab/laptop-3",
            alt: "Perjalanan GoRide: driver Pak Joko akan sampai dalam 4 menit, plat B 4127 KMN",
          },
          {
            title: "Dalam perjalanan, tarif, dan pembayaran",
            text: (
              <>
                Isi <b>Perkiraan (menit)</b>, <b>Tarif</b> (0 = tidak tampil), dan <b>Pembayaran</b>: dompet digital atau tunai. Pilih jenis{" "}
                <b>Mobil</b> untuk perjalanan GoCar atau GrabCar.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-4",
            alt: "Perjalanan mobil Toyota Avanza Silver dalam perjalanan, sampai dalam 12 menit, tarif Rp42.000",
          },
          {
            title: "Selesai, rating, dan tip",
            text: (
              <>
                Pilih status <b>Selesai</b>, lalu isi <b>Rating</b> (0–5), <b>Ulasan</b>, dan <b>Tip</b> untuk driver.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-5",
            alt: "Perjalanan selesai dengan rating lima bintang, ulasan, dan tip Rp5.000 untuk Pak Joko",
          },
          {
            title: "Dibatalkan dan tampilan Grab",
            text: (
              <>
                Pilih status <b>Dibatalkan</b>, lalu <b>Dibatalkan oleh</b> penumpang atau driver. Di <b>Tampilan</b>, pilih <b>Gojek</b> atau{" "}
                <b>Grab</b>: pilihan ini berlaku untuk semua blok ojol di workspace.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-7",
            alt: "Tampilan Grab: GrabBike dengan pesanan dibatalkan oleh driver",
          },
        ],
      },
      {
        id: "food-order",
        title: "Fake GoFood / GrabFood",
        steps: [
          {
            title: "Pesan makanan untuk orang lain",
            text: (
              <>
                Tambah blok <b>GoFood / GrabFood</b>. Pilih <b>Pemesan</b> dan <b>Penerima</b>: kalau berbeda, makanan dikirim untuk orang lain. Isi{" "}
                <b>Restoran</b>, <b>Status</b>, data driver, <b>Ongkir</b>, <b>Diskon / promo</b>, dan <b>Catatan untuk driver/restoran</b>. Klik{" "}
                <b>Tambah menu</b> untuk tiap menu: jumlah, nama, dan harga satuan.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-6",
            alt: "Fake GoFood Martabak Bang Udin dari Kinan untuk Bagas Mahendra, diantar dalam 10 menit",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake chat ojol?",
        a: "Tambah blok Chat driver Gojek / Grab, pilih driver dari daftar karakter, lalu tulis pesannya satu per satu.",
      },
      {
        q: "Bisa ganti tampilan dari Gojek ke Grab?",
        a: "Bisa. Pilih Grab di Tampilan pada blok ojol mana saja. Pilihan ini berlaku untuk semua blok ojol di workspace.",
      },
      {
        q: "Bisa bikin perjalanan yang dibatalkan?",
        a: "Bisa. Pilih status Dibatalkan, lalu pilih apakah dibatalkan oleh penumpang atau driver.",
      },
      {
        q: "Bisa kirim GoFood untuk tokoh lain?",
        a: "Bisa. Di blok GoFood / GrabFood, pilih penerima yang berbeda dari pemesan, dan makanan tampil dikirim untuk orang itu.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat ojol jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-belanja-online",
    youtube: "E9yEF7r9w14",
    name: "Belanja online",
    icons: ["shop"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat shopee", "fake shopee", "fake shopee chat", "fake shopee seller",
    // "fake shopee delivery", "fake shopee review").
    heading: "Cara bikin fake chat Shopee, produk, dan lacak paket untuk AU",
    description:
      "Cara bikin fake chat Shopee untuk AU: chat penjual, halaman produk dengan ulasan, keranjang yang ketahuan, hadiah rahasia, dan lacak paket sampai tiba.",
    keywords: ["fake chat shopee", "fake shopee", "fake shopee chat", "fake shopee seller", "fake shopee delivery", "fake shopee review"],
    summary: "Chat penjual, halaman produk dengan variasi dan ulasan, keranjang tokoh lain, rincian pesanan, hadiah rahasia, dan lacak paket.",
    intro:
      "Fake chat Shopee adalah simulasi belanja di marketplace untuk cerita fiksi seperti AU: tanya stok ke penjual, hadiah rahasia untuk gebetan, atau keranjang belanja yang ketahuan. Di AU Studio, semuanya disusun dengan blok Chat penjual, Produk, dan Pesanan & lacak paket. Panduan ini membahas semua fiturnya satu per satu, dari laptop atau HP.",
    blocks: ["shop", "product", "shop-order"],
    sections: [
      {
        id: "shop",
        title: "Cara bikin fake chat Shopee",
        steps: [
          {
            title: "Tiga blok belanja online",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, lalu ketik “shopee”. Ada tiga blok: <b>Chat penjual</b>,{" "}
                <b>Produk</b>, dan <b>Pesanan & lacak paket</b>.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-1",
            alt: "Menu Tambah blok dengan pencarian shopee: Chat penjual, Produk, dan Pesanan dan lacak paket",
          },
          {
            title: "Chat dengan penjual",
            text: (
              <>
                Tambah blok <b>Chat penjual</b>. Pilih penjual di <b>Peserta</b> dari daftar karakter, lalu tulis pesannya satu per satu, termasuk foto
                produk, seperti di <Link href="fake-chat-whatsapp">fake chat WhatsApp</Link>.
              </>
            ),
            tip: "Buat penjual sebagai karakter dengan nama toko, misalnya “Daun Kecil”, supaya fotonya ikut tampil di produk dan pesanan.",
            shot: "aplikasi/fake-belanja-online/laptop-2",
            alt: "Fake chat Shopee Kinan dengan penjual Daun Kecil tentang monstera pot putih",
          },
        ],
      },
      {
        id: "product",
        title: "Halaman produk dan keranjang",
        steps: [
          {
            title: "Produk, harga, dan ulasan",
            text: (
              <>
                Tambah blok <b>Produk</b>. Pasang <b>Foto produk</b>, isi <b>Nama produk</b>, <b>Harga</b>, dan <b>Harga coret</b> untuk diskon. Isi{" "}
                <b>Toko</b>, <b>Label toko</b> (Star, Star+, atau Mall), <b>Dikirim dari</b>, <b>Variasi</b> (pisahkan dengan koma), <b>Rating</b>,{" "}
                <b>Terjual</b>, dan <b>Deskripsi</b>. Nyalakan <b>Gratis Ongkir</b> dan <b>Bisa COD</b>, lalu klik <b>Tambah ulasan</b> untuk ulasan
                dari karakter lain.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-3",
            alt: "Halaman produk Monstera Deliciosa Pot Keramik Rp149.000 dari toko Daun Kecil dengan label Star+",
          },
          {
            title: "Keranjang yang ketahuan",
            text: (
              <>
                Di <b>Ada di keranjang</b>, pilih karakter yang menyimpan produk itu di keranjangnya. Cocok untuk adegan HP tokoh yang dipinjam dan
                keranjangnya ketahuan.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-4",
            alt: "Produk Rak Tanaman Kayu 3 Susun yang ada di keranjang Bagas Mahendra",
          },
        ],
      },
      {
        id: "shop-order",
        title: "Fake pesanan dan lacak paket",
        steps: [
          {
            title: "Rincian pesanan dan hadiah rahasia",
            text: (
              <>
                Tambah blok <b>Pesanan & lacak paket</b>. Pilih <b>Status</b> (Belum Bayar, Dikemas, Dikirim, Tiba, Selesai, atau Dibatalkan), lalu isi
                produk, <b>Pembeli</b>, <b>Penerima</b>, dan <b>Alamat</b>. Nyalakan <b>Samarkan penerima</b> untuk hadiah rahasia. Isi harga, ongkos
                kirim, voucher, dan <b>Metode bayar</b>.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-5",
            alt: "Rincian pesanan monstera dikirim dengan nama penerima disamarkan sebagai hadiah rahasia",
          },
          {
            title: "Lacak paket dan bukti pengiriman",
            text: (
              <>
                Di <b>Layar di ponsel</b>, pilih <b>Lacak paket</b>. Isi <b>Jasa kirim</b>, <b>No. resi (fiktif)</b>, <b>Estimasi tiba</b>,{" "}
                <b>Nama kurir</b>, <b>Diterima oleh</b> (misalnya pos satpam), dan <b>Foto bukti pengiriman</b>. Klik <b>Tambah riwayat</b> untuk
                langkah pengiriman sendiri.
              </>
            ),
            tip: "Pakai nomor resi fiktif, bukan resi sungguhan.",
            shot: "aplikasi/fake-belanja-online/laptop-6",
            alt: "Lacak paket: pesanan tiba, diterima oleh pos satpam, dengan bukti pengiriman dan riwayat",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake chat Shopee?",
        a: "Tambah blok Chat penjual, pilih penjual dari daftar karakter, lalu tulis pesannya satu per satu, termasuk foto produk.",
      },
      {
        q: "Bisa bikin fake ulasan produk?",
        a: "Bisa. Di blok Produk, klik Tambah ulasan, pilih karakter penulisnya, lalu isi bintang, variasi, isi ulasan, dan fotonya.",
      },
      {
        q: "Bisa bikin pesanan hadiah rahasia?",
        a: "Bisa. Di blok Pesanan & lacak paket, nyalakan Samarkan penerima, dan nama penerima tampil tersamar.",
      },
      {
        q: "Bisa menampilkan lacak paket sampai tiba?",
        a: "Bisa. Pilih Lacak paket di Layar di ponsel, lalu isi jasa kirim, nomor resi fiktif, kurir, penerima, foto bukti, dan riwayatnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat Shopee jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "simulasi-bukti-pembayaran",
    youtube: "McSfdKAlDr4",
    name: "Bukti pembayaran",
    icons: ["bca", "gopay"],
    group: "Sehari-hari",
    // Deliberately no "fake bukti transfer" keywords: the block is for fiction, and every screen carries the SIMULASI watermark.
    heading: "Cara membuat simulasi bukti pembayaran untuk cerita AU",
    description:
      "Cara membuat simulasi bukti pembayaran untuk AU: transfer myBCA, bayar GoPay, transfer OVO, status berhasil, diproses, atau gagal, dengan watermark.",
    keywords: ["simulasi bukti pembayaran au", "simulasi transfer untuk au", "bukti transaksi fiksi", "simulasi gopay au", "simulasi bca au"],
    summary: "Simulasi transfer atau pembayaran myBCA, GoPay, dan OVO dengan data fiktif, status, biaya admin, berita, dan watermark SIMULASI.",
    intro:
      "Simulasi bukti pembayaran adalah layar transaksi fiksi untuk adegan cerita AU: tokoh yang mengganti uang martabak, membayar kopi, atau transfer yang gagal di saat genting. Di AU Studio, layarnya meniru tampilan myBCA, GoPay, atau OVO, dan selalu diberi watermark SIMULASI serta cap “Bukan bukti transaksi asli”. Panduan ini membahas semua fitur blok Bukti pembayaran.",
    blocks: ["payment-receipt"],
    sections: [
      {
        id: "payment-receipt",
        title: "Simulasi transfer dan pembayaran",
        steps: [
          {
            title: "Tambah blok Bukti pembayaran",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “bukti”, lalu pilih <b>Bukti pembayaran</b> di bagian Telepon
                & sistem.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-1",
            alt: "Menu Tambah blok dengan pencarian bukti: blok Bukti pembayaran",
          },
          {
            title: "Transfer myBCA ke tokoh lain",
            text: (
              <>
                Pilih <b>Aplikasi</b> = myBCA dan <b>Jenis</b> = <b>Transfer ke orang</b>. Pilih <b>Pengirim</b> dan <b>Penerima (karakter)</b>, lalu isi{" "}
                <b>No. rekening pengirim</b> dan <b>No. rekening tujuan</b> fiktif, <b>Bank tujuan</b>, <b>Nominal</b>, <b>Biaya admin</b>,{" "}
                <b>Status</b>, <b>Waktu</b>, dan <b>Berita</b>. <b>No. referensi</b> dibuat otomatis kalau dikosongkan.
              </>
            ),
            tip: "Layar bukti selalu diberi watermark SIMULASI dan cap “Bukan bukti transaksi asli”, supaya tangkapan layarnya tidak bisa disalahgunakan.",
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-2",
            alt: "Simulasi transfer myBCA Rp65.000 dari Kinanti Prameswari ke Bagas Mahendra dengan watermark SIMULASI",
          },
          {
            title: "Bayar ke toko dengan GoPay",
            text: (
              <>
                Pilih <b>Aplikasi</b> = GoPay dan <b>Jenis</b> = <b>Bayar ke toko / merchant</b>, lalu isi <b>Nama merchant</b>, <b>Nominal</b>, dan{" "}
                <b>Biaya admin</b>. Kosongkan Penerima (karakter) untuk mengetik nama toko sendiri.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-3",
            alt: "Simulasi pembayaran GoPay ke merchant Martabak Bang Udin Rp81.000",
          },
          {
            title: "Transfer OVO yang masih diproses",
            text: (
              <>
                Pilih <b>Aplikasi</b> = OVO, isi <b>No. HP / akun</b> fiktif, lalu pilih <b>Status</b> = <b>Diproses</b> untuk transfer yang belum
                selesai.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-4",
            alt: "Simulasi transfer OVO Rp25.000 ke Renata Wijaya dengan status Transfer Diproses",
          },
          {
            title: "Transaksi gagal",
            text: (
              <>
                Pilih <b>Status</b> = <b>Gagal</b> untuk adegan transfer yang tidak berhasil. Ketik nama penerima sendiri untuk penerima yang bukan
                karakter, misalnya pengelola gedung.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-5",
            alt: "Simulasi transfer myBCA ke Mandiri dengan status Transaksi Gagal",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah bukti pembayaran ini merupakan transaksi sungguhan?",
        a: "Tidak. Bukti pembayaran adalah simulasi untuk cerita dan tidak memindahkan uang atau terhubung ke bank atau dompet digital.",
      },
      {
        q: "Kenapa ada watermark SIMULASI di layar bukti?",
        a: "Supaya tangkapan layarnya tidak bisa disalahgunakan sebagai bukti transaksi asli. Watermark dan cap Bukan bukti transaksi asli selalu tampil dan tidak bisa dimatikan.",
      },
      {
        q: "Aplikasi apa saja yang tersedia?",
        a: "myBCA, GoPay, dan OVO, masing-masing untuk transfer ke orang atau bayar ke toko, dengan status Berhasil, Diproses, atau Gagal.",
      },
      {
        q: "Bisa membuat bukti pembayaran untuk AU dari HP?",
        a: "Bisa. Buka AU Studio Lite di go.hubbit.city, lalu gunakan blok Bukti pembayaran yang sesuai dengan adegan.",
      },
      {
        q: "Bagaimana cara mengunduh simulasi bukti pembayaran?",
        a: "Klik Unduh PNG di HP preview dan pilih ukuran gambar. Untuk mengunduh semua layar dalam satu bab, gunakan Preview → Satu bab dan simpan file ZIP.",
      },
    ],
  },
  {
    slug: "fake-chat-tinder-bumble",
    youtube: "rJpiYLvDEaE",
    name: "Tinder / Bumble",
    icons: ["dating"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake tinder chat", "fake tinder chat maker", "fake tinder profile",
    // "fake tinder match", "fake bumble chat", "fake bumble profile").
    heading: "Cara bikin fake Tinder chat, profil, dan match Bumble untuk AU",
    description:
      "Cara bikin fake Tinder chat dan fake Bumble chat untuk AU: profil kencan, suka dan SuperSwipe, layar It's a match, Opening Move, dan match kedaluwarsa.",
    keywords: ["fake tinder chat", "fake tinder chat maker", "fake tinder profile", "fake tinder match", "fake bumble chat", "fake bumble profile"],
    summary: "Profil kencan per tokoh, suka dan SuperSwipe dengan pujian, layar match, Opening Move, chat, match kedaluwarsa, tampilan Bumble atau Tinder.",
    intro:
      "Fake Tinder chat adalah simulasi aplikasi kencan untuk cerita fiksi seperti AU: dua tokoh yang ternyata saling swipe, pujian yang bikin salah tingkah, atau match yang kedaluwarsa karena tidak ada yang menyapa. Di AU Studio, tampilannya bisa Bumble atau Tinder. Panduan ini membahas profil kencan, blok Match, dan blok Chat Bumble / Tinder satu per satu.",
    blocks: ["dating-match", "dating"],
    sections: [
      {
        id: "profile",
        title: "Fake Tinder profile",
        steps: [
          {
            title: "Profil kencan tokoh",
            text: (
              <>
                Buka menu <b>Karakter</b>, pilih tokohnya, lalu tab <b>Media sosial</b>. Klik <b>Tambah akun</b> dan pilih <b>Bumble / Tinder</b>. Isi{" "}
                <b>Nama tampilan</b>, <b>Bio</b>, <b>Umur</b>, <b>Jarak (km)</b>, <b>Mencari</b>, <b>Pekerjaan</b>, <b>Sekolah / kampus</b>,{" "}
                <b>Tinggal di</b>, <b>Minat</b>, <b>Info dasar</b>, dan <b>Foto tambahan</b>. Klik <b>Tambah prompt</b> untuk pertanyaan dan jawaban
                seperti “Kencan pertama yang ideal”.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-6",
            alt: "Profil Bumble / Tinder Bagas, 28: arsitek, ITB, Jakarta Selatan, minat tanaman, kopi, naik gunung",
          },
        ],
      },
      {
        id: "dating-match",
        title: "Fake Tinder match dan suka",
        steps: [
          {
            title: "Dua blok aplikasi kencan",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, lalu ketik “tinder”. Ada dua blok: <b>Chat Bumble / Tinder</b> dan{" "}
                <b>Match Bumble / Tinder</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-1",
            alt: "Menu Tambah blok dengan pencarian tinder: Chat Bumble / Tinder dan Match Bumble / Tinder",
          },
          {
            title: "Suka sepihak, SuperSwipe, dan pujian",
            text: (
              <>
                Tambah blok <b>Match Bumble / Tinder</b>. Di <b>Yang terjadi</b>, pilih <b>Baru satu pihak yang suka</b>, lalu <b>Yang menyukai</b> dan{" "}
                <b>Yang disukai</b>. Nyalakan SuperSwipe (Super Like di Tinder) dan tulis <b>Pujian</b> yang dikirim bersama suka. Di ponsel yang
                menyukai tampil profilnya, di ponsel yang disukai tampil tab Suka dengan foto buram.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-2",
            alt: "Profil Bagas, 28 dengan SuperSwipe dan pujian kamu yang di 1207, kan?",
          },
          {
            title: "It's a match dan Opening Move",
            text: (
              <>
                Pilih <b>Saling suka (match)</b>, dan ponsel menampilkan layar “It’s a match”. Isi <b>Opening Move</b>: pertanyaan pembuka dari
                Bumble yang tampil di atas chat.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-3",
            alt: "Layar It's a match Bumble Kinan dan Bagas dengan Opening Move tim martabak manis atau telur",
          },
        ],
      },
      {
        id: "dating",
        title: "Cara bikin fake Tinder chat",
        steps: [
          {
            title: "Chat dengan match",
            text: (
              <>
                Tambah blok <b>Chat Bumble / Tinder</b>, pilih match-nya di <b>Peserta</b>, lalu tulis pesannya satu per satu, seperti di{" "}
                <Link href="fake-chat-whatsapp">fake chat WhatsApp</Link>. Opening Move tampil di atas chat.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-4",
            alt: "Fake Bumble chat Kinan dan Bagas dengan Opening Move di atas percakapan",
          },
          {
            title: "Match kedaluwarsa dan tampilan Tinder",
            text: (
              <>
                Pilih <b>Match kedaluwarsa</b> kalau tidak ada yang menyapa sampai waktunya habis, atau <b>Match dibatalkan</b> supaya match dan chatnya
                hilang dari daftar. Di <b>Tampilan</b>, pilih <b>Bumble</b> atau <b>Tinder</b>: pilihan ini berlaku untuk semua blok aplikasi kencan di
                workspace.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-5",
            alt: "Tampilan Tinder dengan match Renata Wijaya yang kedaluwarsa",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake Tinder chat?",
        a: "Tambah blok Chat Bumble / Tinder, pilih match-nya, lalu tulis pesannya satu per satu. Pilih Tinder di Tampilan untuk tampilan Tinder.",
      },
      {
        q: "Bisa bikin fake Tinder profile?",
        a: "Bisa. Tambah akun Bumble / Tinder di tab Media sosial tokohnya, lalu isi bio, umur, pekerjaan, minat, foto, dan prompt.",
      },
      {
        q: "Bisa menampilkan layar It's a match?",
        a: "Bisa. Di blok Match Bumble / Tinder, pilih Saling suka (match), dan ponsel menampilkan layar It's a match.",
      },
      {
        q: "Apa itu Opening Move?",
        a: "Pertanyaan pembuka dari Bumble yang tampil di atas chat. Isi di blok Match, dan match bisa langsung menjawabnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake Tinder chat jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "lagu-dan-playlist",
    youtube: "9ellam8WeKM",
    name: "Lagu & playlist",
    icons: ["music"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake spotify", "fake spotify now playing", "fake spotify playlist",
    // "fake spotify playlist maker", "fake spotify song template", "fake playlist maker").
    heading: "Cara bikin fake Spotify now playing dan playlist untuk AU",
    description:
      "Cara bikin fake Spotify now playing untuk AU: lagu yang diputar dengan lirik berjalan, posisi putar, lagu disukai, plus fake Spotify playlist kolaborasi.",
    keywords: ["fake spotify", "fake spotify now playing", "fake spotify playlist", "fake spotify playlist maker", "fake spotify song template", "fake playlist maker"],
    summary: "Lagu yang sedang diputar dengan sampul, album, posisi, lirik, dan status disukai, plus playlist dengan kolaborator dan lagu yang diputar.",
    intro:
      "Fake Spotify now playing adalah simulasi lagu yang sedang diputar untuk cerita fiksi seperti AU: lagu yang menemani tokohmu saat hujan, lirik yang pas dengan adegan, atau playlist bersama yang diam-diam diisi gebetan. Di AU Studio, kamu menyusunnya dengan blok Lagu dan Playlist. Panduan ini membahas semua fiturnya. Pakai judul lagu dan nama artis fiktif.",
    blocks: ["song", "playlist"],
    sections: [
      {
        id: "song",
        title: "Cara bikin fake Spotify now playing",
        steps: [
          {
            title: "Tambah blok Lagu",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “lagu”, lalu pilih <b>Lagu</b>. Blok <b>Playlist</b> ada di
                bagian Media & dokumen yang sama.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-1",
            alt: "Menu Tambah blok dengan pencarian lagu: blok Lagu dan Playlist",
          },
          {
            title: "Lagu yang sedang diputar dan lirik",
            text: (
              <>
                Pasang <b>Sampul</b>, isi <b>Judul</b>, <b>Artis</b>, <b>Album</b> (tampil di “Diputar dari album”), <b>Durasi</b>, dan{" "}
                <b>Posisi putar</b>. Pilih <b>Siapa yang memutar</b>: kalau pemilik ponsel, lagu juga tampil di layar kunci dan Dynamic Island. Tulis{" "}
                <b>Lirik</b> satu baris per baris, dan liriknya berjalan saat lagu diputar.
              </>
            ),
            tip: "Pakai judul lagu dan nama artis fiktif, dan tulis lirik karanganmu sendiri.",
            shot: "aplikasi/lagu-dan-playlist/laptop-2",
            alt: "Fake Spotify now playing lagu Unit Sebelah oleh Senja Lantai 12 dengan lirik berjalan",
          },
          {
            title: "Dijeda dan belum disukai",
            text: (
              <>
                Matikan <b>Sedang diputar</b> untuk lagu yang dijeda, dan matikan <b>Tersimpan di Lagu yang Disukai</b> supaya ikon centang hijau
                berganti jadi tanda tambah.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-3",
            alt: "Lagu Hujan di Tebet yang dijeda dan belum disimpan ke Lagu yang Disukai",
          },
        ],
      },
      {
        id: "playlist",
        title: "Cara bikin fake Spotify playlist",
        steps: [
          {
            title: "Playlist bersama",
            text: (
              <>
                Tambah blok <b>Playlist</b>. Pasang <b>Sampul</b>, isi <b>Judul playlist</b>, <b>Deskripsi</b>, <b>Pembuat</b>, dan{" "}
                <b>Disimpan (jumlah)</b>. Tambahkan <b>Kolaborator</b>: foto kecil mereka tampil di samping pembuat. Klik <b>Tambah lagu</b> untuk tiap
                lagu: judul, artis, durasi, sampul, dan label <b>E</b> untuk lagu eksplisit. Tandai <b>Sedang diputar</b>, dan lagunya tampil hijau.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-4",
            alt: "Fake Spotify playlist buat lembur 1207 & 1208 dengan kolaborator dan lagu yang sedang diputar",
          },
          {
            title: "Playlist milik tokoh lain",
            text: (
              <>
                Pilih tokoh lain di <b>Pembuat</b> untuk playlist yang ditemukan tokohmu di profil orang lain, misalnya playlist pagi milik Bagas.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-5",
            alt: "Playlist nyiram tanaman pagi milik Bagas Mahendra",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake Spotify now playing?",
        a: "Tambah blok Lagu, isi judul, artis, sampul, dan posisi putarnya, lalu nyalakan Sedang diputar.",
      },
      {
        q: "Bisa menampilkan lirik yang berjalan?",
        a: "Bisa. Tulis lirik satu baris per baris di blok Lagu, dan liriknya berjalan saat lagu diputar. Pakai lirik karanganmu sendiri.",
      },
      {
        q: "Bisa lagu tampil di layar kunci?",
        a: "Bisa. Pilih pemilik ponsel di Siapa yang memutar, dan lagu tampil di layar kunci dan Dynamic Island.",
      },
      {
        q: "Bisa bikin playlist bersama?",
        a: "Bisa. Tambahkan kolaborator di blok Playlist, dan foto kecil mereka tampil di samping pembuat playlist.",
      },
      {
        q: "Bagaimana cara menyimpan fake Spotify jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-chat-chatgpt",
    youtube: "HAOLL9b3hDU",
    name: "ChatGPT",
    icons: ["assistant"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chatgpt conversation", "fake chatgpt chat maker",
    // "fake chatgpt conversation generator", "fake chatgpt response", "fake chat gpt").
    heading: "Cara bikin fake chat ChatGPT untuk AU: simulasi percakapan AI",
    description:
      "Cara bikin fake ChatGPT conversation untuk AU: pesan tokoh dengan foto, jawaban AI dengan teks tebal dan daftar, sedang berpikir, dan jawaban yang dihentikan.",
    keywords: ["fake chatgpt conversation", "fake chatgpt chat maker", "fake chatgpt conversation generator", "fake chatgpt response", "fake chat gpt", "fake chat chatgpt"],
    summary: "Obrolan tokoh dengan ChatGPT: foto, jawaban berformat, obrolan lanjutan, sedang berpikir, dihentikan, atau gagal.",
    intro:
      "Fake ChatGPT conversation adalah simulasi obrolan tokoh dengan ChatGPT untuk cerita fiksi seperti AU: minta saran membalas kebaikan gebetan, curhat tengah malam, atau pertanyaan yang tak sempat dijawab. Semua pesan dan jawaban AI kamu tulis sendiri. Panduan ini membahas semua fitur blok ChatGPT satu per satu, dari laptop atau HP.",
    blocks: ["ai-chat"],
    sections: [
      {
        id: "ai-chat",
        title: "Cara bikin fake ChatGPT conversation",
        steps: [
          {
            title: "Tambah blok ChatGPT",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “chatgpt”, lalu pilih <b>ChatGPT</b> di bagian Aplikasi chat.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-1",
            alt: "Menu Tambah blok dengan pencarian chatgpt: blok ChatGPT",
          },
          {
            title: "Pesan tokoh dan jawaban AI",
            text: (
              <>
                Isi <b>Judul obrolan</b>, <b>Waktu</b>, dan <b>Tokoh yang bertanya</b>. Klik <b>Pesan tokoh</b> untuk pertanyaan, dan pasang foto yang
                dikirim ke AI kalau perlu. Klik <b>Jawaban AI</b> untuk jawabannya: tulis <b>**tebal**</b>, daftar <b>- </b> dan <b>1. </b>, judul{" "}
                <b>## </b>, dan kode di antara tiga backtick.
              </>
            ),
            tip: "Semua jawaban AI kamu tulis sendiri, sesuai alur ceritamu.",
            shot: "aplikasi/fake-chat-chatgpt/laptop-2",
            alt: "Fake ChatGPT conversation: Kinan mengirim foto martabak dan AI menjawab dengan daftar ide balasan",
          },
          {
            title: "Obrolan lanjutan dan sedang berpikir",
            text: (
              <>
                Blok dengan <b>Judul obrolan</b> yang sama melanjutkan obrolan yang sama di scene berikutnya. Pilih <b>Kondisi jawaban</b> ={" "}
                <b>Sedang berpikir</b> untuk jawaban yang belum muncul, cocok untuk akhir bab yang menggantung.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-3",
            alt: "Obrolan ChatGPT lanjutan dengan jawaban AI yang sedang berpikir",
          },
          {
            title: "Jawaban dihentikan atau gagal",
            text: (
              <>
                Pilih <b>Dihentikan di tengah</b> untuk jawaban yang terpotong, atau <b>Gagal (kesalahan)</b> untuk jawaban yang error.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-4",
            alt: "Jawaban ChatGPT tentang rak dinding yang dihentikan di tengah",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake ChatGPT conversation?",
        a: "Tambah blok ChatGPT, pilih tokoh yang bertanya, lalu tambahkan pesan tokoh dan jawaban AI satu per satu.",
      },
      {
        q: "Apakah jawabannya dibuat oleh AI sungguhan?",
        a: "Tidak. Semua jawaban kamu tulis sendiri, jadi isinya bisa disesuaikan dengan alur cerita.",
      },
      {
        q: "Bisa menulis teks tebal dan daftar di jawaban AI?",
        a: "Bisa. Jawaban AI mendukung **tebal**, daftar - dan 1., judul ##, dan kode di antara tiga backtick.",
      },
      {
        q: "Bisa melanjutkan obrolan di scene berikutnya?",
        a: "Bisa. Tambah blok ChatGPT dengan judul obrolan yang sama, dan pesannya melanjutkan obrolan sebelumnya.",
      },
      {
        q: "Bagaimana cara menyimpan fake chat ChatGPT jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
  {
    slug: "fake-zoom-meeting",
    youtube: "rVoQ5YGYgRM",
    name: "Zoom",
    icons: ["meet"],
    group: "Sehari-hari",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake zoom meeting screen", "fake zoom call", "fake zoom meeting template",
    // "fake zoom meeting screen phone", "fake zoom call screen", "fake zoom meeting camera off").
    heading: "Cara bikin fake Zoom meeting untuk AU: rapat, peserta dan chat",
    description:
      "Cara bikin fake Zoom meeting screen untuk AU: peserta dengan mik dan kamera, angkat tangan, reaksi, berbagi layar, merekam, chat rapat, dan ruang tunggu.",
    keywords: ["fake zoom meeting screen", "fake zoom call", "fake zoom meeting template", "fake zoom meeting screen phone", "fake zoom call screen", "fake zoom meeting camera off"],
    summary: "Rapat Zoom dengan host, peserta, mik, kamera, angkat tangan, reaksi, tampilan galeri atau pembicara, berbagi layar, rekaman, chat, teks bicara, ruang tunggu.",
    intro:
      "Fake Zoom meeting adalah simulasi rapat atau kelas online di HP untuk cerita fiksi seperti AU: rapat warga yang canggung, kelas pagi dengan kamera mati, atau chat pribadi yang terkirim saat orang lain berbagi layar. Panduan ini membahas semua fitur blok Rapat Zoom satu per satu, dari laptop atau HP.",
    blocks: ["meeting"],
    sections: [
      {
        id: "meeting",
        title: "Cara bikin fake Zoom meeting screen",
        steps: [
          {
            title: "Tambah blok Rapat Zoom",
            text: (
              <>
                Buka scene yang dilihat dari HP tokohmu, klik <b>Tambah blok</b>, ketik “zoom”, lalu pilih <b>Rapat Zoom</b>.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-1",
            alt: "Menu Tambah blok dengan pencarian zoom: blok Rapat Zoom",
          },
          {
            title: "Host, peserta, mik, dan kamera",
            text: (
              <>
                Isi <b>Judul rapat</b>, <b>Host</b>, <b>Durasi berjalan</b>, <b>Waktu</b>, dan <b>Tautan rapat (fiktif)</b>. Klik{" "}
                <b>Tambah peserta</b>, lalu atur <b>Mik</b>, <b>Kamera</b>, <b>Angkat tangan</b>, dan <b>Reaksi</b> tiap peserta. Isi{" "}
                <b>Peserta lain (jumlah)</b> untuk peserta tanpa karakter. Tampilan <b>Galeri</b> menampilkan semua peserta dalam kotak-kotak.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-2",
            alt: "Fake Zoom meeting Rapat Warga Tower B dalam tampilan galeri dengan reaksi dan angkat tangan",
          },
        ],
      },
      {
        id: "share",
        title: "Berbagi layar, rekaman, dan chat rapat",
        steps: [
          {
            title: "Pembicara aktif, berbagi layar, dan merekam",
            text: (
              <>
                Pilih <b>Tampilan</b> = <b>Pembicara aktif</b> dan tokohnya di <b>Pembicara aktif</b>. Di <b>Berbagi layar</b>, pasang gambar layar
                dan pilih <b>Yang berbagi</b>. Nyalakan <b>Rapat sedang direkam</b> untuk tanda merah “Merekam” di atas.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-3",
            alt: "Rapat Zoom dengan Joko Susilo berbagi layar dan tanda Merekam",
          },
          {
            title: "Chat rapat dan teks bicara",
            text: (
              <>
                Klik <b>Tambah pesan</b> di <b>Chat rapat</b>, pilih pengirim, lalu <b>Ke semua</b> atau ke satu peserta untuk pesan pribadi. Klik{" "}
                <b>Tambah baris</b> di <b>Teks bicara</b> untuk kalimat yang tampil sebagai teks di bawah video.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-4",
            alt: "Chat rapat Zoom ke semua dan pesan pribadi Bagas ke Kinan, dengan teks bicara Joko",
          },
          {
            title: "Ruang tunggu",
            text: (
              <>
                Nyalakan <b>Pemilik ponsel masih di ruang tunggu</b>, dan HP preview menampilkan layar “Mohon tunggu, host rapat akan segera
                mengizinkan Anda masuk”.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-5",
            alt: "Ruang tunggu Zoom: mohon tunggu, host rapat akan segera mengizinkan Anda masuk",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bagaimana cara bikin fake Zoom meeting?",
        a: "Tambah blok Rapat Zoom, isi judul dan host, lalu tambahkan peserta dengan mik, kamera, dan reaksinya.",
      },
      {
        q: "Bisa menampilkan peserta dengan kamera mati?",
        a: "Bisa. Matikan Kamera di baris peserta itu, dan kotaknya menampilkan foto profil.",
      },
      {
        q: "Bisa menampilkan orang yang berbagi layar?",
        a: "Bisa. Pasang gambar di Berbagi layar dan pilih siapa yang berbagi. Pakai tampilan Pembicara aktif supaya layarnya tampil besar.",
      },
      {
        q: "Bisa bikin pesan pribadi di chat rapat?",
        a: "Bisa. Di Chat rapat, pilih penerima satu peserta, bukan Ke semua.",
      },
      {
        q: "Bagaimana cara menyimpan fake Zoom meeting jadi gambar?",
        a: "Klik Unduh PNG di atas HP preview dan pilih ukurannya, misalnya 9:16 untuk Story dan TikTok atau ukuran asli untuk thread X. Untuk satu bab sekaligus, pakai Preview → Satu bab, lalu unduh sebagai file ZIP.",
      },
    ],
  },
];
