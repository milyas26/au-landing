import Link from "next/link";
import { Logo } from "./logo";

export const APP_URL = "https://app.hubbit.city";
/** "Mulai menulis": the studio opens the new-workspace dialog, or the guest's own workspace (app: features/projects/start-writing). */
export const START_URL = `${APP_URL}/?mulai`;

/* Hubbit's contact details: shown in the footer and repeated in the home page's structured data. */
export const CONTACT = {
  phone: "+628159335715",
  phoneLabel: "+62 815-9335-715",
  whatsapp: "https://wa.me/628159335715",
  email: "hubbit.city@gmail.com",
  address: "Karet, Setiabudi, Jakarta Selatan",
};

/* Same footer on every page, so the legal pages are one click from anywhere. */
export const legalPages = [
  { href: "/syarat", label: "Syarat & Ketentuan" },
  { href: "/privasi", label: "Kebijakan Privasi" },
  { href: "/refund", label: "Kebijakan Refund" },
];

const linkClass = "flex min-h-11 items-center hover:text-brand";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pt-8 pb-6 text-sm font-medium text-muted-foreground">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6 border-t border-border pt-8">
        <Link href="/" aria-label="AU Studio by Hubbit, ke beranda">
          <Logo />
        </Link>

        <address className="flex flex-col not-italic">
          <span className="mb-1 font-bold text-foreground">Kontak</span>
          <span className="flex flex-wrap items-center gap-x-2">
            Telepon/WhatsApp:
            <a href={`tel:${CONTACT.phone}`} className={linkClass}>
              {CONTACT.phoneLabel}
            </a>
            <a href={CONTACT.whatsapp} className={`${linkClass} text-brand underline underline-offset-2`} rel="noopener">
              Chat WhatsApp
            </a>
          </span>
          <span className="flex flex-wrap items-center gap-x-2">
            Email:
            <a href={`mailto:${CONTACT.email}`} className={linkClass}>
              {CONTACT.email}
            </a>
          </span>
          <span className="py-2.5">{CONTACT.address}</span>
        </address>
      </div>

      <nav aria-label="Tautan bawah" className="mt-4 flex flex-wrap items-center gap-x-5">
        {[
          ["/panduan", "Panduan"],
          ["/rekomendasi-aplikasi-bikin-au", "Rekomendasi aplikasi AU"],
          ["/au-adalah", "AU adalah"],
        ].map(([href, label]) => (
          <Link key={href} href={href} className={linkClass}>
            {label}
          </Link>
        ))}
        {legalPages.map((p) => (
          <Link key={p.href} href={p.href} className={linkClass}>
            {p.label}
          </Link>
        ))}
        <a href={APP_URL} className={linkClass}>
          app.hubbit.city
        </a>
      </nav>
    </footer>
  );
}
