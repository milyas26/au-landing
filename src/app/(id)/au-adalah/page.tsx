import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePage } from "@/components/article-page";
import { OG_IMAGE } from "@/lib/og";

/*
 * Targets "au adalah", "au adalah cerita", "au twitter adalah", "au angst adalah" (Google id-ID autocomplete, Dec 2026).
 * History claims are limited to the sources listed at the bottom.
 */

const TITLE = "AU adalah apa? Arti alternate universe dan istilah-istilahnya";
const DESCRIPTION =
  "AU adalah singkatan alternate universe: cerita fiksi yang menaruh tokoh di dunia atau situasi lain. Arti AU di X (Twitter), AU chat, angst, fluff, POV, dan istilah lain.";
const UPDATED = "14 Desember 2026";

export const metadata: Metadata = {
  title: `${TITLE} · AU Studio`,
  description: DESCRIPTION,
  alternates: pageAlternates("glossary", "id"),
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/au-adalah", images: [OG_IMAGE] },
};

const terms: { term: string; meaning: string }[] = [
  { term: "AU (alternate universe)", meaning: "Cerita fiksi yang memindahkan tokoh ke dunia, profesi, atau situasi yang berbeda dari aslinya. Misalnya idola yang ditulis sebagai tetangga apartemen atau rekan kantor." },
  { term: "AU X / AU Twitter", meaning: "AU yang diunggah sebagai thread di X (dulu Twitter). Ceritanya bergulir lewat narasi singkat dan gambar, biasanya tangkapan layar chat atau media sosial buatan penulis." },
  { term: "AU chat / socmed AU", meaning: "AU yang sebagian besar diceritakan lewat tampilan aplikasi: chat WhatsApp, DM Instagram, tweet, komentar, notifikasi. Dalam bahasa Inggris sering disebut chatfic atau social media AU." },
  { term: "Narasi", meaning: "Teks prosa di antara gambar-gambar chat, untuk menjelaskan suasana, waktu, atau isi kepala tokoh." },
  { term: "POV (point of view)", meaning: "Sudut pandang cerita. Di AU chat, POV biasanya menentukan ponsel siapa yang sedang kita lihat." },
  { term: "OC (original character)", meaning: "Tokoh ciptaan penulis sendiri, bukan tokoh atau idola yang sudah ada." },
  { term: "Angst", meaning: "Genre yang menonjolkan kesedihan, konflik batin, atau patah hati." },
  { term: "Fluff", meaning: "Genre yang manis dan ringan, tanpa konflik berat." },
  { term: "Hurt/comfort", meaning: "Satu tokoh terluka atau sedih, lalu tokoh lain menghibur atau merawatnya." },
  { term: "Lompatan waktu (time skip)", meaning: "Penanda bahwa cerita melompat ke waktu lain, misalnya \"tiga hari kemudian\"." },
  { term: "Fake chat", meaning: "Simulasi tampilan percakapan aplikasi yang dibuat penulis untuk cerita. Isinya fiksi, bukan percakapan sungguhan." },
];

const sources: { label: string; href: string }[] = [
  { label: "Fanlore: Socmed AU", href: "https://fanlore.org/wiki/Socmed_AU" },
  { label: "Bandung Bergerak: Habis Wattpad terbitlah Alternate Universe (AU)", href: "https://bandungbergerak.id/article/detail/15800/mahasiswa-bersuara-habis-wattpad-terbitlah-alternate-universe-au" },
  { label: "Kompasiana: Wattpad vs Alternate Universe (Twitter) di Indonesia", href: "https://www.kompasiana.com/gracepintaomas9946/62a02159bb4486617c4fa7b2/wattpad-vs-alternate-universe-twitter-di-indonesia" },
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
      mainEntityOfPage: "https://hubbit.city/au-adalah",
      citation: sources.map((s) => s.href),
    },
    {
      "@type": "DefinedTermSet",
      name: "Istilah AU (alternate universe)",
      hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.meaning })),
    },
  ],
};

export default function AuGlossaryPage() {
  return (
    <ArticlePage
      page="glossary"
      title={TITLE}
      updated={UPDATED}
      jsonLd={jsonLd}
      answer={
        <p>
          <b>AU adalah singkatan dari alternate universe</b>: cerita fiksi yang menaruh tokoh, sering idola atau karakter favorit, di dunia atau
          situasi yang berbeda dari aslinya. Di Indonesia, AU paling sering ditulis di X (Twitter) sebagai thread berisi narasi dan tangkapan
          layar chat yang dibuat sendiri oleh penulisnya.
        </p>
      }
    >
      <h2>Dari Wattpad ke X</h2>
      <p>
        AU sudah lama ada di dunia fanfiksi. Format yang memakai tampilan media sosial, sering disebut socmed AU, makin populer di X setelah
        sebuah AU BTS menyebar luas pada Januari 2018, menurut catatan Fanlore.
      </p>
      <p>
        Di Indonesia, banyak penulis berpindah dari Wattpad ke X. Satu AU bisa berupa thread berisi ratusan twit, beberapa twit, atau satu twit
        saja, dan beberapa AU populer kemudian diterbitkan sebagai novel cetak. Bedanya dengan Wattpad, AU di X menyebar lewat suka dan retweet,
        dan setiap twit bisa dibaca sendiri-sendiri.
      </p>

      <h2>Istilah yang sering dipakai</h2>
      <dl className="mt-4 flex flex-col gap-4">
        {terms.map((t) => (
          <div key={t.term} className="rounded-2xl bg-surface p-4">
            <dt className="font-bold">{t.term}</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">{t.meaning}</dd>
          </div>
        ))}
      </dl>

      <h2>Cara mulai menulis AU chat</h2>
      <ol>
        <li>Tentukan tokoh dan dunianya: siapa mereka di semesta ini, dan aplikasi apa yang mereka pakai.</li>
        <li>Pecah cerita jadi bab dan adegan, lalu putuskan ponsel siapa yang dilihat pembaca di tiap adegan.</li>
        <li>Tulis isinya sebagai chat, unggahan, atau notifikasi, dan selipkan narasi di antaranya.</li>
        <li>Unduh gambarnya berurutan, lalu unggah sebagai thread.</li>
      </ol>
      <p>
        AU Studio dibuat untuk alur ini. Lihat <Link href="/tutorial">tutorial langkah demi langkah</Link>, atau bandingkan dulu dengan alat lain
        di <Link href="/rekomendasi-aplikasi-bikin-au">rekomendasi aplikasi buat bikin AU</Link>.
      </p>

      <h2>Sumber</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </ArticlePage>
  );
}
