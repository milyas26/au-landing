import type { AppTutorial } from "./types";
import { additionalAppTutorials } from "./aplikasi-lanjutan.en";

/*
 * The app series: one page per app, like the YouTube playlist "Seri aplikasi" (plan and status in
 * youtube/seri-aplikasi.md, scripts in youtube/production/aplikasi/<app>/naskah.md). A section's id is
 * its block type, so the editor's help can link to /tutorial/aplikasi/<slug>#<block-type>.
 */
export const appGroupsOrder = ["Chat", "Social media", "Phone apps", "Everyday life"] as const;

const CHARACTER_NOTE = "Character settings apply to all blocks of that application. Don't forget to click Save.";

export const appTutorials: AppTutorial[] = [
  {
    slug: "fake-chat-whatsapp",
    youtube: "L8WoOZ4MIIY",
    name: "WhatsApp",
    icons: ["whatsapp"],
    group: "Chat",
    blocks: ["whatsapp", "whatsapp-status"],
    summary: "Private and group chats, photos, voice notes, blue ticks, deleted messages, statuses, video calls, contact names and chat backgrounds.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat wa", "fake chat whatsapp", "fake chat wa iphone",
    // "fake chat grup wa iphone", "fake chat whatsapp status", "fake status wa", "fake chat whatsapp pc", "template fake chat wa").
    heading: "How to make a fake WhatsApp chat: private chats, groups and status",
    description:
      "Make fake WhatsApp chats for your AU, with private and group chats, photos, voice notes, blue ticks, deleted messages, statuses and video calls.",
    keywords: ["fake WhatsApp chat", "fake chat whatsapp", "how to make a fake WhatsApp chat", "fake WhatsApp chat iphone", "fake wa group chat", "fake wa status", "fake WhatsApp chat au"],
    intro:
      "Most AUs have at least one WhatsApp chat: the family group, a late-night voice note, a message left on read. This page shows you how to write them in AU Studio. Start with a private chat, then pick what your scene needs, like blue ticks, a status, a group poll or a deleted message.",
    sections: [
      {
        id: "whatsapp",
        title: "How to make a fake WhatsApp chat between two people",
        steps: [
          {
            title: "Add a WhatsApp block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “whats” and choose <b>WhatsApp</b>. You’ll find <b>WhatsApp status</b> and <b>Video call</b> in the same menu.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-1",
            alt: "The Add block menu with “whats” typed in, showing WhatsApp, WhatsApp status and Video call",
          },
          {
            title: "Choose who’s chatting and write",
            text: (
              <>
                The phone owner is already in the chat. Click <b>Add participant</b> and choose one person. Then click <b>Add message</b>, choose who sends it, type the text and set the date and time. The chat shows up on the iPhone on the right, with the “Today” label and the encryption notice already in place.
              </>
            ),
            tip: "The next WhatsApp block between the same people continues this chat, so you can split a long conversation over several screens.",
            shot: "aplikasi/whatsapp/laptop-2",
            alt: "A WhatsApp block with three messages between Kinan and Bagas, shown as a fake WhatsApp chat on an iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and more",
        steps: [
          {
            title: "Photos and albums",
            text: (
              <>
                Change <b>Message type</b> to <b>Photos</b>, choose an image and add a caption if you like. Add two to four photos and they become an album. To get the “+3” on the last photo, fill in <b>Other photos</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-3",
            alt: "A photo of the martabak order and an album of four photos with a +3 in a fake WhatsApp chat",
          },
          {
            title: "Videos, voice notes and stickers",
            text: (
              <>
                For a <b>Video</b>, choose an image as the thumbnail and enter the length. A <b>Voice message</b> only needs a length. For a <b>Sticker</b>, choose an image, and it appears without a bubble.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-4",
            alt: "A video, a 0:14 voice note and a sticker in a fake WhatsApp chat",
          },
          {
            title: "Locations and documents",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check <b>Live</b> if the character is sharing where they are right now. <b>Document</b>: type a file name, for example “Martabak menu.pdf”. You can set the file size and page count in <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-5",
            alt: "The live location of Kemuning Tower B and a three-page PDF in a fake WhatsApp chat",
          },
          {
            title: "Contacts, songs and system info",
            text: (
              <>
                <b>Contacts</b>: choose whose contact is being shared, and the card gets a Message button. <b>Song</b>: type the title and artist, then choose a cover. <b>System info</b> is the small text in the middle of a chat, for example “Rere pinned a message”.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-6",
            alt: "A contact card for Joko Susilo, a song card and system info in a fake WhatsApp chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Blue ticks, replies, reactions and forwarded messages",
        steps: [
          {
            title: "Message settings in Advanced",
            text: (
              <>
                Open <b>Advanced</b> and you’ll see more settings under each message. <br /> <b>Status</b>: Sending (clock), Sent (one tick), Delivered (two gray ticks) or Read (blue ticks). <br /> <b>Replying to message</b> quotes the message being answered. <br /> <b>Reactions</b>: click the smiley and pick an emoji. <br /> There’s also <b>Edited</b>, <b>Forwarded</b> and <b>View once</b>, for photos or videos that can only be opened once.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-7",
            alt: "The Advanced tab of a WhatsApp block with ticks, a reply, a heart reaction, an edited message, a forwarded message and a view-once photo",
          },
        ],
      },
      {
        id: "whatsapp-status",
        title: "Fake WhatsApp status and status replies",
        steps: [
          {
            title: "Post a status",
            text: (
              <>
                Add a <b>WhatsApp status</b> block, then choose who posts it and when. It can be <b>Colored text</b> or <b>Photos</b>. For text, pick a background color and a font, then drag the text around on the phone. Use <b>Seen by</b> and <b>Views</b> to decide who has seen it.
              </>
            ),
            tip: "The Viewed by list only shows on the phone of whoever posted the status, just like in WhatsApp.",
            shot: "aplikasi/whatsapp/laptop-8",
            alt: "The WhatsApp status editor with serif text on green, shown as a fake status on an iPhone",
          },
          {
            title: "Reply to a status",
            text: (
              <>
                Add a WhatsApp block and write the reply. In <b>Advanced</b>, choose the status under <b>Reply to status</b>. A small preview of the status appears above the message.
              </>
            ),
            tip: "This only works in private chats, and only if the other person already has a status earlier in the story.",
            shot: "aplikasi/whatsapp/laptop-9",
            alt: "A status reply in a fake WhatsApp chat, with a preview of Bagas’s status above the message",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake WhatsApp group chats and polls",
        steps: [
          {
            title: "Make a group and a poll",
            text: (
              <>
                If you add two or more people under <b>Participants</b>, the chat becomes a group. Give it a name. To run a poll, change the message type to <b>Poll</b>, write the question, add the options and choose who voted for what. Turn on <b>Allow multiple selections</b> if people can pick more than one. A group can also be <b>Pinned</b> or <b>Muted</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-10",
            alt: "A fake WhatsApp group for Tower B residents with a poll about sharing the cost of water this week",
          },
          {
            title: "Members who leave and admin-only groups",
            text: (
              <>
                In <b>Advanced</b> → <b>Chat state</b>, choose someone under <b>Left group</b> and the chat says they left. For an announcements-only group, turn on <b>Only admins can send messages</b>.
              </>
            ),
            tip: "The admins-only notice appears on the other members’ phones. The first person in the participant list made the group, so they won’t see it.",
            shot: "aplikasi/whatsapp/laptop-11",
            alt: "Group settings showing that Pak Joko has left and only admins can send messages",
          },
        ],
      },
      {
        id: "video-call",
        title: "WhatsApp voice and video calls",
        steps: [
          {
            title: "Make a voice or video call",
            text: (
              <>
                Add a <b>Video call</b> or <b>Phone</b> block, choose who’s calling whom, then set <b>Apps</b> to WhatsApp. Set the call status, for example Finished, and enter the length. You can add what they say as captions at the bottom of the screen. Afterwards, the call is also listed in their WhatsApp chat.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-12",
            alt: "A Video call block set to WhatsApp, showing a finished call with Mas Bagas 1208",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Deleted messages, typing, online status and disappearing messages",
        steps: [
          {
            title: "Deleted messages and typing",
            text: (
              <>
                Check <b>Cancelled</b> and the message turns into a deleted message. Under <b>Typing indicator at end</b>, choose who is typing below the chat. Under <b>Subtitle below name</b>, set them to online or last seen at a certain time.
              </>
            ),
            tip: "Try deleting a message and showing the same person typing right after it. Readers will wonder what it said.",
            shot: "aplikasi/whatsapp/laptop-13",
            alt: "A fake WhatsApp chat with a deleted message, a 24-hour timer, a past video call, a typing indicator and a draft",
          },
          {
            title: "Disappearing messages and drafts",
            text: (
              <>
                In <b>Chat state</b>, turn on <b>Disappearing messages</b> for 24 hours, 7 days or 90 days, and WhatsApp’s notice appears in the chat. <b>Unsent draft</b> puts text in the message field that the phone owner typed but never sent.
              </>
            ),
          },
          {
            title: "Block someone",
            text: (
              <>
                Under <b>Block</b>, choose who blocked whom. If your character is still making up their mind, turn on <b>Show the “Block?” prompt above the chat</b>.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-14",
            alt: "The question whether to block Mas Bagas 1208 above a fake WhatsApp chat",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Contact names, profile photos, info and chat backgrounds",
        steps: [
          {
            title: "How a contact is saved on the phone",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the phone owner and go to the <b>Contacts</b> tab. Type each name the way it’s saved on that phone, for example “Mas Bagas 1208”. Turn off <b>Saved</b> to show the phone number instead.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-15",
            alt: "The Contacts tab for Kinan’s phone, with Bagas saved as Mas Bagas 1208",
          },
          {
            title: "WhatsApp profile info",
            text: (
              <>
                Choose the character, go to <b>Social media</b> → <b>Add account</b> → WhatsApp and fill in the <b>Bio</b>. This is the info text on their WhatsApp profile.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-16",
            alt: "Bagas’s WhatsApp account with the bio In the office until evening",
          },
          {
            title: "A profile photo just for WhatsApp",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → WhatsApp. Only WhatsApp uses this photo. The other apps keep the main one.
              </>
            ),
            shot: "aplikasi/whatsapp/laptop-17",
            alt: "Profile photos per app, with a separate WhatsApp photo for Bagas",
          },
          {
            title: "WhatsApp chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for WhatsApp under <b>Chat backgrounds by app</b>.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/whatsapp/laptop-18",
            alt: "Chat backgrounds per app for Kinan’s phone, with an image for WhatsApp",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake WhatsApp chat connected to real WhatsApp?",
        a: "No. It only looks like WhatsApp, and it’s meant for fiction like AUs. Nothing is sent, and you don’t need a WhatsApp account.",
      },
      {
        q: "Can I make a fake WhatsApp chat on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. The WhatsApp block has the same settings there as on a laptop, including everything in Advanced.",
      },
      {
        q: "Does it look like WhatsApp on iPhone or on Android?",
        a: "On iPhone. The phone in AU Studio is an iPhone, so chats look the way they do in WhatsApp for iOS.",
      },
      {
        q: "How do I save a fake WhatsApp chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
      {
        q: "Can I make a fake WhatsApp group chat?",
        a: "Yes. Add two or more people under Participants and name the group. You can also add polls, show someone leaving, or let only admins send messages.",
      },
    ],
  },
  {
    slug: "fake-chat-imessage",
    youtube: "p9lLqhD7NEE",
    name: "iMessage",
    icons: ["messages"],
    group: "Chat",
    blocks: ["imessage"],
    summary: "Big emojis, photos, voice notes, tapbacks, unsent messages, message effects, group polls and green SMS bubbles.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat imessage", "fake imessage", "fake imessage for au",
    // "fake chat iphone", "bikin fake chat iphone", "aplikasi fake chat iphone", "imessage group chat fake", "fake sms iphone").
    heading: "How to make a fake iMessage chat on iPhone",
    description:
      "Make a fake iMessage chat for your AU: blue bubbles, photos, voice notes, tapbacks, unsent messages, effects, group polls and green SMS bubbles.",
    keywords: ["fake chat imessage", "fake imessage", "fake imessage for au", "fake chat iphone", "make fake chat on iPhone", "fake chat group imessage", "fake sms iphone"],
    intro:
      "With iMessage, small details do a lot of the work: the word Read under a message, a heart tapback, a bubble that suddenly turns green. This page shows you how to add them to your story, along with photos, message effects and group polls.",
    sections: [
      {
        id: "imessage",
        title: "How to make a fake iMessage chat between two people",
        steps: [
          {
            title: "Add an iMessage block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “imess” and choose <b>iMessage</b>.
              </>
            ),
            shot: "aplikasi/imessage/laptop-1",
            alt: "The Add block menu with “imess” typed in and the iMessage block",
          },
          {
            title: "Choose who’s chatting and write",
            text: (
              <>
                The phone owner is already in the chat. Click <b>Add participant</b> and choose one person. Then click <b>Add message</b>, choose who sends it, type the text and set the date and time. The phone owner’s messages are the blue bubbles on the right.
              </>
            ),
            tip: "A message with only one to three emojis is shown large and without a bubble, just like on an iPhone.",
            shot: "aplikasi/imessage/laptop-2",
            alt: "An iMessage block with three messages, shown as a fake iMessage chat with a large emoji on an iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and more",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <>
                Change <b>Message type</b> to <b>Photos</b>, choose an image and add a caption if you like. For a <b>Video</b>, the image is used as the thumbnail, and you enter the length.
              </>
            ),
            shot: "aplikasi/imessage/laptop-3",
            alt: "A photo of a hallway and a video of the rain in a fake iMessage chat",
          },
          {
            title: "Voice messages and stickers",
            text: (
              <>
                A <b>Voice message</b> only needs a length. For a <b>Sticker</b>, just choose an image.
              </>
            ),
            shot: "aplikasi/imessage/laptop-4",
            alt: "A 0:11 voice message and a sticker in a fake iMessage chat",
          },
          {
            title: "Locations and documents",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check <b>Live</b> if it’s being shared live. <b>Document</b>: type a file name. You can set the size and page count in <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/imessage/laptop-5",
            alt: "The location of Mas Bagas 1208 and a PDF about a power cut in a fake iMessage chat",
          },
          {
            title: "Songs and system info",
            text: (
              <>
                <b>Song</b>: type the title and artist, then choose a cover. <b>System info</b> is the small text in the middle of a chat.
              </>
            ),
            shot: "aplikasi/imessage/laptop-6",
            alt: "A song card for City Lights and system info in a fake iMessage chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Read receipts, tapbacks, replies and unsent messages",
        steps: [
          {
            title: "Message settings in Advanced",
            text: (
              <>
                Open <b>Advanced</b> and you’ll see more settings under each message. <br /> <b>Status</b>: <b>Read</b> shows when the message was read, <b>Sent</b> shows Delivered, and <b>Not delivered</b> adds a red exclamation mark. <br /> <b>Replying to message</b> links it to an earlier message. <br /> <b>Tapback</b>: click the smiley and pick one, for example a heart. <br /> Check <b>Edited</b> for a message that was changed, or <b>Cancelled</b> for one that was unsent. Readers then only see the notice.
              </>
            ),
            tip: "Delivered and Read only appear under the phone owner’s last message, just like on an iPhone.",
            shot: "aplikasi/imessage/laptop-7",
            alt: "The Advanced tab of an iMessage block with a reply, a heart tapback, an edited message, an unsent message and a failed one with a red exclamation mark",
          },
        ],
      },
      {
        id: "efek-pesan",
        title: "Message effects: Slam, Loud, Gentle and Invisible Ink",
        steps: [
          {
            title: "Add an effect",
            text: (
              <>
                In <b>Advanced</b>, choose <b>Slam</b>, <b>Loud</b> or <b>Gentle</b> below the message. Click <b>Replay</b> on the phone to watch it again. <b>Invisible Ink</b> hides the message until someone taps it.
              </>
            ),
            tip: "SMS messages can’t have effects or be edited.",
            shot: "aplikasi/imessage/laptop-8",
            alt: "The Slam effect and Invisible Ink in a fake iMessage chat, with a Replay button",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Silenced notifications, typing and drafts",
        steps: [
          {
            title: "Set what’s going on in the chat",
            text: (
              <>
                These are at the bottom of the block, in <b>Advanced</b>. <br /> <b>Notifications silenced</b>: choose who has silenced their notifications. The chat says so and shows a Notify Anyway button. <br /> <b>Typing indicator at end</b>: shows the typing dots below the chat. <br /> <b>Unsent draft</b>: text the phone owner typed but never sent.
              </>
            ),
            shot: "aplikasi/imessage/laptop-9",
            alt: "A fake iMessage chat saying Mas Bagas 1208 has notifications silenced, with a typing indicator and a draft",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake iMessage group chats and polls",
        steps: [
          {
            title: "Make a group and a poll",
            text: (
              <>
                Add two or more people under <b>Participants</b> and name the group. To run a poll, change the message type to <b>Poll</b>, add the options and choose who voted for what. A group can also be <b>Pinned</b> or <b>Muted</b>.
              </>
            ),
            tip: "Polls in iMessage don’t have a question. Write it as a normal message just before the poll.",
            shot: "aplikasi/imessage/laptop-10",
            alt: "A fake iMessage group called 12th Floor with a poll, Still in the unit or Already in the lobby",
          },
        ],
      },
      {
        id: "sms",
        title: "Green SMS bubbles",
        steps: [
          {
            title: "Switch to SMS",
            text: (
              <>
                Is one of them not on an iPhone? Turn on <b>SMS (green)</b> under Participants. The phone owner’s bubbles go from blue to green, and the message field says Text Message · SMS.
              </>
            ),
            shot: "aplikasi/imessage/laptop-11",
            alt: "A fake SMS chat with Joko Susilo in green bubbles on an iPhone",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Contact names, profile photos and chat backgrounds",
        steps: [
          {
            title: "How a contact is saved on the phone",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the phone owner and go to the <b>Contacts</b> tab. Type each name the way it’s saved on that phone. iMessage, WhatsApp, Phone and FaceTime all use this name.
              </>
            ),
            shot: "aplikasi/imessage/laptop-12",
            alt: "The Contacts tab for Kinan’s phone, with Bagas saved as Mas Bagas 1208",
          },
          {
            title: "A profile photo just for iMessage",
            text: (
              <>
                Choose the character, then go to <b>Profile</b> → <b>Profile pictures by app</b> → <b>Add photo</b> → Messages.
              </>
            ),
            shot: "aplikasi/imessage/laptop-13",
            alt: "Profile photos per app, with a separate Messages photo for Bagas",
          },
          {
            title: "iMessage chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for iMessage under <b>Chat backgrounds by app</b>.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/imessage/laptop-14",
            alt: "Chat backgrounds per app for Kinan’s phone, with an image for iMessage",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake iMessage chat connected to a real iMessage?",
        a: "No. It only looks like Messages on an iPhone, and it’s meant for fiction like AUs. Nothing is sent.",
      },
      {
        q: "Can I make a fake iMessage chat on an Android phone?",
        a: "Yes. AU Studio runs in the browser, so it works on Android, iPhone and laptops. On a phone, open go.hubbit.city. The iMessage block is the same everywhere.",
      },
      {
        q: "How do I get green SMS bubbles?",
        a: "Turn on SMS (green) under Participants in the iMessage block. The phone owner’s bubbles turn green, as if the other person doesn’t have iMessage.",
      },
      {
        q: "Can I make a fake iMessage group chat?",
        a: "Yes. Add two or more people under Participants and name the group. You can also add a poll.",
      },
      {
        q: "How do I save a fake iMessage chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-chat-line",
    youtube: "Bh4eVRNyFoY",
    name: "LINE",
    icons: ["line"],
    group: "Chat",
    blocks: ["line", "video-call"],
    summary: "Big stickers, read labels, unsent messages, LINE video calls and groups with announcements.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat line", "aplikasi fake chat line", "fake line chat",
    // "fake line chat generator", "fake video call line", "fake line call", "fake line message").
    heading: "How to make a fake LINE chat: private chats, groups and video calls",
    description:
      "Make a fake LINE chat for your AU, with read labels, big stickers, unsent messages, group announcements, video calls, names and status messages.",
    keywords: ["fake chat line", "fake chat line application", "fake line chat", "fake chat line au", "fake video call line", "fake line call", "fake chat group line"],
    intro:
      "LINE is where your characters can answer with nothing but a giant sticker, or read a message and say nothing at all. This page walks you through writing a LINE chat, from the first message to video calls, group announcements and the status message on a character’s profile.",
    sections: [
      {
        id: "line",
        title: "How to make a fake LINE chat between two people",
        steps: [
          {
            title: "Add a LINE block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “line” and choose <b>LINE</b>.
              </>
            ),
            shot: "aplikasi/line/laptop-1",
            alt: "The Add block menu with “line” typed in and the LINE block",
          },
          {
            title: "Choose who’s chatting and write",
            text: (
              <>
                The phone owner is already in the chat. Click <b>Add participant</b> and choose one person. Then click <b>Add message</b>, choose who sends it, type the text and set the date and time. The phone owner’s messages are the green bubbles on the right.
              </>
            ),
            shot: "aplikasi/line/laptop-2",
            alt: "A LINE block with three messages between Kinan and Rere, shown as a fake LINE chat on an iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and more",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <>
                Change <b>Message type</b> to <b>Photos</b>, choose an image and add a caption if you like. For a <b>Video</b>, the image is used as the thumbnail, and you enter the length.
              </>
            ),
            shot: "aplikasi/line/laptop-3",
            alt: "A photo of the martabak order and a video of the rain in a fake LINE chat",
          },
          {
            title: "Voice notes and big stickers",
            text: (
              <>
                A <b>Voice message</b> only needs a length. For a <b>Sticker</b>, choose an image. It’s shown large and without a bubble, the way LINE does it.
              </>
            ),
            shot: "aplikasi/line/laptop-4",
            alt: "A 0:09 voice note and a large sticker in a fake LINE chat",
          },
          {
            title: "Locations and documents",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check <b>Live</b> if the character is on the move. <b>Document</b>: type a file name. You can set the size and page count in <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/line/laptop-5",
            alt: "The live location of Teras Kemuning Cafe and a 12-page PDF in a fake LINE chat",
          },
          {
            title: "Songs and system info",
            text: (
              <>
                <b>Song</b>: type the title and artist, then choose a cover. <b>System info</b> is the small text in the middle of a chat, for example “Rere changed the chat background”.
              </>
            ),
            shot: "aplikasi/line/laptop-6",
            alt: "A song card for City Lights and system info in a fake LINE chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Read labels, replies, reactions and unsent messages",
        steps: [
          {
            title: "Message settings in Advanced",
            text: (
              <>
                Open <b>Advanced</b> and you’ll see more settings under each message. <br /> <b>Status</b>: the word <b>Read</b> only appears next to the phone owner’s message if the status is Read. Choose Sent to hide it. <br /> <b>Replying to message</b> quotes the message being answered. <br /> <b>Reactions</b>: click the smiley and pick an emoji. <br /> Check <b>Edited</b> for a message that was changed, or <b>Cancelled</b> for one that was unsent. The chat then shows a notice instead.
              </>
            ),
            shot: "aplikasi/line/laptop-7",
            alt: "The Advanced tab of a LINE block with an unread message, a reply, a laughing reaction, an edited message and an unsent one",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake LINE video calls and call history",
        steps: [
          {
            title: "Make a LINE video call",
            text: (
              <>
                Add a <b>Video call</b> block, or <b>Phone</b> for a voice call. Choose who’s calling whom, then set <b>Apps</b> to LINE. Set the status, for example Finished, and enter the length. You can add what they say as captions at the bottom of the screen.
              </>
            ),
            shot: "aplikasi/line/laptop-8",
            alt: "A finished LINE video call with Renata Wijaya that lasted 3:24",
          },
          {
            title: "The call in the chat",
            text: (
              <>
                The next LINE block between the same people shows the call in the chat, for example “Video call 3:24”. You don’t have to add it yourself.
              </>
            ),
            tip: "This works in private chats, for calls that were finished, missed or rejected.",
            shot: "aplikasi/line/laptop-9",
            alt: "A 3:24 video call listed in a fake LINE chat",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake LINE group chats and announcements",
        steps: [
          {
            title: "Make a group with an announcement",
            text: (
              <>
                Add two or more people under <b>Participants</b> and name the group. In <b>Advanced</b>, check <b>Announcement</b> on a message to stick it to the top of the chat. Under <b>Read</b>, enter how many members have read a message. A group can also be <b>Pinned</b> or <b>Muted</b>.
              </>
            ),
            tip: "If you check Announcement on several messages, the last one is shown.",
            shot: "aplikasi/line/laptop-10",
            alt: "A fake LINE group called Tower B Children with Friday’s dinner announced at the top",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Names, status messages, profile photos and chat backgrounds",
        steps: [
          {
            title: "LINE name and status message",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → LINE. Fill in the <b>Display name</b>, and use <b>Bio</b> for the status message.
              </>
            ),
            tip: "LINE chats use the display name of the LINE account, not the name saved in the phone’s contacts.",
            shot: "aplikasi/line/laptop-11",
            alt: "Renata Wijaya’s LINE account with the display name Rere and a status message about a deadline",
          },
          {
            title: "A profile photo just for LINE",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → LINE.
              </>
            ),
            shot: "aplikasi/line/laptop-12",
            alt: "Profile photos per app, with a separate LINE photo for Rere",
          },
          {
            title: "LINE chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for LINE under <b>Chat backgrounds by app</b>.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/line/laptop-13",
            alt: "Chat backgrounds per app for Kinan’s phone, with a photo of the sky for LINE",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake LINE chat connected to real LINE?",
        a: "No. It only looks like LINE, and it’s meant for fiction like AUs. Nothing is sent, and you don’t need a LINE account.",
      },
      {
        q: "Can I make a fake LINE video call?",
        a: "Yes. Add a Video call block, set the app to LINE, then choose the caller, status and length. For a voice call, use the Phone block.",
      },
      {
        q: "Why is the name in the LINE chat different from the contact name?",
        a: "Because LINE uses the name on the account, not the one in your contacts. You can change it under Characters → Social media → LINE.",
      },
      {
        q: "Can I make a fake LINE chat on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. The LINE block has the same settings there as on a laptop, including everything in Advanced.",
      },
      {
        q: "How do I save a fake LINE chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-chat-kakaotalk",
    youtube: "skBNFf6eNgo",
    name: "KakaoTalk",
    icons: ["kakaotalk"],
    group: "Chat",
    blocks: ["kakaotalk", "phone-call", "video-call"],
    summary: "The yellow number 1, big stickers, typing indicators, voice and video calls, and groups with announcements.",
    // Google autocomplete Indonesia: fake chat kakaotalk, fake kakaotalk chat maker, generator, app, iOS.
    heading: "How to make a fake KakaoTalk chat: private chats, groups and calls",
    description: "Make fake KakaoTalk chats for your AU with the yellow “1”, big stickers, voice notes, group announcements, voice and video calls, and chat backgrounds.",
    keywords: ["fake chat kakaotalk", "fake kakaotalk chat maker", "fake kakaotalk chat generator", "fake kakaotalk chat app", "kakaotalk fake chat ios", "fake video call kakaotalk"],
    intro: "If you’ve watched enough K-dramas, you know the feeling of that little yellow 1 that won’t go away. It means the message still hasn’t been read. This page shows you how to use it in a KakaoTalk chat, plus stickers, calls, group announcements and character profiles.",
    sections: [
      {
        id: "kakaotalk",
        title: "How to make a fake KakaoTalk chat between two people",
        steps: [
          {
            title: "Add a KakaoTalk block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “kakaotalk” and choose <b>KakaoTalk</b>.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-1",
            alt: "The Add block menu with “kakaotalk” typed in and the KakaoTalk block",
          },
          {
            title: "Choose who’s chatting and write",
            text: (
              <>
                The phone owner is already in the chat. Click <b>Add participant</b> and choose one person. Then click <b>Add message</b>, choose who sends it, type the text and set the date and time. The phone owner’s messages are the yellow bubbles on the right.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-2",
            alt: "A KakaoTalk block with three messages between Kinan and Rere, shown as a fake KakaoTalk chat on an iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and more",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <>
                Change <b>Message type</b> to <b>Photos</b>, choose an image and add a caption if you like. For a <b>Video</b>, the image is used as the thumbnail, and you enter the length.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-3",
            alt: "A photo and a video of Myeongdong in a fake KakaoTalk chat",
          },
          {
            title: "Voice notes and big stickers",
            text: (
              <>
                A <b>Voice message</b> only needs a length. For a <b>Sticker</b>, choose an image. It’s shown large and without a bubble.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-4",
            alt: "A voice note and a large sticker in a fake KakaoTalk chat",
          },
          {
            title: "Locations and documents",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check <b>Live</b> if the character is on the move. <b>Document</b>: type a file name. You can set the size in <b>Advanced</b>.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-5",
            alt: "A live location in Myeongdong, Seoul and a PDF in a fake KakaoTalk chat",
          },
          {
            title: "Songs and system info",
            text: (
              <>
                <b>Song</b>: type the title and artist, then choose a cover. <b>System info</b> is the small text in the middle of a chat, for example “Rere changed her profile photo”.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-6",
            alt: "A song card for First Snow and system info in a fake KakaoTalk chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "The yellow 1, replies, reactions and deleted messages",
        steps: [
          {
            title: "Set the yellow 1 and more in Advanced",
            text: (
              <>
                Open <b>Advanced</b>. Set a message from the phone owner to <b>Sent</b> and the yellow 1 appears next to it. Set it to <b>Read</b> and the 1 is gone. <br />You can also check <b>Edited</b>, choose what a message answers under <b>Replying to message</b>, or click the smiley to add a reaction. <br />Check <b>Cancelled</b> to delete a message. For documents, this is where you set the file size.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-7",
            alt: "Advanced settings next to a fake KakaoTalk chat with yellow numbers, a reply, a reaction, an edited message and a deleted one",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Fake KakaoTalk voice calls",
        steps: [{ title: "Make a KakaoTalk voice call", text: (
              <>
                Add a <b>Phone</b> block, choose who’s calling whom, set <b>Apps</b> to KakaoTalk, then set the status and length.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-9", alt: "The editor for a KakaoTalk voice call next to the call screen" }],
      },
      {
        id: "video-call",
        title: "Fake KakaoTalk video calls",
        steps: [{ title: "Make a KakaoTalk video call", text: (
              <>
                Add a <b>Video call</b> block, choose who’s calling whom, set <b>Apps</b> to KakaoTalk, then set the status and length.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-8", alt: "The editor for a KakaoTalk video call next to the call screen" }],
      },
      {
        id: "grup",
        title: "Fake KakaoTalk group chats and announcements",
        steps: [
          { title: "Make a group with an announcement", text: (
              <>
                Add two or more people and name the group. In <b>Advanced</b>, check <b>Announcement</b> on a message to stick it to the top of the chat. In a group, the yellow number shows how many members haven’t read the phone owner’s message yet. Turn on <b>Pinned</b> to keep the group at the top of the chat list.
              </>
            ), shot: "aplikasi/kakaotalk/laptop-10", alt: "A fake KakaoTalk group with an announcement and yellow numbers" },
          { title: "Typing indicators", text: (
              <>
                In <b>Advanced</b>, choose someone under <b>Typing indicator</b> and the typing dots appear in the chat.
              </>
            ), tip: "The dots only show while this is the last block on screen.", shot: "aplikasi/kakaotalk/laptop-11", alt: "The typing indicator set to Rere in a KakaoTalk block" },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Names, status messages, profile photos and chat backgrounds",
        steps: [
          {
            title: "KakaoTalk name and status message",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → KakaoTalk. Fill in the <b>Display name</b>, and use <b>Bio</b> for the status message.
              </>
            ),
            tip: "Both show up on the character’s KakaoTalk profile.",
            shot: "aplikasi/kakaotalk/laptop-12",
            alt: "Renata Wijaya’s KakaoTalk account with the display name Rere and a status message saying she’s in Seoul",
          },
          {
            title: "A profile photo just for KakaoTalk",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → KakaoTalk.
              </>
            ),
            shot: "aplikasi/kakaotalk/laptop-13",
            alt: "Profile photos per app, with a separate KakaoTalk photo for Rere",
          },
          {
            title: "KakaoTalk chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for KakaoTalk under <b>Chat backgrounds by app</b>.
              </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/kakaotalk/laptop-14",
            alt: "Chat backgrounds per app for Kinan’s phone, with a photo of Seoul for KakaoTalk",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake KakaoTalk chat connected to real KakaoTalk?",
        a: "No. It only looks like KakaoTalk, and it’s meant for fiction like AUs. Nothing is sent, and you don’t need a KakaoTalk account.",
      },
      {
        q: "Can I make a fake KakaoTalk video call?",
        a: "Yes. Add a Video call block, set the app to KakaoTalk, then choose the caller, status and length. For a voice call, use the Phone block.",
      },
      {
        q: "What does the yellow 1 mean in KakaoTalk?",
        a: "It means the other person hasn’t read the message yet. In a group, the number tells you how many members haven’t read it. To hide it, set the message to Read.",
      },
      {
        q: "Can I make a fake KakaoTalk chat on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. The KakaoTalk block has the same settings there as on a laptop, including everything in Advanced.",
      },
      {
        q: "How do I save a fake KakaoTalk chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-instagram",
    youtube: "JZdf614K1wM",
    name: "Instagram",
    icons: ["instagram"],
    group: "Social media",
    blocks: ["instagram-post", "social-comments", "direct-message", "instagram-note", "social-follow", "social-profile"],
    summary: "Posts, carousels, reels, stories with stickers, comments, DMs, notes, follow notifications and profiles.",
    // Keywords: Google Indonesia autocomplete (fake Instagram post, chat, comment, story maker, fake chat Instagram iOS).
    heading: "How to make a fake Instagram for your AU: posts, stories, DMs and profiles",
    description: "Make fake Instagram posts, reels, stories with polls, DMs, comments, notes, follow notifications and profiles for the characters in your AU.",
    keywords: ["fake instagram", "fake instagram post", "fake chat instagram", "fake instagram chat maker", "fake instagram story maker", "fake instagram comments", "fake chat instagram ios", "fake instagram dm"],
    intro: "A photo with a caption that’s clearly about someone, a story posted at 2 a.m., a DM request from a stranger. A lot can happen on Instagram in an AU. This page covers each part you can make: posts, reels, stories, comments, DMs, notes and profiles. You don’t have to use them all, so jump to the one your scene needs.",
    sections: [
      {
        id: "instagram-post",
        title: "How to make fake Instagram posts, carousels, reels and stories",
        steps: [
          {
            title: "Add an Instagram post block",
            text: (
              <>
                Open the scene, click <b>Add block</b>, search for “instagram” and choose <b>Instagram post</b>. Under <b>Account</b>, choose who’s posting.
              </>
            ),
            shot: "aplikasi/instagram/laptop-1",
            alt: "The Add block menu with “instagram” typed in and the Instagram post block",
          },
          {
            title: "Feed posts and carousels",
            text: (
              <>
                Set <b>Type</b> to <b>Feed post</b>, choose an image, write the <b>Caption</b> and set the time. Add more images to turn it into a carousel.
              </>
            ),
            shot: "aplikasi/instagram/laptop-2",
            alt: "The editor for a feed post by Bagas with two images and a caption, next to the Instagram preview",
          },
          {
            title: "Photo size and details in Advanced",
            text: (
              <>
                In <b>Advanced</b>, crop the photo to 1:1, 4:5 or 3:2, and enter the location, likes, comments, reposts and shares. You can also add a song, a collaborator, tagged people, and the names of people who liked or reposted it. For something more private, turn on <b>Close friends only</b> or <b>Hide like count</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-3",
            alt: "Advanced settings for an Instagram post: ratio, location, numbers, song and collaborator",
          },
          {
            title: "Comments on a post",
            text: (
              <>
                Click <b>Add comment</b>, choose who’s commenting and write it. Click <b>Reply</b> to answer a comment. You can set the <b>Likes</b> on each one.
              </>
            ),
            shot: "aplikasi/instagram/laptop-4",
            alt: "A comment by Rere and a reply from Bagas on an Instagram post",
          },
          {
            title: "Reels",
            text: (
              <>
                Add another <b>Instagram post</b> block and set <b>Type</b> to <b>Reel</b>. Choose an image and write the caption.
              </>
            ),
            shot: "aplikasi/instagram/laptop-5",
            alt: "The editor for a reel by Pak Joko next to the reel on the phone",
          },
          {
            title: "Instagram stories",
            text: (
              <>
                Set <b>Type</b> to <b>Story</b> and choose an image. The caption becomes the text on the story.
              </>
            ),
            shot: "aplikasi/instagram/laptop-6",
            alt: "The editor for a story by Kinan with a martabak photo and text",
          },
          {
            title: "Stickers and other story settings",
            text: (
              <>
                In <b>Advanced</b>, change the font, color, background and alignment of the text. Use <b>Mention people (@ sticker)</b> to tag someone, add a song, or make a <b>Poll sticker</b> with options and voters. You can drag stickers around on the phone. <b>Seen by</b> and <b>Viewer count</b> control who has seen the story, and <b>Close friends only</b> adds the green ring.
              </>
            ),
            shot: "aplikasi/instagram/laptop-7",
            alt: "An Instagram story with a mention, a song and a poll, next to its Advanced settings",
          },
          {
            title: "Answer a question in a story",
            text: (
              <>
                Under <b>Answer a question</b>, type the sticker title and the question. Write the answer in <b>Caption</b>. The name of the person who asked is optional. It’s only a note for you.
              </>
            ),
            shot: "aplikasi/instagram/laptop-8",
            alt: "A story by Rere with a question sticker and her answer",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Instagram comments that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                Want a comment to arrive later in the story? Add a <b>Comments</b> block, choose Instagram and the post, then write the comments and replies.
              </>
            ),
            shot: "aplikasi/instagram/laptop-9",
            alt: "The Comments block linked to Bagas’s Instagram post",
          },
        ],
      },
      {
        id: "direct-message",
        title: "How to make a fake Instagram DM",
        steps: [
          {
            title: "Write a DM",
            text: (
              <>
                Add a <b>Direct message</b> block, choose Instagram and then who they’re talking to. Click <b>Add message</b>, choose the sender and set the time. A message can be text, a photo, a voice message, a sticker or a shared post.
              </>
            ),
            shot: "aplikasi/instagram/laptop-10",
            alt: "The Direct message editor with text and other types of Instagram messages",
          },
          {
            title: "Story replies and other details in Advanced",
            text: (
              <>
                Open <b>Advanced</b>. Under <b>Reply to story</b>, choose the story being answered. <b>Replying to message</b> quotes a message, and the smiley adds a reaction. Set the status to <b>Read</b> to show Seen. You can also check <b>Edited</b> or <b>Cancelled</b>, or choose who’s typing under <b>Typing indicator</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-11",
            alt: "An Instagram DM with a reply, a reaction, an edited message and a typing indicator, next to its Advanced settings",
          },
          {
            title: "Instagram group chats",
            text: (
              <>
                Add two or more people, name the group and write the messages. You can make the chat <b>Pinned</b> or <b>Muted</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-12",
            alt: "The editor for an Instagram group called Tower B Children with three members",
          },
          {
            title: "Message requests",
            text: (
              <>
                For a DM from someone your character doesn’t know, turn on <b>Message request</b> and choose the sender. It then arrives as a request.
              </>
            ),
            shot: "aplikasi/instagram/laptop-13",
            alt: "An Instagram message request from Pak Joko",
          },
        ],
      },
      {
        id: "instagram-note",
        title: "Fake Instagram notes",
        steps: [
          {
            title: "Notes with songs and close friends",
            text: (
              <>
                Add an <b>Instagram Notes</b> block, choose the account and write up to 60 characters. You can add notes for other characters too. A note can have a song, or be for <b>Close friends only</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-14",
            alt: "Instagram Direct with notes from Kinan, Rere and Bagas",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Instagram follow notifications",
        steps: [
          {
            title: "Someone starts following",
            text: (
              <>
                Add a <b>New follow</b> block, choose Instagram, then who follows whom. Set the time.
              </>
            ),
            shot: "aplikasi/instagram/laptop-15",
            alt: "The follow notification editor for Bagas following Kinan on Instagram",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake Instagram profiles",
        steps: [
          {
            title: "Open a profile and fill the grid",
            text: (
              <>
                Add an <b>Open profile</b> block, then choose Instagram and the character. Click <b>Autofill</b> to fill the grid with older photos.
              </>
            ),
            shot: "aplikasi/instagram/laptop-16",
            alt: "Bagas’s Instagram profile with a photo grid",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Accounts, profile photos and the story row",
        steps: [
          {
            title: "Username, bio, followers and blue tick",
            text: (
              <>
                In the <b>Characters</b> menu, choose a character, then go to <b>Social media</b> → <b>Add account</b> → Instagram. Fill in the handle, display name, bio, followers and following. You can also make the account <b>Verified</b> or <b>Private</b>.
              </>
            ),
            shot: "aplikasi/instagram/laptop-17",
            alt: "Bagas’s Instagram account settings with a bio and a blue tick",
          },
          {
            title: "A profile photo just for Instagram",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b>, click <b>Add photo</b>, choose Instagram and pick an image.
              </>
            ),
            shot: "aplikasi/instagram/laptop-18",
            alt: "A separate Instagram profile photo for Bagas",
          },
          {
            title: "Fill the story row on the home feed",
            text: (
              <>
                Choose the phone owner and open their Instagram account under <b>Social media</b>. <b>Fill story row</b> adds other characters to the top of the home feed as stories they’ve already watched. Click <b>Save</b> when you’re done.
              </>
            ),
            shot: "aplikasi/instagram/laptop-19",
            alt: "The Fill story row setting in Kinan’s Instagram account",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is the fake Instagram in AU Studio connected to the real Instagram?",
        a: "No. It only looks like Instagram, and it’s meant for fiction like AUs. Nothing you make here is posted or sent.",
      },
      {
        q: "How do I make a fake Instagram DM?",
        a: "Add a Direct message block, choose Instagram and who they’re talking to, then write the messages. Group chats, story replies, reactions and typing indicators work too.",
      },
      {
        q: "Can I make a fake Instagram story with a poll?",
        a: "Yes. In the Instagram post block, set the type to Story and open Advanced. That’s also where you add mentions, songs and viewers.",
      },
      {
        q: "Can I make fake Instagram posts on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. The Instagram blocks have the same settings there as on a laptop.",
      },
      {
        q: "How do I save a fake Instagram post as an image?",
        a: "Click Download PNG above the phone and pick a size. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-tweet-x",
    youtube: "IUvOJ_A6MGM",
    name: "X",
    icons: ["x"],
    group: "Social media",
    blocks: ["tweet", "social-comments", "x-trending", "social-follow", "direct-message", "social-profile"],
    summary: "Posts with photos and numbers, threads, quotes, polls, trends, DMs and profiles with ticks.",
    // Google autocomplete Indonesia: fake tweet iPhone, generator, web, fake Twitter untuk AU, post, chat.
    heading: "How to make a fake tweet on X (Twitter) for your AU: posts, threads and DMs",
    description: "Make a fake tweet on X (Twitter) for your AU, with photos, threads, quotes, polls, trends, DMs and profiles with a blue tick.",
    keywords: ["fake tweets", "fake tweet generator", "fake tweet iphone", "fake tweet web", "fake twitter for au", "fake twitter post", "fake twitter generator", "fake twitter chat", "fake tweets ios"],
    intro: "AUs grew up on Twitter, so your characters probably have accounts there too. This page shows you how to write their tweets and everything around them: replies that pile up, a quote tweet with a bit of attitude, a trending topic, or a DM nobody else is supposed to see.",
    sections: [
      {
        id: "tweet",
        title: "How to make a fake tweet on X (Twitter)",
        steps: [
          {
            title: "Add a Tweet block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, search for “tweet” and choose <b>Tweet</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-1",
            alt: "The Add block menu with “tweet” typed in and the X blocks",
          },
          {
            title: "Write a tweet with photos",
            text: (
              <>
                Under <b>Account</b>, choose who’s tweeting. Write the text and hashtags in <b>Content</b> and set the time. To add photos, click the <b>Media</b> box. A tweet can have up to four.
              </>
            ),
            shot: "aplikasi/x/laptop-2",
            alt: "The editor for a tweet by Bagas with two plant photos, next to the post on X",
          },
          {
            title: "Set likes, reposts and views in Advanced",
            text: (
              <>
                In <b>Advanced</b>, enter the number of <b>Replies</b>, <b>Reposts</b>, <b>Quotes</b>, <b>Like</b>, <b>Views</b> and <b>Bookmarks</b>. To show that someone reposted it, choose them under <b>Reposted by</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-3",
            alt: "The numbers in Advanced next to a preview of the tweet",
          },
          {
            title: "Who can reply, community notes and pinned tweets",
            text: (
              <>
                Under <b>Who can reply</b>, choose everyone, accounts the author follows, verified accounts or only people mentioned. <b>Liked by</b> sends the author a notification. You can also write a <b>Community note</b>, or turn on <b>Pinned to profile</b> to keep the tweet at the top of the profile.
              </>
            ),
            shot: "aplikasi/x/laptop-4",
            alt: "Advanced settings for a community note, who can reply and a pinned tweet",
          },
          {
            title: "Add replies",
            text: (
              <>
                Under <b>Replies</b>, click <b>Add reply</b>, choose who’s replying and write the text. Each reply has its own date, time, numbers and photos. Click <b>Reply</b> to answer a specific one. On the phone, tap <b>Relevant</b> to change the order.
              </>
            ),
            shot: "aplikasi/x/laptop-5",
            alt: "A reply from Kinan and an answer from Bagas under a fake tweet",
          },
          {
            title: "Tweets longer than 280 characters",
            text: (
              <>
                Just keep typing in the Tweet block. Past 280 characters, the timeline cuts the tweet off and readers can tap <b>Show more</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-6",
            alt: "A long fake tweet in the editor and on the timeline",
          },
          {
            title: "Videos",
            text: (
              <>
                Choose an image in <b>Media</b> and enter a <b>Video duration (seconds)</b> to make it look like a video. Set it to 0 for a normal photo.
              </>
            ),
            shot: "aplikasi/x/laptop-7",
            alt: "The tweet editor with one plant photo and a video length",
          },
          {
            title: "Make a thread",
            text: (
              <>
                Add another <b>Tweet</b> block from the same account and choose the first tweet under <b>Reply to post</b>. That makes it a thread. If the account is someone else’s, it’s a reply.
              </>
            ),
            shot: "aplikasi/x/laptop-8",
            alt: "A thread by Bagas, with one tweet replying to his earlier one",
          },
          {
            title: "Quote or delete a tweet",
            text: (
              <>
                To quote a tweet, write the new one, then choose the original under <b>Quote post</b> in Advanced. To make a tweet disappear, turn on <b>Deleted by author</b> and set when it’s deleted in the story.
              </>
            ),
            shot: "aplikasi/x/laptop-9",
            alt: "The editor for a quote tweet by Rere with the delete settings",
          },
          {
            title: "Make a poll",
            text: (
              <>
                Write the question in <b>Content</b> and turn on <b>Poll</b> in Advanced. Add two to four options, the number of votes and who voted. Each character gets one vote. Set when the poll closes under <b>Ends at</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-10",
            alt: "A poll tweeted by Kinan with votes from Bagas, Rere and Pak Joko",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Replies that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                To let replies arrive later in the story, add a <b>Comments</b> block. Choose X and the tweet, then write the reply.
              </>
            ),
            shot: "aplikasi/x/laptop-11",
            alt: "The Comments block linked to Bagas’s tweet about his plant",
          },
        ],
      },
      {
        id: "x-trending",
        title: "Make a fake trends list on X (Twitter)",
        steps: [
          {
            title: "Get a topic trending",
            text: (
              <>
                Add an <b>X trends</b> block. Fill in the location, time, topics and categories. In <b>Advanced</b>, you can add the number of posts and related trends. Use the arrows to change the ranking. On the phone, tap a topic to see its search results.
              </>
            ),
            shot: "aplikasi/x/laptop-12",
            alt: "The X trends editor and a list of trends in Indonesia with a plant hashtag",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Follow notifications on X",
        steps: [
          {
            title: "Someone starts following",
            text: (
              <>
                Add a <b>New follow</b> block, choose X, then who follows whom. Set the time. The person being followed gets the notification on their phone.
              </>
            ),
            shot: "aplikasi/x/laptop-13",
            alt: "A notification that Bagas followed Kinan on X",
          },
        ],
      },
      {
        id: "direct-message",
        title: "How to make a fake DM on X (Twitter)",
        steps: [
          {
            title: "Write a DM and share a tweet",
            text: (
              <>
                Add a <b>Direct message</b> block, choose the participants and set <b>Apps</b> to X. Click <b>Add message</b>, choose the sender, then write the message and set the time. To share one of your tweets, change the type to <b>Post</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-14",
            alt: "The X DM editor with private messages and a shared tweet",
          },
          {
            title: "Photos, videos, voice messages and stickers",
            text: (
              <>
                For <b>Photos</b>, choose an image and add a caption if you like. A <b>Video</b> needs a thumbnail and a length. A <b>Voice message</b> only needs a length, and a <b>Sticker</b> only needs an image.
              </>
            ),
            shot: "aplikasi/x/laptop-15",
            alt: "An X DM with a plant photo, a video, a voice message and a sticker",
          },
          {
            title: "Locations, songs, documents and system info",
            text: (
              <>
                For a <b>Location</b>, type the name of the place. For a <b>Song</b>, type the title and artist. A <b>Document</b> needs a file name, and you can set its size and pages in Advanced. Use <b>System info</b> for things like a missed call.
              </>
            ),
            shot: "aplikasi/x/laptop-16",
            alt: "An X DM with a location, a song, a document and system info",
          },
          {
            title: "Replies, reactions, status and typing indicators",
            text: (
              <>
                In <b>Advanced</b>, you can choose which message is being answered, set the message status, check <b>Edited</b>, or click the smiley to react. Check <b>Cancelled</b> to delete a message. To show someone typing, choose them under <b>Typing indicator</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-17",
            alt: "An X DM with a reply, a reaction, an edited message and a typing indicator, next to its Advanced settings",
          },
          {
            title: "Message requests",
            text: (
              <>
                Turn on <b>Message request</b> for a DM from a stranger. Your character has to accept it before the chat starts.
              </>
            ),
            shot: "aplikasi/x/laptop-18",
            alt: "An X message request from Pak Joko",
          },
          {
            title: "Group DMs",
            text: (
              <>
                Add two or more people and name the group. You can make it <b>Pinned</b> or <b>Muted</b>.
              </>
            ),
            shot: "aplikasi/x/laptop-19",
            alt: "The editor for an X group chat with three members",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake X (Twitter) profiles",
        steps: [
          {
            title: "Open a profile and add older tweets",
            text: (
              <>
                Add an <b>Open profile</b> block, then choose X and the character. Click <b>Autofill</b> to add older tweets without making a block for each one. You can also upload photos, choose them from your assets, or use <b>Write in bulk</b> to type one tweet per line.
              </>
            ),
            shot: "aplikasi/x/laptop-20",
            alt: "Bagas’s X profile next to the list of older tweets in the editor",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "X account, blue tick and profile photo",
        steps: [
          {
            title: "Account, tick and cover photo",
            text: (
              <>
                Go to <b>Characters</b> → <b>Social media</b> and open the X account. Fill in the handle, display name, bio, followers and following. Turn on <b>Verified</b> for a blue, gold or gray tick, or <b>Private</b> for a locked account. You can also set the cover photo, location, link and the month they joined.
              </>
            ),
            shot: "aplikasi/x/laptop-21",
            alt: "Bagas’s X account settings with a blue tick, bio, followers and cover photo",
          },
          {
            title: "A profile photo just for X",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → X and pick an image. Click <b>Save</b> when you’re done.
              </>
            ),
            shot: "aplikasi/x/laptop-22",
            alt: "A separate X profile photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Are fake tweets in AU Studio connected to real X?",
        a: "No. They only look like posts on X, and they’re meant for fiction like AUs. Nothing is posted to X.",
      },
      {
        q: "How do I make a fake Twitter thread?",
        a: "Add several Tweet blocks from the same account. In each one, choose the tweet before it under Reply to post.",
      },
      {
        q: "Can I make a fake tweet with photos or a poll?",
        a: "Yes. Add photos under Media. For a poll, turn on Poll in Advanced and fill in the options, votes and end time.",
      },
      {
        q: "Can I make a fake tweet on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. Tweets, DMs and X profiles have the same settings there as on a laptop.",
      },
      {
        q: "How do I save a fake tweet as an image?",
        a: "Click Download PNG above the phone and pick a size. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },

  ...additionalAppTutorials,
];

export const readyApps = appTutorials;
