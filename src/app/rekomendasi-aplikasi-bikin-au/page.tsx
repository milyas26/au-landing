import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePage } from "@/components/article-page";
import { APP_URL } from "@/components/site-footer";
import { OG_IMAGE } from "@/lib/og";

/*
 * Targets "rekomendasi aplikasi buat bikin au", "aplikasi fake chat untuk au", "aplikasi bikin au chat"
 * (Google id-ID autocomplete, Dec 2026). Facts about other tools come only from their store listings
 * and the articles linked below; anything else would be a guess, so it is left out.
 */

const TITLE = "Rekomendasi aplikasi buat bikin AU chat (2026)";
const DESCRIPTION =
  "Perbandingan aplikasi dan web untuk bikin AU chat dan fake chat: AU Studio, FauxChat, Faker 2, MeMi Message, TryMyPost, dan fakedetail. Mana yang cocok untuk AU di X atau TikTok.";
const UPDATED = "14 Desember 2026";

export const metadata: Metadata = {
  title: `${TITLE} · AU Studio`,
  description: DESCRIPTION,
  alternates: { canonical: "/rekomendasi-aplikasi-bikin-au" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/rekomendasi-aplikasi-bikin-au", images: [OG_IMAGE] },
};

const tools: { name: string; href: string; platform: string; fit: string; note: string }[] = [
  {
    name: "AU Studio",
    href: APP_URL,
    platform: "Web (laptop)",
    fit: "AU panjang dengan banyak tokoh dan banyak aplikasi",
    note: "Bahasa Indonesia. Gratis selamanya untuk WhatsApp dan aplikasi dasar iPhone; aplikasi lain berbayar sekali.",
  },
  {
    name: "FauxChat",
    href: "https://apps.apple.com/app/id6739962058",
    platform: "iPhone",
    fit: "Chatfic dan texting AU di iPhone",
    note: "Gratis dengan pembelian dalam aplikasi. Berbahasa Inggris.",
  },
  {
    name: "Faker 2",
    href: "https://apps.apple.com/app/id1435496848",
    platform: "iPhone",
    fit: "Gambar chat dari beberapa aplikasi pesan",
    note: "Gratis dengan pembelian dalam aplikasi. Dibuat untuk hiburan.",
  },
  {
    name: "MeMi Message",
    href: "https://apps.apple.com/app/id1530440904",
    platform: "iPhone",
    fit: "Cerita chat fanfiksi",
    note: "Berbahasa Inggris.",
  },
  {
    name: "TryMyPost",
    href: "https://www.trymypost.com/id/chat",
    platform: "Web",
    fit: "Satu layar chat atau postingan, cepat, tanpa daftar",
    note: "Ada versi bahasa Indonesia. Hasil unduhan diberi tanda air kecil.",
  },
  {
    name: "fakedetail",
    href: "https://fakedetail.com",
    platform: "Web",
    fit: "Satu layar chat WhatsApp",
    note: "Tampilan iPhone atau Android, unduh sebagai gambar.",
  },
];

const faqs = [
  {
    q: "Aplikasi apa yang paling cocok buat bikin AU chat?",
    a: "Untuk AU panjang berbahasa Indonesia dengan banyak tokoh dan aplikasi, AU Studio. Untuk satu layar chat cepat, generator web seperti TryMyPost atau fakedetail. Untuk menulis langsung di iPhone, FauxChat.",
  },
  {
    q: "Ada aplikasi fake chat untuk AU yang gratis?",
    a: "Ada. AU Studio gratis selamanya untuk WhatsApp, Telepon, Catatan, dan aplikasi dasar iPhone lainnya. TryMyPost dan fakedetail gratis tanpa daftar. FauxChat dan Faker 2 gratis dengan pembelian dalam aplikasi.",
  },
  {
    q: "Bisa bikin AU chat di Android?",
    a: "Bisa lewat web. AU Studio dan generator web berjalan di browser, termasuk di Android, walau AU Studio paling nyaman dipakai di laptop. FauxChat, Faker 2, dan MeMi Message hanya ada untuk iPhone.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "id-ID",
      dateModified: "2026-12-14",
      author: { "@type": "Organization", name: "Hubbit", url: "https://hubbit.city" },
      publisher: { "@type": "Organization", name: "Hubbit", url: "https://hubbit.city" },
      mainEntityOfPage: "https://hubbit.city/rekomendasi-aplikasi-bikin-au",
    },
    {
      "@type": "ItemList",
      name: "Aplikasi dan web untuk bikin AU chat",
      itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.href })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ComparisonPage() {
  return (
    <ArticlePage
      title={TITLE}
      updated={UPDATED}
      jsonLd={jsonLd}
      answer={
        <p>
          <b>Jawaban singkat:</b> untuk AU chat berbahasa Indonesia dengan banyak tokoh dan aplikasi, pakai <b>AU Studio</b> (web, gratis untuk
          WhatsApp dan aplikasi dasar iPhone). Untuk satu layar chat cepat, generator web seperti <b>TryMyPost</b> atau <b>fakedetail</b> sudah
          cukup. Kalau menulis di iPhone dan nyaman dengan bahasa Inggris, coba <b>FauxChat</b>.
        </p>
      }
    >
      <p>
        Halaman ini ditulis oleh tim AU Studio, jadi kami jelas punya kepentingan. Karena itu kami hanya menulis fakta yang bisa kamu cek
        sendiri di halaman resmi tiap alat, termasuk kekurangan AU Studio. Harga dan fitur alat lain bisa berubah; cek halaman resminya sebelum
        memilih.
      </p>

      <h2>Perbandingan singkat</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[560px] text-left text-[15px]">
          <thead className="bg-surface">
            <tr>
              <th className="p-3 font-bold">Alat</th>
              <th className="p-3 font-bold">Platform</th>
              <th className="p-3 font-bold">Cocok untuk</th>
              <th className="p-3 font-bold">Catatan</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.name} className="border-t border-border align-top">
                <td className="p-3 font-semibold">
                  <a href={t.href} rel={t.href === APP_URL ? undefined : "nofollow noopener"}>
                    {t.name}
                  </a>
                </td>
                <td className="p-3">{t.platform}</td>
                <td className="p-3">{t.fit}</td>
                <td className="p-3">{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Cara memilih</h2>
      <p>AU chat jarang cuma satu layar. Sebelum memilih, cek lima hal ini:</p>
      <ol>
        <li>
          <b>Berapa aplikasi yang muncul di ceritamu?</b> Kalau plotnya pindah dari WhatsApp ke Instagram ke aplikasi ojek, alat yang hanya
          meniru satu aplikasi akan membuatmu berpindah-pindah generator.
        </li>
        <li>
          <b>Apakah tokohnya muncul berkali-kali?</b> Nama, foto, dan username yang harus diisi ulang di setiap layar gampang jadi tidak
          konsisten.
        </li>
        <li>
          <b>Seberapa panjang ceritanya?</b> Thread AU di X bisa berisi puluhan sampai ratusan gambar. Urutan file dan bab mulai penting.
        </li>
        <li>
          <b>Di mana kamu menulis?</b> Aplikasi iPhone enak untuk sekali jadi; laptop lebih enak untuk menulis panjang.
        </li>
        <li>
          <b>Bahasa dan harga.</b> Tampilan berbahasa Indonesia dan cara bayar lokal (QRIS, e-wallet) memudahkan kalau kamu butuh fitur
          berbayar.
        </li>
      </ol>

      <h2>AU Studio</h2>
      <p>
        Studio menulis AU di browser: editor cerita di kiri, simulator iPhone di kanan. Kamu membuat tokoh sekali (nama, foto, nomor, akun di
        tiap platform), lalu menyusun bab, adegan, dan blok seperti chat, unggahan, komentar, telepon, notifikasi, layar kunci, dan narasi.
      </p>
      <ul>
        <li>Lebih dari 30 aplikasi tiruan: WhatsApp, iMessage, LINE, Telegram, Instagram, X, TikTok, Facebook, Gojek/Grab, Tinder/Bumble, dan lainnya.</li>
        <li>Mode Preview memutar cerita blok demi blok; unduh PNG dalam ukuran untuk X, Instagram, TikTok, dan YouTube, dengan nama file sesuai urutan cerita.</li>
        <li>Gratis selamanya untuk WhatsApp, Telepon, Catatan, dan aplikasi dasar iPhone lainnya, maksimal 2 workspace. Aplikasi lain lewat paket sekali bayar tanpa perpanjangan otomatis.</li>
        <li>
          <b>Kekurangan:</b> paling nyaman di laptop, kurang enak di layar HP. Belum ada ekspor video langsung; untuk TikTok, rekam layar mode
          Preview.
        </li>
      </ul>
      <p>
        Lihat <Link href="/panduan">panduan langkah demi langkah</Link> atau <a href={APP_URL}>buka workspace demonya</a>.
      </p>

      <h2>FauxChat</h2>
      <p>
        Aplikasi iPhone yang ditujukan untuk chatfic dan texting AU. Kamu mengatur peserta, username, dan pesan, lalu mengekspor percakapan
        sebagai gambar. Gratis dengan pembelian dalam aplikasi, dan berbahasa Inggris.
      </p>

      <h2>Faker 2</h2>
      <p>
        Aplikasi iPhone untuk membuat gambar percakapan yang meniru beberapa aplikasi pesan, seperti WhatsApp, Telegram, dan Snapchat.
        Pengembangnya menyebut aplikasi ini untuk hiburan, dan tidak mengirim pesan sungguhan.
      </p>

      <h2>MeMi Message</h2>
      <p>Aplikasi iPhone untuk membuat cerita chat bergaya fanfiksi.</p>

      <h2>TryMyPost dan fakedetail</h2>
      <p>
        Generator web untuk satu layar: chat, DM, atau postingan. Cocok untuk kebutuhan cepat tanpa daftar akun. TryMyPost punya versi bahasa
        Indonesia dan memberi tanda air kecil di hasil unduhan; fakedetail membuat chat WhatsApp dengan tampilan iPhone atau Android.
      </p>

      <h2>Pakai untuk fiksi</h2>
      <p>
        Semua alat ini membuat tiruan tampilan aplikasi. Pakai untuk cerita, dan tandai karyamu sebagai fiksi saat membagikannya. Jangan pakai
        untuk membuat bukti palsu atau menipu orang.
      </p>

      <h2>Pertanyaan yang sering muncul</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </ArticlePage>
  );
}
