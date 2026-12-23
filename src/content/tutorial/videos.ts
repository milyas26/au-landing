/*
 * The channel's tutorial videos (youtube.com/@hubbitcity/playlists), as uploaded on 20–23 Dec 2026:
 * title, upload time and length, for the VideoObject data Google reads. Lessons and app pages refer to a
 * video by its id (the `youtube` field); add a video here when it is uploaded.
 */
export interface Video {
  title: string;
  uploaded: string;
  seconds: number;
}

export const PLAYLISTS = {
  laptop: "https://www.youtube.com/playlist?list=PLaxnMNhkXAuA",
  hp: "https://www.youtube.com/playlist?list=PLCW2T4F1GPBI",
  aplikasi: "https://www.youtube.com/playlist?list=PLJ31SVsRPFZ0",
};

export const videos: Record<string, Video> = {
  // Cara Bikin Fake Chat di Laptop
  "6urfMdahCDg": { title: "Bikin Fake Chat di Laptop Ep 0 | Kenalan sama AU Studio", uploaded: "2026-12-20T01:05:44-08:00", seconds: 43 },
  "9zSQS0kmjvk": { title: "Bikin Fake Chat di Laptop Ep 1 | Daftar & Kenalan sama Tampilannya", uploaded: "2026-12-20T01:50:12-08:00", seconds: 105 },
  MPJS3DzAmu8: { title: "Bikin Fake Chat di Laptop Ep 2 | Bikin Workspace Pertama", uploaded: "2026-12-20T02:57:46-08:00", seconds: 79 },
  sDdtP0YxRZg: { title: "Bikin Fake Chat di Laptop Ep 3 | Bikin Karakter", uploaded: "2026-12-20T03:14:49-08:00", seconds: 86 },
  SHl0hk6O0Kw: { title: "Bikin Fake Chat di Laptop Ep 4 | Chapter, Scene & HP Siapa", uploaded: "2026-12-20T03:28:10-08:00", seconds: 86 },
  _uObiw5eWB0: { title: "Bikin Fake Chat di Laptop Ep 5 | Nulis Percakapan Chat", uploaded: "2026-12-20T23:06:11-08:00", seconds: 91 },
  "9MU1nnXSzqo": { title: "Bikin Fake Chat di Laptop Ep 6 | Narasi & Atur Urutan Blok", uploaded: "2026-12-20T23:08:24-08:00", seconds: 83 },
  nBlB6HMGKeY: { title: "Bikin Fake Chat di Laptop Ep 7 | Putar & Cek Ceritamu", uploaded: "2026-12-20T23:10:23-08:00", seconds: 73 },
  // On YouTube this title ends in a stray "Ω"; left out here.
  "8Bm8maUhQq8": { title: "Bikin Fake Chat di Laptop Ep 8 | Download & Posting", uploaded: "2026-12-20T23:12:12-08:00", seconds: 72 },
  Q1xY3EH_Imk: { title: "Bikin Fake Chat di Laptop Ep 9 | Studi Kasus: 1 Chapter Utuh", uploaded: "2026-12-20T23:14:17-08:00", seconds: 155 },

  // Cara Bikin Fake Chat di HP
  q8vpJQ4CSRE: { title: "Bikin Fake Chat di HP Ep 0 | Kenalan sama AU Studio", uploaded: "2026-12-20T01:00:58-08:00", seconds: 43 },
  LGUcuwPbQlo: { title: "Bikin Fake Chat di HP Ep 1 | Buka & Pasang di Layar Utama", uploaded: "2026-12-20T02:15:25-08:00", seconds: 78 },
  aIctcFwxMdQ: { title: "Bikin Fake Chat di HP Ep 2 | Masuk & Bikin Workspace", uploaded: "2026-12-20T02:58:50-08:00", seconds: 95 },
  h6z_wvI28es: { title: "Bikin Fake Chat di HP Ep 3 | Bikin Karakter", uploaded: "2026-12-20T03:16:18-08:00", seconds: 81 },
  aMqNFDcsix0: { title: "Bikin Fake Chat di HP Ep 4 | Chapter, Scene & HP Siapa", uploaded: "2026-12-20T23:04:50-08:00", seconds: 93 },
  "8eXCC8Fgta8": { title: "Bikin Fake Chat di HP Ep 5 | Nulis Percakapan Chat", uploaded: "2026-12-20T23:06:57-08:00", seconds: 95 },
  qNtGvgXHU84: { title: "Bikin Fake Chat di HP Ep 6 | Narasi & Atur Urutan Blok", uploaded: "2026-12-20T23:09:18-08:00", seconds: 88 },
  UQ4q1xbtwtM: { title: "Bikin Fake Chat di HP Ep 7 | Mode Tulis vs Lihat", uploaded: "2026-12-20T23:11:08-08:00", seconds: 68 },
  EnneP7WMqK4: { title: "Bikin Fake Chat di HP Ep 8 | Unduh & Bagikan", uploaded: "2026-12-20T23:13:12-08:00", seconds: 66 },
  "3gcZydGY8GY": { title: "Bikin Fake Chat di HP Ep 9 | Studi Kasus: 1 Chapter Utuh", uploaded: "2026-12-20T23:16:19-08:00", seconds: 140 },

  // Series Aplikasi AU
  L8WoOZ4MIIY: { title: "Cara Bikin Fake Chat WhatsApp | Semua Fitur Lengkap", uploaded: "2026-12-21T02:55:30-08:00", seconds: 258 },
  p9lLqhD7NEE: { title: "Cara Bikin Fake Chat iMessage | Semua Fitur Lengkap", uploaded: "2026-12-21T02:29:42-08:00", seconds: 226 },
  Bh4eVRNyFoY: { title: "Cara Bikin Fake Chat LINE | Semua Fitur Lengkap", uploaded: "2026-12-21T02:52:22-08:00", seconds: 216 },
  skBNFf6eNgo: { title: "Cara Bikin Fake Chat KakaoTalk | Semua Fitur Lengkap", uploaded: "2026-12-21T02:45:26-08:00", seconds: 229 },
  JZdf614K1wM: { title: "Cara Bikin Fake Chat Instagram di AU Studio | Semua Fitur Lengkap", uploaded: "2026-12-21T02:35:30-08:00", seconds: 328 },
  IUvOJ_A6MGM: { title: "Cara Bikin Fake Post X (Twitter) di AU Studio | Semua Fitur Lengkap", uploaded: "2026-12-21T03:01:03-08:00", seconds: 341 },
  KHrBSOWZ6Ko: { title: "Cara Bikin Fake Chat TikTok | Semua Fitur Lengkap", uploaded: "2026-12-21T21:49:12-08:00", seconds: 295 },
  "1D0tGBSGEME": { title: "Cara Bikin Fake Chat Telegram | Semua Fitur Lengkap", uploaded: "2026-12-22T02:56:57-08:00", seconds: 274 },
  "R-TYzwQ1bD0": { title: "Cara Bikin Fake Call iPhone | Telepon & FaceTime Lengkap", uploaded: "2026-12-22T02:58:26-08:00", seconds: 223 },
  "7YsJB-v7abI": { title: "Cara Bikin Fake Notif WhatsApp & Lock Screen iPhone", uploaded: "2026-12-22T02:59:37-08:00", seconds: 206 },
  HPDXPTyniJE: { title: "Cara Bikin Fake Threads: Post, Balasan, Polling, DM", uploaded: "2026-12-22T03:06:57-08:00", seconds: 273 },
  ns5tMUSw3kI: { title: "Cara Bikin Fake YouTube: Video, Shorts, Live, Super Chat", uploaded: "2026-12-22T03:25:52-08:00", seconds: 215 },
  F9yLwzynF2U: { title: "Cara Bikin Fake Discord: Server, Voice Channel, DM & Grup", uploaded: "2026-12-22T03:31:44-08:00", seconds: 258 },
  rJpiYLvDEaE: { title: "Cara Bikin Fake Bumble & Tinder: Match, Chat & Profil", uploaded: "2026-12-22T03:32:52-08:00", seconds: 242 },
  "9ellam8WeKM": { title: "Cara Bikin Fake Spotify: Lagu, Lirik & Playlist", uploaded: "2026-12-22T03:57:21-08:00", seconds: 204 },
  iuoeWoWOIlc: { title: "Cara Bikin Fake Galeri iPhone & Polaroid Frame untuk Cerita", uploaded: "2026-12-22T05:55:04-08:00", seconds: 172 },
  rWAuX3DeBa0: { title: "Cara Bikin Fake Gojek & Grab: Perjalanan, GoFood & Chat Ojol", uploaded: "2026-12-22T05:57:30-08:00", seconds: 228 },
  E9yEF7r9w14: { title: "Cara Bikin Fake Shopee: Produk, Lacak Paket & Chat Penjual", uploaded: "2026-12-22T05:58:19-08:00", seconds: 258 },
  McSfdKAlDr4: { title: "Cara Bikin Adegan Transfer buat Cerita: Simulasi BCA, GoPay & OVO", uploaded: "2026-12-22T05:59:58-08:00", seconds: 177 },
  HAOLL9b3hDU: { title: "Cara Bikin Fake ChatGPT: Chat, Foto & Sedang Berpikir", uploaded: "2026-12-22T19:33:47-08:00", seconds: 163 },
  Uz82uAlwAWw: { title: "Cara Bikin Fake Snapchat: Chat, Snap & Streak 🔥", uploaded: "2026-12-22T19:34:58-08:00", seconds: 206 },
  "0s8bdr6hvA0": { title: "Cara Bikin Fake Facebook: Post, Grup & Messenger", uploaded: "2026-12-22T19:36:31-08:00", seconds: 237 },
  VX8fpjHo1Ww: { title: "Cara Bikin Fake LinkedIn: Post, Notifikasi & Pesan", uploaded: "2026-12-22T19:42:09-08:00", seconds: 191 },
  sCvmK3PPnn8: { title: "Cara Bikin Fake Pinterest: Pin, Papan & Kotak Masuk", uploaded: "2026-12-23T07:13:50-08:00", seconds: 180 },
  xY73PWFFIGg: { title: "Cara Bikin Fake Email, Pencarian Google & Artikel Berita", uploaded: "2026-12-23T07:14:56-08:00", seconds: 207 },
  "6caLsPE79To": { title: "Cara Bikin Fake Notes & Rekaman Suara iPhone", uploaded: "2026-12-23T07:16:07-08:00", seconds: 169 },
  MAZ29KypiVY: { title: "Cara Bikin Fake Kalender, Pengingat & Alarm iPhone", uploaded: "2026-12-23T07:17:24-08:00", seconds: 174 },
  "-ywreu9sMFM": { title: "Cara Bikin Fake Lokasi & Live Location iPhone", uploaded: "2026-12-23T07:18:14-08:00", seconds: 134 },
  // On YouTube this title ends in a stray "Ω"; left out here.
  rVoQ5YGYgRM: { title: "Cara Bikin Fake Zoom Meeting, Lengkap Chat & Peserta", uploaded: "2026-12-23T07:18:57-08:00", seconds: 145 },
};

/** The intro video (Ep 0), shown on the tutorial hub. */
export const INTRO_VIDEO = "6urfMdahCDg";
