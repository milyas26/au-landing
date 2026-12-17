import Link from "next/link";
import { HOME, type Lang } from "@/lib/i18n";
import { APP_URL } from "./site-footer";

const words = {
  id: { nav: "Utama", top: "AU Studio by Hubbit, ke atas", home: "AU Studio by Hubbit, ke beranda", open: "Buka studio" },
  en: { nav: "Main", top: "AU Studio by Hubbit, back to top", home: "AU Studio by Hubbit, home", open: "Open studio" },
};

/* The other language's home page. Indonesian pages without an English version link to the English home. */
const switchTo = {
  id: { href: HOME.en, lang: "en", short: "EN", name: "English" },
  en: { href: HOME.id, lang: "id", short: "ID", name: "Bahasa Indonesia" },
} as const;

/*
 * Apple-style bar: full width, 48px, translucent with a hairline under it, small quiet links.
 * The blur is the page's one glass element, so text scrolling under the bar stays out of the way.
 */
export function SiteHeader({ links, home, lang = "id" }: { links: [href: string, label: string][]; home: "top" | "page"; lang?: Lang }) {
  const w = words[lang];
  const other = switchTo[lang];
  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[oklch(0.982_0.012_85/0.72)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label={w.nav} className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-6 px-5">
        <Link href={home === "top" ? "#" : HOME[lang]} aria-label={home === "top" ? w.top : w.home} className="flex min-h-11 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the PNG is already sized */}
          <img src="/logomark.png" alt="" width={24} height={24} className="size-6" />
          <span className="text-[15px] font-bold tracking-tight whitespace-nowrap">
            <span className="text-brand">AU</span> Studio {/* Hidden on the narrowest phones, so the language switch and the studio button fit on one line. */}
            <span className="font-medium text-muted-foreground max-[400px]:hidden">by Hubbit</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-6">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="hidden min-h-11 items-center text-[13px] font-medium text-foreground/70 transition-colors hover:text-foreground sm:flex">
              {label}
            </Link>
          ))}
          {/* A plain link: each language has its own root layout, so switching is a full page load anyway. */}
          <a
            href={other.href}
            hrefLang={other.lang}
            lang={other.lang}
            aria-label={other.name}
            title={other.name}
            className="flex min-h-11 min-w-11 items-center justify-center text-[13px] font-semibold text-foreground/70 transition-colors hover:text-foreground"
          >
            {other.short}
          </a>
          <a href={APP_URL} className="group flex min-h-11 items-center">
            <span className="rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-brand-foreground transition-colors group-hover:bg-[oklch(0.47_0.2_268)]">
              {w.open}
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
