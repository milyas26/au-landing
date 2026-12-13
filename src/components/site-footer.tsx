import Link from "next/link";
import { Logo } from "./logo";

export const APP_URL = "https://app.hubbit.city";

/* Same footer on every page, so the legal pages are one click from anywhere. */
export const legalPages = [
  { href: "/syarat", label: "Syarat & Ketentuan" },
  { href: "/privasi", label: "Kebijakan Privasi" },
  { href: "/refund", label: "Kebijakan Refund" },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-6 text-sm font-medium text-muted-foreground">
      <Link href="/" aria-label="AU Studio by Hubbit, ke beranda">
        <Logo />
      </Link>
      <nav aria-label="Tautan bawah" className="flex flex-wrap items-center gap-x-5">
        <Link href="/panduan" className="flex min-h-11 items-center hover:text-brand">
          Panduan
        </Link>
        {legalPages.map((p) => (
          <Link key={p.href} href={p.href} className="flex min-h-11 items-center hover:text-brand">
            {p.label}
          </Link>
        ))}
        <a href={APP_URL} className="flex min-h-11 items-center hover:text-brand">
          app.hubbit.city
        </a>
      </nav>
    </footer>
  );
}
