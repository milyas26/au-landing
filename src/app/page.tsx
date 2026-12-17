import type { Metadata } from "next";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Bubble } from "@/components/bubble";
import { Pricing } from "@/components/pricing";
import { APP_URL, CONTACT, SiteFooter, START_URL } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StudioDemo } from "@/components/studio-demo";
import { TutorialClip } from "@/components/tutorial-clip";
import { allApps, APP_COUNT, appGroups, type App } from "@/lib/app-catalog";

/* The apps most stories lean on, shown large; the rest show as a wall of small icons. */
const featuredApps: (App & { use: string })[] = [
  { id: "whatsapp", name: "WhatsApp", use: "Chat pribadi dan grup, voice note, status." },
  { id: "instagram", name: "Instagram", use: "Post, story, DM, dan kolom komentar." },
  { id: "x", name: "X", use: "Tweet, utas, quote, dan trending." },
  { id: "messages", name: "iMessage", use: "Bubble biru, reaksi, pesan dibatalkan." },
  { id: "tiktok", name: "TikTok", use: "Video FYP dan komentar yang ramai." },
  { id: "phone", name: "Telepon", use: "Panggilan masuk, tak terjawab, riwayat." },
  { id: "lock", name: "Layar kunci", use: "Notifikasi yang bikin deg-degan." },
  { id: "bca", name: "myBCA", use: "Saldo, transfer, dan bukti bayar." },
];
/* AU Studio on a phone (Lite), captured by scripts/lite-screens.mjs from the live site's demo "Unit Sebelah". */
const liteScreens = [
  { src: "/hp/beranda.webp", label: "Beranda", alt: "AU Studio di HP: beranda dengan tombol Masuk dengan Google dan contoh cerita Unit Sebelah" },
  { src: "/hp/tulis.webp", label: "Tulis", alt: "Mode Tulis di HP: daftar blok adegan Martabak jam sebelas, dari narasi pembuka, LINE, GoFood, sampai GoPay" },
  { src: "/hp/pratinjau.webp", label: "Pratinjau & unduh", alt: "Pratinjau blok di HP: grup WhatsApp Tim Desain Lumbung saat Bagas bergabung, dengan pilihan ukuran dan tombol Unduh" },
];

const otherApps = allApps.filter((a) => !featuredApps.some((f) => f.id === a.id));

/* Decorative notifications around the hero demo, lines from the demo story. */
const floating: { app: AppIconId; title: string; body: string; avatar?: string; className: string; delay: number }[] = [
  { app: "instagram", title: "Instagram", body: "bagasmahendra mulai mengikuti Anda", avatar: "/demo/avBagas.jpg", className: "-left-60 top-20 -rotate-3", delay: 300 },
  { app: "calendar", title: "Kickoff Tim Desain", body: "09.00 · Zoom. Kamera on ya 🙏", className: "-left-64 bottom-36 rotate-2", delay: 700 },
  { app: "dating", title: "Bumble", body: "Kamu dan Bagas saling suka!", avatar: "/demo/avBagas.jpg", className: "-right-60 top-12 rotate-3", delay: 500 },
  { app: "threads", title: "Threads", body: "rerewijaya membalas: aku tahu kenapa 😌", avatar: "/demo/avRere.jpg", className: "-right-64 bottom-44 -rotate-2", delay: 900 },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Hasilnya bisa aku unggah ke X atau Instagram?",
    a: "Bisa! Setiap layar di simulator bisa diunduh sebagai PNG, ukurannya bisa dipilih. Ada juga mode Preview yang memutar cerita blok demi blok, persis seperti yang dilihat pembaca.",
  },
  {
    q: "Harus login dulu?",
    a: "Nggak. Tanpa daftar, kamu bisa membuat satu workspace dan menulis satu scene sampai 5 blok, lengkap dengan preview dan unduh gambarnya. Workspace demo “Unit Sebelah” juga bisa dijelajahi kapan saja. Masuk dengan akun Google untuk menambah blok, scene, bab, dan workspace, dan menyimpan ceritamu di akun.",
  },
  {
    q: "Ceritaku disimpan di mana?",
    a: "Sebelum masuk, ceritamu hanya tersimpan di browser yang kamu pakai: bisa hilang kalau data browser dibersihkan dan tidak muncul di perangkat lain. Setelah masuk dengan Google, kamu bisa memindahkannya ke akun, lalu ceritamu otomatis tersinkron ke server AU Studio dan bisa dibuka dari perangkat lain. Workspace juga bisa diekspor dan diimpor sebagai file JSON.",
  },
  {
    q: "Gratis nggak?",
    a: "Gratis. AU Studio sedang dalam masa prelaunch: semua aplikasi dan fitur bisa dipakai semua akun tanpa bayar, tanpa batas workspace, sampai peluncuran resmi. Tanggal peluncurannya belum ditentukan. Kalau nanti ada paket berbayar, informasinya akan diumumkan di halaman ini.",
  },
  {
    q: "Kalau prelaunch selesai, ceritaku hilang?",
    a: "Nggak. Semua workspace yang kamu tulis tetap tersimpan di akunmu dan tetap bisa dibuka, di-preview, dan diunduh.",
  },
  {
    q: "Bisa dipakai di HP?",
    a: "Bisa. Buka AU Studio dari HP: tulis blok, lihat layar ponselnya, lalu unduh PNG per blok. Masuk dengan Google untuk membuat workspace, dan ceritamu tersinkron dengan versi laptop.",
  },
  {
    q: "Cara pasang AU Studio di HP Android?",
    a: "Buka hubbit.city di Chrome, lalu ketuk Buka studio. Ketuk menu ⋮ di kanan atas, pilih “Instal aplikasi” atau “Tambahkan ke layar utama”, lalu ketuk Instal. Ikon AU Studio muncul di layar utama dan bisa dibuka seperti aplikasi biasa. Setelah kamu mengunduh gambar pertama, AU Studio juga akan menawarkan tombol Pasang.",
  },
  {
    q: "Cara pasang AU Studio di iPhone?",
    a: "Buka hubbit.city di Safari, lalu ketuk Buka studio. Ketuk tombol Bagikan (kotak dengan panah ke atas) di bawah layar, gulir, lalu pilih “Tambah ke Layar Utama” dan ketuk Tambah. Ikon AU Studio muncul di layar utama. Dengan dipasang, ceritamu yang belum tersinkron juga lebih aman, karena browser tidak menghapus datanya saat lama tidak dibuka.",
  },
];

/* A story timestamp with a line from the demo story, as the studio's timeline shows it. */
function StoryTime({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1 pr-4 pl-1 text-sm shadow-card">
      <span className="rounded-full bg-coral-soft px-2.5 py-0.5 font-bold tabular-nums text-[oklch(0.48_0.17_28)]">{time}</span>
      <span className="font-serif text-foreground/80 italic">{children}</span>
    </p>
  );
}

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* Structured data: what AU Studio is, who makes it, and the FAQ below. No ratings: there are none to show. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://hubbit.city/#hubbit",
      name: "Hubbit",
      url: "https://hubbit.city",
      logo: "https://hubbit.city/icon.png",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      address: { "@type": "PostalAddress", addressLocality: "Karet, Setiabudi", addressRegion: "Jakarta Selatan", addressCountry: "ID" },
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: CONTACT.phone, email: CONTACT.email, availableLanguage: "id" },
    },
    {
      "@type": "WebSite",
      "@id": "https://hubbit.city/#website",
      name: "AU Studio by Hubbit",
      url: "https://hubbit.city",
      inLanguage: "id-ID",
      publisher: { "@id": "https://hubbit.city/#hubbit" },
    },
    {
      "@type": "SoftwareApplication",
      name: "AU Studio",
      url: APP_URL,
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      inLanguage: "id-ID",
      description:
        "Aplikasi bikin AU (alternate universe) di browser: editor cerita dengan tokoh, bab, dan adegan, plus simulator iPhone yang menampilkan chat WhatsApp, iMessage, Instagram, X, dan aplikasi lain sebagai gambar PNG.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "IDR", description: "Semua fitur gratis selama masa prelaunch" },
      publisher: { "@id": "https://hubbit.city/#hubbit" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        Lewati ke isi
      </a>

      <SiteHeader
        home="top"
        links={[
          ["#demo", "Demo"],
          ["#aplikasi", "Aplikasi"],
          ["/panduan", "Panduan"],
          ["#harga", "Harga"],
          ["#tanya", "Tanya jawab"],
        ]}
      />

      <main id="isi">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 text-center md:pt-20">
          <StoryTime time="22.41">Hujan sudah turun sejak magrib.</StoryTime>
          <h1 className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl">
            Tulis AU yang dibaca lewat <Bubble>layar ponsel</Bubble> tokohnya.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Aplikasi bikin AU langsung di browser. Susun tokoh, bab, dan adegan, lalu AU Studio menampilkannya sebagai chat WhatsApp,
            iMessage, DM Instagram, tweet, dan layar kunci iPhone yang siap diunduh untuk thread X atau TikTok.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={START_URL}
              className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white shadow-[0_8px_24px_oklch(0.6_0.19_28/0.35)] transition-transform hover:-translate-y-0.5"
            >
              Mulai menulis, gratis
            </a>
            <a
              href="#demo"
              className="flex min-h-13 items-center rounded-2xl border-2 border-border bg-surface px-6 text-lg font-bold hover:border-brand hover:text-brand"
            >
              Jelajahi demo
            </a>
          </div>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            <b className="text-foreground">Semua fitur gratis selama prelaunch</b> · Coba tanpa daftar
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Tanpa daftar, kamu bisa menulis satu scene AU sampai 5 blok, lalu mengunduh gambarnya. Masuk dengan Google untuk menulis lebih
            banyak, menyimpan cerita di akun, dan melanjutkannya di perangkat lain.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5" aria-label="Contoh aplikasi yang bisa disimulasikan">
            {(["whatsapp", "instagram", "x", "tiktok", "messages", "line", "threads", "telegram", "facetime", "dating"] as AppIconId[]).map(
              (id, i) => (
                <span key={id} className="pop-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <AppIcon app={id} size={40} />
                </span>
              ),
            )}
          </div>
        </section>

        {/* Demo, framed by a colour band and notifications from the story. */}
        <section id="demo" className="relative mt-14 px-3 sm:px-5">
          <div
            aria-hidden
            className="absolute inset-x-0 top-24 bottom-0 -z-10 bg-brand-soft [clip-path:polygon(0_6%,100%_0,100%_100%,0_100%)]"
          />
          <div className="relative mx-auto max-w-4xl pb-20">
            <div aria-hidden className="hidden min-[1400px]:block">
              {floating.map((n) => (
                <div
                  key={n.title}
                  className={`pop-in absolute z-10 flex w-56 items-center gap-3 rounded-2xl border border-border bg-surface/95 p-3 text-left shadow-float ${n.className}`}
                  style={{ animationDelay: `${n.delay}ms` }}
                >
                  {n.avatar ? (
                    <span className="relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
                      <img src={n.avatar} alt="" className="size-9 rounded-full object-cover" />
                      <span className="absolute -right-1 -bottom-1">
                        <AppIcon app={n.app} size={16} />
                      </span>
                    </span>
                  ) : (
                    <AppIcon app={n.app} size={36} />
                  )}
                  <span className="min-w-0">
                    <span className="block text-xs font-bold">{n.title}</span>
                    <span className="block text-[13px] leading-snug text-muted-foreground">{n.body}</span>
                  </span>
                </div>
              ))}
            </div>
            <StudioDemo />
            <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
              Cuplikan workspace contoh <b className="text-foreground">“Unit Sebelah”</b>, yang langsung terbuka saat kamu pertama masuk ke studio.
            </p>
          </div>
        </section>

        {/* Real screen recordings of the studio (scripts/tutorial/highlights.mjs), not mockups. */}
        <section id="rekaman" className="mx-auto max-w-6xl px-5 pt-24">
          <div className="max-w-3xl">
            <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              Rekaman asli, <Bubble>bukan mockup.</Bubble>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Satu adegan ditulis dari kosong, direkam langsung dari studio. Tiap blok diisi lengkap, fotonya diambil dari pustaka aset, dan
              layar ponsel ikut berubah begitu bloknya masuk.
            </p>
          </div>
          <article className="mt-10 overflow-hidden rounded-[28px] border border-border bg-surface p-3 shadow-card">
            <div className="overflow-hidden rounded-[20px] border border-border">
              <TutorialClip dir="sorotan" name="demo-blok" label="Menulis satu adegan: narasi, WhatsApp, Instagram, notifikasi, dan bukti transfer BCA" />
            </div>
            <div className="grid gap-5 px-3 pt-4 pb-2 md:grid-cols-[1fr_1.4fr] md:items-start">
              <div>
                <h3 className="text-lg font-extrabold">Satu adegan, lima blok</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  Klik Tambah blok, ketik nama aplikasinya, lalu isi kontennya. Urutan blok jadi urutan yang dilihat pembaca.
                </p>
              </div>
              <ol className="grid gap-2 text-sm sm:grid-cols-2">
                {[
                  ["Narasi", "Pembuka adegan, tampil di layar penuh."],
                  ["WhatsApp", "Chat dua arah, lengkap dengan foto."],
                  ["Post Instagram", "Foto dari pustaka dan caption."],
                  ["Notifikasi", "Masuk sebagai banner, tetap ada di layar kunci."],
                  ["Bukti pembayaran BCA", "Transfer antar karakter, dengan watermark simulasi."],
                ].map(([title, body], i) => (
                  <li key={title} className="flex gap-2.5 rounded-2xl bg-background px-3 py-2.5">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white tabular-nums">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-bold">{title}</span>
                      <span className="block leading-snug text-muted-foreground">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </section>

        {/* The phone editor (AU Studio Lite; studio links open it on a phone). Real screens from scripts/lite-screens.mjs, not mockups. */}
        <section id="hp" className="mx-auto max-w-6xl px-5 pt-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div>
              <StoryTime time="06.58">Ide adegan datang di KRL.</StoryTime>
              <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                Nggak cuma di laptop. <Bubble tone="coral">Di HP juga bisa.</Bubble>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Buka AU Studio dari browser HP, tulis adegan, lalu unduh gambarnya langsung dari HP. Ceritanya tersinkron ke akun yang sama,
                jadi bisa kamu lanjutkan di laptop.
              </p>
              <ul className="mt-7 flex flex-col gap-3">
                {[
                  ["Tulis dan Lihat", "Satu ketukan untuk pindah dari menulis blok ke melihat layar ponselnya."],
                  ["Editor yang sama", "Semua jenis blok memakai editor studio, lengkap dengan mode Simple dan Advanced."],
                  ["Unduh per blok", "Satu blok jadi satu PNG, ukurannya Asli, 9:16, 4:5, 3:4, atau 1:1."],
                  ["Pasang di layar utama", "Tambahkan ke layar utama HP, lalu buka seperti aplikasi biasa."],
                ].map(([title, body]) => (
                  <li key={title} className="flex gap-3">
                    <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-coral" />
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="block leading-snug text-muted-foreground">{body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div aria-hidden className="absolute inset-x-6 top-10 bottom-0 -z-10 rounded-[36px] bg-brand-soft" />
              <ul className="flex items-end justify-center gap-3 px-2 pb-8 sm:gap-5">
                {liteScreens.map((s, i) => (
                  <li key={s.src} className={i === 1 ? "w-[38%] max-w-60 shrink-0" : "w-[31%] max-w-50 shrink-0 max-sm:translate-y-0 sm:-translate-y-6"}>
                    <figure>
                      {/* Bezel and corners in container units: the same shape as an iPhone at any width (about 14% corner, 3% bezel). */}
                      <div className="@container">
                      <div className="overflow-hidden rounded-[14cqw] border-[length:3.2cqw] border-[oklch(0.23_0.035_275)] bg-surface shadow-float">
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export, screenshot is pre-sized */}
                        <img src={s.src} alt={s.alt} width={780} height={1688} loading="lazy" className="block aspect-[390/844] w-full object-cover" />
                      </div>
                      </div>
                      <figcaption className="mt-3 text-center text-xs leading-tight font-bold text-balance sm:text-sm sm:whitespace-nowrap">{s.label}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Apps as home-screen folders. */}
        <section id="aplikasi" className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-3xl">
            <StoryTime time="00.12">Kinan mengaku di grup warga.</StoryTime>
            <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              Plot pindah aplikasi? <Bubble tone="coral">Ponselnya ikut.</Bubble>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Salah alamat di aplikasi ojek, pengakuan di grup Facebook, follow balik di Instagram. Untuk aplikasi yang punya dua versi,
              seperti Gojek atau Grab, tinggal pilih satu per workspace.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featuredApps.map((a) => (
              <li key={a.id} className="group flex flex-col gap-3 rounded-3xl border border-border bg-surface p-4 shadow-card sm:p-5">
                <span className="transition-transform group-hover:-translate-y-1">
                  <AppIcon app={a.id} size={52} />
                </span>
                <span>
                  <span className="block font-extrabold">{a.name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{a.use}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-8 rounded-[28px] bg-brand-soft p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div>
              <p className="text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl">
                +{otherApps.length} <span className="text-2xl sm:text-3xl">aplikasi lain</span>
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Total {APP_COUNT} aplikasi siap dipakai, dari LINE dan Discord sampai Gojek, Spotify, dan GoPay, ditambah layar kunci dan
                notifikasi. Semuanya sudah ada di ponsel setiap tokoh.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                {appGroups.map((g) => (
                  <li key={g.title} className="rounded-full bg-surface px-3 py-1.5">
                    {g.title} <span className="text-muted-foreground tabular-nums">{g.apps.length}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul aria-label="Aplikasi lainnya" className="grid grid-cols-6 place-items-center gap-2 md:grid-cols-11 md:gap-2.5">
              {otherApps.map((a) => (
                <li key={a.id} className="transition-transform hover:-translate-y-1">
                  <AppIcon app={a.id} size={40} title={a.name} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How a story is organised, each part shown with the demo project's own content. */}
        <section className="bg-surface py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-3xl">
              <StoryTime time="23.13">“PAK SAYA 1207”</StoryTime>
              <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                Ratusan chat, <Bubble>tetap rapi.</Bubble>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                AU panjang gampang berantakan kalau ditulis sebagai tumpukan screenshot. Di AU Studio, setiap layar punya tempat di cerita.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-6">
              {/* Project */}
              <article className="flex flex-col rounded-[28px] border border-border bg-background p-7 md:col-span-2 md:row-span-2">
                <h3 className="text-sm font-bold text-brand">Workspace</h3>
                <p className="mt-2 text-lg leading-snug font-semibold">Satu AU dengan judul, sampul, genre, dan tokohnya sendiri.</p>
                <div className="mt-6 overflow-hidden rounded-2xl bg-surface shadow-card md:mt-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
                  <img src="/demo/cover.jpg" alt="Sampul Unit Sebelah: pintu unit 1207 dan 1208 dengan kantong martabak di antaranya" className="aspect-[16/9] w-full object-cover" />
                  <div className="p-4">
                    <p className="font-serif text-2xl italic">Unit Sebelah</p>
                    <p className="text-xs text-muted-foreground">Romcom · Office AU · Neighbours</p>
                    <p className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
                      <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">3 bab</span>
                      <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">8 adegan</span>
                      <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">11 tokoh</span>
                    </p>
                  </div>
                </div>
              </article>

              {/* Chapters & scenes */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-4">
                <h3 className="text-sm font-bold text-brand">Bab & adegan</h3>
                <p className="mt-2 text-lg leading-snug font-semibold">Urutkan dengan seret dan lepas. Setiap adegan punya POV, lokasi, dan cuaca.</p>
                <ol className="mt-5 grid gap-2 sm:grid-cols-3">
                  {[
                    ["Bab 1", "Salah Alamat", "Martabak jam sebelas · Tetangga 1208 · Profil darurat"],
                    ["Bab 2", "Hari Pertama", "Senin, kickoff · Pemain bernama bgsm"],
                    ["Bab 3", "Lampu Padam", "Hadiah tanpa nama · Lampu padam · Unit sebelah"],
                  ].map(([n, title, scenes]) => (
                    <li key={n} className="rounded-2xl bg-surface p-4 shadow-card">
                      <p className="text-xs font-bold text-muted-foreground">{n}</p>
                      <p className="font-bold">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{scenes}</p>
                    </li>
                  ))}
                </ol>
              </article>

              {/* Characters */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-2">
                <h3 className="text-sm font-bold text-brand">Tokoh</h3>
                <p className="mt-2 font-semibold leading-snug">Isi nama, username, foto, dan nomor fiktif sekali. Dipakai di semua aplikasi.</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {[
                    { photo: "/demo/avKinan.jpg", name: "Kinanti Prameswari", handle: "@kinanprameswari" },
                    { photo: "/demo/avBagas.jpg", name: "Bagas Mahendra", handle: "@bagasmahendra" },
                  ].map((c) => (
                    <li key={c.handle} className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 shadow-card">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
                      <img src={c.photo} alt="" className="size-9 rounded-full object-cover" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">{c.name}</span>
                        <span className="block text-xs text-muted-foreground">{c.handle}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Blocks */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-2">
                <h3 className="text-sm font-bold text-brand">Blok</h3>
                <p className="mt-2 font-semibold leading-snug">
                  Satu blok, satu layar: chat, unggahan, komentar, telepon, video call, notifikasi, layar kunci, narasi.
                </p>
                <div className="mt-5 flex -space-x-2">
                  {(["whatsapp", "instagram", "phone", "facetime", "notification", "lock", "narration"] as AppIconId[]).map((id) => (
                    <span key={id} className="rounded-[12px] ring-3 ring-background">
                      <AppIcon app={id} size={40} />
                    </span>
                  ))}
                </div>
              </article>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["📸", "Unduh PNG", "Setiap layar, siap diunggah ke X atau Instagram."],
                ["▶️", "Mode Preview", "Cerita diputar blok demi blok, seperti yang dilihat pembaca."],
                ["🔄", "Selalu tersinkron", "Tulis di HP, lanjutkan di laptop. Ceritamu tersinkron otomatis lewat akun Google."],
                ["💾", "Ekspor JSON", "Simpan salinan workspace, impor lagi kapan saja."],
              ].map(([emoji, title, text]) => (
                <li key={title} className="flex gap-3 rounded-2xl bg-background p-4">
                  <span aria-hidden className="text-2xl">
                    {emoji}
                  </span>
                  <span>
                    <span className="block font-bold">{title}</span>
                    <span className="block text-sm text-muted-foreground">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prelaunch (decided 2026-12-14): everything is free until launch, so this section says that instead of listing prices. */}
        <section id="harga" className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-3xl">
            <StoryTime time="07.45">Kinan berangkat kerja dengan GoRide.</StoryTime>
            <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              Semuanya gratis <Bubble tone="coral">selama prelaunch.</Bubble>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              AU Studio sedang dalam masa prelaunch. Selama itu, semua aplikasi dan fitur terbuka untuk semua akun, sampai peluncuran resmi.
            </p>
          </div>
          <Pricing />
        </section>

        {/* FAQ as a chat: the question is the reader's bubble, the answer replies. */}
        <section id="tanya" className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
            Ada yang mau <Bubble tone="coral">ditanyain?</Bubble>
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground">Klik pertanyaannya, AU Studio membalas.</p>
          <div className="mt-12 flex flex-col gap-4">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="ml-auto flex min-h-12 w-fit max-w-[85%] cursor-pointer list-none items-center gap-3 rounded-3xl rounded-br-md bg-brand px-5 py-3 font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-lg leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-2 flex max-w-[90%] items-end gap-2">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-surface shadow-card">
                    <img src="/logomark.png" alt="" width={20} height={20} className="size-5" />
                  </span>
                  <p className="rounded-3xl rounded-bl-md bg-surface px-5 py-3 leading-relaxed shadow-card">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="px-3 pb-6 sm:px-5">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[36px] bg-[oklch(0.23_0.035_275)] text-white md:grid-cols-[1.1fr_1fr]">
            <div className="px-7 py-14 sm:px-14 sm:py-20">
              <p className="max-w-xl font-serif text-3xl leading-snug text-balance italic sm:text-4xl">
                Satu salah ketik, satu martabak, dua unit bersebelahan. Ceritamu juga cukup dimulai dari satu layar.
              </p>
              <a
                href={START_URL}
                className="mt-9 inline-flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                Tulis adegan pertamamu
              </a>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
            <img src="/demo/cover.jpg" alt="" className="h-64 w-full object-cover md:h-full" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
