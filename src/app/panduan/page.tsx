import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { Bubble } from "@/components/bubble";
import { APP_URL, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TutorialClip } from "@/components/tutorial-clip";

export const metadata: Metadata = {
  title: "Panduan: bikin AU pertamamu · AU Studio by Hubbit",
  description: "12 langkah memakai AU Studio, dari masuk sampai mengunduh gambar, masing-masing dengan rekaman layar singkat.",
  alternates: { canonical: "/panduan" },
  openGraph: {
    title: "Cara bikin AU chat di AU Studio, langkah demi langkah",
    description: "12 langkah dengan rekaman layar: dari membuat tokoh sampai mengunduh gambar untuk thread X atau TikTok.",
    url: "/panduan",
    images: [OG_IMAGE],
  },
};

const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-sans text-[0.85em] font-semibold whitespace-nowrap">{children}</kbd>
);

interface Step {
  /** File in public/panduan, recorded by scripts/tutorial/record.mjs. */
  clip: string;
  seconds: number;
  title: string;
  text: React.ReactNode;
  tip?: React.ReactNode;
  /** What the clip shows, for screen readers. */
  shows: string;
}

/* In the order a new writer works. Names in bold are the exact labels in the app. */
const stages: { id: string; title: string; steps: Step[] }[] = [
  {
    id: "siapkan",
    title: "Siapkan cerita",
    steps: [
      {
        clip: "01-masuk",
        seconds: 4,
        title: "Masuk pakai akun Google",
        text: (
          <>
            Buka studio, klik <b>Masuk</b> di kanan atas, lalu <b>Lanjutkan dengan Google</b>. Akun baru langsung dapat Pro gratis 7 hari,
            tanpa kartu.
          </>
        ),
        tip: "Mau lihat-lihat dulu? Workspace demo “Unit Sebelah” terbuka tanpa akun, tapi hanya untuk dibaca.",
        shows: "Kursor mengklik Masuk, lalu menuju tombol Lanjutkan dengan Google.",
      },
      {
        clip: "02-workspace",
        seconds: 8,
        title: "Buat workspace",
        text: (
          <>
            Satu workspace untuk satu judul AU. Klik <b>Workspace baru</b>, isi judul dan genre, lalu klik <b>Buat workspace</b>.
          </>
        ),
        tip: "Akun Free bisa menyimpan 2 workspace.",
        shows: "Judul Martabak Nyasar dan genre diketik, lalu workspace baru terbuka.",
      },
      {
        clip: "03-karakter",
        seconds: 9,
        title: "Tambah karakter",
        text: (
          <>
            Buka menu <b>Karakter</b>, klik <b>Karakter baru</b>, lalu isi nama, username, dan perannya. Ulangi untuk setiap tokoh yang akan
            chat atau mengunggah sesuatu.
          </>
        ),
        tip: "Username boleh dikosongkan, nanti dibuat otomatis dari namanya.",
        shows: "Karakter Kinanti Prameswari dibuat lewat formulir Karakter baru.",
      },
      {
        clip: "04-foto",
        seconds: 7,
        title: "Pasang foto dan nomornya",
        text: (
          <>
            Klik lingkaran foto, lalu <b>Unggah</b>. Cukup sekali: foto, nama, dan nomor ini ikut tampil di semua aplikasi di ponsel cerita.
          </>
        ),
        tip: "Pakai nomor fiktif. Kalau tokohmu punya foto berbeda di tiap aplikasi, atur di bagian Foto profil per aplikasi.",
        shows: "Foto profil Kinanti diunggah, lalu nomor telepon fiktifnya diisi.",
      },
    ],
  },
  {
    id: "susun",
    title: "Susun adegan",
    steps: [
      {
        clip: "05-bab-scene",
        seconds: 9,
        title: "Beri nama bab dan scene",
        text: (
          <>
            Pindah ke menu <b>Cerita</b>. Workspace baru sudah punya satu bab dan satu scene (adegan), jadi tinggal ganti judulnya. Klik{" "}
            <b>Tambah scene</b> untuk adegan berikutnya.
          </>
        ),
        tip: "Urutan scene bisa diubah dengan menyeretnya di daftar.",
        shows: "Judul bab dan scene diganti, lalu scene kedua ditambahkan.",
      },
      {
        clip: "06-pemilik-ponsel",
        seconds: 7,
        title: "Pilih pemilik ponsel",
        text: (
          <>
            Pembaca melihat cerita dari ponsel satu tokoh. Tokoh itu kamu pilih di <b>Pemilik ponsel</b>. Di chat, pesannya tampil di kanan,
            dan pesan lawan bicaranya di kiri.
          </>
        ),
        tip: "Scene berikutnya ikut pemilik yang sama sampai kamu menggantinya.",
        shows: "Pemilik ponsel diganti dari Kinanti ke Bagas dan kembali lagi; wallpaper di simulator ikut berubah.",
      },
    ],
  },
  {
    id: "tulis",
    title: "Tulis isinya",
    steps: [
      {
        clip: "07-blok",
        seconds: 5,
        title: "Tambah blok pertama",
        text: (
          <>
            Satu blok adalah satu layar: chat, unggahan, telepon, notifikasi. Klik <b>Tambah blok</b>, ketik nama aplikasinya, lalu pilih.
            Contoh ini memakai WhatsApp karena gratis selamanya.
          </>
        ),
        tip: (
          <>
            Lebih cepat: tekan <Kbd>⌘ K</Kbd> di Mac atau <Kbd>Ctrl K</Kbd> di Windows.
          </>
        ),
        shows: "Menu Tambah blok dicari dengan kata whats, lalu blok WhatsApp dipilih.",
      },
      {
        clip: "08-chat",
        seconds: 10,
        title: "Tulis chatnya",
        text: (
          <>
            Pilih lawan bicara di <b>Peserta</b>, klik <b>Tambah pesan</b>, lalu ketik. Pengirim pesan baru bergantian otomatis, dan simulator
            di kanan langsung menampilkan hasilnya.
          </>
        ),
        tip: (
          <>
            <Kbd>⌘ Enter</Kbd> atau <Kbd>Ctrl Enter</Kbd> menambah pesan berikutnya. Pilih dua orang atau lebih untuk membuat grup.
          </>
        ),
        shows: "Bagas dipilih sebagai peserta, lalu dua pesan diketik dan muncul di ponsel.",
      },
      {
        clip: "09-narasi",
        seconds: 8,
        title: "Sisipkan narasi",
        text: (
          <>
            Untuk bagian yang tidak terjadi di ponsel, tambahkan blok <b>Narasi</b>. Blok lain caranya sama: cari, pilih, isi.
          </>
        ),
        tip: "Pembaca melihat blok dari atas ke bawah. Seret pegangan di kiri blok untuk mengubah urutannya.",
        shows: "Blok Narasi ditambahkan setelah chat, lalu kalimatnya diketik.",
      },
    ],
  },
  {
    id: "unduh",
    title: "Cek dan unduh",
    steps: [
      {
        clip: "10-putar",
        seconds: 10,
        title: "Putar ceritanya",
        text: (
          <>
            Klik tombol putar di atas ponsel. Pesan muncul satu per satu lengkap dengan tanda sedang mengetik, lalu lanjut ke blok berikutnya.
          </>
        ),
        tip: "Angka di sebelah tombol putar mengatur kecepatan: 0.5x, 1x, atau 2x.",
        shows: "Chat Kinanti dan Bagas diputar dua kali kecepatan, lalu berganti ke narasi.",
      },
      {
        clip: "11-unduh",
        seconds: 6,
        title: "Unduh satu layar",
        text: (
          <>
            Pilih ukuran gambarnya dulu, misalnya <b>Feed Portrait</b> untuk Instagram. Geser kotak biru ke bagian yang mau diambil, lalu klik
            ikon unduh.
          </>
        ),
        tip: "Tanpa memilih ukuran, yang tersimpan adalah satu layar iPhone penuh.",
        shows: "Ukuran Feed Portrait dipilih, area potong digeser, lalu layar diunduh sebagai PNG.",
      },
      {
        clip: "12-preview",
        seconds: 7,
        title: "Unduh satu bab sekaligus",
        text: (
          <>
            Klik <b>Preview</b>, lalu pilih <b>Satu bab</b> untuk membacanya dari awal sampai akhir. Pilih <b>Scene ini saja</b> kalau cuma
            perlu satu scene. Kalau sudah pas, klik ikon unduh, dan semua gambarnya tersimpan dalam satu file ZIP.
          </>
        ),
        tip: "Narasi tampil sebagai teks di antara gambar, jadi tidak ikut terunduh. Salin ke caption atau utasmu.",
        shows: "Satu bab dipilih di menu Preview. Hasilnya berisi gambar chat dan narasi, lalu semua gambar diunduh.",
      },
    ],
  },
];

const problems: { q: string; a: React.ReactNode }[] = [
  {
    q: "Blokku terkunci dan tidak bisa diedit",
    a: "Aplikasi blok itu ada di paket Plus atau Pro, dan masa paketmu sudah habis. Bloknya tetap tampil di simulator dan tetap bisa diunduh. Blok WhatsApp, Telepon, Catatan, dan aplikasi gratis lain tetap bisa diedit.",
  },
  {
    q: "Workspace demo tidak bisa diubah",
    a: "Memang hanya untuk dibaca. Buat workspace baru (langkah 2) untuk menulis ceritamu sendiri.",
  },
  {
    q: "Gambarku gagal diunggah",
    a: "Ukuran gambar maksimal 8 MB. Foto HEIC dari iPhone perlu diubah ke JPG dulu kalau browsermu belum bisa membacanya. Kalau gambarnya sudah masuk tapi gagal tersimpan ke akun, buka menu Aset dan klik Coba lagi.",
  },
  {
    q: "Pesannya muncul di sisi yang salah",
    a: "Cek Pemilik ponsel di scene itu (langkah 6). Pesan dari pemilik ponsel selalu di kanan.",
  },
];

export default function GuidePage() {
  const all = stages.flatMap((s) => s.steps);
  const numberOf = (step: Step) => all.indexOf(step) + 1;

  return (
    <>
      <SiteHeader
        home="page"
        links={[
          ["/", "Beranda"],
          ["#macet", "Kalau macet"],
        ]}
      />

      <main id="isi" className="mx-auto max-w-6xl px-5 pt-14 pb-20 md:pt-20">
        <h1 className="max-w-4xl text-[2.6rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-6xl">
          Bikin AU pertamamu dalam <Bubble>12 langkah.</Bubble>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Ikuti dari atas ke bawah. Contohnya cerita pendek berjudul <span className="font-serif text-foreground/80 italic">Martabak Nyasar</span>:
          pesanan Kinan sampai ke Bagas, tetangga yang belum pernah ia temui. Setiap langkah punya rekaman layar beberapa detik. Kerjakan di
          laptop atau komputer, karena editor dan simulator tampil berdampingan.
        </p>

        <nav aria-label="Daftar langkah" className="mt-10 grid gap-x-8 gap-y-6 border-y border-border py-7 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <div key={stage.id}>
              <p className="font-extrabold">{stage.title}</p>
              <ol className="mt-1">
                {stage.steps.map((step) => (
                  <li key={step.clip}>
                    <a href={`#langkah-${numberOf(step)}`} className="flex min-h-11 items-center gap-2.5 text-[15px] text-foreground/80 hover:text-brand lg:min-h-9">
                      <span className="w-5 shrink-0 font-bold text-muted-foreground tabular-nums">{numberOf(step)}</span>
                      {step.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        {stages.map((stage) => (
          <section key={stage.id} aria-labelledby={stage.id} className="mt-20">
            <h2 id={stage.id} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {stage.title}
            </h2>
            <ol start={numberOf(stage.steps[0])} className="mt-8 flex flex-col gap-14 md:gap-20">
              {stage.steps.map((step) => (
                <li
                  key={step.clip}
                  id={`langkah-${numberOf(step)}`}
                  className="grid scroll-mt-4 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-10"
                >
                  <div>
                    <p aria-hidden className="text-4xl leading-none font-extrabold text-coral tabular-nums">
                      {numberOf(step)}
                    </p>
                    <h3 className="mt-3 text-2xl leading-snug font-extrabold tracking-tight text-balance">{step.title}</h3>
                    <p className="mt-3 leading-relaxed">{step.text}</p>
                    {step.tip && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.tip}</p>}
                  </div>
                  <TutorialClip name={step.clip} label={step.shows} seconds={step.seconds} />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="macet" aria-labelledby="macet-judul" className="mt-24 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-10">
          <h2 id="macet-judul" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Kalau macet
          </h2>
          <dl className="divide-y divide-border border-y border-border">
            {problems.map((p) => (
              <div key={p.q} className="py-5">
                <dt className="text-lg font-bold">{p.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-muted-foreground">{p.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-brand-soft px-7 py-8 sm:px-10">
          <p className="max-w-xl font-serif text-2xl leading-snug text-balance italic sm:text-3xl">Martabaknya sudah sampai. Sekarang giliran ceritamu.</p>
          <a href={APP_URL} className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5">
            Buat workspace pertama
          </a>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
