/**
 * The landing's two languages. Indonesian is the default and lives at "/"; English lives at "/en".
 * Only the home page is in both: the guide, articles and legal pages are Indonesian, and the
 * studio itself (app.hubbit.city) has an Indonesian interface.
 */
export type Lang = "id" | "en";

export const HOME: Record<Lang, string> = { id: "/", en: "/en" };

/** hreflang links for the home page, shared by both versions' metadata. */
export const homeAlternates = { id: "/", en: "/en", "x-default": "/" };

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
