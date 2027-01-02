export type Lang = "id" | "en";

export const APP_URL = "https://app.hubbit.city";

/**
 * The studio takes these parameters out of the address on arrival. "home" opens the workspace list,
 * not the story that was open last; "start" also offers a new workspace to someone without one.
 * On a phone, Lite's "/" is already the workspace list.
 */
export function studioUrl(lang: Lang, target: "home" | "start" | "pricing" = "home") {
  const path = target === "pricing" ? "/harga" : "/";
  return `${APP_URL}${path}?${{ home: "workspaces&", start: "mulai&", pricing: "" }[target]}lang=${lang}`;
}

/** English is the default: its home page is "/". Only the home page moved (2 Jan 2027); "/en" redirects to it (public/_redirects). */
export const routes = {
  home: { id: "/id", en: "/" },
  terms: { id: "/syarat", en: "/en/terms" },
  privacy: { id: "/privasi", en: "/en/privacy" },
  refund: { id: "/refund", en: "/en/refund" },
} as const;

export type Page = keyof typeof routes;

/** The tutorial hub; its English pages are under /en/tutorial. */
export const TUTORIAL = "/tutorial";
export const HOME = routes.home;

export function pageAlternates(page: Page, lang: Lang) {
  const paths = routes[page];
  // Readers of any other language get the English page.
  return { canonical: paths[lang], languages: { ...paths, "x-default": paths.en } };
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
