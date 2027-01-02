# Handoff: halaman tutorial di landing (hubbit.city/tutorial)

Terakhir diupdate: 23 Desember 2026

Dokumen ini buat siapa pun (orang atau Claude dari akun lain) yang melanjutkan pekerjaan halaman tutorial. Baca sampai habis sebelum mengubah kode.

## Ringkasnya

- `/tutorial` menggantikan halaman lama `/panduan`.
- Isinya dua seri:
  - **Seri dasar**: 9 materi, versi laptop dan HP.
  - **Seri aplikasi**: satu halaman per aplikasi.
- Tampilannya gaya dokumentasi:
  - Sidebar kiri berisi daftar isi berbentuk tree, bisa dibuka-tutup.
  - Kolom "Di halaman ini" di kanan.
  - URL dan anchor yang SEO friendly.
- Status: **live di hubbit.city sejak 21 Desember 2026** (PR #1 di-merge ke main, deploy 84ce3c8f).

## Status sekarang

| Bagian | Status |
|---|---|
| Hub `/tutorial` | Jadi, SEO lengkap |
| Seri dasar (`/tutorial/dasar` + 9 materi) | Jadi, SEO lengkap, 54 screenshot, video YouTube laptop + HP di tiap materi (materi 9 sekarang juga punya versi HP) |
| Seri aplikasi, grid `/tutorial/aplikasi` | 29 kategori memiliki halaman dan tautan aktif |
| Seri aplikasi, halaman per aplikasi | **Lengkap** (adegan seed sendiri, satu langkah satu screenshot, 5 tanya jawab): WhatsApp, iMessage, LINE, KakaoTalk, Instagram, X, Telegram, Discord, Snapchat, TikTok, Threads, YouTube, Facebook (+ Messenger), LinkedIn, Pinterest, Telepon & video call, Notifikasi & layar kunci, Foto & Polaroid, Email & web, Catatan & memo suara, Kalender, pengingat & alarm, Lokasi, Gojek / Grab, Belanja online, Bukti pembayaran, Tinder / Bumble, Lagu & playlist, ChatGPT, Zoom. Semua 29 halaman sudah lengkap. Aplikasi baru: tambah resep seed + `appLessons["<slug>"]` di `scripts/tutorial/screenshots.cjs`, tulis entri di `aplikasi-lanjutan.tsx`, lalu commit, push, dan deploy. |
| `/panduan` dan `/en/guide` | Disembunyikan (lihat bawah) |
| Screenshot | Seri dasar: 54 gambar (materi 1–8). Materi 9 (rangkuman) sengaja tanpa gambar. Seri aplikasi: 100 screenshot untuk 6 aplikasi awal dan 77 screenshot untuk 23 kategori tambahan |
| Video YouTube | Terpasang: Ep 0 di hub, Ep 1–9 laptop dan HP di materi, 29 video seri aplikasi, lengkap (WhatsApp, iMessage, LINE, KakaoTalk, Instagram, X, TikTok, Telegram, Telepon & video call, Notifikasi & layar kunci, Threads, YouTube, Discord, Tinder / Bumble, Lagu & playlist, Foto & Polaroid, Gojek / Grab, Belanja online, Bukti pembayaran, ChatGPT, Snapchat, Facebook, LinkedIn, Pinterest, Email & web, Catatan & memo suara, Kalender, Lokasi, Zoom). Data video di `src/content/tutorial/videos.ts` |
| Git | Di-merge ke `main` lewat PR milyas26/au-landing#1 dan sudah live (deploy 84ce3c8f, 21 Desember 2026) |

## Keputusan dari pemilik produk (jangan diubah tanpa tanya)

| Topik | Keputusan |
|---|---|
| Struktur | Hub → seri dasar (per materi) + seri aplikasi (per aplikasi) |
| Aplikasi tanpa materi | Semua kategori memiliki tutorial dan tautan aktif sesuai keputusan pemilik produk. Video dapat ditambahkan ketika sudah tersedia. |
| Video | Halaman live dulu dengan teks + screenshot. Embed YouTube ditambah setelah videonya diupload |
| Bahasa | Indonesia saja. `/en/guide` ikut dihapus (redirect ke `/tutorial`). `/en/tutorial` nanti |
| Laptop/HP | Seri dasar pakai tab Laptop/HP. Seri aplikasi cukup versi laptop + kalimat "di HP bloknya sama" |
| Tampilan | **Bukan** gaya landing (kartu besar). Gaya dokumentasi: sidebar daftar isi kiri, tree yang menjorok dan bisa dibuka-tutup |
| URL | Slug berkata kunci, anchor dari teks judul (lihat bagian URL) |
| SEO | Semua halaman artikel wajib punya metadata lengkap, structured data, dan teks berkata kunci |
| Urutan kerja | Seri dasar selesai. Seluruh 29 kategori seri aplikasi memiliki materi dan screenshot. |

## Peta file

Semua path relatif ke `landing/`.

### Konten (yang paling sering diubah)

| File | Isi |
|---|---|
| `src/content/tutorial/dasar.tsx` | 9 materi seri dasar: `slug`, `title` (pendek, untuk sidebar), `heading` (h1 + title tag), `description` (meta), `keywords`, `intro`, langkah `laptop` dan `hp` |
| `src/content/tutorial/aplikasi.tsx` | Semua aplikasi: `slug`, `name`, `icons`, `group`, `blocks`. Yang sudah ada materinya punya `summary` dan `sections` |
| `src/content/tutorial/types.ts` | Tipe `Lesson`, `DeviceGuide`, `TutorialStep`, `AppTutorial`, `AppSection` |
| `src/content/tutorial/index.ts` | `lessonPath`, `appPath`, `tutorialPaths()` (dipakai sitemap dan tes), `readyApps` |

### Halaman

| File | URL |
|---|---|
| `src/app/(id)/tutorial/page.tsx` | `/tutorial` |
| `src/app/(id)/tutorial/dasar/page.tsx` | `/tutorial/dasar` |
| `src/app/(id)/tutorial/dasar/[slug]/page.tsx` | `/tutorial/dasar/<slug>` |
| `src/app/(id)/tutorial/aplikasi/page.tsx` | `/tutorial/aplikasi` |
| `src/app/(id)/tutorial/aplikasi/[slug]/page.tsx` | `/tutorial/aplikasi/<slug>` |

### Komponen dan helper

| File | Fungsi |
|---|---|
| `src/components/tutorial/tutorial-frame.tsx` | Kerangka halaman: header, sidebar (desktop) / "Daftar isi" (HP), breadcrumb, ajakan "Buka studio", footer |
| `src/components/tutorial/sidebar.tsx` | Tree daftar isi. Status buka-tutup disimpan di `localStorage` (`hubbit:tutorial-tree`), cabang halaman aktif selalu terbuka |
| `src/components/tutorial/on-this-page.tsx` | Kolom "Di halaman ini" (`OnThisPage`, `WithToc`) |
| `src/components/tutorial/device-tabs.tsx` | Tab Laptop/HP + daftar judulnya. Pilihan disimpan (`hubbit:tutorial-device`). Link `#hp-…` otomatis membuka tab HP |
| `src/components/tutorial/step-list.tsx` | Langkah bernomor: judul (h3 dengan anchor), teks, tip, screenshot (ukuran dari `shots.json`) |
| `src/components/tutorial/youtube-video.tsx` | Video YouTube yang baru dimuat setelah diklik (youtube-nocookie); judul dari `videos.ts` |
| `src/lib/slug.ts` | `slugify`, `anchorFor` (anchor unik per halaman) |
| `src/lib/tutorial-seo.tsx` | `tutorialMetadata`, `breadcrumbLd`, `articleLd`, `howToLd`, `JsonLd`, `nodeText`, tanggal `TUTORIAL_PUBLISHED` / `TUTORIAL_UPDATED` |

### Perubahan di luar folder tutorial

- `src/lib/i18n.ts`: konstanta `TUTORIAL`. Rute `guide` sudah dihapus.
- `src/app/sitemap.ts`: halaman tutorial ditambahkan, hanya versi Indonesia, dengan `lastModified`.
- `src/components/site-header.tsx`: prop `languageHref`. Halaman tanpa versi Inggris mengarahkan tombol bahasa ke `/en`.
- **Link ke panduan:**
  - Footer, menu beranda, dan header artikel versi Indonesia sekarang ke `/tutorial`.
  - Di versi Inggris, link ke guide dihapus.
  - Artikel `au-adalah` dan `rekomendasi-aplikasi-bikin-au` sekarang link ke `/tutorial`.
  - Artikel Inggris `what-is-an-au` dan `au-writing-apps`: kalimat yang menyebut guide ditulis ulang.
- `public/llms.txt`: baris Panduan diganti Tutorial.
- `scripts/check-languages.mjs`: pengecekan halaman tutorial, SEO, dan redirect panduan (lihat Cara mengecek).

## Halaman lama (`/panduan`, `/en/guide`)

Sudah dihapus pada 21 Desember 2026, termasuk halamannya, 24 klipnya, komponen `GuidePage`, dan skrip perekamnya (`scripts/tutorial/record.mjs`).

- **Redirect tetap ada.** `public/_redirects` mengarahkan keduanya permanen (301) ke `/tutorial`. **Jangan dihapus**, karena link lama di luar sana masih mengarah ke situ.
- **Worker sekarang untuk klip beranda.** Worker yang dulu melayani potongan video (range request) untuk klip panduan sekarang dipakai untuk klip beranda `public/sorotan/*.mp4`. Safari butuh ini untuk memutar video.
- **Yang tidak ikut dihapus:**
  - `TutorialClip` dan `scripts/tutorial/recorder.mjs`, karena masih dipakai klip beranda (`npm run highlights`).
  - `Kbd`, yang dipindah ke `src/components/kbd.tsx`.

## URL dan anchor

### Slug halaman

- **Seri dasar:** `kenalan-tampilan-au-studio`, `cara-bikin-workspace`, `cara-bikin-karakter`, `bab-scene-dan-pemilik-hp`, `cara-bikin-chat-pertama`, `narasi-dan-urutan-blok`, `putar-dan-cek-cerita`, `cara-unduh-dan-posting`, `satu-bab-utuh-dari-nol`.
- **Seri aplikasi:**
  - Yang sudah ada: `fake-chat-whatsapp`, `fake-chat-imessage`, `fake-chat-line`, `fake-chat-kakaotalk`, `fake-instagram`, `fake-tweet-x`.
  - Yang belum ada juga sudah diberi slug dengan pola yang sama (`fake-chat-telegram`, `fake-gojek-grab`, dan seterusnya).
- Halaman belum pernah live, jadi slug lama tidak butuh redirect.
- **Setelah live, jangan ganti slug tanpa redirect.**

### Anchor

- **Judul langkah:** dari teks judulnya. Contoh: `#foto-dan-nama-tampilan`.
- **Versi HP:** diawali `hp-`. Contoh: `#hp-foto-dan-nama`.
- **Halaman aplikasi:** id bagian = jenis bloknya (`#whatsapp-status`, `#direct-message`), plus `#pengaturan-karakter`.
  - Ini sengaja, supaya nanti tombol bantuan di editor app bisa link ke `/tutorial/aplikasi/<slug>#<jenis-blok>`. Pemetaan jenis blok → aplikasi ada di field `blocks`.
- Judul yang berulang di satu halaman otomatis diberi nama bagiannya di depan (`anchorFor`).

## SEO (aturan untuk tiap halaman artikel)

- **Kata kunci:** diambil dari autocomplete Google Indonesia (Desember 2026):
  - "cara bikin au chat"
  - "cara membuat au chat"
  - "cara bikin fake chat untuk au"
  - "aplikasi untuk membuat au chat"
  - "cara bikin au di tiktok" / "di twitter"
  - "cara bikin au chat wa"
  - "cara bikin fake chat wa" / "ig"
- **h1 = `heading`:** kalimat pencarian ("Cara bikin …"). Sidebar memakai `title` yang pendek.
- **`description`:** 100–160 karakter, mengandung kata kunci. Tes gagal kalau di luar rentang ini.
- **`intro`:** kalimat pertama langsung menjawab yang dicari.
- **Metadata:** semuanya lewat `tutorialMetadata()`: title, description, keywords, canonical, robots + googleBot, Open Graph (type article, `id_ID`, tanggal), kartu X.
- **Structured data:** lewat `<JsonLd graph={[…]} />`.
  - Halaman materi: `BreadcrumbList`, `TechArticle`, `HowTo` per perangkat.
  - Hub dan seri dasar: `CollectionPage` / `Course` + `ItemList`.
- **Tanggal update:** kalau teks materi berubah, naikkan `TUTORIAL_UPDATED` di `src/lib/tutorial-seo.tsx`. Tanggal ini muncul di halaman, OG, JSON-LD, dan sitemap.

## Aturan menulis

Ikuti aturan yang sama dengan konten lain AU Studio:
- **Label tombol** ditulis tebal (`<b>`) dan harus sama persis dengan di app. Ambil dari naskah video atau cek langsung di app.
- **Istilah:** pakai kata "simulasi", jangan "tiruan". "Fake chat" boleh, karena itu kata kunci SEO.
- **Penyimpanan:** jangan bilang tersimpan otomatis. Menyimpan itu manual (Simpan di laptop, Selesai di HP).
- **Payment gateway:** jangan sebut nama penyedianya.
- **Nomor telepon contoh:** pakai awalan fiktif 0841.
- **Harga dan batas paket:** jangan sebut harga, batas paket, atau masa prelaunch di teks tutorial.
- **Gaya bahasa:** sama dengan landing: "kamu", baku tapi santai ("sudah", "tidak"). Bukan gaya naskah video yang lebih santai ("udah", "nggak").

### Sumber isi

**Seri dasar:** dari naskah video `youtube/production/epNN/{laptop,hp}/naskah.md`. Pemetaannya:

| Materi | Laptop | HP |
|---|---|---|
| 1 Kenalan tampilan | Ep 1 | Ep 1 + awal Ep 2 (masuk) |
| 2 Workspace | Ep 2 | Ep 2 |
| 3–6 | Ep 3–6 | Ep 3–6 |
| 7 Cek cerita | Ep 7 (putar) | Ep 7 (Tulis vs Lihat) |
| 8 Unduh | Ep 8 | Belum ada episode. Ditulis dari kode `mobile-pwa/src/features/view/` |
| 9 Satu bab | Ep 9 | Tidak ada versi HP |

**Seri aplikasi:**
- Dari `youtube/production/aplikasi/<app>/naskah.md` dan `docs.json`.
- X dan Instagram punya format beda: `x/naskah.md` dan `instagram/narasi.txt`.
- Rencana dan status 29 video ada di `youtube/seri-aplikasi.md`.
- Video Instagram dan X masih status review. Kalau videonya direvisi, cek ulang teksnya.

## Screenshot

Semua screenshot seri dasar diambil oleh `scripts/tutorial/screenshots.cjs`, langsung dari app yang jalan di lokal. **Jangan ambil frame dari video jadi**: di video ada zoom kamera, caption, dan kursor.

### Cara kerjanya

- Memakai ulang setup rekaman YouTube di `youtube/production/`:
  - `setup.cjs`: studio 1600×900, menu kiri diciutkan.
  - `setup-hp.cjs`: Lite di HP 393×852.
  - `seed.cjs`: cerita "Unit Sebelah" sesuai episode (`SCENES`, `CHATS`, `NARRATION`).
  - `dummy-login.cjs`: akun dummy Nadia Putri. **Akun asli tidak pernah tampil.**
- Tiap shot di-crop ke bagian yang dibahas langkahnya.
- Disimpan sebagai `public/tutorial/dasar/<materi>/<laptop|hp>-<n>.webp`, resolusi 2× ukuran css.
- Ukuran css tiap gambar dicatat di `src/content/tutorial/shots.json`. `StepList` memakainya supaya crop kecil (menu, isian) tampil seukuran aslinya, bukan dilebarkan. Screenshot layar penuh menyesuaikan lebar kolom, dan HP maksimal 300px.
- Langkah di `dasar.tsx` menunjuk gambar lewat `shot: "dasar/<materi>/<laptop|hp>-<n>"` dan wajib punya `alt` (deskripsi bahasa Indonesia).

### Aturan isi screenshot

- **Jangan tampilkan paket, harga, batas, atau prelaunch.**
  - Saat masuk, header app menampilkan badge "Prelaunch · semua gratis". Karena itu shot layar penuh dari akun dimulai di bawah header (`BELOW_HEADER`, `EDITOR`).
  - Halaman Workspace menampilkan batas workspace, jadi yang di-crop cuma kartunya.
- **Menu kiri diciutkan**, kecuali di materi 1 yang memang mengajarkan menu kiri.
- **Di HP**, mengetuk blok membuka **Pratinjau** dulu. Tombol **Edit** baru membuka editornya.
- **Di studio**, blok pertama sudah terbuka saat scene dibuka. Pakai helper `block(p, n, open)`, jangan klik kepala blok begitu saja.

### Menjalankan ulang

Perlu dijalankan ulang kalau tampilan app berubah:

```bash
# Butuh: studio (app/) dan Lite (mobile-pwa/) jalan di lokal
cd landing
node scripts/tutorial/screenshots.cjs                        # semua
node scripts/tutorial/screenshots.cjs karakter unduh         # materi tertentu
DEVICE=hp node scripts/tutorial/screenshots.cjs narasi       # hanya HP (atau DEVICE=laptop)
DUMP=/tmp/dump node scripts/tutorial/screenshots.cjs narasi  # simpan juga layar penuh, untuk mencari area crop
```

- **Port:** landing dev server biasanya memakai port 3000, jadi studio (Vite) pindah ke 3001. Default skrip: `STUDIO=http://localhost:3001` dan `LITE=http://localhost:3200`. Ganti lewat env kalau port-nya beda.
- **Setelah menjalankan:** periksa gambarnya satu per satu. "Berhasil diambil" belum tentu isinya benar. Contoh yang pernah terjadi: blok tertutup karena kena klik, dan HP masih kosong karena shot diambil sebelum pesan muncul.
- **Pengecekan otomatis:** `test:languages` memastikan setiap `<img src="/tutorial/…">` filenya ada.

## Yang belum dikerjakan (urutan disarankan)

### 1. Setelah live

- Kirim sitemap ke Google Search Console.
- Deploy berikutnya: `npm run deploy` di `landing/` (build + `wrangler deploy` ke hubbit.city), hanya kalau pemilik produk minta.

### 2. Video baru

Video YouTube sudah terpasang (diambil dari youtube.com/@hubbitcity/playlists, terakhir dicek 23 Desember 2026). Untuk video yang diupload nanti:
1. Tambahkan datanya ke `src/content/tutorial/videos.ts`: judul, waktu upload, dan durasi dalam detik. Data ini dipakai untuk `VideoObject` yang dibaca Google.
2. Isi `youtube: "<id>"` di materi (`laptop` atau `hp`) atau di aplikasi yang bersangkutan.

Kalau id-nya belum ada di `videos.ts`, build gagal. Ini disengaja, supaya data video tidak pernah kosong.

Catatan: judul Laptop Ep 8 ("Download & PostingΩ") dan Zoom ("Chat & PesertaΩ") di YouTube berakhir dengan karakter nyasar "Ω". Di `videos.ts` karakter itu sudah dibuang, tapi judul di YouTube-nya perlu dibetulkan oleh pemilik channel.

### 3. Pemeliharaan seri aplikasi

WhatsApp jadi contoh polanya (`fake-chat-whatsapp` di `aplikasi.tsx`). Untuk tiap aplikasi berikutnya:
1. **Kata kunci:** cek autocomplete Google Indonesia, misalnya "fake chat <app>" atau "cara bikin fake chat <app>". Kata "gratis" jangan dipakai.
2. **Daftar fitur dari kode,** bukan dari ingatan:
   - `app/src/features/content-blocks/editors/` (chat-editor, chat-fields, social-editors, conversation-picker)
   - `app/src/types/story.ts` (skema data)
   - Simulatornya di `app/src/features/simulator/apps/<app>/`
3. **Isi materi:** `heading`, `description` (100–160 karakter), `keywords`, `intro`, `sections` (satu langkah satu `shot` + `alt`), dan `faq`.
4. **Screenshot:** enam aplikasi awal memakai fungsi di `appLessons` pada `scripts/tutorial/screenshots.cjs`. Kategori tambahan memakai `scripts/tutorial/app-examples.json` dan workspace contoh. Jalankan `DEVICE=laptop node scripts/tutorial/screenshots.cjs remaining` untuk mengambil ulang semuanya atau gunakan slug kategori untuk satu halaman.
   - Adegannya diisi langsung lewat resep seed (lihat `WHATSAPP`): satu blok per kelompok fitur, supaya HP preview menampilkan hasil blok itu.
   - Simpan dengan `shot(p, "<app>/laptop-<n>", clip, "aplikasi")`.
   - Periksa gambarnya satu per satu.
5. **Tes:** `scripts/check-languages.mjs` memverifikasi semua halaman aplikasi, metadata, structured data, FAQ, tautan dan screenshot kategori tambahan.

Catatan teknis:
- Panel karakter punya scroll sendiri. Pakai helper `below()` (scroll dengan roda mouse), karena `scrollIntoView` tidak menggerakkannya.
- Nama kontak dan latar chat milik **pemilik HP**. Foto per aplikasi dan bio milik **tokoh lawan chat**.

### 4. Tombol bantuan di editor app

Di app, tambahkan link per jenis blok ke `/tutorial/aplikasi/<slug>#<jenis-blok>`. Ini ada di tiket P0, bagian "block-type → tutorial map".

### 5. Versi Inggris

`/en/tutorial` nanti. Sekarang tombol bahasa di halaman tutorial mengarah ke `/en`.

## Cara mengecek

```bash
cd landing
npx tsc --noEmit -p . && npx eslint src
npm run build             # cek jumlah aplikasi + next build (static export ke out/)
npm run test:languages    # cek HTML hasil export
npm test
```

`test:languages` memeriksa:
- **Halaman dua bahasa:** link, hreflang, dan canonical.
- **`/panduan` dan `/en/guide`:** redirect 301 ke `/tutorial` ada di `_redirects`, dan halamannya tidak ikut di-build lagi.
- **Semua halaman tutorial:** bahasa Indonesia, canonical, link internal mengarah ke halaman yang ada, anchor ada, gambar ada, `og:title` ada, tidak noindex, h1 tepat satu.
- **Hub dan seri dasar saja:** panjang description 100–160 dan JSON-LD valid. Materi wajib punya `TechArticle` dan `HowTo`.

Untuk melihat di browser:
- Dev server landing: `npm run dev` di `landing/`.
- Buka `/tutorial`, satu materi (coba tab HP dan link `#hp-…`), dan sidebar (buka-tutup "Seri dasar" dan "Seri aplikasi").
- Cek juga di lebar HP (375px). Sidebar pindah ke tombol "Daftar isi".

## Catatan teknis

- **Next.js 16 dengan `output: "export"`:** route dinamis wajib `generateStaticParams` + `dynamicParams = false`, dan `params` itu Promise (`await params`). Baca `node_modules/next/dist/docs/` sebelum memakai API Next yang belum dipakai di sini.
- **Metadata Open Graph:** `openGraph` di halaman menggantikan milik layout (tidak digabung), jadi semua field OG diisi lagi lewat `tutorialMetadata`.
- **Sidebar dirender dua kali** (desktop dan "Daftar isi" HP). Id cabang diberi prefix lewat `useId` supaya tidak dobel.
- **Pilihan tersimpan:** tab Laptop/HP dan status tree dipulihkan setelah hydration. HTML statis selalu mulai dari Laptop dan tree default.
- **Kedua versi perangkat ada di HTML:** versi HP disembunyikan dengan atribut `hidden`, supaya mesin pencari membaca dua-duanya.

## Versi Inggris (/en/tutorial)

Sejak 22 Des 2026 semua halaman tutorial juga ada di `/en/tutorial/...` dengan header, footer, dan tombol bahasa versi Inggris. Isinya masih bahasa Indonesia (ada catatan kecil di atas, dan `<main lang="id">`). Tombol bahasa sekarang pindah ke halaman yang sama, tidak dilempar ke beranda. Canonical halaman `/en` menunjuk ke halaman Indonesia, dan sitemap hanya berisi versi Indonesia. Isi halaman ada di `src/components/tutorial/pages/*` (prop `lang`); `page.tsx` di `(id)` dan `en` cuma pembungkus. Link antar-tutorial pakai `tutorialHref(path, lang)`, atau href relatif di dalam konten (misalnya `href="fake-chat-whatsapp"`). Untuk menambah teks bahasa Inggris nanti, isi teks per `lang` di komponen itu dan konten di `src/content/tutorial`, lalu ganti canonical di `englishCopy` (`src/lib/tutorial-seo.tsx`) ke URL `/en` dan masukkan ke sitemap.

## Spotlight gambar dan mobile (22 Des 2026)

Screenshot tutorial bisa diklik untuk dibuka di spotlight (`src/components/tutorial/shot-spotlight.tsx`, `<dialog>` modal). Klik gambar di dalam spotlight untuk zoom ke resolusi penuh di titik yang diklik, lalu klik lagi untuk kembali. Tutup dengan Esc, tombol ×, atau klik latar. Gambar besarnya baru dirender saat spotlight dibuka. Judul, subjudul, nomor langkah, dan teks di semua halaman tutorial punya ukuran khusus mobile (`text-[1.75rem]`/`text-[2rem]` lalu naik di `sm:` dan `lg:`). Di HP, ikon aplikasi pindah ke atas judul.

Artikel `/au-adalah`, `/rekomendasi-aplikasi-bikin-au`, dan versi Inggrisnya dihapus (nanti dipindah ke blog). Alamat lamanya di-302 ke beranda (`public/_redirects`); arahkan ke postingan blog kalau sudah ada.

## Inggris jadi bahasa default (2 Jan 2027)

Beranda Inggris sekarang di `/`, beranda Indonesia di `/id`, dan `/en` dialihkan (301) ke `/`. Alamat halaman tutorial tidak berubah: `/tutorial/...` tetap Indonesia, `/en/tutorial/...` tetap Inggris. Halaman Inggris ada di `src/app/(en)/`. Catatan di atas yang menyebut beranda `/en` sudah tidak berlaku.
