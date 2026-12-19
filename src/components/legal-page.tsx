import { HOME, type Lang, type Page } from "@/lib/i18n";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { legalPages, SiteFooter } from "./site-footer";

/*
 * Frame for the legal pages: plain reading layout, one column, no decoration,
 * because these pages are read for their content and checked by payment partners.
 */
export function LegalPage({
  page,
  lang = "id",
  title,
  updated,
  intro,
  children,
}: {
  page: Page;
  lang?: Lang;
  title: string;
  /** Shown as "Terakhir diperbarui". */
  updated: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  const en = lang === "en";
  return (
    <>
      <SiteHeader page={page} lang={lang} home="page" links={[[HOME[lang], en ? "Home" : "Beranda"]]} />

      <main id="isi" className="mx-auto max-w-3xl px-5 pt-12 pb-20">
        <nav aria-label={en ? "Legal documents" : "Dokumen hukum"} className="flex flex-wrap gap-2">
          {legalPages(lang).map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="flex min-h-11 items-center rounded-xl border border-border bg-surface px-3 text-sm font-semibold hover:border-brand hover:text-brand"
            >
              {p.label}
            </Link>
          ))}
        </nav>
        <h1 className="mt-10 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">{en ? "Last updated" : "Terakhir diperbarui"} {updated}</p>
        <div className="mt-6 text-lg leading-relaxed text-pretty">{intro}</div>
        <div className="legal mt-10">{children}</div>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}

