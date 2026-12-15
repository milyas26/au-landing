import { SiteFooter, START_URL } from "./site-footer";
import { SiteHeader } from "./site-header";

/*
 * Frame for answer pages (guides, comparisons, glossary): one reading column, the answer
 * in the first paragraph, so search engines and AI assistants can quote it as it stands.
 */
export function ArticlePage({
  title,
  updated,
  answer,
  jsonLd,
  children,
}: {
  title: string;
  /** Shown as "Terakhir diperbarui". */
  updated: string;
  /** The short, direct answer to the page's question. */
  answer: React.ReactNode;
  jsonLd: object;
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <SiteHeader home="page" links={[["/", "Beranda"], ["/panduan", "Panduan"]]} />

      <main id="isi" className="mx-auto max-w-3xl px-5 pt-12 pb-20">
        <article>
          <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm font-medium text-muted-foreground">Terakhir diperbarui {updated}</p>
          <div className="mt-6 rounded-2xl border border-border bg-surface p-5 text-lg leading-relaxed text-pretty">{answer}</div>
          <div className="legal mt-10">{children}</div>
        </article>

        <aside className="mt-14 flex flex-col items-start gap-4 rounded-[28px] bg-brand-soft p-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-semibold text-balance">Coba langsung tanpa daftar: tulis satu scene sendiri, atau jelajahi workspace demo.</p>
          <a href={START_URL} className="flex min-h-12 shrink-0 items-center rounded-2xl bg-coral px-5 font-bold text-white transition-transform hover:-translate-y-0.5">
            Buka AU Studio
          </a>
        </aside>
      </main>

      <SiteFooter />
    </>
  );
}
