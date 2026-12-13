import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Logo } from "@/components/logo";
import { APP_URL, SiteFooter } from "@/components/site-footer";
import { StudioDemo } from "@/components/studio-demo";

/* The simulator's apps, grouped. `free` = free forever (mirrors APP_TIERS in app/src/features/account/plans.ts). */
type App = { id: AppIconId; name: string; free?: boolean };
const appGroups: { title: string; note: string; tint: string; apps: App[] }[] = [
  {
    title: "Bawaan iPhone",
    note: "Layar yang ada di ponsel setiap tokoh.",
    tint: "bg-[oklch(0.95_0.03_268)]",
    apps: [
      { id: "messages", name: "iMessage" },
      { id: "phone", name: "Telepon", free: true },
      { id: "facetime", name: "FaceTime", free: true },
      { id: "safari", name: "Safari", free: true },
      { id: "photos", name: "Foto", free: true },
      { id: "notes", name: "Catatan", free: true },
      { id: "lock", name: "Layar kunci", free: true },
      { id: "notification", name: "Notifikasi", free: true },
      { id: "mail", name: "Mail" },
      { id: "camera", name: "Kamera", free: true },
      { id: "calendar", name: "Kalender", free: true },
      { id: "reminders", name: "Pengingat", free: true },
      { id: "clock", name: "Jam", free: true },
      { id: "weather", name: "Cuaca", free: true },
      { id: "voicememos", name: "Memo Suara", free: true },
      { id: "maps", name: "Peta", free: true },
      { id: "music", name: "Musik" },
      { id: "settings", name: "Pengaturan", free: true },
    ],
  },
  {
    title: "Chat",
    note: "Pribadi, grup, telepon, pesan suara.",
    tint: "bg-[oklch(0.95_0.04_150)]",
    apps: [
      { id: "whatsapp", name: "WhatsApp", free: true },
      { id: "telegram", name: "Telegram" },
      { id: "line", name: "LINE" },
      { id: "kakaotalk", name: "KakaoTalk" },
      { id: "messenger", name: "Messenger" },
      { id: "discord", name: "Discord" },
      { id: "snapchat", name: "Snapchat" },
    ],
  },
  {
    title: "Media sosial",
    note: "Unggahan, story, komentar, balasan.",
    tint: "bg-[oklch(0.95_0.035_350)]",
    apps: [
      { id: "instagram", name: "Instagram" },
      { id: "x", name: "X" },
      { id: "tiktok", name: "TikTok" },
      { id: "threads", name: "Threads" },
      { id: "facebook", name: "Facebook" },
      { id: "youtube", name: "YouTube" },
      { id: "pinterest", name: "Pinterest" },
      { id: "linkedin", name: "LinkedIn" },
    ],
  },
  {
    title: "Sehari-hari",
    note: "Yang sering jadi pemicu plot.",
    tint: "bg-[oklch(0.96_0.04_80)]",
    apps: [
      { id: "ride", name: "Gojek / Grab" },
      { id: "shop", name: "Shopee" },
      { id: "dating", name: "Tinder / Bumble" },
      { id: "meet", name: "Zoom" },
      { id: "assistant", name: "Asisten AI" },
    ],
  },
];

/* Decorative notifications around the hero demo, lines from the demo story. */
const floating: { app: AppIconId; title: string; body: string; className: string; delay: number }[] = [
  { app: "instagram", title: "Instagram", body: "bagasmahendra mulai mengikuti Anda", className: "-left-60 top-20 -rotate-3", delay: 300 },
  { app: "calendar", title: "Kickoff Tim Desain", body: "09.00 · Zoom. Kamera on ya 🙏", className: "-left-64 bottom-36 rotate-2", delay: 700 },
  { app: "dating", title: "Tinder", body: "Kamu dan Bagas saling suka!", className: "-right-60 top-12 rotate-3", delay: 500 },
  { app: "threads", title: "Threads", body: "rerewijaya membalas: aku tahu kenapa 😌", className: "-right-64 bottom-44 -rotate-2", delay: 900 },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "Hasilnya bisa aku unggah ke X atau Instagram?",
    a: "Bisa! Setiap layar di simulator bisa diunduh sebagai PNG, ukurannya bisa dipilih. Ada juga mode Preview yang memutar cerita blok demi blok, persis seperti yang dilihat pembaca.",
  },
  {
    q: "Harus login dulu?",
    a: "Untuk melihat-lihat workspace demo, nggak perlu. Workspace demo hanya bisa dibaca, di-preview, dan diunduh gambarnya. Untuk menulis ceritamu sendiri, masuk dengan akun Google dulu, lalu buat workspace baru.",
  },
  {
    q: "Ceritaku disimpan di mana?",
    a: "Di browser yang kamu pakai, dan otomatis tersinkron ke server AU Studio selama kamu masuk dengan Google, jadi bisa dibuka dari perangkat lain. Workspace juga bisa diekspor dan diimpor sebagai file JSON.",
  },
  {
    q: "Gratisnya beneran selamanya?",
    a: "Iya, bukan masa coba. WhatsApp dan aplikasi bawaan iPhone (Telepon, FaceTime, Safari, Foto, Catatan, Kalender, Pengingat, Jam, Cuaca, Memo Suara, Peta, layar kunci, notifikasi) bisa dipakai tanpa bayar, untuk maksimal 2 workspace. Aplikasi lain seperti iMessage, Instagram, X, dan TikTok ada di paket berbayar yang dibayar sekali, tanpa perpanjangan otomatis. Akun baru bisa mencoba semuanya selama 7 hari.",
  },
  {
    q: "Kalau masa Pro habis, ceritaku hilang?",
    a: "Nggak. Semua workspace tetap ada dan bisa dibuka. Blok dari aplikasi berbayar tetap kelihatan tapi terkunci untuk diedit, sementara preview dan unduhan PNG tetap jalan.",
  },
  {
    q: "Bisa dipakai di HP?",
    a: "AU Studio dibuat untuk laptop atau komputer, karena editor dan simulator tampil berdampingan. Di layar kecil, menulisnya jadi kurang nyaman.",
  },
  {
    q: "Kode referral buat apa?",
    a: "Setiap akun punya kode sendiri. Akun baru yang memasukkan kode teman di halaman akun dapat masa Pro 14 hari, bukan 7.",
  },
];

/* Identity motif: the key phrase of each heading sits in a chat bubble. */
function Bubble({ children, tone = "brand" }: { children: React.ReactNode; tone?: "brand" | "coral" }) {
  return (
    <span
      className={`mx-0.5 inline-block -rotate-2 rounded-[0.45em] rounded-bl-[0.1em] px-[0.3em] pb-[0.08em] text-white ${
        tone === "brand" ? "bg-brand" : "bg-coral"
      }`}
    >
      {children}
    </span>
  );
}

/* A story timestamp with a line from the demo story, as the studio's timeline shows it. */
function StoryTime({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1 pr-4 pl-1 text-sm shadow-card">
      <span className="rounded-full bg-coral-soft px-2.5 py-0.5 font-bold tabular-nums text-[oklch(0.48_0.17_28)]">{time}</span>
      <span className="font-serif text-foreground/80 italic">{children}</span>
    </p>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        Lewati ke isi
      </a>

      <header className="sticky top-0 z-40 px-3 pt-3">
        <nav
          className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-border bg-surface/95 pr-2 pl-5 shadow-card"
          aria-label="Utama"
        >
          <a href="#" aria-label="AU Studio by Hubbit, ke atas">
            <Logo />
          </a>
          <div className="flex items-center gap-1">
            {[
              ["#demo", "Demo"],
              ["#aplikasi", "Aplikasi"],
              ["#tanya", "Tanya jawab"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="hidden min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-muted-foreground hover:bg-brand-soft hover:text-brand sm:flex"
              >
                {label}
              </a>
            ))}
            <a
              href={APP_URL}
              className="ml-1 flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold text-brand-foreground hover:bg-[oklch(0.47_0.2_268)]"
            >
              Buka studio
            </a>
          </div>
        </nav>
      </header>

      <main id="isi">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 text-center md:pt-20">
          <StoryTime time="22.41">Hujan sudah turun sejak magrib.</StoryTime>
          <h1 className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl">
            Tulis AU yang dibaca lewat <Bubble>layar ponsel</Bubble> tokohnya.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Susun tokoh, bab, dan adegan. AU Studio menampilkannya sebagai chat WhatsApp, unggahan Instagram, telepon, dan layar kunci
            iPhone yang siap diunduh.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={APP_URL}
              className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white shadow-[0_8px_24px_oklch(0.6_0.19_28/0.35)] transition-transform hover:-translate-y-0.5"
            >
              Mulai menulis, gratis
            </a>
            <a
              href="#demo"
              className="flex min-h-13 items-center rounded-2xl border-2 border-border bg-surface px-6 text-lg font-bold hover:border-brand hover:text-brand"
            >
              Coba demonya
            </a>
          </div>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            <b className="text-foreground">Gratis selamanya</b> untuk WhatsApp dan aplikasi bawaan iPhone · Masuk pakai akun Google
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
            className="absolute inset-x-0 top-24 bottom-0 -z-10 bg-[linear-gradient(180deg,oklch(0.93_0.05_268),oklch(0.94_0.05_25))] [clip-path:polygon(0_6%,100%_0,100%_100%,0_100%)]"
          />
          <div className="relative mx-auto max-w-4xl pb-20">
            <div aria-hidden className="hidden min-[1400px]:block">
              {floating.map((n) => (
                <div
                  key={n.title}
                  className={`pop-in absolute z-10 flex w-56 items-center gap-3 rounded-2xl border border-border bg-surface/95 p-3 text-left shadow-float ${n.className}`}
                  style={{ animationDelay: `${n.delay}ms` }}
                >
                  <AppIcon app={n.app} size={36} />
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

          {/* The free plan is the offer (decided Dec 2026): no prices on the landing, "free forever" carries the message. */}
          <div className="mt-12 flex flex-col gap-5 rounded-[28px] border-2 border-coral bg-coral-soft p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex shrink-0 -space-x-3" aria-hidden>
              {(["whatsapp", "phone", "safari", "photos", "maps"] as AppIconId[]).map((id) => (
                <span key={id} className="rounded-[14px] ring-3 ring-coral-soft">
                  <AppIcon app={id} size={52} />
                </span>
              ))}
            </div>
            <div>
              <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">Gratis selamanya.</p>
              <p className="mt-2 text-lg leading-relaxed">
                Bukan masa coba. WhatsApp dan aplikasi bawaan iPhone yang bertanda{" "}
                <span className="rounded-full bg-coral px-1.5 py-px align-middle text-xs font-bold text-white">Gratis</span> bisa kamu pakai
                tanpa bayar, kapan pun. Aplikasi lain terbuka di paket berbayar, dan semuanya bisa kamu coba selama 7 hari pertama.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {appGroups.map((g, gi) => (
              <div key={g.title} className={`rounded-[28px] p-6 sm:p-7 ${g.tint} ${gi === 0 ? "md:col-span-2" : ""}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-extrabold">{g.title}</h3>
                  <p className="text-sm font-medium text-muted-foreground">{g.note}</p>
                </div>
                <ul className={`mt-6 grid grid-cols-4 gap-x-2 gap-y-5 sm:grid-cols-5 ${gi === 0 ? "lg:grid-cols-9" : ""}`}>
                  {g.apps.map((a) => (
                    <li key={a.name} className="group flex flex-col items-center gap-1.5 text-center">
                      <span className="relative transition-transform group-hover:-translate-y-1">
                        <AppIcon app={a.id} size={56} />
                        {a.free && (
                          <span className="absolute -top-1.5 -right-2 rounded-full bg-coral px-1.5 py-px text-[10px] font-bold text-white ring-2 ring-white">
                            Gratis
                          </span>
                        )}
                      </span>
                      <span className="text-xs leading-tight font-semibold">{a.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
              <article className="flex flex-col justify-between overflow-hidden rounded-[28px] bg-[linear-gradient(150deg,oklch(0.55_0.18_268),oklch(0.66_0.19_28))] p-7 text-white md:col-span-2 md:row-span-2">
                <div>
                  <h3 className="text-sm font-bold opacity-90">Workspace</h3>
                  <p className="mt-2 text-lg leading-snug font-semibold">Satu AU dengan judul, sampul, genre, dan tokohnya sendiri.</p>
                </div>
                <div className="mt-10 rounded-2xl bg-white/15 p-5">
                  <p className="font-serif text-3xl italic">Unit Sebelah</p>
                  <p className="mt-2 text-sm opacity-90">Satu salah ketik, satu martabak, dua unit bersebelahan.</p>
                  <p className="mt-4 flex flex-wrap gap-1.5 text-xs font-bold">
                    <span className="rounded-full bg-white/25 px-2.5 py-1">3 bab</span>
                    <span className="rounded-full bg-white/25 px-2.5 py-1">8 adegan</span>
                  </p>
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
                    { initials: "KP", name: "Kinanti Prameswari", handle: "@kinanprameswari", bg: "oklch(0.88 0.08 20)" },
                    { initials: "BM", name: "Bagas Mahendra", handle: "@bagasmahendra", bg: "oklch(0.88 0.07 250)" },
                  ].map((c) => (
                    <li key={c.handle} className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 shadow-card">
                      <span aria-hidden className="grid size-9 place-items-center rounded-full text-xs font-bold" style={{ background: c.bg }}>
                        {c.initials}
                      </span>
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

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["📸", "Unduh PNG", "Setiap layar, siap diunggah ke X atau Instagram."],
                ["▶️", "Mode Preview", "Cerita diputar blok demi blok, seperti yang dilihat pembaca."],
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
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-coral text-[10px] font-extrabold text-white">
                    AU
                  </span>
                  <p className="rounded-3xl rounded-bl-md bg-surface px-5 py-3 leading-relaxed shadow-card">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="px-3 pb-6 sm:px-5">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-[linear-gradient(120deg,oklch(0.53_0.2_268),oklch(0.62_0.2_330)_60%,oklch(0.66_0.19_28))] px-7 py-16 text-white sm:px-14 sm:py-20">
            <p className="max-w-3xl font-serif text-3xl leading-snug text-balance italic sm:text-4xl">
              Satu salah ketik, satu martabak, dua unit bersebelahan. Ceritamu juga cukup dimulai dari satu layar.
            </p>
            <a
              href={APP_URL}
              className="mt-9 inline-flex min-h-13 items-center rounded-2xl bg-white px-6 text-lg font-bold text-brand transition-transform hover:-translate-y-0.5"
            >
              Tulis adegan pertamamu
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
