export type Lang = "id" | "en";

export const APP_URL = "https://app.hubbit.city";

/** The studio consumes lang on arrival. Only desktop uses the new-workspace shortcut. */
export function studioUrl(lang: Lang, target: "home" | "start" | "pricing" = "home") {
  const path = target === "pricing" ? "/harga" : "/";
  return `${APP_URL}${path}?${target === "start" ? "mulai&" : ""}lang=${lang}`;
}

export const routes = {
  home: { id: "/", en: "/en" },
  guide: { id: "/panduan", en: "/en/guide" },
  glossary: { id: "/au-adalah", en: "/en/what-is-an-au" },
  apps: { id: "/rekomendasi-aplikasi-bikin-au", en: "/en/au-writing-apps" },
  terms: { id: "/syarat", en: "/en/terms" },
  privacy: { id: "/privasi", en: "/en/privacy" },
  refund: { id: "/refund", en: "/en/refund" },
} as const;

export type Page = keyof typeof routes;

/**
 * Pages that still open by URL but are left out of the sitemap, the menus and search (noindex).
 * The old step guide waits here until /tutorial replaces it with a redirect.
 */
export const HIDDEN_PAGES: Page[] = ["guide"];

/** The tutorial hub, Indonesian only for now (no English counterpart yet). */
export const TUTORIAL = "/tutorial";
export const HOME = routes.home;

export function pageAlternates(page: Page, lang: Lang) {
  const paths = routes[page];
  return { canonical: paths[lang], languages: { ...paths, "x-default": paths.id } };
}

/* English names for the catalog's Indonesian app names and group titles (src/lib/app-catalog.json). */
const englishNames: Record<string, string> = {
  "Bawaan iPhone": "Built into iPhone",
  "Media sosial": "Social media",
  "Sehari-hari": "Everyday",
  "Bank & dompet digital": "Banks & e-wallets",
  Telepon: "Phone",
  Foto: "Photos",
  Catatan: "Notes",
  Kamera: "Camera",
  Kalender: "Calendar",
  Pengingat: "Reminders",
  Jam: "Clock",
  Cuaca: "Weather",
  "Memo Suara": "Voice Memos",
  Peta: "Maps",
  Pengaturan: "Settings",
  "Layar kunci": "Lock screen",
  Notifikasi: "Notifications",
};

/** A catalog name in the page's language: names that are brands stay as they are. */
export function catalogName(name: string, lang: Lang) {
  return lang === "en" ? (englishNames[name] ?? name) : name;
}
