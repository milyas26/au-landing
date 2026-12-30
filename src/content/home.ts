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
        "Aplikasi bikin AU chat di browser: fake chat WhatsApp, iMessage, DM Instagram, tweet, dan layar kunci iPhone. Unduh gambarnya untuk thread X atau TikTok. Gratis selama prelaunch.",
      ogTitle: "AU Studio: yuk, bikin AU-mu sendiri",
      ogDescription: "Tulis AU lewat layar ponsel karaktermu: WhatsApp, iMessage, Instagram, X, dan puluhan aplikasi lain. Gratis selama prelaunch.",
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
      heading: ["Tulis AU yang dibaca lewat ", "layar ponsel", " karaktermu."],
      lead: "Bikin chat WhatsApp, DM Instagram, tweet, atau layar kunci iPhone untuk ceritamu, dari HP atau laptop. Kalau sudah jadi, unduh gambarnya dan posting di X atau TikTok.",
      start: "Mulai menulis, gratis",
      demo: "Buka contoh cerita",
      freeNote: ["Semua fitur gratis selama prelaunch", "Coba tanpa daftar"],
      guestNote:
        "Tanpa daftar, kamu bisa menulis satu scene sampai 5 blok dan mengunduh gambarnya. Kalau mau menulis lebih panjang, menyimpan cerita di akun, atau lanjut di perangkat lain, masuk dengan Google.",
      iconsLabel: "Beberapa simulasi aplikasi di AU Studio",
    },
    studioNote: "Tampilan studionya berbahasa Indonesia, di HP maupun laptop.",
    floating: [
      { title: "Instagram", body: "bagasmahendra mulai mengikuti Anda" },
      { title: "Kickoff Tim Desain", body: "09.00 · Zoom. Kamera on ya 🙏" },
      { title: "Bumble", body: "Kamu dan Bagas saling suka!" },
      { title: "Threads", body: "rerewijaya membalas: aku tahu kenapa 😌" },
    ],
    demoCaption: ["Ini cuplikan dari ", "“Unit Sebelah”", ", contoh cerita yang bisa langsung kamu baca waktu pertama kali membuka studio."],
    recording: {
      heading: ["Begini cara ", "menulis satu scene."],
      lead: "Ini rekaman layar dari studio, dimulai dari scene yang masih kosong. Setiap kali satu blok masuk, layar ponselnya ikut berubah.",
      clipLabel: "Menulis satu scene: narasi, WhatsApp, Instagram, notifikasi, dan bukti transfer BCA",
      title: "Lima blok untuk satu scene",
      body: "Klik Tambah blok, ketik nama aplikasinya, lalu tulis isinya. Pembaca melihat ceritamu sesuai urutan bloknya.",
      steps: [
        ["Narasi", "Pembuka scene, tampil satu layar penuh."],
        ["WhatsApp", "Kinan dan Bagas saling balas, termasuk kirim foto."],
        ["Post Instagram", "Fotonya diambil dari pustaka aset, tinggal ditambah caption."],
        ["Notifikasi", "Muncul sebagai banner, lalu tersimpan di layar kunci."],
        ["Bukti pembayaran BCA", "Transfer antarkarakter, selalu dengan watermark simulasi."],
      ],
    },
    phone: {
      time: "06.58",
      line: "Dapat ide waktu di KRL.",
      heading: ["Mulai di HP, ", "lanjut di laptop."],
      lead: "Ide sering datang waktu kamu jauh dari laptop. Tulis dulu di HP. Sampai rumah, buka laptop dengan akun Google yang sama, dan ceritamu sudah ada di sana.",
      points: [
        ["Tulis dan Lihat", "Habis menulis, ketuk Lihat untuk mengecek layar ponselnya."],
        ["Editor yang sama", "Blok dan pengaturannya sama dengan versi laptop, termasuk mode Simple dan Advanced."],
        ["Unduh per blok", "Satu blok jadi satu PNG. Pilih ukuran Asli, 9:16, 4:5, 3:4, atau 1:1."],
        ["Pasang di layar utama", "Buka dari ikon di HP seperti aplikasi biasa, tanpa lewat app store."],
      ],
      screens: [
        { label: "Beranda", alt: "AU Studio di HP: beranda dengan tombol Masuk dengan Google dan contoh cerita Unit Sebelah" },
        { label: "Tulis", alt: "Mode Tulis di HP: daftar blok scene Martabak jam sebelas, dari narasi pembuka, LINE, GoFood, sampai GoPay" },
        { label: "Pratinjau & unduh", alt: "Pratinjau blok di HP: grup WhatsApp Tim Desain Lumbung saat Bagas bergabung, dengan pilihan ukuran dan tombol Unduh" },
      ],
    },
    apps: {
      time: "00.12",
      line: "Kinan mengaku di grup warga.",
      heading: ["Karaktermu pakai ", "aplikasi apa saja?"],
      lead: "Di contoh cerita kami, Kinan chat dengan driver ojol, mengaku di grup Facebook warga, lalu follow Bagas di Instagram. Kamu juga bebas pindah-pindah aplikasi seperti itu. Untuk yang sejenis, seperti Gojek dan Grab, pilih salah satu di tiap workspace.",
      featured: {
        whatsapp: { use: "Chat pribadi, grup, voice note, dan status." },
        instagram: { use: "Post, story, DM, dan kolom komentar." },
        x: { use: "Tweet, utas, quote, dan trending." },
        messages: { use: "Bubble biru, reaksi, dan pesan yang ditarik." },
        tiktok: { use: "Video FYP dan kolom komentarnya." },
        phone: { name: "Telepon", use: "Telepon masuk, tak terjawab, dan riwayatnya." },
        lock: { name: "Layar kunci", use: "Notifikasi yang bikin deg-degan." },
        bca: { use: "Saldo, transfer, dan bukti bayar." },
      },
      more: () => "aplikasi lain",
      total: (n) =>
        `Ada ${n} aplikasi yang bisa kamu pakai, termasuk LINE, Discord, Gojek, Spotify, dan GoPay, ditambah layar kunci dan notifikasi. Semuanya sudah terpasang di ponsel tiap karakter.`,
      othersLabel: "Aplikasi lainnya",
    },
    structure: {
      time: "23.13",
      line: "“PAK SAYA 1207”",
      heading: ["Biar AU panjang ", "nggak berantakan."],
      lead: "Kalau AU-mu sudah ratusan chat, mencari satu screenshot di galeri saja bisa bikin pusing. Di AU Studio, semuanya disusun per bab dan scene, jadi gampang dicari dan diubah lagi.",
      workspace: {
        title: "Workspace",
        body: "Satu workspace untuk satu AU. Judul, sampul, genre, dan karakternya disimpan di sini.",
        coverAlt: "Sampul Unit Sebelah: pintu unit 1207 dan 1208 dengan kantong martabak di antaranya",
        stats: ["3 bab", "8 scene", "11 karakter"],
      },
      chapters: {
        title: "Bab & scene",
        body: "Urutannya tinggal digeser. Di tiap scene, kamu bisa mengatur POV, lokasi, dan cuacanya.",
        list: [
          ["Bab 1", "Salah Alamat", "Martabak jam sebelas · Tetangga 1208 · Profil darurat"],
          ["Bab 2", "Hari Pertama", "Senin, kickoff · Pemain bernama bgsm"],
          ["Bab 3", "Lampu Padam", "Hadiah tanpa nama · Lampu padam · Unit sebelah"],
        ],
      },
      characters: { title: "Karakter", body: "Isi nama, username, foto, dan nomor fiktifnya sekali saja. Semua aplikasi ikut memakainya." },
      blocks: { title: "Blok", body: "Satu blok adalah satu layar. Isinya bisa chat, post, komentar, telepon, video call, notifikasi, layar kunci, atau narasi." },
      extras: [
        ["📸", "Unduh PNG", "Tiap layar bisa diunduh jadi gambar untuk X atau Instagram."],
        ["▶️", "Mode Preview", "Putar ceritanya dari awal dan cek sebelum diposting."],
        ["🔄", "HP dan laptop", "Ceritamu sama di keduanya, asal masuk dengan akun Google yang sama."],
        ["💾", "Ekspor workspace", "Simpan cadangan ceritamu sebagai file, lalu impor lagi kalau perlu."],
      ],
    },
    pricing: {
      time: "07.45",
      line: "Kinan berangkat kerja dengan GoRide.",
      heading: ["Semuanya gratis ", "selama prelaunch."],
      lead: "AU Studio belum resmi diluncurkan. Sampai peluncurannya nanti, semua akun bisa memakai semua aplikasi dan fiturnya tanpa bayar.",
    },
    faqTitle: ["Ada yang mau ", "ditanyakan?"],
    faqLead: "Klik pertanyaannya, nanti kami balas di bawahnya.",
    faqs: [
      {
        q: "Hasilnya bisa aku unggah ke X atau Instagram?",
        a: "Bisa! Tiap layar bisa diunduh sebagai PNG, dan ukurannya bisa kamu pilih. Sebelum diunggah, putar dulu ceritanya di mode Preview untuk mengecek urutannya.",
      },
      {
        q: "Harus login dulu?",
        a: "Nggak. Tanpa daftar, kamu sudah bisa membuat satu workspace dan menulis satu scene sampai 5 blok. Preview dan unduh gambarnya juga bisa. Contoh cerita “Unit Sebelah” bisa dibaca kapan saja. Kalau mau menambah blok, scene, bab, atau workspace, dan menyimpan ceritamu di akun, baru masuk dengan Google.",
      },
      {
        q: "Ceritaku disimpan di mana?",
        a: "Kalau belum masuk, ceritamu cuma tersimpan di browser yang kamu pakai. Jadi bisa hilang kalau data browser dibersihkan, dan nggak muncul di perangkat lain. Setelah masuk dengan Google, kamu bisa memindahkannya ke akun. Sejak itu ceritamu tersimpan di server AU Studio dan bisa dibuka dari perangkat lain. Mau punya cadangan sendiri? Ekspor workspace-nya sebagai file .hubbit.",
      },
      {
        q: "Gratis nggak?",
        a: "Gratis. Selama masa prelaunch, semua akun bisa memakai semua aplikasi dan fitur tanpa bayar, dengan maksimal 5 workspace per akun. Tanggal peluncuran resminya belum ditentukan. Setelah itu paket Free tetap gratis, dan paket berbayar mulai dari Rp9.900 untuk bulan pertama, lalu Rp19.900 per bulan.",
      },
      {
        q: "Kalau prelaunch selesai, ceritaku hilang?",
        a: "Nggak. Semua workspace-mu tetap ada di akun. Kamu masih bisa membuka, memutar, dan mengunduhnya.",
      },
      {
        q: "Bisa dipakai di HP?",
        a: "Bisa. Buka saja AU Studio dari browser HP. Kamu bisa menulis blok, melihat layar ponselnya, dan mengunduh PNG per blok. Untuk membuat workspace di HP, masuk dengan Google dulu. Ceritanya nanti bisa kamu lanjutkan di laptop.",
      },
      {
        q: "Cara ganti bahasa AU Studio gimana?",
        a: "Buka menu bahasa bergambar bendera di bagian atas studio, lalu pilih Indonesia atau English. Di HP, menu ini ada di beranda dan di halaman Profil. Pilihanmu diingat oleh browser. Teks ceritamu nggak ikut berubah, dan bahasa ponsel karaktermu bisa diatur sendiri.",
      },
      {
        q: "Cara pasang AU Studio di HP Android?",
        a: "Buka hubbit.city di Chrome, lalu ketuk Buka studio. Ketuk menu ⋮ di kanan atas, pilih “Instal aplikasi” atau “Tambahkan ke layar utama”, lalu ketuk Instal. Ikon AU Studio muncul di layar utama dan bisa dibuka seperti aplikasi biasa. Tombol Pasang juga muncul setelah kamu mengunduh gambar pertama.",
      },
      {
        q: "Cara pasang AU Studio di iPhone?",
        a: "Buka hubbit.city di Safari, lalu ketuk Buka studio. Ketuk tombol Bagikan (kotak dengan panah ke atas) di bawah layar, gulir, lalu pilih “Tambah ke Layar Utama” dan ketuk Tambah. Ikon AU Studio muncul di layar utama. Kalau sudah dipasang, cerita yang belum tersinkron juga lebih aman, karena browser nggak menghapus datanya walaupun lama nggak dibuka.",
      },
    ],
    closing: {
      quote: "“Unit Sebelah” dimulai dari martabak yang salah alamat. Ceritamu mau mulai dari mana?",
      cta: "Tulis scene pertamamu",
    },
    jsonLd: {
      inLanguage: "id-ID",
      appDescription:
        "Aplikasi bikin AU (alternate universe) di browser: editor cerita dengan karakter, bab, dan scene, plus simulator iPhone yang menampilkan chat WhatsApp, iMessage, Instagram, X, dan aplikasi lain sebagai gambar PNG.",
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
      demo: "Open the sample story",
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
      ", which opens the first time you visit the studio. This preview is in Indonesian; in the studio, you can read the story in English.",
    ],
    recording: {
      heading: ["How to ", "write a scene."],
      lead: "This is a screen recording of the studio, starting from an empty scene. Every time a block is added, the phone screen changes with it.",
      clipLabel: "Writing one scene: narration, WhatsApp, Instagram, a notification and a BCA transfer receipt",
      title: "Five blocks make a scene",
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
      line: "Got an idea on the morning train.",
      heading: ["Start on your phone, ", "continue on your laptop."],
      lead: "Ideas tend to show up when you’re nowhere near your laptop. Write them down on your phone. Back home, open your laptop with the same Google account and your story is there.",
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
      heading: ["Which apps do your ", "characters use?"],
      lead: "In our sample story, Kinan chats with her delivery driver, owns up in the residents’ Facebook group, then follows Bagas on Instagram. Your story can move between apps the same way. For similar apps, like Gojek and Grab, pick one per workspace.",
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
      heading: ["Keep a long AU ", "organized."],
      lead: "Once your AU has hundreds of chats, finding one screenshot in your gallery is a headache. In AU Studio, everything is sorted by chapter and scene, so it’s easy to find and change.",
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
          ["Chapter 1", "Wrong Address", "Eleven o’clock Martabak · The Neighbour in 1208 · Emergency Profile"],
          ["Chapter 2", "First Day", "Monday, Kickoff · A Player Called bgsm"],
          ["Chapter 3", "Lights Out", "A Gift with No Name · Lights Out · The Unit Next Door"],
        ],
      },
      characters: { title: "Characters", body: "Enter a name, username, photo and made-up number once. Every app uses them." },
      blocks: { title: "Blocks", body: "One block, one screen: chats, posts, comments, calls, video calls, notifications, lock screens, narration." },
      extras: [
        ["📸", "Download PNG", "Every screen, ready to post on X or Instagram."],
        ["▶️", "Preview mode", "Play the story from the start and check it before you post."],
        ["🔄", "Phone and laptop", "You’ll see the same story on both when you sign in with the same Google account."],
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
        a: "Yes! Every screen downloads as a PNG, in the size you choose. Before you post, play the story in Preview mode to check the order.",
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
        a: "Yes. AU Studio is in prelaunch: every app and feature is free for every account, with up to 5 workspaces per account, until the official launch. The launch date hasn’t been set. After launch, Free stays free and paid plans start at $2.99 for your first month, then $4.99 per month.",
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
        a: "Yes. Open the language menu with the flag at the top of the studio and choose English or Indonesia. On your phone, the menu is on the home screen and on your Profile page. Your browser remembers your choice. You can set the simulated phone’s language separately. Your story text stays as you wrote it.",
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
      quote: "“Unit Sebelah” starts with a martabak delivered to the wrong door. Where does your story start?",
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
