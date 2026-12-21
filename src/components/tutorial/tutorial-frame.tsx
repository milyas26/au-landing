import Link from "next/link";
import { HOME, TUTORIAL, studioUrl, type Lang } from "@/lib/i18n";
import { tutorialHref } from "@/content/tutorial";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TutorialSidebar } from "./sidebar";

/*
 * Frame of every /tutorial page, laid out like documentation: the table of contents on the left
 * (folded into "Daftar isi" on phones), the page in the middle. The text is Indonesian only for now;
 * the English site has the same pages under /en/tutorial, with English header and footer, so the
 * language switch keeps the reader on the same page instead of sending them home.
 */
export function TutorialFrame({
  crumbs,
  path,
  lang = "id",
  children,
}: {
  crumbs: [href: string, label: string][];
  /** The page's Indonesian path, e.g. /tutorial/dasar. */
  path: string;
  lang?: Lang;
  children: React.ReactNode;
}) {
  const en = lang === "en";
  return (
    <>
      <SiteHeader
        page="home"
        lang={lang}
        home="page"
        languageHref={tutorialHref(path, en ? "id" : "en")}
        links={en ? [[HOME.en, "Home"], [tutorialHref(TUTORIAL, "en"), "Tutorial"]] : [[HOME.id, "Beranda"], [TUTORIAL, "Tutorial"]]}
      />
      <div className="mx-auto max-w-7xl px-5 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden border-r border-border py-8 pr-4 lg:sticky lg:top-12 lg:block lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
          <TutorialSidebar />
        </aside>

        <main id="isi" lang="id" className="min-w-0 pt-6 pb-20 lg:pt-8">
          {en && (
            <p lang="en" className="mb-6 rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-medium text-muted-foreground">
              This tutorial is in Indonesian for now. An English version is on the way.
            </p>
          )}
          <details className="mb-6 rounded-2xl border border-border bg-surface lg:hidden">
            <summary className="flex min-h-12 cursor-pointer items-center px-4 font-bold">Daftar isi</summary>
            <div className="border-t border-border p-2">
              <TutorialSidebar />
            </div>
          </details>

          {crumbs.length > 0 && (
            <nav aria-label="Lokasi halaman" className="mb-4 text-sm font-medium text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-x-2">
                {crumbs.map(([href, label]) => (
                  <li key={href} className="flex items-center gap-x-2 after:text-foreground/30 after:content-['/'] last:after:content-none">
                    <Link href={tutorialHref(href, lang)} className="flex min-h-11 items-center hover:text-brand">
                      {label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          {children}

          <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-brand-soft px-7 py-8 sm:px-10">
            <p className="max-w-xl font-serif text-2xl leading-snug text-balance italic sm:text-3xl">Sekarang giliran ceritamu.</p>
            <a
              href={studioUrl(lang)}
              className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Buka studio
            </a>
          </div>
        </main>
      </div>
      <SiteFooter lang={lang} />
    </>
  );
}
