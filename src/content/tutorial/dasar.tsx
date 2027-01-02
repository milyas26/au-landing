import { Kbd } from "@/components/kbd";
import type { Lesson } from "./types";

/*
 * The basic series, in the order of the YouTube playlists "Bikin Fake Chat di Laptop" and "… di HP"
 * (scripts: youtube/production/epNN/{laptop,hp}/naskah.md). Names in bold are the exact labels in the app.
 * The example story is the demo "Unit Sebelah": Kinan, Bagas, Rere and Pak Joko.
 */
export const lessons: Lesson[] = [
  {
    slug: "kenalan-tampilan-au-studio",
    heading: "Cara mulai bikin AU chat: kenalan dengan tampilan AU Studio",
    description: "Langkah pertama bikin AU chat dan fake chat untuk AU: buka AU Studio di laptop atau HP, masuk dengan Google, lalu kenali menu, editor, dan HP preview-nya.",
    keywords: ["cara bikin au chat", "aplikasi untuk membuat au chat", "au studio", "fake chat untuk au"],
    intro: "AU Studio adalah aplikasi untuk membuat AU chat langsung di browser. Ceritanya kamu tulis lewat layar HP karaktermu: chat WhatsApp, DM Instagram, tweet, dan lainnya. Di materi pertama ini kita belum menulis dulu. Kamu buka studionya, masuk dengan Google, dan kenalan dengan bagian-bagian layarnya.",
    title: "Mulai dan kenalan dengan tampilannya",
    laptop: {
      youtube: "9zSQS0kmjvk",
      steps: [
        {
          title: "Buka studionya",
          shot: "dasar/kenalan/laptop-1",
          alt: "Kotak Workspace AU baru dengan isian Judul, Genre, Deskripsi, dan Gunakan template",
          text: (
            <>
              Buka <b>hubbit.city</b> di browser laptop, lalu klik <b>Mulai menulis</b>. Kotak <b>Workspace baru</b> langsung terbuka. Kalau mau
              lihat-lihat dulu, klik <b>Batal</b>.
            </>
          ),
          tip: "Di halaman Workspace ada workspace demo “Unit Sebelah”. Kamu bisa membuka dan membacanya, tapi tidak bisa mengubahnya.",
        },
        {
          title: "Masuk dengan Google",
          shot: "dasar/kenalan/laptop-2",
          alt: "Halaman Masuk AU Studio dengan tombol Lanjutkan dengan Google",
          text: (
            <>
              Tanpa akun pun kamu sudah bisa mencoba. Supaya ceritamu tersimpan di akun dan bisa dilanjutkan dari HP, klik <b>Masuk</b> di kanan atas,
              lalu <b>Lanjutkan dengan Google</b> dan pilih akunmu. Kalau baru pertama kali, akunmu langsung dibuat.
            </>
          ),
        },
        {
          title: "Kenali menu di kiri",
          shot: "dasar/kenalan/laptop-3",
          alt: "Menu kiri berisi Workspace, Cerita, Karakter, Aset, dan Detail, di samping daftar bab dan scene",
          text: (
            <>
              <b>Workspace</b> berisi daftar semua ceritamu. <b>Cerita</b> untuk menulis bab, scene, dan isinya. <b>Karakter</b> untuk orang-orang di ceritamu.{" "}
              <b>Aset</b> untuk gambar yang kamu pakai. <b>Detail</b> untuk judul, genre, sampai pengaturan HP di cerita.
            </>
          ),
        },
        {
          title: "Tempat menulis dan HP preview",
          shot: "dasar/kenalan/laptop-4",
          alt: "Studio AU Studio: daftar scene di kiri, blok chat LINE di tengah, dan HP preview yang menampilkan chat-nya di kanan",
          text: (
              <>
                Di menu <b>Cerita</b>, daftar bab dan scene ada di tengah, bersama tempat menulisnya. Di kanan ada HP preview, dan semua yang kamu tulis langsung tampil di situ. Tombol di atas HP dipakai untuk memutar cerita dan mengunduh gambarnya (<b>Unduh PNG</b>).
              </>
            ),
        },
        {
          title: "Ciutkan menu",
          shot: "dasar/kenalan/laptop-5",
          alt: "Studio dengan menu kiri yang sudah diciutkan jadi ikon, sehingga tempat menulis lebih lebar",
          text: (
              <>
                Butuh tempat lebih lega waktu menulis? Klik <b>Ciutkan menu</b> di kiri bawah. Menunya mengecil jadi ikon saja.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "LGUcuwPbQlo",
      steps: [
        {
          title: "Buka di HP",
          shot: "dasar/kenalan/hp-1",
          alt: "Beranda AU Studio versi HP dengan tombol Masuk dengan Google dan contoh cerita Unit Sebelah",
          text: (
            <>
              Buka <b>hubbit.city</b> di browser HP, lalu ketuk <b>Mulai menulis</b>. Kamu langsung masuk ke AU Studio versi HP. Di situ sudah ada
              contoh cerita “Unit Sebelah” yang bisa kamu baca.
            </>
          ),
        },
        {
          title: "Pasang di layar utama",
          text: (
            <>
              Supaya bisa dibuka dari ikon seperti aplikasi, pasang di layar utama. Tidak perlu mengunduh dari app store.
              <br />
              <b>iPhone:</b> buka di Safari, ketuk <b>Bagikan</b>, pilih <b>Tambah ke Layar Utama</b>, lalu <b>Tambah</b>.
              <br />
              <b>Android:</b> buka di Chrome, ketuk menu titik tiga, pilih <b>Instal aplikasi</b>, lalu <b>Instal</b>.
            </>
          ),
          tip: "Setelah kamu mengunduh gambar pertama, AU Studio juga menawarkan tombol Pasang.",
        },
        {
          title: "Masuk dengan Google",
          shot: "dasar/kenalan/hp-3",
          alt: "Beranda AU Studio di HP setelah masuk: sapaan, kartu Lanjutkan, dan tombol Workspace baru",
          text: (
            <>
              Buka AU Studio dari ikonnya, ketuk <b>Masuk dengan Google</b>, lalu pilih akunmu. Namamu muncul di atas, dan tombol{" "}
              <b>Workspace baru</b> ada di bawahnya.
            </>
          ),
        },
        {
          title: "Kenali tampilannya",
          shot: "dasar/kenalan/hp-4",
          alt: "Isi workspace di HP: daftar bab dan scene, dengan tab Cerita, Karakter, dan Lainnya di bawah",
          text: (
            <>
              Di dalam workspace ada tiga tab di bawah: <b>Cerita</b>, <b>Karakter</b>, dan <b>Lainnya</b>. Di dalam scene, kanan atas ada dua mode:{" "}
              <b>Tulis</b> untuk menambah dan mengedit blok, <b>Lihat</b> untuk melihat hasilnya.
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-workspace",
    heading: "Cara bikin workspace AU pertama di AU Studio",
    description: "Satu cerita AU, satu workspace. Cara membuat workspace baru di AU Studio, dari nol atau dari template, lalu mengisi judul dan genrenya. Di laptop dan HP.",
    keywords: ["cara membuat au chat", "cara bikin au", "workspace au", "au studio"],
    intro: "Sebelum menulis AU chat, siapkan dulu workspace-nya. Satu judul AU punya satu workspace, dan semua karakter, bab, dan scene-nya disimpan di situ. Kamu bisa mulai dari nol, atau dari template kalau mau lihat contohnya dulu.",
    title: "Bikin workspace pertama",
    laptop: {
      youtube: "MPJS3DzAmu8",
      steps: [
        {
          title: "Klik Workspace baru",
          shot: "dasar/workspace/laptop-1",
          alt: "Kotak Workspace AU baru yang sudah diisi judul Unit Sebelah, genre, dan deskripsi",
          text: (
            <>
              Buka menu <b>Workspace</b>, lalu klik <b>Workspace baru</b> di kanan atas. Isi judulnya, misalnya “Unit Sebelah”. Genre dan deskripsi
              boleh dikosongkan, tapi membantu membedakan ceritamu nanti.
            </>
          ),
        },
        {
          title: "Pilih template atau mulai dari nol",
          shot: "dasar/workspace/laptop-2",
          alt: "Pilihan Gunakan template terbuka: Tanpa template dan beberapa contoh cerita",
          text: (
            <>
              Di <b>Gunakan template</b> ada contoh cerita singkat yang bisa langsung dicoba. Untuk mulai dari nol, biarkan <b>Tanpa template</b>,
              lalu klik <b>Buat workspace</b>.
            </>
          ),
        },
        {
          title: "Lengkapi di Detail",
          shot: "dasar/workspace/laptop-3",
          alt: "Halaman Detail workspace: sampul, judul, genre, status, dan deskripsi",
          text: (
            <>
              Workspace baru muncul di daftar. Klik kartunya untuk membuka, lalu pilih menu <b>Detail</b>. Sampul, judul, genre, dan deskripsinya
              bisa diubah kapan saja di sini.
            </>
          ),
        },
        {
          title: "Siap diisi",
          shot: "dasar/workspace/laptop-4",
          alt: "Daftar Workspace berisi workspace demo dan workspace Unit Sebelah yang baru dibuat",
          text: (
            <>
              Buka menu <b>Cerita</b>: sudah ada satu bab dan satu scene kosong. Di menu <b>Workspace</b>, ceritamu sekarang ada di samping
              workspace demo. Klik kartunya setiap kali mau lanjut menulis.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "aIctcFwxMdQ",
      steps: [
        {
          title: "Ketuk Workspace baru",
          shot: "dasar/workspace/hp-1",
          alt: "Lembar Workspace baru di HP: pilihan template dan Workspace kosong",
          text: (
            <>
              Di Beranda, ketuk <b>Workspace baru</b>. Kamu bisa mulai dari template yang sudah ada isinya, atau pilih <b>Workspace kosong</b> untuk
              mulai dari nol.
            </>
          ),
          tip: "Di HP, kamu perlu masuk dengan Google dulu sebelum membuat workspace.",
        },
        {
          title: "Beri nama ceritanya",
          shot: "dasar/workspace/hp-2",
          alt: "Scene 1 yang masih kosong di HP, dengan tombol Tambah blok pertama",
          text: (
            <>
              Isi <b>Judul AU</b>, lalu ketuk <b>Buat workspace</b>. Kalau memakai template, judulnya sudah terisi dan boleh kamu ganti. Setelah itu
              workspace-nya muncul di Beranda. Ketuk untuk membukanya, lalu ketuk <b>Scene 1</b> untuk mulai menulis. Judulnya masih bisa diubah nanti di tab <b>Lainnya</b> → <b>Nama</b>.
            </>
          ),
        },
        {
          title: "Lihat di Beranda",
          shot: "dasar/workspace/hp-3",
          alt: "Beranda HP dengan workspace baru di bagian Lanjutkan",
          text: (
            <>
              Kembali ke Beranda, dan ceritamu sekarang ada di bagian <b>Lanjutkan</b>. Kalau tadi sudah ada yang kamu ubah, muncul pertanyaan{" "}
              <b>Simpan perubahan?</b>. Ketuk <b>Simpan</b>.
            </>
          ),
          tip: "Workspace ini tersimpan di akunmu, jadi bisa dilanjutkan di laptop dengan akun Google yang sama.",
        },
      ],
    },
  },
  {
    slug: "cara-bikin-karakter",
    heading: "Cara bikin karakter untuk AU chat dan fake chat",
    description: "Cara membuat karakter AU di AU Studio: nama, foto profil, nama di chat, dan nomor fiktif. Cukup diisi sekali, langsung tampil di semua fake chat dan aplikasi.",
    keywords: ["cara bikin karakter au", "karakter au chat", "fake chat untuk au", "cara bikin au chat"],
    intro: "Karakter cukup dibuat sekali. Nama, foto profil, dan nomor fiktif yang kamu isi di menu Karakter langsung dipakai di semua fake chat dan aplikasi lain, termasuk di notifikasi layar kunci. Jadi kamu tidak perlu mengisinya lagi tiap menambah chat baru.",
    title: "Bikin karakter",
    laptop: {
      youtube: "sDdtP0YxRZg",
      steps: [
        {
          title: "Karakter baru",
          shot: "dasar/karakter/laptop-1",
          alt: "Kotak Karakter baru dengan nama lengkap Kinanti Prameswari, username kosong, dan peran Tokoh utama",
          text: (
            <>
              Buka menu <b>Karakter</b>, lalu klik <b>Karakter baru</b>. Isi nama lengkapnya dan pilih perannya, lalu klik <b>Buat karakter</b>.
            </>
          ),
          tip: "Username boleh dikosongkan, nanti dibuat otomatis dari namanya.",
        },
        {
          title: "Foto dan nama tampilan",
          shot: "dasar/karakter/laptop-2",
          alt: "Profil karakter dengan foto, nama tampilan Kinan, dan tab Profil, Media sosial, Ponsel, Kontak, Hubungan",
          text: (
            <>
              Klik lingkaran foto, lalu <b>Unggah</b>. <b>Nama tampilan</b> adalah nama yang muncul di chat, misalnya cukup “Kinan”. Foto dan nama ini
              ikut tampil di semua aplikasi di HP cerita.
            </>
          ),
          tip: "Kalau fotonya mau beda di aplikasi tertentu, tambahkan di Foto profil per aplikasi.",
        },
        {
          title: "Nomor telepon",
          shot: "dasar/karakter/laptop-3",
          alt: "Isian Nomor telepon (fiktif) yang diisi +62 841-7714-1207",
          text: <>Isi nomor teleponnya dengan nomor fiktif, jangan nomor orang sungguhan. Bio dan kepribadian boleh diisi belakangan.</>,
        },
        {
          title: "Simpan, lalu karakter berikutnya",
          shot: "dasar/karakter/laptop-4",
          alt: "Daftar karakter berisi Kinanti, Bagas, Renata, dan Joko, dikelompokkan jadi tokoh utama dan pendukung",
          text: (
            <>
              Klik <b>Simpan</b> di atas. Untuk karakter berikutnya, klik <b>Tambah karakter</b> di bawah kelompok Tokoh utama atau Tokoh pendukung. Ulangi untuk semua orang yang akan chat
              atau mengunggah sesuatu.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "h6z_wvI28es",
      steps: [
        {
          title: "Karakter baru",
          shot: "dasar/karakter/hp-1",
          alt: "Tab Karakter di HP dengan daftar karakter dan tombol Karakter baru",
          text: (
            <>
              Buka workspace-nya, ketuk tab <b>Karakter</b> di bawah, lalu ketuk <b>Karakter baru</b>.
            </>
          ),
        },
        {
          title: "Foto dan nama",
          shot: "dasar/karakter/hp-2",
          alt: "Lembar Karakter baru di HP: lingkaran foto, nama Kinan, dan pilihan warna",
          text: (
            <>
              Ketuk lingkaran foto dan pilih gambar dari galeri. Tanpa foto, karakter tampil dengan inisial, dan warnanya bisa kamu pilih. Isi
              namanya, lalu ketuk <b>Tambah karakter</b>.
            </>
          ),
          tip: "Karakter pertama otomatis jadi Pemilik HP: ceritanya dilihat dari HP dia. Nanti bisa diganti di tiap scene.",
        },
        {
          title: "Lengkapi detailnya",
          shot: "dasar/karakter/hp-3",
          alt: "Detail karakter Kinan di HP: nama tampilan, username, nomor telepon fiktif, dan peran",
          text: <>Ketuk nama karakternya untuk mengisi username, nomor telepon, peran, sampai bio. Pakai nomor fiktif.</>,
        },
        {
          title: "Simpan",
          text: (
            <>
              Ketuk <b>Karakter</b> di kiri atas untuk kembali, lalu ketuk <b>Simpan</b>. Karakter berikutnya caranya sama: ketuk <b>Karakter baru</b>{" "}
              lagi di bawah daftar.
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "bab-scene-dan-pemilik-hp",
    heading: "Cara menyusun bab, scene, dan POV HP di AU chat",
    description: "Cara mengatur bab dan scene AU di AU Studio, lalu memilih pemilik HP di tiap scene supaya pembaca tahu cerita dilihat dari HP siapa (POV).",
    keywords: ["cara bikin au chat", "pov au chat", "bab dan scene au", "cara membuat au"],
    intro: "Waktu membaca AU chat, pembaca sebenarnya sedang mengintip HP seseorang. HP siapa? Itu yang kamu atur di materi ini. Ceritamu dibagi jadi bab, tiap bab berisi scene (adegan), dan tiap scene punya pemilik HP. Pesan si pemilik HP selalu tampil di kanan.",
    title: "Bab, scene, dan pemilik HP",
    laptop: {
      youtube: "SHl0hk6O0Kw",
      steps: [
        {
          title: "Beri judul bab",
          shot: "dasar/bab-scene/laptop-1",
          alt: "Daftar Bab dan scene dengan judul Bab 1 · Salah Alamat sedang diedit",
          text: (
            <>
              Buka menu <b>Cerita</b>. Bab 1 dan Scene 1 sudah dibuatkan. Klik judul babnya, ganti, lalu klik <b>Simpan</b> di atas.
            </>
          ),
        },
        {
          title: "Beri judul scene",
          shot: "dasar/bab-scene/laptop-2",
          alt: "Kepala scene Martabak jam sebelas dengan ringkasan, lokasi, dan pemilik ponsel",
          text: <>Klik Scene 1 dan isi judulnya. Ringkasan dan lokasi boleh diisi, supaya kamu gampang ingat isi scene-nya.</>,
        },
        {
          title: "Pilih pemilik ponsel",
          shot: "dasar/bab-scene/laptop-3",
          alt: "Pilihan Pemilik ponsel terbuka dengan daftar karakter: Kinanti, Bagas, Renata, Joko",
          text: (
            <>
              Di <b>Pemilik ponsel</b>, pilih karakter yang HP-nya dilihat pembaca. Di chat, pesannya tampil di kanan, dan pesan lawan bicaranya di kiri.
            </>
          ),
          tip: "Scene berikutnya ikut pemilik yang sama sampai kamu menggantinya.",
        },
        {
          title: "Tambah scene",
          shot: "dasar/bab-scene/laptop-4",
          alt: "Scene kedua Tetangga 1208 dengan pemilik ponsel Bagas; HP preview berganti jadi HP Bagas",
          text: (
            <>
              Klik <b>Tambah scene</b> kalau ceritanya lanjut ke scene berikutnya, lalu klik scene barunya di daftar. Ganti pemilik ponselnya kalau perlu, dan HP di kanan langsung berganti. Foto kecil
              di daftar kiri menunjukkan pemilik HP tiap scene.
            </>
          ),
        },
        {
          title: "Atur urutan",
          text: (
            <>
              Tarik scene ke atas atau ke bawah untuk mengubah urutannya. Untuk bab baru, klik tombol <b>+</b> di atas daftar. Bab barunya muncul di paling bawah. Kalau sudah pas, klik{" "}
              <b>Simpan</b>.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "aMqNFDcsix0",
      steps: [
        {
          title: "Ganti nama bab",
          shot: "dasar/bab-scene/hp-1",
          alt: "Menu titik tiga bab di HP dengan pilihan Tambah scene dan Ganti nama bab",
          text: (
            <>
              Di tab <b>Cerita</b>, Bab 1 dan Scene 1 sudah dibuatkan. Ketuk titik tiga di sebelah Bab 1, pilih <b>Ganti nama bab</b>, isi, lalu ketuk{" "}
              <b>Simpan</b>.
            </>
          ),
        },
        {
          title: "Info scene dan pemilik HP",
          shot: "dasar/bab-scene/hp-2",
          alt: "Lembar Info scene di HP: judul, ringkasan, lokasi, waktu cerita, dan pemilik HP",
          text: (
            <>
              Ketuk titik tiga di Scene 1, lalu pilih <b>Judul & info scene</b>. Isi judulnya. Ringkasan, lokasi, dan waktunya boleh diisi belakangan. Di{" "}
              <b>Pemilik HP</b>, pilih karakter yang HP-nya dilihat pembaca, lalu ketuk <b>Simpan</b>.
            </>
          ),
        },
        {
          title: "Tambah scene",
          shot: "dasar/cek-cerita/hp-4",
          alt: "Lembar Pindah scene di HP: pilihan pemilik ponsel dan daftar scene",
          text: (
            <>
              Ketuk <b>Scene baru</b> di bawah daftar scene bab tadi. Scene barunya muncul di daftar, ketuk untuk membukanya. Ketuk foto karakter di kanan atas untuk memilih pemilik
              HP-nya.
            </>
          ),
          tip: "Foto di tiap scene menunjukkan HP siapa yang dipakai.",
        },
        {
          title: "Simpan",
          text: (
            <>
              Ketuk panah kembali, lalu <b>Simpan</b>. Jangan lupa menyimpan waktu keluar dari workspace.
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-chat-pertama",
    heading: "Cara bikin fake chat untuk AU: chat berdua dan chat grup",
    description: "Cara membuat fake chat untuk AU di AU Studio: tambah blok chat, pilih lawan bicara, tulis pesan, beri reaksi, lalu buat chat grup. Contohnya LINE dan Telegram.",
    keywords: ["cara bikin fake chat untuk au", "cara membuat fake chat au", "cara bikin au chat wa", "fake chat grup"],
    intro: "Sekarang bagian yang ditunggu: menulis fake chat. Di AU Studio, satu blok adalah satu layar HP. Tambahkan blok chat, pilih lawan bicaranya, lalu ketik pesannya. Contoh di sini memakai LINE dan Telegram, tapi caranya sama untuk WhatsApp, iMessage, dan aplikasi chat lain.",
    title: "Tulis chat pertama",
    laptop: {
      youtube: "_uObiw5eWB0",
      steps: [
        {
          title: "Tambah blok",
          shot: "dasar/chat-pertama/laptop-1",
          alt: "Menu Tambah blok dengan pencarian line dan pilihan blok LINE",
          text: (
            <>
              Buka scene-nya, lalu klik <b>Tambah blok</b>. Semua jenis blok ada di sini. Ketik nama aplikasinya, misalnya “line”, lalu pilih.
            </>
          ),
          tip: (
            <>
              Lebih cepat: tekan <Kbd>⌘ K</Kbd> di Mac atau <Kbd>Ctrl K</Kbd> di Windows.
            </>
          ),
        },
        {
          title: "Pilih lawan chat",
          shot: "dasar/chat-pertama/laptop-2",
          alt: "Tombol Tambah peserta terbuka dengan daftar karakter untuk dipilih",
          text: (
            <>
              Pemilik HP sudah otomatis ikut. Klik <b>Tambah peserta</b>, lalu pilih lawan chatnya.
            </>
          ),
        },
        {
          title: "Tulis pesannya",
          shot: "dasar/chat-pertama/laptop-3",
          alt: "Blok LINE berisi empat pesan, dan HP preview menampilkan fake chat LINE antara Kinan dan Rere",
          text: (
            <>
              Klik <b>Tambah pesan</b>, lalu ketik. Pengirim pesan berikutnya bergantian otomatis, dan HP di kanan langsung menampilkan hasilnya. Jenis
              pesan dan waktunya bisa diganti di atas tiap pesan.
            </>
          ),
          tip: (
            <>
              <Kbd>⌘ Enter</Kbd> atau <Kbd>Ctrl Enter</Kbd> menambah pesan berikutnya.
            </>
          ),
        },
        {
          title: "Tambah reaksi di Advanced",
          shot: "dasar/chat-pertama/laptop-4",
          alt: "Tab Advanced di blok LINE: status Dibaca, reaksi, balasan, dan Dibatalkan di tiap pesan",
          text: (
            <>
              Pindah ke <b>Advanced</b>, klik ikon senyum di pesannya, lalu pilih emoji. Di Advanced juga ada status pesan, balasan, dan pengaturan
              lain yang beda di tiap aplikasi. Kalau sudah, klik <b>Simpan</b>.
            </>
          ),
        },
        {
          title: "Bikin chat grup",
          shot: "dasar/chat-pertama/laptop-5",
          alt: "Blok Telegram grup Warga Tower B dengan tiga peserta, tampil di HP Bagas",
          text: (
            <>
              Tambah blok lagi, misalnya Telegram. Pilih dua orang atau lebih, dan chat-nya otomatis jadi grup. Beri nama grupnya, lalu tulis pesannya.
              Untuk mengganti pengirim, klik namanya di atas pesan.
            </>
          ),
          tip: "Pesan dari pemilik HP scene itu selalu tampil di kanan.",
        },
      ],
    },
    hp: {
      youtube: "8eXCC8Fgta8",
      steps: [
        {
          title: "Tambah blok",
          shot: "dasar/chat-pertama/hp-1",
          alt: "Lembar Tambah blok di HP dengan daftar aplikasi chat",
          text: (
            <>
              Buka scene-nya, lalu ketuk <b>Tambah blok pertama</b>. Semua jenis blok ada di sini. Pilih aplikasinya, misalnya LINE.
            </>
          ),
        },
        {
          title: "Pilih lawan chat dan tulis pesan",
          shot: "dasar/chat-pertama/hp-2",
          alt: "Editor blok LINE di HP: peserta Kinan dan Rere, lalu daftar pesan",
          text: (
            <>
              Pemilik HP sudah otomatis ikut. Ketuk <b>Tambah peserta</b> dan pilih lawan chatnya. Ketuk <b>Tambah pesan</b>, lalu ketik. Pengirim
              pesan berikutnya bergantian otomatis.
            </>
          ),
        },
        {
          title: "Tambah reaksi di Advanced",
          shot: "dasar/chat-pertama/hp-3",
          alt: "Tab Advanced blok LINE di HP dengan status pesan, reaksi, dan balasan",
          text: (
            <>
              Pindah ke <b>Advanced</b>, ketuk ikon senyum, lalu pilih emojinya.
            </>
          ),
        },
        {
          title: "Lihat hasilnya, lalu Selesai",
          shot: "dasar/chat-pertama/hp-4",
          alt: "Pratinjau fake chat LINE di HP dengan pilihan ukuran, Bagikan, dan Unduh",
          text: (
            <>
              Ketuk ikon mata di atas untuk melihat hasilnya, lalu <b>Edit</b> untuk kembali menulis. Kalau sudah, ketuk <b>Selesai</b> untuk
              menyimpan.
            </>
          ),
        },
        {
          title: "Bikin chat grup",
          text: (
            <>
              Tambah blok lagi, misalnya Telegram. Pilih dua orang atau lebih, dan chat-nya otomatis jadi grup. Beri nama grupnya, lalu tulis pesannya.
              Untuk mengganti pengirim, ketuk namanya di atas pesan.
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "narasi-dan-urutan-blok",
    heading: "Cara menulis narasi AU di antara chat dan mengatur urutannya",
    description: "Cara menambahkan narasi di AU chat: teks pembuka, suasana, dan lompatan waktu di antara fake chat. Plus cara mengatur urutan blok sesuai urutan baca.",
    keywords: ["narasi au", "cara bikin au chat", "lompatan waktu au", "cara membuat au"],
    intro: "Tidak semua hal bisa disampaikan lewat chat. Suasana, isi kepala karaktermu, atau kejadian di antara dua percakapan bisa kamu tulis sebagai narasi. Di materi ini kamu menambahkan narasi, memberi lompatan waktu, lalu mengatur urutan bloknya.",
    title: "Narasi dan urutan blok",
    laptop: {
      youtube: "9MU1nnXSzqo",
      steps: [
        {
          title: "Tambah narasi",
          shot: "dasar/narasi/laptop-1",
          alt: "Blok Narasi dengan tab Advanced: gaya, font, ukuran, dan latar Malam, tampil di HP preview",
          text: (
            <>
              Klik <b>Tambah blok</b>, lalu pilih <b>Narasi</b> dan tulis teksnya. Di <b>Advanced</b>, kamu bisa mengganti font, ukuran, dan latarnya,
              misalnya latar Malam.
            </>
          ),
        },
        {
          title: "Pindahkan ke atas",
          shot: "dasar/narasi/laptop-2",
          alt: "Daftar blok scene: Narasi, LINE, dan Narasi, masing-masing dengan pegangan titik-titik di kiri",
          text: (
            <>
              Blok baru selalu masuk di paling bawah. Untuk memindahkannya, tarik titik-titik di kiri blok, lalu lepas di tempat yang kamu mau.
            </>
          ),
          tip: "Urutan blok sama dengan urutan yang dilihat pembaca.",
        },
        {
          title: "Lompatan waktu",
          shot: "dasar/narasi/laptop-3",
          alt: "Blok Narasi bergaya Lompatan waktu berisi 30 menit kemudian, tampil di HP preview",
          text: (
            <>
              Mau loncat waktu? Tambah narasi lagi, ganti gayanya jadi <b>Lompatan waktu</b>, lalu tulis teksnya.
            </>
          ),
        },
        {
          title: "Sisipkan blok di tengah",
          shot: "dasar/narasi/laptop-4",
          alt: "Tanda tambah muncul di antara dua blok untuk menyisipkan blok baru",
          text: (
            <>
              Arahkan kursor ke batas antar blok, lalu klik tanda <b>+</b> yang muncul. Kalau urutannya sudah pas, klik <b>Simpan</b>.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "qNtGvgXHU84",
      steps: [
        {
          title: "Tambah narasi",
          shot: "dasar/narasi/hp-1",
          alt: "Editor Narasi di HP, tab Advanced dengan latar Malam terpilih",
          text: (
            <>
              Ketuk <b>Tambah blok</b>, cari “narasi”, lalu pilih <b>Narasi</b> dan tulis teksnya. Di <b>Advanced</b>, kamu bisa mengganti font,
              ukuran, dan latarnya. Ketuk ikon mata untuk melihat hasilnya.
            </>
          ),
        },
        {
          title: "Atur urutan",
          shot: "dasar/narasi/hp-2",
          alt: "Mode Atur urutan di HP: tiga blok dengan pegangan di kanan",
          text: (
            <>
              Blok baru selalu masuk di paling bawah. Ketuk <b>Atur urutan</b>, tarik pegangan di kanan blok ke posisi yang kamu mau, lalu ketuk{" "}
              <b>Selesai</b>.
            </>
          ),
          tip: "Urutan blok sama dengan urutan yang dilihat pembaca.",
        },
        {
          title: "Lompatan waktu",
          text: (
            <>
              Tambah narasi lagi, ganti gayanya jadi <b>Lompatan waktu</b>, lalu tulis teksnya. Ketuk <b>Selesai</b> untuk menyimpan.
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "putar-dan-cek-cerita",
    heading: "Cara cek AU chat sebelum diposting",
    description: "Sebelum AU chat diposting, putar ceritanya dari awal dan lihat pesannya muncul satu per satu. Cara mengecek dan memperbaiki AU di laptop dan HP.",
    keywords: ["cara bikin au chat", "cek au sebelum posting", "au studio", "fake chat"],
    intro: "Sebelum diposting, coba baca AU chat-mu sebagai pembaca. Biasanya baru ketahuan ada jam yang terbalik atau pengirim yang salah. Di laptop, ceritanya bisa diputar dan pesannya muncul satu per satu. Di HP, pakai mode Lihat untuk mengecek tiap gambar sebelum diunduh.",
    title: "Putar dan cek ceritamu",
    laptop: {
      youtube: "nBlB6HMGKeY",
      steps: [
        {
          title: "Putar dari awal",
          shot: "dasar/cek-cerita/laptop-1",
          alt: "HP preview sedang memutar cerita: pesan LINE muncul satu per satu",
          text: (
              <>
                Buka scene pertama dan lipat blok yang terbuka, lalu klik tombol putar di atas HP. Pesannya muncul satu per satu, dengan tanda sedang mengetik di antaranya. Setelah scene pertama selesai, cerita lanjut ke scene berikutnya, dan HP ikut berganti kalau pemiliknya beda.
              </>
            ),
        },
        {
          title: "Atur kecepatan",
          shot: "dasar/cek-cerita/laptop-2",
          alt: "Bilah alat HP preview dengan tombol putar dan angka kecepatan",
          text: <>Klik angka di sebelah tombol putar untuk mengganti kecepatan: 1x, 2x, atau 0.5x.</>,
        },
        {
          title: "Jeda dan perbaiki",
          shot: "dasar/cek-cerita/laptop-3",
          alt: "Cerita dijeda di kecepatan 2x, blok LINE yang sedang tampil terbuka untuk diperbaiki",
          text: (
            <>
              Klik tombol putar lagi untuk jeda. Blok yang sedang tampil otomatis terbuka, jadi bisa langsung diperbaiki. Jangan lupa klik{" "}
              <b>Simpan</b>.
            </>
          ),
        },
        {
          title: "Mode presentasi",
          shot: "dasar/cek-cerita/laptop-4",
          alt: "Mode presentasi: HP tampil besar di layar gelap",
          text: (
            <>
              Mau melihat HP-nya lebih besar? Klik <b>Mode presentasi</b>. Tekan <Kbd>Esc</Kbd> untuk keluar.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "UQ4q1xbtwtM",
      steps: [
        {
          title: "Tulis dan Lihat",
          shot: "dasar/cek-cerita/hp-1",
          alt: "Scene di HP mode Tulis: daftar blok dan tombol Tulis dan Lihat di kanan atas",
          text: (
            <>
              Di kanan atas scene ada dua mode. <b>Tulis</b> untuk menambah dan mengedit blok. <b>Lihat</b> untuk melihat hasilnya.
            </>
          ),
        },
        {
          title: "Baca satu per satu",
          shot: "dasar/cek-cerita/hp-2",
          alt: "Mode Lihat di HP: fake chat LINE tampil seperti gambar yang akan diunduh, dengan panah dan titik posisi",
          text: (
              <>
                Ketuk <b>Lihat</b>. Yang tampil sama dengan gambar yang nanti kamu unduh, satu blok sekali lihat. Ketuk panah kanan untuk blok berikutnya dan panah kiri untuk kembali. Titik di tengah menunjukkan posisimu.
              </>
            ),
        },
        {
          title: "Perbaiki",
          text: (
            <>
              Kembali ke <b>Tulis</b>, ketuk bloknya. Perbaiki teksnya, lalu ketuk <b>Selesai</b>.
            </>
          ),
        },
        {
          title: "Pindah scene",
          shot: "dasar/cek-cerita/hp-4",
          alt: "Lembar Pindah scene di HP dengan daftar scene dan pemilik ponselnya",
          text: <>Ketuk judul scene di atas untuk pindah ke scene lain, lalu ketuk Lihat lagi.</>,
        },
      ],
    },
  },
  {
    slug: "cara-unduh-dan-posting",
    heading: "Cara unduh AU chat dan posting ke X (Twitter), TikTok, atau Instagram",
    description: "Cara mengunduh AU chat dari AU Studio: satu layar atau satu bab dalam file ZIP, dengan ukuran untuk thread X (Twitter), TikTok, Story, dan feed Instagram.",
    keywords: ["cara bikin au di twitter", "cara bikin au di tiktok", "aplikasi untuk membuat au instagram", "unduh fake chat"],
    intro: "AU chat-mu sudah jadi, tinggal diposting. Unduh gambarnya per layar atau sekaligus satu bab, lalu unggah sebagai thread di X (Twitter), carousel TikTok, atau post Instagram. Ukuran gambarnya beda-beda di tiap tempat, jadi pilih dulu yang sesuai.",
    title: "Unduh dan posting",
    laptop: {
      youtube: "8Bm8maUhQq8",
      steps: [
        {
          title: "Unduh satu layar",
          shot: "dasar/unduh/laptop-1",
          alt: "Menu ukuran gambar di sebelah Unduh PNG: Layar iPhone (asli), 9:16, 4:5, 3:4, 1:1, 16:9, dan Custom",
          text: (
            <>
              Klik bloknya, lalu klik <b>Unduh PNG</b>. Ukuran gambarnya bisa dipilih di sebelah tombol unduh: Asli untuk thread X, 9:16 untuk Story
              dan TikTok, 4:5 untuk feed Instagram.
            </>
          ),
          tip: "Kotak di HP menunjukkan bagian yang ikut terunduh, dan bisa kamu geser.",
        },
        {
          title: "Unduh satu bab sekaligus",
          shot: "dasar/unduh/laptop-2",
          alt: "Preview satu bab: semua blok tersusun berurutan, dengan tombol Unduh 4 gambar",
          text: (
            <>
              Klik <b>Preview</b>, lalu pilih <b>Satu bab</b>. Semua blok disusun berurutan. Pilih <b>Scene ini saja</b> kalau cuma perlu satu scene.
              Klik <b>Unduh</b>: hasilnya satu file ZIP berisi gambar yang sudah dinomori sesuai urutan cerita.
            </>
          ),
        },
        {
          title: "Posting",
          text: <>Unggah gambarnya sebagai thread atau carousel. Mau narasinya jadi caption? Salin teksnya dari blok narasi.</>,
        },
      ],
    },
    hp: {
      youtube: "EnneP7WMqK4",
      steps: [
        {
          title: "Buka mode Lihat",
          shot: "dasar/unduh/hp-1",
          alt: "Mode Lihat di HP dengan pilihan ukuran gambar dan tombol Bagikan serta Unduh",
          text: (
            <>
              Di scene-nya, ketuk <b>Lihat</b>, lalu pindah ke blok yang mau diunduh.
            </>
          ),
        },
        {
          title: "Pilih ukuran gambar",
          shot: "dasar/unduh/hp-2",
          alt: "Ukuran 4:5 dipilih di HP: kotak potong 1080×1350 tampil di atas chat",
          text: <>Di bawah HP ada pilihan ukuran: Asli untuk thread X, 9:16 untuk TikTok, Reels, dan Story, 4:5 untuk feed Instagram, lalu 3:4, 1:1, 16:9, atau Custom.</>,
        },
        {
          title: "Unduh atau Bagikan",
          text: (
            <>
              Ketuk <b>Unduh</b> untuk menyimpan gambarnya ke HP. Ketuk <b>Bagikan</b> untuk langsung membuka menu berbagi HP: simpan ke Foto, atau
              kirim ke Instagram dan TikTok.
            </>
          ),
          tip: "Di HP, gambar diunduh satu per satu. Untuk mengunduh satu bab sekaligus dalam satu file ZIP, pakai versi laptop.",
        },
      ],
    },
  },
  {
    slug: "satu-bab-utuh-dari-nol",
    heading: "Cara membuat AU chat dari nol: satu bab utuh dalam 8 langkah",
    description: "Rangkuman cara bikin AU chat dari nol di AU Studio: workspace, karakter, bab dan scene, fake chat, narasi, cek cerita, sampai satu bab siap diposting.",
    keywords: ["cara membuat au chat", "cara bikin au chat", "cara bikin au", "fake chat untuk au"],
    intro: "Ini rangkuman semua materi seri dasar. Kamu membuat AU chat dari workspace kosong sampai satu bab siap diunggah ke X, TikTok, atau Instagram. Kalau ada langkah yang masih bingung, buka lagi materinya di daftar seri dasar.",
    title: "Satu bab utuh dari nol",
    laptop: {
      youtube: "Q1xY3EH_Imk",
      steps: [
        {
          title: "Workspace",
          text: (
            <>
              Klik <b>Workspace baru</b>, isi judulnya, lalu klik <b>Buat workspace</b>.
            </>
          ),
        },
        { title: "Karakter", text: <>Isi nama tiap karakter, lalu pasang foto dan nomor fiktifnya.</> },
        { title: "Bab dan scene", text: <>Beri judul bab dan scene pertama, lalu pilih pemilik ponselnya.</> },
        {
          title: "Chat",
          text: <>Tambah blok chat, pilih lawan bicaranya, lalu tulis pesannya. Hasilnya langsung muncul di HP sebelah kanan.</>,
        },
        { title: "Narasi", text: <>Tambah narasi pembuka dan tarik ke paling atas. Di bawah chat, tambahkan lompatan waktu.</> },
        {
          title: "Scene kedua",
          text: (
            <>
              Tambah scene dengan pemilik ponsel yang lain, tulis chat grupnya, lalu tutup dengan narasi. Jangan lupa klik <b>Simpan</b>.
            </>
          ),
        },
        { title: "Cek ceritanya", text: <>Kembali ke scene pertama, lalu klik tombol putar. Baca dari awal sampai akhir, seperti pembacamu nanti.</> },
        {
          title: "Unduh",
          text: (
            <>
              Klik <b>Preview</b>, pilih <b>Satu bab</b>, lalu klik <b>Unduh</b>. Semua gambarnya masuk ke satu file ZIP, siap jadi thread atau
              carousel.
            </>
          ),
        },
      ],
    },
    hp: {
      youtube: "3gcZydGY8GY",
      steps: [
        {
          title: "Workspace",
          text: (
            <>
              Ketuk <b>Workspace baru</b>, pilih <b>Workspace kosong</b>, isi judulnya, lalu ketuk <b>Buat workspace</b>.
            </>
          ),
        },
        {
          title: "Karakter",
          text: (
            <>
              Ketuk <b>Karakter baru</b>, pilih foto, lalu isi namanya.
            </>
          ),
        },
        {
          title: "Bab dan scene",
          text: (
            <>
              Ganti nama babnya, lalu buka <b>Judul & info scene</b>. Isi judulnya dan pilih karakter di <b>Pemilik HP</b>.
            </>
          ),
        },
        { title: "Chat", text: <>Tambah blok LINE, pilih lawan bicaranya, lalu tulis pesannya.</> },
        {
          title: "Narasi",
          text: (
            <>
              Tambah narasi pembuka, lalu pindahkan ke paling atas lewat <b>Atur urutan</b>. Di bawah chat, tambahkan lompatan waktu.
            </>
          ),
        },
        { title: "Scene kedua", text: <>Tambah scene dari HP karakter lain, tulis chat grupnya, lalu tutup dengan narasi.</> },
        {
          title: "Cek ceritanya",
          text: (
            <>
              Ketuk <b>Lihat</b>, lalu geser dengan panah dari blok pertama sampai terakhir.
            </>
          ),
        },
        {
          title: "Unduh",
          text: (
            <>
              Pilih ukurannya, lalu ketuk <b>Unduh</b>, atau langsung <b>Bagikan</b> ke Instagram atau X.
            </>
          ),
        },
      ],
    },
  },
];
