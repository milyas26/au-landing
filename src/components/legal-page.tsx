import Link from "next/link";
import { Logo } from "./logo";
import { legalPages, SiteFooter } from "./site-footer";

/*
 * Frame for the legal pages: plain reading layout, one column, no decoration,
 * because these pages are read for their content and checked by payment partners.
 */
export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  /** Shown as "Terakhir diperbarui". */
  updated: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3">
        <nav
          className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 rounded-2xl border border-border bg-surface/95 pr-2 pl-5 shadow-card"
          aria-label="Utama"
        >
          <Link href="/" aria-label="AU Studio by Hubbit, ke beranda">
            <Logo />
          </Link>
          <Link href="/" className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-muted-foreground hover:bg-brand-soft hover:text-brand">
            Ke beranda
          </Link>
        </nav>
      </header>

      <main id="isi" className="mx-auto max-w-3xl px-5 pt-12 pb-20">
        <nav aria-label="Dokumen hukum" className="flex flex-wrap gap-2">
          {legalPages.map((p) => (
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
        <p className="mt-3 text-sm font-medium text-muted-foreground">Terakhir diperbarui {updated}</p>
        <div className="mt-6 text-lg leading-relaxed text-pretty">{intro}</div>
        <div className="legal mt-10">{children}</div>
      </main>

      <SiteFooter />
    </>
  );
}

/* Facts the owner still has to supply. Visible on purpose, so a draft can't ship looking final. */
export function Todo({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-coral-soft px-1 font-semibold text-[oklch(0.48_0.17_28)]">[{children}]</mark>;
}
