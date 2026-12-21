import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import type { Lang } from "@/lib/i18n";

/*
 * Every word on the home page, in both languages. The page itself (components/home-page.tsx)
 * holds only layout. Headings are [before, bubble, after]: the middle part sits in a chat bubble.
 */

type Heading = [before: string, bubble: string, after?: string];
type Item = [title: string, body: string];

export type HomeCopy = {
  meta: { title: string; description: string; ogTitle: string; ogDescription: string; locale: string };
  skip: string;
  nav: Item[];
  hero: {
    time: string;
    line: string;
    heading: Heading;
    lead: string;
    start: string;
    demo: string;
    freeNote: [bold: string, rest: string];
    guestNote: string;
    iconsLabel: string;
  };
  studioNote: string;
  floating: { title: string; body: string }[];
  demoCaption: [before: string, name: string, after: string];
  recording: { heading: Heading; lead: string; clipLabel: string; title: string; body: string; steps: Item[] };
  phone: { time: string; line: string; heading: Heading; lead: string; points: Item[]; screens: { label: string; alt: string }[] };
  apps: {
    time: string;
    line: string;
    heading: Heading;
    lead: string;
    featured: Partial<Record<AppIconId, { name?: string; use: string }>>;
    more: (n: number) => string;
    total: (n: number) => string;
    othersLabel: string;
  };
  structure: {
    time: string;
    line: string;
    heading: Heading;
    lead: string;
    workspace: { title: string; body: string; coverAlt: string; stats: string[] };
    chapters: { title: string; body: string; list: [n: string, title: string, scenes: string][] };
    characters: { title: string; body: string };
    blocks: { title: string; body: string };
    extras: [emoji: string, title: string, body: string][];
  };
  pricing: { time: string; line: string; heading: Heading; lead: string };
  faqTitle: Heading;
  faqLead: string;
  faqs: { q: string; a: string }[];
  closing: { quote: string; cta: string };
  jsonLd: { inLanguage: string; appDescription: string; offer: string };
};

export const homeCopy: Record<Lang, HomeCopy> = {
  id: {
    meta: {
      // Keywords people actually type (Google id-ID autocomplete, Dec 2026): "aplikasi bikin au chat", "fake chat untuk au".
      title: "AU Studio: Aplikasi Bikin AU Chat & Fake Chat iPhone, Gratis",
      description:
        "Aplikasi bikin AU chat di browser: fake chat WhatsApp, iMessage, DM Instagram, tweet, dan layar kunci iPhone, siap diunduh untuk thread X atau TikTok. Gratis selama prelaunch.",
      ogTitle: "AU Studio: Yuk bikin AU-mu sendiri!",
      ogDescription: "Tulis AU lewat layar ponsel tokohnya: chat WhatsApp, iMessage, Instagram, X, dan puluhan aplikasi lain. Gratis selama prelaunch.",
      locale: "id_ID",
    },
    skip: "Lewati ke isi",
    nav: [
      ["#demo", "Demo"],
      ["#aplikasi", "Aplikasi"],
      ["/tutorial", "Tutorial"],
      ["#harga", "Harga"],
      ["#tanya", "Tanya jawab"],
    ],
    hero: {
      time: "22.41",
      line: "Hujan sudah turun sejak magrib.",
      heading: ["Tulis AU yang dibaca lewat ", "layar ponsel", " tokohnya."],
      lead: "Chat WhatsApp, DM Instagram, tweet, sampai layar kunci iPhone. Mulai di HP, lanjut di laptop, lalu unduh gambarnya untuk thread X atau TikTok.",
      start: "Mulai menulis, gratis",
      demo: "Jelajahi demo",
      freeNote: ["Semua fitur gratis selama prelaunch", "Coba tanpa daftar"],
      guestNote:
        "Tanpa daftar, kamu bisa menulis satu adegan AU sampai 5 blok, lalu mengunduh gambarnya. Masuk dengan Google untuk menulis lebih banyak, menyimpan cerita di akun, dan melanjutkannya di perangkat lain.",
      iconsLabel: "Contoh aplikasi yang bisa disimulasikan",
    },
    studioNote: "Dari halaman ini, studio terbuka dalam bahasa Indonesia di HP dan laptop.",
    floating: [
      { title: "Instagram", body: "bagasmahendra mulai mengikuti Anda" },
      { title: "Kickoff Tim Desain", body: "09.00 · Zoom. Kamera on ya 🙏" },
      { title: "Bumble", body: "Kamu dan Bagas saling suka!" },
      { title: "Threads", body: "rerewijaya membalas: aku tahu kenapa 😌" },
    ],
    demoCaption: ["Cuplikan workspace contoh ", "“Unit Sebelah”", ", yang langsung terbuka saat kamu pertama masuk ke studio."],
    recording: {
      heading: ["Satu adegan, ", "dari nol sampai jadi."],
      lead: "Satu adegan ditulis dari kosong, direkam langsung dari studio. Tiap blok diisi lengkap, fotonya diambil dari pustaka aset, dan layar ponsel ikut berubah begitu bloknya masuk.",
      clipLabel: "Menulis satu adegan: narasi, WhatsApp, Instagram, notifikasi, dan bukti transfer BCA",
      title: "Satu adegan, lima blok",
      body: "Klik Tambah blok, ketik nama aplikasinya, lalu isi kontennya. Urutan blok jadi urutan yang dilihat pembaca.",
      steps: [
        ["Narasi", "Pembuka adegan, tampil di layar penuh."],
        ["WhatsApp", "Chat dua arah, lengkap dengan foto."],
        ["Post Instagram", "Foto dari pustaka dan caption."],
        ["Notifikasi", "Masuk sebagai banner, tetap ada di layar kunci."],
        ["Bukti pembayaran BCA", "Transfer antar karakter, dengan watermark simulasi."],
      ],
    },
    phone: {
      time: "06.58",
      line: "Ide adegan datang di KRL.",
      heading: ["Mulai di HP, ", "lanjut di laptop."],
      lead: "Ide adegan datang di KRL? Tulis langsung dari HP dan unduh gambarnya di sana. Sampai rumah, buka laptop dan lanjutkan. Ceritamu tersinkron otomatis lewat akun Google.",
      points: [
        ["Tulis dan Lihat", "Satu ketukan untuk pindah dari menulis blok ke melihat layar ponselnya."],
        ["Editor yang sama", "Semua jenis blok memakai editor studio, lengkap dengan mode Simple dan Advanced."],
        ["Unduh per blok", "Satu blok jadi satu PNG, ukurannya Asli, 9:16, 4:5, 3:4, atau 1:1."],
        ["Pasang di layar utama", "Tambahkan ke layar utama HP, lalu buka seperti aplikasi biasa."],
      ],
      screens: [
        { label: "Beranda", alt: "AU Studio di HP: beranda dengan tombol Masuk dengan Google dan contoh cerita Unit Sebelah" },
        { label: "Tulis", alt: "Mode Tulis di HP: daftar blok adegan Martabak jam sebelas, dari narasi pembuka, LINE, GoFood, sampai GoPay" },
        { label: "Pratinjau & unduh", alt: "Pratinjau blok di HP: grup WhatsApp Tim Desain Lumbung saat Bagas bergabung, dengan pilihan ukuran dan tombol Unduh" },
      ],
    },
    apps: {
      time: "00.12",
      line: "Kinan mengaku di grup warga.",
      heading: ["Plot pindah aplikasi? ", "Ponselnya ikut."],
      lead: "Salah alamat di aplikasi ojek, pengakuan di grup Facebook, follow balik di Instagram. Untuk aplikasi yang punya dua versi, seperti Gojek atau Grab, tinggal pilih satu per workspace.",
      featured: {
        whatsapp: { use: "Chat pribadi dan grup, voice note, status." },
        instagram: { use: "Post, story, DM, dan kolom komentar." },
        x: { use: "Tweet, utas, quote, dan trending." },
        messages: { use: "Bubble biru, reaksi, pesan dibatalkan." },
        tiktok: { use: "Video FYP dan komentar yang ramai." },
        phone: { name: "Telepon", use: "Panggilan masuk, tak terjawab, riwayat." },
        lock: { name: "Layar kunci", use: "Notifikasi yang bikin deg-degan." },
        bca: { use: "Saldo, transfer, dan bukti bayar." },
      },
      more: () => "aplikasi lain",
      total: (n) =>
        `Total ${n} aplikasi siap dipakai, dari LINE dan Discord sampai Gojek, Spotify, dan GoPay, ditambah layar kunci dan notifikasi. Semuanya sudah ada di ponsel setiap tokoh.`,
      othersLabel: "Aplikasi lainnya",
    },
    structure: {
      time: "23.13",
      line: "“PAK SAYA 1207”",
      heading: ["Ratusan chat, ", "tetap rapi."],
      lead: "AU panjang gampang berantakan kalau ditulis sebagai tumpukan screenshot. Di AU Studio, setiap layar punya tempat di cerita.",
      workspace: {
        title: "Workspace",
        body: "Satu AU dengan judul, sampul, genre, dan tokohnya sendiri.",
        coverAlt: "Sampul Unit Sebelah: pintu unit 1207 dan 1208 dengan kantong martabak di antaranya",
        stats: ["3 bab", "8 adegan", "11 tokoh"],
      },
      chapters: {
        title: "Bab & adegan",
        body: "Urutkan dengan seret dan lepas. Setiap adegan punya POV, lokasi, dan cuaca.",
        list: [
          ["Bab 1", "Salah Alamat", "Martabak jam sebelas · Tetangga 1208 · Profil darurat"],
          ["Bab 2", "Hari Pertama", "Senin, kickoff · Pemain bernama bgsm"],
          ["Bab 3", "Lampu Padam", "Hadiah tanpa nama · Lampu padam · Unit sebelah"],
        ],
      },
      characters: { title: "Tokoh", body: "Isi nama, username, foto, dan nomor fiktif sekali. Dipakai di semua aplikasi." },
      blocks: { title: "Blok", body: "Satu blok, satu layar: chat, unggahan, komentar, telepon, video call, notifikasi, layar kunci, narasi." },
      extras: [
        ["📸", "Unduh PNG", "Setiap layar, siap diunggah ke X atau Instagram."],
        ["▶️", "Mode Preview", "Cerita diputar blok demi blok, seperti yang dilihat pembaca."],
        ["🔄", "Selalu tersinkron", "Tulis di HP, lanjutkan di laptop. Ceritamu tersinkron otomatis lewat akun Google."],
        ["💾", "Ekspor workspace", "Simpan salinannya, impor lagi kapan saja."],
      ],
    },
    pricing: {
      time: "07.45",
      line: "Kinan berangkat kerja dengan GoRide.",
      heading: ["Semuanya gratis ", "selama prelaunch."],
      lead: "AU Studio sedang dalam masa prelaunch. Selama itu, semua aplikasi dan fitur terbuka untuk semua akun, sampai peluncuran resmi.",
    },
    faqTitle: ["Ada yang mau ", "ditanyain?"],
    faqLead: "Klik pertanyaannya, AU Studio membalas.",
    faqs: [
      {
        q: "Hasilnya bisa aku unggah ke X atau Instagram?",
        a: "Bisa! Setiap layar di simulator bisa diunduh sebagai PNG, ukurannya bisa dipilih. Ada juga mode Preview yang memutar cerita blok demi blok, persis seperti yang dilihat pembaca.",
      },
      {
        q: "Harus login dulu?",
        a: "Nggak. Tanpa daftar, kamu bisa membuat satu workspace dan menulis satu adegan sampai 5 blok, lengkap dengan preview dan unduh gambarnya. Workspace demo “Unit Sebelah” juga bisa dijelajahi kapan saja. Masuk dengan akun Google untuk menambah blok, adegan, bab, dan workspace, dan menyimpan ceritamu di akun.",
      },
      {
        q: "Ceritaku disimpan di mana?",
        a: "Sebelum masuk, ceritamu hanya tersimpan di browser yang kamu pakai: bisa hilang kalau data browser dibersihkan dan tidak muncul di perangkat lain. Setelah masuk dengan Google, kamu bisa memindahkannya ke akun, lalu ceritamu otomatis tersinkron ke server AU Studio dan bisa dibuka dari perangkat lain. Workspace juga bisa diekspor dan diimpor sebagai file .hubbit.",
      },
      {
        q: "Gratis nggak?",
        a: "Gratis. AU Studio sedang dalam masa prelaunch: semua aplikasi dan fitur bisa dipakai semua akun tanpa bayar, maksimal 5 workspace per akun, sampai peluncuran resmi. Tanggal peluncurannya belum ditentukan. Setelah itu paket Free tetap gratis, dan paket berbayar mulai Rp19.900 per 30 hari.",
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
        q: "Bagaimana cara mengganti bahasa AU Studio?",
        a: "Tekan EN untuk bahasa Inggris atau ID untuk bahasa Indonesia di bagian atas studio. Di HP, tombol ini ada di beranda dan menu Lainnya. Pilihanmu tersimpan di browser. Bahasa ponsel simulasi bisa diatur terpisah, dan teks ceritamu tetap sama.",
      },
      {
        q: "Cara pasang AU Studio di HP Android?",
        a: "Buka hubbit.city di Chrome, lalu ketuk Buka studio. Ketuk menu ⋮ di kanan atas, pilih “Instal aplikasi” atau “Tambahkan ke layar utama”, lalu ketuk Instal. Ikon AU Studio muncul di layar utama dan bisa dibuka seperti aplikasi biasa. Setelah kamu mengunduh gambar pertama, AU Studio juga akan menawarkan tombol Pasang.",
      },
      {
        q: "Cara pasang AU Studio di iPhone?",
        a: "Buka hubbit.city di Safari, lalu ketuk Buka studio. Ketuk tombol Bagikan (kotak dengan panah ke atas) di bawah layar, gulir, lalu pilih “Tambah ke Layar Utama” dan ketuk Tambah. Ikon AU Studio muncul di layar utama. Dengan dipasang, ceritamu yang belum tersinkron juga lebih aman, karena browser tidak menghapus datanya saat lama tidak dibuka.",
      },
    ],
    closing: {
      quote: "Satu salah ketik, satu martabak, dua unit bersebelahan. Ceritamu juga cukup dimulai dari satu layar.",
      cta: "Tulis adegan pertamamu",
    },
    jsonLd: {
      inLanguage: "id-ID",
      appDescription:
        "Aplikasi bikin AU (alternate universe) di browser: editor cerita dengan tokoh, bab, dan adegan, plus simulator iPhone yang menampilkan chat WhatsApp, iMessage, Instagram, X, dan aplikasi lain sebagai gambar PNG.",
      offer: "Semua fitur gratis selama masa prelaunch",
    },
  },

  en: {
    meta: {
      title: "AU Studio: Write Chat AUs & Fake iPhone Chats, Free",
      description:
        "Write AUs in your browser: fake WhatsApp chats, iMessage, Instagram DMs, tweets and iPhone lock screens, ready to download for an X thread or TikTok. Free during prelaunch.",
      ogTitle: "AU Studio: write chat AUs with an iPhone simulator",
      ogDescription: "Tell your AU through your characters' phone screens: WhatsApp, iMessage, Instagram, X and dozens of other apps. Free during prelaunch.",
      locale: "en_US",
    },
    skip: "Skip to content",
    nav: [
      ["#demo", "Demo"],
      ["#aplikasi", "Apps"],
      ["/en/tutorial", "Tutorial"],
      ["#harga", "Pricing"],
      ["#tanya", "FAQ"],
    ],
    hero: {
      time: "10:41 PM",
      line: "It has been raining since sundown.",
      heading: ["Write AUs that readers see through your characters’ ", "phone screens."],
      lead: "Create WhatsApp chats, Instagram DMs, tweets and iPhone lock screens. Start on your phone, pick up on your laptop and download images for an X thread or TikTok.",
      start: "Start writing, free",
      demo: "Explore the demo",
      freeNote: ["Every feature is free during prelaunch", "Try it without signing up"],
      guestNote:
        "Without an account you can write one AU scene of up to 5 blocks and download the images. Sign in with Google to write more, keep your stories in your account and pick them up on another device.",
      iconsLabel: "Some of the apps you can simulate",
    },
    studioNote:
      "Open the studio from this page and it starts in English on your phone or laptop.",
    floating: [
      { title: "Instagram", body: "bagasmahendra started following you" },
      { title: "Design Team Kickoff", body: "9:00 AM · Zoom. Cameras on please 🙏" },
      { title: "Bumble", body: "You and Bagas liked each other!" },
      { title: "Threads", body: "rerewijaya replied: I know why 😌" },
    ],
    demoCaption: [
      "A preview of the sample workspace ",
      "“Unit Sebelah” (The Unit Next Door)",
      ", which opens the first time you visit the studio. The sample story is written in Indonesian.",
    ],
    recording: {
      heading: ["One scene, ", "from start to finish."],
      lead: "One scene written from scratch, recorded straight from the studio. Each block is filled in, the photos come from the asset library, and the phone screen changes as soon as a block is added.",
      clipLabel: "Writing one scene: narration, WhatsApp, Instagram, a notification and a BCA transfer receipt",
      title: "One scene, five blocks",
      body: "Click Add block, type the app’s name, then fill in the content. The order of the blocks is the order readers see.",
      steps: [
        ["Narration", "Opens the scene, shown full screen."],
        ["WhatsApp", "A two-way chat, photos included."],
        ["Instagram post", "A photo from the library and a caption."],
        ["Notification", "Drops in as a banner and stays on the lock screen."],
        ["BCA payment receipt", "A transfer between characters, with a simulation watermark."],
      ],
    },
    phone: {
      time: "6:58 AM",
      line: "The idea for a scene arrives on the morning train.",
      heading: ["Start on your phone, ", "continue on your laptop."],
      lead: "Got an idea on the train? Write the scene and download the images on your phone. Pick up on your laptop at home. Your story syncs automatically through your Google account.",
      points: [
        ["Write and View", "One tap switches from writing a block to seeing its phone screen."],
        ["The same editor", "Every block type uses the studio’s editor, with Simple and Advanced modes."],
        ["Download per block", "Each block becomes one PNG: Original, 9:16, 4:5, 3:4 or 1:1."],
        ["Add to Home Screen", "Add it to your phone’s home screen and open it like any other app."],
      ],
      screens: [
        { label: "Home", alt: "AU Studio on a phone: the home screen with a Sign in with Google button and the sample story Unit Sebelah" },
        { label: "Write", alt: "Write mode on a phone: the blocks of the scene Martabak jam sebelas, from the opening narration through LINE and GoFood to GoPay" },
        { label: "Preview & download", alt: "Block preview on a phone: the WhatsApp group Tim Desain Lumbung as Bagas joins, with size options and a Download button" },
      ],
    },
    apps: {
      time: "12:12 AM",
      line: "Kinan confesses in the residents’ group.",
      heading: ["Plot jumps to another app? ", "So does the phone."],
      lead: "A wrong address in a ride-hailing app, a confession in a Facebook group, a follow-back on Instagram. For apps that come in two versions, like Gojek and Grab, pick one per workspace.",
      featured: {
        whatsapp: { use: "Private and group chats, voice notes, status." },
        instagram: { use: "Posts, stories, DMs and comments." },
        x: { use: "Tweets, threads, quotes and trends." },
        messages: { use: "Blue bubbles, reactions, unsent messages." },
        tiktok: { use: "For You videos and busy comment sections." },
        phone: { name: "Phone", use: "Incoming, missed and recent calls." },
        lock: { name: "Lock screen", use: "Notifications that make hearts race." },
        bca: { use: "Balance, transfers and receipts." },
      },
      more: () => "more apps",
      total: (n) =>
        `${n} apps ready to use, from LINE and Discord to Gojek, Spotify and GoPay, plus the lock screen and notifications. They are already on every character’s phone.`,
      othersLabel: "Other apps",
    },
    structure: {
      time: "11:13 PM",
      line: "“SIR I’M 1207”",
      heading: ["Hundreds of chats, ", "still tidy."],
      lead: "A long AU gets messy when it lives as a pile of screenshots. In AU Studio, every screen has its place in the story.",
      workspace: {
        title: "Workspace",
        body: "One AU with its own title, cover, genre and characters.",
        coverAlt: "Cover of Unit Sebelah: the doors of units 1207 and 1208 with a bag of martabak between them",
        stats: ["3 chapters", "8 scenes", "11 characters"],
      },
      chapters: {
        title: "Chapters & scenes",
        body: "Reorder them by drag and drop. Every scene has a POV, a location and the weather.",
        list: [
          ["Chapter 1", "Salah Alamat", "Martabak jam sebelas · Tetangga 1208 · Profil darurat"],
          ["Chapter 2", "Hari Pertama", "Senin, kickoff · Pemain bernama bgsm"],
          ["Chapter 3", "Lampu Padam", "Hadiah tanpa nama · Lampu padam · Unit sebelah"],
        ],
      },
      characters: { title: "Characters", body: "Enter a name, username, photo and made-up number once. Every app uses them." },
      blocks: { title: "Blocks", body: "One block, one screen: chats, posts, comments, calls, video calls, notifications, lock screens, narration." },
      extras: [
        ["📸", "Download PNG", "Every screen, ready to post on X or Instagram."],
        ["▶️", "Preview mode", "Plays the story block by block, the way readers see it."],
        ["🔄", "Always in sync", "Write on your phone, continue on your laptop. Your story syncs through your Google account."],
        ["💾", "Workspace export", "Keep a copy and import it again any time."],
      ],
    },
    pricing: {
      time: "7:45 AM",
      line: "Kinan rides to work with GoRide.",
      heading: ["Everything is free ", "during prelaunch."],
      lead: "AU Studio is in prelaunch. Until the official launch, every app and feature is open to every account.",
    },
    faqTitle: ["Got a ", "question?"],
    faqLead: "Tap a question and AU Studio replies.",
    faqs: [
      {
        q: "Can I post the results on X or Instagram?",
        a: "Yes! Every screen in the simulator downloads as a PNG, in the size you choose. Preview mode also plays the story block by block, exactly as readers will see it.",
      },
      {
        q: "Do I have to sign in first?",
        a: "No. Without an account you can create one workspace and write one scene of up to 5 blocks, with preview and image downloads. The sample workspace “Unit Sebelah” is open to explore any time. Sign in with Google to add more blocks, scenes, chapters and workspaces, and to keep your story in your account.",
      },
      {
        q: "Where is my story stored?",
        a: "Before you sign in, your story lives only in the browser you are using: it can be lost if the browser’s data is cleared, and it won’t show up on other devices. Once you sign in with Google you can move it to your account, and from then on it syncs to AU Studio’s server and opens on your other devices. Workspaces can also be exported and imported as .hubbit files.",
      },
      {
        q: "Is it free?",
        a: "Yes. AU Studio is in prelaunch: every app and feature is free for every account, with up to 5 workspaces per account, until the official launch. The launch date hasn’t been set. After launch, Free stays free and paid plans start at Rp19.900 per 30 days.",
      },
      {
        q: "Will my stories disappear when prelaunch ends?",
        a: "No. Every workspace you write stays in your account and can still be opened, previewed and downloaded.",
      },
      {
        q: "Does it work on a phone?",
        a: "Yes. Open AU Studio on your phone: write blocks, see the phone screen, then download a PNG per block. Sign in with Google to create a workspace, and your story syncs with the laptop version.",
      },
      {
        q: "Is the studio in English?",
        a: "Yes. Select EN at the top of the studio for English or ID for Indonesian. On your phone, the button is on the home screen and under More (Lainnya). Your browser remembers your choice. You can set the simulated phone’s language separately. Your story text stays as you wrote it.",
      },
      {
        q: "How do I install AU Studio on Android?",
        a: "Open hubbit.city in Chrome and tap Open studio. Tap the ⋮ menu at the top right, choose “Install app” or “Add to Home screen”, then tap Install. The AU Studio icon appears on your home screen and opens like any other app. After your first download, AU Studio also offers an Install button.",
      },
      {
        q: "How do I install AU Studio on iPhone?",
        a: "Open hubbit.city in Safari and tap Open studio. Tap the Share button (the square with an arrow pointing up) at the bottom of the screen, scroll, choose “Add to Home Screen” and tap Add. The AU Studio icon appears on your home screen. Once it is installed, stories that haven’t synced yet are also safer, because the browser doesn’t clear their data when the app goes unused for a while.",
      },
    ],
    closing: {
      quote: "One typo, one martabak, two units side by side. Your story can start from a single screen too.",
      cta: "Write your first scene",
    },
    jsonLd: {
      inLanguage: "en",
      appDescription:
        "A browser app for writing AUs (alternate universes): a story editor with characters, chapters and scenes, plus an iPhone simulator that shows WhatsApp, iMessage, Instagram, X and other apps as PNG images.",
      offer: "Every feature is free during prelaunch",
    },
  },
};
