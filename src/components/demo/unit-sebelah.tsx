"use client";

import { StudioDemo, type DemoStory } from "@/components/studio-demo";
import { DriverChat, driverChat, FacebookPost, LockScreen, newComments, SONG, SpotifyNowPlaying, StoryCard, waChat, WhatsAppChat } from "./unit-sebelah-screens";

/* The Indonesian home page's demo: the studio's own sample story "Unit Sebelah" (app/src/lib/demo/demo-project.ts). */

const story: DemoStory = {
  cover: "/demo/cover-264.webp",
  words: {
    workspace: "Workspace demo · Unit Sebelah",
    chapter: "Bab 1 · Salah Alamat",
    list: "Blok di scene ini",
    hint: "👆 Klik blok di atas. Di studio, yang kamu ketik langsung muncul di ponsel. Mode Preview memutarnya seperti ini.",
    replay: "↻ Putar ulang",
  },
  initial: "chat",
  blocks: [
    {
      id: "lock",
      icon: "lock",
      time: "22:41",
      kind: "Layar kunci",
      label: "Layar kunci Kinan",
      screen: "Layar kunci iPhone Kinan dengan tiga notifikasi",
      steps: [350, 450, 450],
      render: (step) => <LockScreen shown={step} />,
    },
    {
      id: "chat",
      icon: "gojek",
      time: "23:08",
      kind: "Chat",
      label: "Chat driver: salah unit",
      screen: "Chat Gojek antara Kinan dan driver Joko Susilo",
      steps: driverChat.slice(1).map((m) => (m.from === "me" ? 900 : 1600)),
      render: (step, playing) => <DriverChat shown={1 + step} typing={playing && driverChat[1 + step]?.from === "driver"} />,
    },
    {
      id: "song",
      icon: "music",
      time: "23:58",
      kind: "Lagu",
      label: "Bagas memutar Menghapus Jejakmu",
      screen: "Spotify memutar Menghapus Jejakmu dari Peterpan di ponsel Bagas",
      // The song plays on: one step per second for a while.
      steps: Array.from({ length: 30 }, () => 1000),
      music: SONG.cover,
      render: (step) => <SpotifyNowPlaying position={SONG.startSec + step} />,
    },
    {
      id: "comments",
      icon: "facebook",
      time: "00:12",
      kind: "Komentar",
      label: "Kinan mengaku di grup warga",
      screen: "Postingan Bagas di grup Facebook warga dengan komentar baru",
      steps: newComments.map((_, i) => (i === 0 ? 700 : 1500)),
      render: (step) => <FacebookPost shown={step} />,
    },
    {
      id: "narration",
      icon: "narration",
      time: "00:31",
      kind: "Narasi",
      label: "Dua ketukan",
      screen: "Kartu narasi lompatan waktu",
      steps: [],
      render: () => <StoryCard />,
    },
    {
      id: "whatsapp",
      icon: "whatsapp",
      time: "19:00",
      kind: "Chat · Bab 3",
      label: "Ketahuan dari tulisan tangan",
      screen: "Chat WhatsApp antara Kinan dan Bagas",
      steps: waChat.slice(1).map((m) => (m.from === "me" ? 900 : 1500)),
      render: (step, playing) => <WhatsAppChat shown={1 + step} typing={playing && waChat[1 + step]?.from === "bagas"} />,
    },
  ],
};

export function UnitSebelahDemo() {
  return <StudioDemo story={story} />;
}
