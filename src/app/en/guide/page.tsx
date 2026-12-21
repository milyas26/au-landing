import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { GuidePage, Kbd, type Stages } from "@/components/guide-page";

export const metadata: Metadata = {
  // Hidden while /tutorial takes over (HIDDEN_PAGES): still opens by URL, kept out of search.
  robots: { index: false, follow: true },
  title: "Write your first AU · AU Studio by Hubbit",
  description: "Learn AU Studio in 12 steps, from signing in to downloading images, with short screen recordings.",
  alternates: pageAlternates("guide", "en"),
  openGraph: {
    locale: "en_US",
    title: "How to write a chat AU in AU Studio",
    description: "Follow 12 short screen recordings to create characters and download images for an X thread or TikTok.",
    url: "/en/guide",
    images: [OG_IMAGE],
  },
};

/* In the order a new writer works. Names in bold are the exact labels in the app. */
const stages: Stages = [
  {
    id: "siapkan",
    title: "Set up your story",
    steps: [
      {
        clip: "01-masuk",
        seconds: 4,
        title: "Sign in with Google",
        text: (
          <>
            Without an account, you can try one workspace with one scene and up to five blocks, saved in this browser. To write more and save stories to your account, click <b>Sign in</b> at the top right, then <b>Continue with Google</b>. All features are free during prelaunch.
          </>
        ),
        tip: <>You can always explore the read-only demo workspace “Unit Sebelah” without an account.</>,
        shows: "The cursor clicks Sign in and moves to Continue with Google.",
      },
      {
        clip: "02-workspace",
        seconds: 8,
        title: "Create a workspace",
        text: (
          <>
            Use one workspace per story. Click <b>New workspace</b>, enter a title and genre, then click <b>Create workspace</b>.
          </>
        ),
        tip: <>During prelaunch, each account can create up to five workspaces. Guests can create one.</>,
        shows: "The writer enters the title Martabak Nyasar and a genre, then opens the new workspace.",
      },
      {
        clip: "03-karakter",
        seconds: 9,
        title: "Add characters",
        text: (
          <>
            Open <b>Characters</b> and click <b>New character</b>. Fill in the name, username and role. Repeat for everyone who will send messages or post updates.
          </>
        ),
        tip: <>Leave the username blank to generate one from the character’s name.</>,
        shows: "The writer creates Kinanti Prameswari in the new character form.",
      },
      {
        clip: "04-foto",
        seconds: 7,
        title: "Add a picture and phone number",
        text: (
          <>
            Click the photo circle and select <b>Upload</b> to upload a picture. The story’s phone apps share this photo, name and number, so you only enter them once.
          </>
        ),
        tip: <>Use a fictional number. To give a character different photos in different apps, open <b>Profile pictures by app</b>.</>,
        shows: "The writer uploads a profile photo for Kinanti and enters a fictional phone number.",
      },
    ],
  },
  {
    id: "susun",
    title: "Plan your scenes",
    steps: [
      {
        clip: "05-bab-scene",
        seconds: 9,
        title: "Name the chapter and scene",
        text: (
          <>
            Open <b>Story</b>. A new workspace already has one chapter and one scene. Rename them, then click <b>Add scene</b> to add the next scene.
          </>
        ),
        tip: <>Drag scenes in the list to reorder them.</>,
        shows: "The writer renames the chapter and scene and adds a second scene.",
      },
      {
        clip: "06-pemilik-ponsel",
        seconds: 7,
        title: "Choose whose phone readers see",
        text: (
          <>
            Select a character under <b>Phone owner</b>. Their messages appear on the right. Replies appear on the left.
          </>
        ),
        tip: <>The next scene uses the same phone owner until you change it.</>,
        shows: "The phone switches from Kinanti to Bagas and back. The wallpaper changes with the owner.",
      },
    ],
  },
  {
    id: "tulis",
    title: "Write the story",
    steps: [
      {
        clip: "07-blok",
        seconds: 5,
        title: "Add your first block",
        text: (
          <>
            One block represents one screen, such as a chat, post, call or notification. Click <b>Add block</b>, type an app name and select it. We’ll use WhatsApp.
          </>
        ),
        tip: <>Press <Kbd>⌘ K</Kbd> on Mac or <Kbd>Ctrl K</Kbd> on Windows to open the menu faster.</>,
        shows: "The writer searches for “whats” in the block menu and selects WhatsApp.",
      },
      {
        clip: "08-chat",
        seconds: 10,
        title: "Write a conversation",
        text: (
          <>
            Choose a chat partner under <b>Participants</b>, click <b>Add message</b> and start typing. Senders alternate automatically. The simulator on the right shows each message as you write.
          </>
        ),
        tip: <>Press <Kbd>⌘ Enter</Kbd> or <Kbd>Ctrl Enter</Kbd> to add another message. Select two or more people for a group chat.</>,
        shows: "The writer selects Bagas and types two messages that appear on the phone.",
      },
      {
        clip: "09-narasi",
        seconds: 8,
        title: "Add narration",
        text: (
          <>
            For events that happen off the phone, add a <b>Narration</b> block. Add other blocks the same way. Search for one, select it and fill it in.
          </>
        ),
        tip: <>Readers see blocks from top to bottom. Drag the handle on the left to move a block.</>,
        shows: "The writer adds a narration block after the chat and types a sentence.",
      },
    ],
  },
  {
    id: "unduh",
    title: "Review and download",
    steps: [
      {
        clip: "10-putar",
        seconds: 10,
        title: "Play your story",
        text: (
          <>
            Click the play button above the phone. Messages appear one at a time with a typing indicator before playback moves to the next block.
          </>
        ),
        tip: <>Use the number beside the play button to set playback speed to 0.5×, 1× or 2×.</>,
        shows: "Kinanti and Bagas’s chat plays at double speed, followed by narration.",
      },
      {
        clip: "11-unduh",
        seconds: 6,
        title: "Download one screen",
        text: (
          <>
            Choose an image size, such as <b>Feed Portrait</b> for Instagram. Move the blue box over the area you want, then click the download icon.
          </>
        ),
        tip: <>Leave the size unset to save the full iPhone screen.</>,
        shows: "The writer selects Feed Portrait, moves the crop area and downloads a PNG.",
      },
      {
        clip: "12-preview",
        seconds: 7,
        title: "Download a whole chapter",
        text: (
          <>
            Click <b>Preview</b> and choose <b>Whole chapter</b> to read the full chapter or <b>This scene only</b> for just this scene. Click the download icon to save all the images in one ZIP file.
          </>
        ),
        tip: <>Narration appears as text between images. Copy it into your caption or thread because the download only includes images.</>,
        shows: "The writer previews a chapter with chat images and narration, then downloads all the images.",
      },
    ],
  },
];

const problems = [
  {
    q: "I can’t edit the demo workspace",
    a: "The demo is read-only. Create a workspace in step 2 to write your own story.",
  },
  {
    q: "My image won’t upload",
    a: "The maximum image size is 8 MB. If your browser cannot read HEIC photos from an iPhone, convert them to JPG first. If the image uploads but fails to save to your account, open Assets and click Try again.",
  },
  {
    q: "Messages appear on the wrong side",
    a: "Check Phone owner for that scene in step 6. The phone owner’s messages always appear on the right.",
  },
];

export default function Guide() {
  return (
    <GuidePage
      lang="en"
      stages={stages}
      problems={problems}
      intro={
        <>
          Follow along with <span className="font-serif text-foreground/80 italic">Martabak Nyasar</span>, a short story about
          Kinan’s order landing at the door of Bagas, a neighbor she’s never met. Each step includes a short recording of the
          desktop editor and simulator side by side. The recordings show the Indonesian menus. Open AU Studio from this page to see the English labels shown in bold.
        </>
      }
    />
  );
}
