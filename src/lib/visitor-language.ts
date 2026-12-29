const INDONESIAN_ZONES = ["Asia/Jakarta", "Asia/Pontianak", "Asia/Makassar", "Asia/Ujung_Pandang", "Asia/Jayapura"];

/**
 * Indonesian for someone who reads it or is in Indonesia (many phones there are set to English),
 * English for everyone else. The studio and Lite use the same rule: app/src/lib/ui-language.ts.
 */
export function visitorLanguage(languages: readonly string[], timeZone: string): "id" | "en" {
  return languages.some((l) => /^(id|in|jv|su)\b/i.test(l)) || INDONESIAN_ZONES.includes(timeZone) ? "id" : "en";
}
