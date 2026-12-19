// Copied from app/src/components/app-icon. Keep in sync when icons change there.
/** Every icon AppIcon can draw: the phone's apps plus neutral tiles used by the editor. */
export type AppIconId =
  | "messages"
  | "whatsapp"
  | "telegram"
  | "discord"
  | "snapchat"
  | "linkedin"
  | "pinterest"
  | "meet"
  | "dating"
  | "shop"
  | "ride"
  | "gojek"
  | "grab"
  | "tinder"
  | "bumble"
  | "facebook"
  | "youtube"
  | "music"
  | "reminders"
  | "calendar"
  | "clock"
  | "weather"
  | "voicememos"
  | "maps"
  | "assistant"
  | "kakaotalk"
  | "messenger"
  | "line"
  | "instagram"
  | "x"
  | "tiktok"
  | "threads"
  | "safari"
  | "phone"
  | "facetime"
  | "photos"
  | "mail"
  | "gmail"
  | "notes"
  | "bca"
  | "ovo"
  | "gopay"
  | "settings"
  | "camera"
  | "lock"
  | "notification"
  | "polaroid"
  | "narration";

export const appIconLabels: Record<AppIconId, string> = {
  messages: "Messages",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  discord: "Discord",
  snapchat: "Snapchat",
  linkedin: "LinkedIn",
  pinterest: "Pinterest",
  meet: "Zoom",
  dating: "Bumble / Tinder",
  shop: "Shopee",
  ride: "Gojek / Grab",
  gojek: "Gojek",
  grab: "Grab",
  tinder: "Tinder",
  bumble: "Bumble",
  facebook: "Facebook",
  youtube: "YouTube",
  music: "Spotify",
  reminders: "Pengingat",
  calendar: "Kalender",
  clock: "Jam",
  weather: "Cuaca",
  voicememos: "Memo Suara",
  maps: "Peta",
  assistant: "ChatGPT",
  kakaotalk: "KakaoTalk",
  messenger: "Messenger",
  line: "LINE",
  instagram: "Instagram",
  x: "X",
  tiktok: "TikTok",
  threads: "Threads",
  safari: "Safari",
  phone: "Telepon",
  facetime: "FaceTime",
  photos: "Foto",
  mail: "Mail",
  gmail: "Gmail",
  notes: "Catatan",
  bca: "myBCA",
  ovo: "OVO",
  gopay: "GoPay",
  settings: "Pengaturan",
  camera: "Kamera",
  lock: "Layar kunci",
  notification: "Notifikasi",
  polaroid: "Polaroid",
  narration: "Narasi",
};
