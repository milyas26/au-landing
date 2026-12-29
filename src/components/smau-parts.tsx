import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { studioUrl } from "@/lib/i18n";

/* Shared by /en/smau-maker and /en/how-to-make-a-smau. Pictures come from scripts/smau-screens.mjs. */

export function SmauFrame({ path, idHref, children }: { path: string; idHref: string; children: React.ReactNode }) {
  return (
    <>
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader home="page" lang="en" languageHrefs={{ id: idHref, en: path }} links={[["/en", "Home"], ["/en/tutorial", "Tutorial"]]} />
      <main id="isi">{children}</main>
      <SiteFooter lang="en" />
    </>
  );
}

export function StartButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={studioUrl("en", "start")}
      className="inline-flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}

export function QuietLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-13 items-center rounded-2xl border-2 border-border bg-surface px-6 text-lg font-bold hover:border-brand hover:text-brand">
      {children}
    </Link>
  );
}

/** One downloaded screen in a phone bezel (same shape as the home page's phones). */
export function Screen({ name, alt, sizes, eager }: { name: string; alt: string; sizes: string; eager?: boolean }) {
  return (
    <div className="@container">
      <div className="overflow-hidden rounded-[14cqw] border-[length:3.2cqw] border-[oklch(0.23_0.035_275)] bg-surface shadow-float">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, both sizes are pre-made */}
        <img
          src={`/smau/${name}.webp`}
          srcSet={`/smau/${name}-400.webp 400w, /smau/${name}.webp 786w`}
          sizes={sizes}
          alt={alt}
          width={786}
          height={1704}
          loading={eager ? undefined : "lazy"}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}

/** Screens in story order: a row on wide screens, swiped sideways on phones. */
export function ScreenRow({ label, screens }: { label: string; screens: { name: string; alt: string; caption: string }[] }) {
  return (
    <ol
      aria-label={label}
      // Focusable, so the row can be scrolled with the keyboard.
      tabIndex={0}
      className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pt-2 pb-10 lg:justify-center"
    >
      {screens.map((s, i) => (
        <li key={s.name} className="w-52 shrink-0 snap-center">
          <figure>
            <Screen name={s.name} alt={s.alt} sizes="208px" eager={i < 2} />
            <figcaption className="mt-4 text-center text-sm leading-snug font-semibold text-balance">{s.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ol>
  );
}
