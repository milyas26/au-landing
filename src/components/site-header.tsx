import Link from "next/link";
import { APP_URL } from "./site-footer";

/*
 * Apple-style bar: full width, 48px, translucent with a hairline under it, small quiet links.
 * The blur is the page's one glass element, so text scrolling under the bar stays out of the way.
 */
export function SiteHeader({ links, home }: { links: [href: string, label: string][]; home: "top" | "page" }) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-[oklch(0.982_0.012_85/0.72)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Utama" className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-6 px-5">
        <Link href={home === "top" ? "#" : "/"} aria-label={home === "top" ? "AU Studio by Hubbit, ke atas" : "AU Studio by Hubbit, ke beranda"} className="flex min-h-11 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the PNG is already sized */}
          <img src="/logomark.png" alt="" width={24} height={24} className="size-6" />
          <span className="text-[15px] font-bold tracking-tight">
            <span className="text-brand">AU</span> Studio <span className="font-medium text-muted-foreground">by Hubbit</span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-6">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="hidden min-h-11 items-center text-[13px] font-medium text-foreground/70 transition-colors hover:text-foreground sm:flex">
              {label}
            </Link>
          ))}
          <a href={APP_URL} className="group flex min-h-11 items-center">
            <span className="rounded-full bg-brand px-3.5 py-1.5 text-[13px] font-semibold text-brand-foreground transition-colors group-hover:bg-[oklch(0.47_0.2_268)]">
              Buka studio
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
