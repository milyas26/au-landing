import Link from "next/link";
import { studioUrl, HOME, routes, type Page, type Lang } from "@/lib/i18n";
import { LanguageHint } from "./language-hint";
import { LanguageMenu } from "./language-menu";

const words = {
  id: { nav: "Utama", top: "AU Studio by Hubbit, ke atas", home: "AU Studio by Hubbit, ke beranda", open: "Buka studio" },
  en: { nav: "Main", top: "AU Studio by Hubbit, back to top", home: "AU Studio by Hubbit, home", open: "Open studio" },
};

/*
 * Apple-style bar: full width, 48px, translucent with a hairline under it, small quiet links.
 * The blur is the page's one glass element, so text scrolling under the bar stays out of the way.
 */
export function SiteHeader({
  links,
  home,
  page = "home",
  lang = "id",
  languageHrefs,
}: {
  page?: Page;
  links: [href: string, label: string][];
  home: "top" | "page";
  lang?: Lang;
  /** For pages outside `routes`: where each language in the menu goes. */
  languageHrefs?: Record<Lang, string>;
}) {
  const w = words[lang];
  const hrefs = languageHrefs ?? routes[page];
  return (
    <>
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[oklch(0.982_0.012_85/0.72)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label={w.nav} className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 px-3 sm:px-5">
        <Link href={home === "top" ? "#" : HOME[lang]} aria-label={home === "top" ? w.top : w.home} className="flex min-h-11 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the PNG is already sized */}
          <img src="/logomark-144.webp" alt="" width={24} height={24} className="size-6" />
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
          <LanguageMenu lang={lang} hrefs={hrefs} />
          <a href={studioUrl(lang)} className="group flex min-h-11 items-center">
            <span className="rounded-full bg-brand px-3.5 max-[359px]:px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-brand-foreground transition-colors group-hover:bg-[oklch(0.47_0.2_268)]">
              {w.open}
            </span>
          </a>
        </div>
      </nav>
    </header>
    {lang === "id" && <LanguageHint to="en" href={hrefs.en} />}
    {/* "/" is English for everyone, and links to it from before 2027 were shared with Indonesian readers. */}
    {lang === "en" && home === "top" && <LanguageHint to="id" href={hrefs.id} />}
    </>
  );
}
