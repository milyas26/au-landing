"use client";

import { StudioDemo, type DemoStory } from "@/components/studio-demo";
import { evening, imChat, LinkedInPost, LockScreen, MailMessage, MessagesChat, morning, postComments, waChat, WhatsAppChat } from "./reply-all-screens";

/* The English home page's demo: "Reply All" (scripts/reply-all/story.mjs), an office drama written for the landing. */

const story: DemoStory = {
  cover: "/demo/office-264.webp",
  words: {
    workspace: "Sample workspace · Reply All",
    chapter: "Chapter 1 · Reply All",
    list: "Blocks in this scene",
    hint: "👆 Click a block above. In the studio, whatever you type in the editor shows up on the phone right away, and Preview mode plays it like this.",
    replay: "↻ Replay",
  },
  initial: "whatsapp",
  blocks: [
    {
      id: "evening",
      icon: "lock",
      time: "6:42 PM",
      kind: "Lock screen",
      label: "Grant has an announcement",
      screen: "Nora’s iPhone lock screen at 6:42 PM: an email from Grant and a message from Priya",
      steps: [350, 600, 600],
      render: (step) => <LockScreen lock={evening} shown={step} />,
    },
    {
      id: "whatsapp",
      icon: "whatsapp",
      time: "6:44 PM",
      kind: "WhatsApp",
      label: "He left her typo in",
      screen: "WhatsApp chat between Nora and Priya about the slides Grant took credit for",
      steps: waChat.slice(1).map((m) => (m.from === "me" ? 900 : 1500)),
      render: (step, playing) => <WhatsAppChat shown={1 + step} typing={playing && waChat[1 + step]?.from === "priya"} />,
    },
    {
      id: "mail",
      icon: "mail",
      time: "6:49 PM",
      kind: "Email",
      label: "To: Everyone",
      screen: "Nora’s email to Grant, sent to the whole office",
      steps: [],
      render: () => <MailMessage />,
    },
    {
      id: "linkedin",
      icon: "linkedin",
      time: "7:30 PM",
      kind: "LinkedIn post",
      label: "Grant posts anyway",
      screen: "Grant’s LinkedIn post with comments from Priya and Daniel",
      steps: postComments.map((_, i) => (i === 0 ? 700 : 1500)),
      render: (step) => <LinkedInPost shown={step} />,
    },
    {
      id: "messages",
      icon: "messages",
      time: "11:18 PM",
      kind: "iMessage",
      label: "Daniel has proof",
      screen: "iMessage chat where Daniel tells Nora he has the version history",
      steps: imChat.slice(1).map((m) => (m.from === "me" ? 1100 : 1700)),
      render: (step, playing) => <MessagesChat shown={1 + step} typing={playing && imChat[1 + step]?.from === "daniel"} />,
    },
    {
      id: "morning",
      icon: "lock",
      time: "8:52 AM",
      kind: "Lock screen",
      label: "The next morning",
      screen: "Nora’s iPhone lock screen at 8:52 AM: three missed calls from Grant and a message from Daniel",
      steps: [350, 600, 600],
      render: (step) => <LockScreen lock={morning} shown={step} />,
    },
  ],
};

export function ReplyAllDemo() {
  return <StudioDemo story={story} />;
}
