import Link from "next/link";
import { studioUrl, HOME, routes, type Lang } from "@/lib/i18n";
import { Logo } from "./logo";

/* Hubbit's contact details: shown in the footer and repeated in the home page's structured data. */
export const CONTACT = {
  phone: "+628159335715",
  phoneLabel: "+62 815-9335-715",
  whatsapp: "https://wa.me/628159335715",
  email: "hubbit.city@gmail.com",
  address: "Karet, Setiabudi, Jakarta Selatan",
};

/* Same footer on every page, so the legal pages are one click from anywhere. */
export function legalPages(lang: Lang) {
  return [
    { href: routes.terms[lang], label: lang === "en" ? "Terms & Conditions" : "Syarat & Ketentuan" },
    { href: routes.privacy[lang], label: lang === "en" ? "Privacy Policy" : "Kebijakan Privasi" },
    { href: routes.refund[lang], label: lang === "en" ? "Refund Policy" : "Kebijakan Refund" },
  ];
}

const linkClass = "flex min-h-11 items-center hover:text-brand";

const words = {
  id: {
    home: "AU Studio by Hubbit, ke beranda",
    contact: "Kontak",
    phone: "Telepon/WhatsApp:",
    chat: "Chat WhatsApp",
    nav: "Tautan bawah",
    pages: [
      ["/tutorial", "Tutorial"],
      ["/rekomendasi-aplikasi-bikin-au", "Rekomendasi aplikasi AU"],
      ["/au-adalah", "AU adalah"],
      ...legalPages("id").map((p) => [p.href, p.label]),
    ],
  },
  en: {
    home: "AU Studio by Hubbit, home",
    contact: "Contact",
    phone: "Phone/WhatsApp:",
    chat: "WhatsApp chat",
    nav: "Footer links",
    pages: [
      ["/en/tutorial", "Tutorial"],
      [routes.apps.en, "AU writing apps"],
      [routes.glossary.en, "What is an AU?"],
      ...legalPages("en").map((p) => [p.href, p.label]),
    ],
  },
} satisfies Record<Lang, { pages: string[][] } & Record<string, unknown>>;

export function SiteFooter({ lang = "id" }: { lang?: Lang }) {
  const w = words[lang];
  return (
    <footer className="mx-auto max-w-6xl px-6 pt-8 pb-6 text-sm font-medium text-muted-foreground">
      <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6 border-t border-border pt-8">
        <Link href={HOME[lang]} aria-label={w.home}>
          <Logo />
        </Link>

        <address className="flex flex-col not-italic">
          <span className="mb-1 font-bold text-foreground">{w.contact}</span>
          <span className="flex flex-wrap items-center gap-x-2">
            {w.phone}
            <a href={`tel:${CONTACT.phone}`} className={linkClass}>
              {CONTACT.phoneLabel}
            </a>
            <a href={CONTACT.whatsapp} className={`${linkClass} text-brand underline underline-offset-2`} rel="noopener">
              {w.chat}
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

      <nav aria-label={w.nav} className="mt-4 flex flex-wrap items-center gap-x-5">
        {w.pages.map(([href, label]) => (
          <Link key={href} href={href} hrefLang={lang} className={linkClass}>
            {label}
          </Link>
        ))}
        <a href={studioUrl(lang)} className={linkClass}>
          app.hubbit.city
        </a>
      </nav>
    </footer>
  );
}
