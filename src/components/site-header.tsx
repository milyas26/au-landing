import Link from "next/link";
import { studioUrl, HOME, routes, type Page, type Lang } from "@/lib/i18n";

const words = {
  id: { nav: "Utama", top: "AU Studio by Hubbit, ke atas", home: "AU Studio by Hubbit, ke beranda", open: "Buka studio" },
  en: { nav: "Main", top: "AU Studio by Hubbit, back to top", home: "AU Studio by Hubbit, home", open: "Open studio" },
};

function LanguageLink({ page, lang, href }: { page: Page; lang: Lang; href?: string }) {
  const target = lang === "id" ? "en" : "id";
  const label = lang === "id" ? "Beralih ke bahasa Inggris" : "View in Indonesian";

  return (
    <a
      href={href ?? routes[page][target]}
      hrefLang={target}
      aria-label={label}
      title={label}
      className="flex size-11 shrink-0 items-center justify-center gap-1 text-xs font-bold text-muted-foreground transition-colors hover:text-brand focus-visible:text-brand"
    >
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4.5" ry="10" />
        <path d="M2 12h20" />
      </svg>
      {target.toUpperCase()}
    </a>
  );
}

/*
 * Apple-style bar: full width, 48px, translucent with a hairline under it, small quiet links.
 * The blur is the page's one glass element, so text scrolling under the bar stays out of the way.
 */
export function SiteHeader({
  links,
  home,
  page = "home",
  lang = "id",
  languageHref,
}: {
  page?: Page;
  links: [href: string, label: string][];
  home: "top" | "page";
  lang?: Lang;
  /** For pages without a counterpart in the other language: where the language switch goes instead. */
  languageHref?: string;
}) {
  const w = words[lang];
  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[oklch(0.982_0.012_85/0.72)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label={w.nav} className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 px-3 sm:px-5">
        <Link href={home === "top" ? "#" : HOME[lang]} aria-label={home === "top" ? w.top : w.home} className="flex min-h-11 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the PNG is already sized */}
          <img src="/logomark.png" alt="" width={24} height={24} className="size-6" />
          <span className="text-[15px] font-bold tracking-tight whitespace-nowrap">
            <span className="text-brand">AU</span> Studio {/* Hidden on the narrowest phones, so the language switch and the studio button fit on one line. */}
            <span className="font-medium text-muted-foreground max-[420px]:hidden">by Hubbit</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="hidden min-h-11 items-center text-[13px] font-medium whitespace-nowrap text-foreground/70 transition-colors hover:text-foreground md:flex">
              {label}
            </Link>
          ))}
          <LanguageLink page={page} lang={lang} href={languageHref} />
          <a href={studioUrl(lang)} className="group flex min-h-11 items-center">
            <span className="rounded-full bg-brand px-3.5 max-[359px]:px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-brand-foreground transition-colors group-hover:bg-[oklch(0.47_0.2_268)]">
              {w.open}
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
