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
    summary: "Private and group chats, photos, voice notes, blue ticks, deleted messages, WhatsApp status, video calls, even contact names and chat backgrounds.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat wa", "fake chat whatsapp", "fake chat wa iphone",
    // "fake chat grup wa iphone", "fake chat whatsapp status", "fake status wa", "fake chat whatsapp pc", "template fake chat wa").
    heading: "How to make a fake WhatsApp chat: private chat, group and status",
    description:
      "Make fake WhatsApp chats on iPhone in AU Studio, with private and group chats, photos, voice notes, blue checkmarks, deleted messages, statuses and video calls.",
    keywords: ["fake WhatsApp chat", "fake chat whatsapp", "how to make a fake WhatsApp chat", "fake WhatsApp chat iphone", "fake wa group chat", "fake wa status", "fake WhatsApp chat au"],
    intro:
      "Fake chat WhatsApp (fake WhatsApp chat) is a simulation of the WhatsApp chat display for fictional stories like AU. In AU Studio, you write the conversation from your laptop or phone, and the results immediately appear on the iPhone screen complete with blue ticks, photos, voice notes, and WhatsApp status. This guide covers all the features one by one, from private and group chats to deleted message tricks.",
    sections: [
      {
        id: "whatsapp",
        title: "How to make a fake private WhatsApp chat",
        steps: [
          {
            title: "Add WhatsApp block",
            text: (
              <> Open the scene seen on your character's phone, click <b>Add block</b>, type “whats”, then select <b>WhatsApp</b>. In the same menu there are also <b>WhatsApp status</b> and <b>Video call</b>. </>
            ),
            shot: "aplikasi/whatsapp/laptop-1",
            alt: "Menu Add block with whats search: block WhatsApp, WhatsApp Status, and Video call",
          },
          {
            title: "Select a chat partner and write the message",
            text: (
              <> Phone owners have automatically participated. Click <b>Add participant</b> and select one person for private chat. Click <b>Add message</b>, select the sender, write the content, then set the date and time. The phone preview on the right immediately displays a fake WhatsApp chat on the iPhone, complete with the "Today" label and encryption notification. </>
            ),
            tip: "The next WhatsApp block in the scene automatically continues the same chat, so one long conversation can be split into several screens.",
            shot: "aplikasi/whatsapp/laptop-2",
            alt: "WhatsApp block containing three messages between Kinan and Bagas, appears as fake WhatsApp chat on iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and other types of messages",
        steps: [
          {
            title: "Photos and albums",
            text: (
              <> Change <b>Message type</b> to <b>Photos</b>, select the image, then write a description if necessary. Add the second to fourth photos to make an album. Fill in <b>Other photos</b> to display “+3” in the last photo, just like the original WhatsApp album. </>
            ),
            shot: "aplikasi/whatsapp/laptop-3",
            alt: "Order a martabak photo and an album of four photos with a +3 sign in the fake WhatsApp chat",
          },
          {
            title: "Videos, voice notes and stickers",
            text: (
              <> <b>Video</b> uses an image as a trailer, then fills in the duration. <b>Voice message</b> (voice note) just fill in the duration. <b>Sticker</b> just select the image, and it appears without chat balloons. </>
            ),
            shot: "aplikasi/whatsapp/laptop-4",
            alt: "Long video messages, voice notes 0:14, and stickers in fake WhatsApp chat",
          },
          {
            title: "Locations and documents",
            text: (
              <> <b>Location</b>: write the name of the place, then check <b>Live</b> for the current location being shared. <b>Document</b>: write the name of the file, for example "Menu martabak.pdf". The file size and number of pages are entered in <b>Advanced</b>. </>
            ),
            shot: "aplikasi/whatsapp/laptop-5",
            alt: "Current location of Kemuning Tower B and three-page PDF document in fake WhatsApp chat",
          },
          {
            title: "Contacts, songs and system info",
            text: (
              <> <b>Contacts</b>: select the person whose contacts are shared, and the Send message button appears. <b>Song</b>: write the title and artist, then choose the cover. <b>System info</b> is small text in the middle of the chat, for example "Good luck pinning messages". </>
            ),
            shot: "aplikasi/whatsapp/laptop-6",
            alt: "Joko Susilo contacts, song cards, and system info in the middle of fake WhatsApp chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Blue ticks, replies, reactions and forwarded messages",
        steps: [
          {
            title: "Settings for each message in Advanced",
            text: (
              <> Move to <b>Advanced</b>. Below each message are additional settings: <br /> <b>Status</b>: Sent (clock icon), Sent (one tick), Received (two gray ticks), or Read (blue tick). <br /> <b>Replying to message</b>: the message appears with a quote from the message being replied to. <br /> <b>Reactions</b>: click the smile icon and select an emoji. <br /> <b>Edited</b>, <b>Forwarded</b>, and <b>View once</b> for photos or videos that can only be opened once. </>
            ),
            shot: "aplikasi/whatsapp/laptop-7",
            alt: "Advanced tab blocks WhatsApp: tick status, replies, heart reactions, Edited labels, forwarded messages, and one-view photos",
          },
        ],
      },
      {
        id: "whatsapp-status",
        title: "Fake WhatsApp status and status reply",
        steps: [
          {
            title: "Create WhatsApp status",
            text: (
              <> Add <b>WhatsApp status</b> block, then select the status maker and time. The type can be <b>Colored text</b> or <b>Photos</b>. For text, choose a background color and font (Sans, Serif, to handwritten), then drag the text directly on the phone. Fill in <b>Seen by</b> and <b>Views</b> for the list of those who have viewed. </>
            ),
            tip: "The Viewed by list only appears on the status maker phone, the same as on WhatsApp.",
            shot: "aplikasi/whatsapp/laptop-8",
            alt: "WhatsApp Status Editor with green text and Serif font, appears as fake WhatsApp status on iPhone",
          },
          {
            title: "Reply to status in chat",
            text: (
              <> Add a WhatsApp block, write the message, then in <b>Advanced</b> select the status in <b>Reply to status</b>. In chat, a message appears with a snippet of the status of the reply. </>
            ),
            tip: "Replying to status is only available in private chat, and only if the person you are chatting with already has a status in the story.",
            shot: "aplikasi/whatsapp/laptop-9",
            alt: "Status reply message in fake WhatsApp chat, with a snippet of Bagas' status above it",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake WA group chat and polls",
        steps: [
          {
            title: "Create groups and polls",
            text: (
              <> Add two or more people to <b>Participants</b>, and the chat automatically becomes a group. Fill in the group name. For polls, change the message type to <b>Poll</b>, write the question, add options, then select who voted for each option. Turn on <b>Allow multiple selections</b> if necessary. Group chats can also be <b>Pinned</b> or <b>Muted</b>. </>
            ),
            shot: "aplikasi/whatsapp/laptop-10",
            alt: "Fake WA group chat for Tower B residents with this week's gallon joint venture poll",
          },
          {
            title: "Only admins and members are logged out",
            text: (
              <> In <b>Advanced</b> → <b>Chat state</b>, select the member in <b>Left group</b>, and the chat displays that he/she is left. Turn on <b>Only admins can send messages</b> for announcement groups. </>
            ),
            tip: "Admin only notifications appear on other members' phone, not on the phone of the first person in the participant list (group creator).",
            shot: "aplikasi/whatsapp/laptop-11",
            alt: "Group chat status settings: Pak Joko has left and only admins can send messages",
          },
        ],
      },
      {
        id: "video-call",
        title: "WhatsApp telephone and video calls",
        steps: [
          {
            title: "WA video calls and calls",
            text: (
              <> Add a <b>Video call</b> or <b>Phone</b> block, select the caller and recipient, then change the <b>Apps</b> to WhatsApp. Set the call status, for example Completed, and fill in the duration. Dialogue can be added as text at the bottom of the screen. After that, the call history also appears in the WhatsApp chat. </>
            ),
            shot: "aplikasi/whatsapp/laptop-12",
            alt: "Block Video call with WhatsApp application: video call screen ends from Mas Bagas 1208",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Deleted, typing, online, and temporary messages",
        steps: [
          {
            title: "Message deleted and typing",
            text: (
              <> Check <b>Cancelled</b> in a message, and the message changes to a deleted message. Select the character at the <b>Typing indicator at end</b> so that the typing dots appear below the chat. In <b>Subtitle below name</b>, select online or last seen at a specific time. </>
            ),
            tip: "Story trick: the message is deleted and then the person in the chat immediately types it, making the reader curious.",
            shot: "aplikasi/whatsapp/laptop-13",
            alt: "fake WhatsApp chat with deleted messages, 24 hour temporary messages, video call history, typing points, and drafts in the typing field",
          },
          {
            title: "Temporary and draft messages",
            text: (
              <> In <b>Chat state</b>, turn on <b>Disappearing messages</b> (24 hours, 7 days, or 90 days), and the notification appears in the chat. <b>Unsent draft</b> displays text that has been typed but not yet sent in the owner's phone type column. </>
            ),
          },
          {
            title: "Block",
            text: (
              <> In <b>Block</b>, select who blocked whom, or turn on <b>Show the “Block?” prompt above the chat</b>for scenes that are still undecided. </>
            ),
            shot: "aplikasi/whatsapp/laptop-14",
            alt: "Question Block Mas Bagas 1208 appears above the fake WhatsApp chat",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Contact name, profile photo, info and WhatsApp chat background",
        steps: [
          {
            title: "Contact name on the owner's phone",
            text: (
              <> Open the <b>Characters</b> menu, select the phone owner, then the <b>Contacts</b> tab. Fill in the name of each character as stored on the phone, for example "Mas Bagas 1208". Turn off <b>Saved</b> so that the phone number appears. </>
            ),
            shot: "aplikasi/whatsapp/laptop-15",
            alt: "Contacts tab on Kinan's phone: Bagas saved as Mas Bagas 1208",
          },
          {
            title: "WhatsApp profile info",
            text: (
              <> Select the character, go to <b>Social media</b> → <b>Add account</b> → WhatsApp, then fill in <b>Bio</b>. This text appears as info on the contact's profile. </>
            ),
            shot: "aplikasi/whatsapp/laptop-16",
            alt: "Bagas WhatsApp account with bio In the office until evening",
          },
          {
            title: "WhatsApp custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → WhatsApp. This photo is only used on WhatsApp; other applications still use the main photo. </>
            ),
            shot: "aplikasi/whatsapp/laptop-17",
            alt: "Profile photos per app: special WhatsApp photos for Bagas",
          },
          {
            title: "WhatsApp chat background",
            text: (
              <> Select the owner of the phone, open the <b>Phone</b> tab, then in <b>Chat backgrounds by app</b> install the image for WhatsApp. </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/whatsapp/laptop-18",
            alt: "Chat backgrounds per app on Kinan mobile: background images for WhatsApp",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake WhatsApp chat connected to real WhatsApp?",
        a: "No. AU Studio only simulates the appearance of WhatsApp for works of fiction like AU. No messages were sent, and no WhatsApp account was used.",
      },
      {
        q: "Can you make a fake WhatsApp chat from your phone?",
        a: "Yes. Open the phone version of AU Studio at go.hubbit.city. The WhatsApp block is the same as the laptop version, including all Advanced settings.",
      },
      {
        q: "How does WhatsApp look on iPhone or Android?",
        a: "iPhone. The phone preview in AU Studio uses an iPhone display, so the fake WhatsApp chat follows the appearance of WhatsApp on iOS.",
      },
      {
        q: "How do I save a fake WhatsApp chat as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
      },
      {
        q: "Can you create a fake WA group chat?",
        a: "Yes. Add two or more people to Participants, fill in the group name, and you can add polls, outgoing members, to groups that can only be admins.",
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
    summary: "Large emojis, photos, voice notes, tapback, unsend, message effects, group polls, even green SMS bubbles.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat imessage", "fake imessage", "fake imessage for au",
    // "fake chat iphone", "bikin fake chat iphone", "aplikasi fake chat iphone", "imessage group chat fake", "fake sms iphone").
    heading: "How to make a fake iPhone iMessage chat: all features",
    description:
      "How to make a fake iMessage chat for AU: iPhone blue bubble, photo, voice note, tapback, cancel send, crash effect, group poll, to green SMS bubble.",
    keywords: ["fake chat imessage", "fake imessage", "fake imessage for au", "fake chat iphone", "make fake chat on iPhone", "fake chat group imessage", "fake sms iphone"],
    intro:
      "Fake iMessage chat is a Message chat simulation on the iPhone for fictional stories such as AU: blue bubbles, read text, tapback, and message effects. In AU Studio, you write the conversation from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all of the iPhone's fake chat features one by one, from private chat to green SMS bubbles.",
    sections: [
      {
        id: "imessage",
        title: "How to make a private fake iMessage chat",
        steps: [
          {
            title: "Add iMessage block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “imess”, then select <b>iMessage</b>. </>
            ),
            shot: "aplikasi/imessage/laptop-1",
            alt: "Add block menu with imess search and iMessage block options",
          },
          {
            title: "Select a chat partner and write the message",
            text: (
              <> Phone owners have automatically participated. Click <b>Add participant</b> and select one person for private chat. Click <b>Add message</b>, select the sender, write the content, then set the date and time. The phone owner's message appears as a blue bubble on the right. </>
            ),
            tip: "Messages containing just one to three emojis appear large without bubbles, like on the iPhone.",
            shot: "aplikasi/imessage/laptop-2",
            alt: "Block iMessage containing three messages, appears as fake chat iMessage with big emoji on iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and other types of messages",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <> Change <b>Message type</b> to <b>Photos</b>, select the image, then write a description if necessary. <b>Video</b> also uses images as footage, then fills in the duration. </>
            ),
            shot: "aplikasi/imessage/laptop-3",
            alt: "Message hallway photos and long rain videos in fake iMessage chat",
          },
          {
            title: "Voice messages and stickers",
            text: (
              <> <b>Voice message</b> (voice note) just fill in the duration. <b>Sticker</b> just select the image. </>
            ),
            shot: "aplikasi/imessage/laptop-4",
            alt: "0:11 voice messages and stickers in fake chat iMessage",
          },
          {
            title: "Locations and documents",
            text: (
              <> <b>Location</b>: write the name of the place, then check <b>Live</b> if the location is shared live. <b>Document</b>: write the file name. The size and number of pages are filled in <b>Advanced</b>. </>
            ),
            shot: "aplikasi/imessage/laptop-5",
            alt: "Location of Mas Bagas 1208 and PDF document Blackout schedule on fake iMessage chat",
          },
          {
            title: "Songs and system info",
            text: (
              <> <b>Song</b>: write the title and artist, then choose the cover. <b>System info</b> is the small text in the middle of the chat. </>
            ),
            shot: "aplikasi/imessage/laptop-6",
            alt: "City Lights song card and system info in fake chat iMessage",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Posts Read, tapback, reply, and unsend",
        steps: [
          {
            title: "Settings for each message in Advanced",
            text: (
              <> Move to <b>Advanced</b>. Below each message there are additional settings: <br /> <b>Status</b>: <b>Read</b> shows the time it was read, <b>Sent</b> says Sent, and <b>Not delivered</b> a red exclamation mark. <br /> <b>Replying to message</b>: the message appears as a reply to another message. <br /> <b>Tapback</b>: click the smile icon and select an emoji, for example a heart. <br /> <b>Edited</b> for messages that have been changed, and <b>Cancelled</b> for messages that have not been sent: all that is visible is the description. </>
            ),
            tip: "Sent or Read posts only appear in the phone owner's last message, the same as on the iPhone.",
            shot: "aplikasi/imessage/laptop-7",
            alt: "Advanced tab blocks iMessage: replies, heart tapbacks, Edited, canceled messages, and Unsent messages with red exclamation mark",
          },
        ],
      },
      {
        id: "efek-pesan",
        title: "Message effects: Lacing, Hard, Soft and Invisible Ink",
        steps: [
          {
            title: "Set message effects",
            text: (
              <> In <b>Advanced</b>, select an effect below the message: <b>Slam</b>, <b>Loud</b>, or <b>Gentle</b>. Click <b>Replay</b> on the phone to see the animation. <b>Invisible Ink</b> suppresses the message until tapped. </>
            ),
            tip: "SMS messages have no message effect and cannot be edited.",
            shot: "aplikasi/imessage/laptop-8",
            alt: "Crashing Effect and Invisible Ink in fake iMessage chat, with Replay button",
          },
        ],
      },
      {
        id: "keadaan-chat",
        title: "Silence notifications, typing, and drafts",
        steps: [
          {
            title: "Chat status",
            text: (
              <> In <b>Advanced</b>, bottom of the block: <br /> <b>Notifications silenced</b>: select a chat person, and the chat displays that he or she is silencing notifications, complete with a Keep Notified button. <br /> <b>Typing indicator at end</b>: typing dots appear below the chat. <br /> <b>Unsent draft</b>: text that has been typed but not yet sent appears in the type column. </>
            ),
            shot: "aplikasi/imessage/laptop-9",
            alt: "Fake chat iMessage with caption Mas Bagas 1208 mute notifications, typing points and drafts in the typing field",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake iMessage group chats and polls",
        steps: [
          {
            title: "Create groups and polls",
            text: (
              <> Add two or more people to <b>Participants</b>, then fill in the group name. For polls, change the message type to <b>Poll</b>, add options, then select who voted. Group chats can also be <b>Pinned</b> or <b>Muted</b>. </>
            ),
            tip: "The iMessage poll has no questions. Write the question as a regular message before the poll.",
            shot: "aplikasi/imessage/laptop-10",
            alt: "Fake iMessage group chat 12th Floor with poll Still in the unit and Already in the lobby",
          },
        ],
      },
      {
        id: "sms",
        title: "Green bubble SMS",
        steps: [
          {
            title: "Turn on SMS",
            text: (
              <> For characters not using an iPhone, turn on <b>SMS (green)</b> in the Participants section. The phone owner's bubble changes from blue to green, and the typing column says Text Message · SMS. </>
            ),
            shot: "aplikasi/imessage/laptop-11",
            alt: "Fake SMS iPhone: chat with Joko Susilo using green bubble",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Contact name, profile photo, and iMessage chat background",
        steps: [
          {
            title: "Contact name on the owner's phone",
            text: (
              <> Open the <b>Characters</b> menu, select the phone owner, then the <b>Contacts</b> tab. Fill in the name of each character as it is stored on the phone. This name appears in iMessage, WhatsApp, Phone, and FaceTime. </>
            ),
            shot: "aplikasi/imessage/laptop-12",
            alt: "Contacts tab on Kinan's phone: Bagas saved as Mas Bagas 1208",
          },
          {
            title: "Custom iMessage profile photos",
            text: (
              <> Select the character, go to the <b>Profile</b> → <b>Profile pictures by app</b> → <b>Add photo</b> → Messages. </>
            ),
            shot: "aplikasi/imessage/laptop-13",
            alt: "Profile photos per application: special photos Messages for Bagas",
          },
          {
            title: "iMessage chat background",
            text: (
              <> Select the owner of the phone, open the <b>Phone</b> tab, then in <b>Chat backgrounds by app</b> install the image for iMessage. </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/imessage/laptop-14",
            alt: "Chat backgrounds per app on Kinan mobile: background images for iMessage",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake iMessage chat connected to a real iMessage?",
        a: "No. AU Studio only simulates the appearance of messages on the iPhone for works of fiction like AU. No message sent.",
      },
      {
        q: "Can you make a fake iMessage chat from an Android phone?",
        a: "Yes. AU Studio runs in a browser, so it can be opened from an Android phone, iPhone or laptop. The phone version is at go.hubbit.city, and the iMessage block is the same.",
      },
      {
        q: "How to make green bubbles like SMS?",
        a: "Turn on SMS (green) in the Participants section of the iMessage block. The phone owner's bubble turns green, like chatting with a phone that doesn't use iMessage.",
      },
      {
        q: "Can you create a fake iMessage group chat?",
        a: "Yes. Add two or more people in Participants and fill in the group name. iMessage groups can also be polled.",
      },
      {
        q: "How do I save a fake iMessage chat as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    summary: "Large stickers, Read text, canceled messages, LINE video calls, even groups with Announcements.",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat line", "aplikasi fake chat line", "fake line chat",
    // "fake line chat generator", "fake video call line", "fake line call", "fake line message").
    heading: "How to make a fake LINE chat: chat, group and video call",
    description:
      "How to make a fake LINE chat for AU: Read text, big sticker, cancel message, group announcement, fake LINE video call, even name and status message.",
    keywords: ["fake chat line", "fake chat line application", "fake line chat", "fake chat line au", "fake video call line", "fake line call", "fake chat group line"],
    intro:
      "Fake LINE chat is a simulation of the LINE chat appearance for fictional stories such as AU: Read text, big stickers, group announcements, and video call history. In AU Studio, you write the conversation from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all LINE fake chat features one by one, from private chats to names and LINE account status messages.",
    sections: [
      {
        id: "line",
        title: "How to make a fake private LINE chat",
        steps: [
          {
            title: "Add LINE block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “line”, then select <b>LINE</b>. </>
            ),
            shot: "aplikasi/line/laptop-1",
            alt: "Add block menu with line search and LINE block options",
          },
          {
            title: "Select a chat partner and write the message",
            text: (
              <> Phone owners have automatically participated. Click <b>Add participant</b> and select one person for private chat. Click <b>Add message</b>, select the sender, write the content, then set the date and time. The phone owner's message appears as a green bubble on the right, like on LINE. </>
            ),
            shot: "aplikasi/line/laptop-2",
            alt: "The LINE block contains three messages between Kinan and Rere, appearing as a fake LINE chat on iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and other types of messages",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <> Change <b>Message type</b> to <b>Photos</b>, select the image, then write a description if necessary. <b>Video</b> also uses images as footage, then fills in the duration. </>
            ),
            shot: "aplikasi/line/laptop-3",
            alt: "Order martabak photos and rain videos on fake chat LINE",
          },
          {
            title: "Voice notes and large stickers",
            text: (
              <> <b>Voice message</b> (voice note) just fill in the duration. <b>Sticker</b> Just select the image, and they appear large without bubbles, typical of LINE. </>
            ),
            shot: "aplikasi/line/laptop-4",
            alt: "Voice note 0:09 and big sticker in fake chat LINE",
          },
          {
            title: "Locations and documents",
            text: (
              <> <b>Location</b>: write the name of the place, then check <b>Live</b> if the person is on the road. <b>Document</b>: write the file name. The size and number of pages are filled in <b>Advanced</b>. </>
            ),
            shot: "aplikasi/line/laptop-5",
            alt: "Teras Kemuning Cafe Live Location and 12 page PDF document on fake chat LINE",
          },
          {
            title: "Songs and system info",
            text: (
              <> <b>Song</b>: write the title and artist, then choose the cover. <b>System info</b> is small text in the middle of the chat, for example "Rere change chat background". </>
            ),
            shot: "aplikasi/line/laptop-6",
            alt: "City Lights song card and system info in fake chat LINE",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Posts Read, replies, reactions, and canceled messages",
        steps: [
          {
            title: "Settings for each message in Advanced",
            text: (
              <> Move to <b>Advanced</b>. Below each message there are additional settings: <br /> <b>Status</b>: the words <b>Read</b> next to the phone owner message only appear if the status is Read. Select Sent so that the text disappears. <br /> <b>Replying to message</b>: the message appears with a quote from the message being replied to. <br /> <b>Reactions</b>: click the smile icon and select an emoji. <br /> <b>Edited</b> for modified messages, and <b>Cancelled</b> for withdrawn messages: chat displays a description of the canceled message. </>
            ),
            shot: "aplikasi/line/laptop-7",
            alt: "Advanced tab blocks LINE: unwritten messages Read, replies, laugh reactions, Edited, and canceled messages",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake LINE video call and chat history",
        steps: [
          {
            title: "Make a LINE video call",
            text: (
              <> Add a <b>Video call</b> block (or <b>Phone</b> for voice calls), select the caller and recipient, then change <b>Apps</b> to LINE. Set the status, for example Completed, and fill in the duration. Dialogue can be added as text at the bottom of the screen. </>
            ),
            shot: "aplikasi/line/laptop-8",
            alt: "LINE video call screen ending with Renata Wijaya, duration 3:24",
          },
          {
            title: "Call history in chat",
            text: (
              <> After a video call block, the next LINE block in the same chat automatically displays its history, for example “Video call 3:24”. </>
            ),
            tip: "Call history appears in private chat, for completed, missed or rejected calls.",
            shot: "aplikasi/line/laptop-9",
            alt: "Video Call History 3:24 in the middle of fake LINE chat",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake LINE group chat and Announcements",
        steps: [
          {
            title: "Groups, Announcements and readership",
            text: (
              <> Add two or more people to <b>Participants</b>, then fill in the group name. In <b>Advanced</b>, check <b>Announcement</b> in a message, and it sticks to the top chat bar. In the group, fill in <b>Read</b> to set how many people the message has been read. Group chats can also be <b>Pinned</b> or <b>Muted</b>. </>
            ),
            tip: "If Announcement is checked for several messages, the last message will appear.",
            shot: "aplikasi/line/laptop-10",
            alt: "Fake LINE group chat Tower B Children with Friday meal together announcement in the top bar",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Name, status message, profile photo, and LINE chat background",
        steps: [
          {
            title: "Name and LINE status message",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → LINE. Fill in <b>Display name</b> and <b>Bio</b> as a status message. </>
            ),
            tip: "The name in the LINE chat follows the display name of this LINE account, not the contact name on the phone.",
            shot: "aplikasi/line/laptop-11",
            alt: "Renata Wijaya's LINE account with the display name Rere and the status message do not disturb, there is a deadline",
          },
          {
            title: "LINE custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → LINE. </>
            ),
            shot: "aplikasi/line/laptop-12",
            alt: "Profile photos per app: LINE custom photos for Rere",
          },
          {
            title: "LINE chat background",
            text: (
              <> Select the owner of the phone, open the <b>Phone</b> tab, then in <b>Chat backgrounds by app</b> install the image for LINE. </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/line/laptop-13",
            alt: "Chat backgrounds per app on Kinan's phone: sky images for LINE",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake LINE chat connected to real LINE?",
        a: "No. AU Studio only creates LINE display simulations for fictional works like AU. No messages were sent, and no LINE account was used.",
      },
      {
        q: "Can you make fake LINE video calls?",
        a: "Yes. Add a Video call block, change the application to LINE, then set the caller, status and duration. For voice calls, use the Phone block.",
      },
      {
        q: "Why is the name in LINE chat different from the contact name?",
        a: "Like in the original LINE, the name in the chat follows the display name of the character's LINE account. Set it in the Character menu → Social media → LINE account.",
      },
      {
        q: "Can you make a fake LINE chat from your phone?",
        a: "Yes. Open the phone version of AU Studio at go.hubbit.city. The LINE block is the same as the laptop version, including all Advanced settings.",
      },
      {
        q: "How do I save a fake LINE chat as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    summary: "Number 1 yellow, big sticker, typing indicator, telephone, video call, to groups with announcements.",
    // Google autocomplete Indonesia: fake chat kakaotalk, fake kakaotalk chat maker, generator, app, iOS.
    heading: "How to make a fake KakaoTalk chat: chat, group, voice and video calls",
    description: "Make fake KakaoTalk chats for AU with the yellow “1” indicator, stickers, voice notes, group announcements, voice and video calls, and chat backgrounds.",
    keywords: ["fake chat kakaotalk", "fake kakaotalk chat maker", "fake kakaotalk chat generator", "fake kakaotalk chat app", "kakaotalk fake chat ios", "fake video call kakaotalk"],
    intro: "KakaoTalk fake chat is a KakaoTalk conversation simulation for AU, complete with yellow numbers for unread messages, big stickers, and group Announcements. In AU Studio, you can write private or group chats, make telephone and video calls, and set character profiles from your laptop or phone.",
    sections: [
      {
        id: "kakaotalk",
        title: "How to make a private fake KakaoTalk chat",
        steps: [
          {
            title: "Add KakaoTalk block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “kakaotalk”, then select <b>KakaoTalk</b>. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-1",
            alt: "Add block menu with kakaotalk search and KakaoTalk block options",
          },
          {
            title: "Select a chat partner and write the message",
            text: (
              <> Phone owners have automatically participated. Click <b>Add participant</b> and select one person for private chat. Click <b>Add message</b>, select the sender, write the content, then set the date and time. The phone owner's message appears in a yellow balloon on the right. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-2",
            alt: "The KakaoTalk block contains three messages between Kinan and Rere, appearing as a fake KakaoTalk chat on iPhone",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Photos, videos, voice notes, stickers and other types of messages",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <> Change <b>Message type</b> to <b>Photos</b>, select the image, then write a description if necessary. <b>Video</b> also uses images as footage, then fills in the duration. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-3",
            alt: "Order Myeongdong photos and videos on KakaoTalk fake chat",
          },
          {
            title: "Voice notes and large stickers",
            text: (
              <> <b>Voice message</b> (voice note) just fill in the duration. <b>Sticker</b> just select the image, and they appear large without bubbles, typical of KakaoTalk. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-4",
            alt: "Voice notes and large stickers in KakaoTalk fake chat",
          },
          {
            title: "Locations and documents",
            text: (
              <> <b>Location</b>: write the name of the place, then check <b>Live</b> if the person is on the road. <b>Document</b>: write the file name. The file size is entered in <b>Advanced</b>. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-5",
            alt: "Live Myeongdong, Seoul location and PDF document in KakaoTalk fake chat",
          },
          {
            title: "Songs and system info",
            text: (
              <> <b>Song</b>: write the title and artist, then choose the cover. <b>System info</b> is small text in the middle of the chat, for example "Rere changed profile photo". </>
            ),
            shot: "aplikasi/kakaotalk/laptop-6",
            alt: "First Snow song card and system info in KakaoTalk fake chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "The number 1 is yellow, replies, reactions and messages are cancelled",
        steps: [
          {
            title: "The number 1 is yellow and the message settings are in Advanced",
            text: <> Move to <b>Advanced</b>. In the phone owner's message, select the status <b>Sent</b> so that the yellow number 1 appears. Select <b>Read</b> so that the numbers disappear. <br />Check <b>Edited</b> for changed messages, select <b>Replying to message</b> to reply to a specific message, or click the smile icon to react. <br />Check <b>Cancelled</b> to withdraw the contents of the message. The document file size can also be entered in Advanced. </>,
            shot: "aplikasi/kakaotalk/laptop-7",
            alt: "Advanced and fake KakaoTalk chat settings with yellow numbers, replies, reactions, edited and canceled messages",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Call KakaoTalk",
        steps: [{ title: "Make a KakaoTalk voice call", text: <> Add <b>Phone</b> block, select the caller and recipient, change <b>Apps</b> to KakaoTalk, then set the status and duration. </>, shot: "aplikasi/kakaotalk/laptop-9", alt: "KakaoTalk voice call and phone screen editor" }],
      },
      {
        id: "video-call",
        title: "Fake video call KakaoTalk",
        steps: [{ title: "Make a KakaoTalk video call", text: <> Add a <b>Video call</b> block, select the caller and recipient, select KakaoTalk in <b>Apps</b>, then set the status and duration. </>, shot: "aplikasi/kakaotalk/laptop-8", alt: "KakaoTalk video call editor with video call screen" }],
      },
      {
        id: "grup",
        title: "Fake KakaoTalk group chat and Announcements",
        steps: [
          { title: "Groups and Announcements", text: <> Select two or more people to chat with, then give the group a name. In <b>Advanced</b>, check <b>Announcement</b> in a message so it sticks to the top of the chat. The yellow number on the phone owner's message shows the number of other members who have not read it. Enable <b>Pinned</b> to move the chat to the top of the list. </>, shot: "aplikasi/kakaotalk/laptop-10", alt: "Fake KakaoTalk group chat Entrusted Seoul with Announcements and yellow numbers" },
          { title: "Typing indicators", text: <> In <b>Advanced</b>, select a character in the <b>Typing indicator</b> to have dots appear in the current chat. </>, tip: "The indicator displays when the block is the last block being displayed.", shot: "aplikasi/kakaotalk/laptop-11", alt: "Rere typing indicator settings in KakaoTalk block" },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Name, status message, profile photo, and KakaoTalk chat background",
        steps: [
          {
            title: "KakaoTalk name and status message",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → KakaoTalk. Fill in <b>Display name</b> and <b>Bio</b> as a status message. </>
            ),
            tip: "The name and status message of the KakaoTalk account are displayed on the character's profile.",
            shot: "aplikasi/kakaotalk/laptop-12",
            alt: "Renata Wijaya's KakaoTalk account with display name Rere and more status messages in Seoul",
          },
          {
            title: "KakaoTalk custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → KakaoTalk. </>
            ),
            shot: "aplikasi/kakaotalk/laptop-13",
            alt: "Profile photo per app: KakaoTalk special photo for Rere",
          },
          {
            title: "KakaoTalk chat background",
            text: (
              <> Select the phone owner, open the <b>Phone</b> tab, then in <b>Chat backgrounds by app</b> install the image for KakaoTalk. </>
            ),
            tip: CHARACTER_NOTE,
            shot: "aplikasi/kakaotalk/laptop-14",
            alt: "Chat backgrounds per app on Kinan mobile: Seoul wallpapers for KakaoTalk",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake KakaoTalk chat connected to real KakaoTalk?",
        a: "No. AU Studio only creates KakaoTalk display simulations for fictional works like AU. No messages are sent, and no KakaoTalk account is used.",
      },
      {
        q: "Can you make fake KakaoTalk video calls?",
        a: "Yes. Add a Video call block, change the application to KakaoTalk, then set the caller, status and duration. For voice calls, use the Phone block.",
      },
      {
        q: "What does the yellow number 1 mean in fake KakaoTalk chat?",
        a: "The number 1 means that the chat opponent has not read the phone owner's message. In groups, the number indicates the number of other members who have not read. Select Read status to omit numbers.",
      },
      {
        q: "Can you make a fake KakaoTalk chat from your phone?",
        a: "Yes. Open the phone version of AU Studio at go.hubbit.city. The KakaoTalk block is the same as the laptop version, including all Advanced settings.",
      },
      {
        q: "How do I save a fake KakaoTalk chat as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    summary: "Post, carousel, reel, story with stickers, comments, DM, notes, follow notifications, even profiles.",
    // Keywords: Google Indonesia autocomplete (fake Instagram post, chat, comment, story maker, fake chat Instagram iOS).
    heading: "How to make a fake Instagram for AU: post, story, DM, and profile",
    description: "How to make a fake Instagram for AU: fake chat DM, post feed, carousel, reel, story with polls, comments, notes, follow notifications, and profile.",
    keywords: ["fake instagram", "fake instagram post", "fake chat instagram", "fake instagram chat maker", "fake instagram story maker", "fake instagram comments", "fake chat instagram ios", "fake instagram dm"],
    intro: "Fake Instagram is a simulation of Instagram displays for fictional stories like AU. In AU Studio, you can create fake Instagram DM chats, post feeds, carousels, reels, stories with stickers, comments, notes, follow notifications and character profiles. Select the blocks you need and the results will immediately appear on the iPhone screen.",
    sections: [
      {
        id: "instagram-post",
        title: "How to make fake Instagram posts, carousels, reels and stories",
        steps: [
          {
            title: "Add Instagram Post block",
            text: (
              <> Open the scene, click <b>Add block</b>, search for “instagram”, then select <b>Instagram post</b>. Select a character in <b>Account</b>. </>
            ),
            shot: "aplikasi/instagram/laptop-1",
            alt: "Add block menu with Instagram search and Instagram Post options",
          },
          {
            title: "Post feed and carousel",
            text: (
              <> Select <b>Feed post</b> in <b>Type</b>, select an image, write <b>Caption</b>, then set the time. Add a second and subsequent images to appear as a carousel. </>
            ),
            shot: "aplikasi/instagram/laptop-2",
            alt: "Bagas post feed editor with two images and caption, as well as an Instagram preview",
          },
          {
            title: "Photo sizes and post details in Advanced",
            text: (
              <> Move to <b>Advanced</b>. Choose 1:1, 4:5, or 3:2 sizes. Fill in the location, number of likes, comments, reposts and shares. Add songs, collaboration accounts, tagged people, names of likes and reposters. Enable <b>Close friends only</b> or <b>Hide like count</b> if necessary. </>
            ),
            shot: "aplikasi/instagram/laptop-3",
            alt: "Advanced Instagram post settings: ratio, location, statistics, songs and collaboration",
          },
          {
            title: "Comments on post",
            text: (
              <> Click <b>Add comment</b>, select the author, and write a comment. Click <b>Reply</b> to make a reply, then enter the <b>Likes</b> for each comment. </>
            ),
            shot: "aplikasi/instagram/laptop-4",
            alt: "Rere's comments and Bagas' replies on Instagram posts",
          },
          {
            title: "Reels",
            text: (
              <> Create an <b>Instagram post</b> block again, then change the <b>Type</b> to <b>Reel</b>. Select an image and fill in the caption. The results appear on the reel screen. </>
            ),
            shot: "aplikasi/instagram/laptop-5",
            alt: "Pak Joko Reel Editor and Instagram reel screen",
          },
          {
            title: "Instagram Stories",
            text: (
              <> Select <b>Story</b> in <b>Type</b>. Add images and write captions as text that appears in the story. </>
            ),
            shot: "aplikasi/instagram/laptop-6",
            alt: "Kinan Story Editor with martabak photos and text",
          },
          {
            title: "Stickers and story settings",
            text: (
              <> In <b>Advanced</b>, set the font, color, background, and text alignment. Select a character in <b>Mention people (@ sticker)</b>, fill in the song, create a <b>Poll sticker</b> with choices and voters. Stickers can be shifted on the phone preview screen. Set <b>Seen by</b> and <b>Viewer count</b>. Enable <b>Close friends only</b> for the green circle. </>
            ),
            shot: "aplikasi/instagram/laptop-7",
            alt: "Instagram Stories with Advanced settings and mention, music and poll stickers",
          },
          {
            title: "Answer questions in stories",
            text: (
              <> In <b>Answer a question</b>, fill in the title of the sticker and the question being answered. Write the answer in <b>Caption</b>. The pen name can be filled in for story notes. </>
            ),
            shot: "aplikasi/instagram/laptop-8",
            alt: "Story Rere with question cards and answers",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake Instagram comments that appeared recently",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> Add <b>Comments</b> block, select Instagram and the target post. Add comments and replies when they appear in the story. </>
            ),
            shot: "aplikasi/instagram/laptop-9",
            alt: "Comment Editor referring to Bagas' Instagram post",
          },
        ],
      },
      {
        id: "direct-message",
        title: "How to make a fake Instagram DM chat",
        steps: [
          {
            title: "Write a DM and select the message type",
            text: (
              <> Add <b>Direct message</b> block, select Instagram, then select chat partner. Click <b>Add message</b>. Message types include text, photos, voice messages, stickers, and shared posts. Select the sender and set the message time. </>
            ),
            shot: "aplikasi/instagram/laptop-10",
            alt: "Direct message editor with text and various types of Instagram messages",
          },
          {
            title: "Reply to stories and chat details in Advanced",
            text: (
              <> Move to <b>Advanced</b>. In <b>Reply to story</b>, select the target story. Use <b>Replying to message</b> for quotes and the smile icon for reactions. Select the <b>Read</b> status to appear Viewed, check <b>Edited</b> or <b>Cancelled</b>, and select the character in the <b>Typing indicator</b>. </>
            ),
            shot: "aplikasi/instagram/laptop-11",
            alt: "Advanced Instagram DMs with replies, reactions, edited messages, and typing indicators",
          },
          {
            title: "Fake Instagram group chat",
            text: (
              <> Add two or more people to chat with, fill in the group name, then write the message. Chats can be <b>Pinned</b> or <b>Muted</b>. </>
            ),
            shot: "aplikasi/instagram/laptop-12",
            alt: "Tower B Children's Instagram DM group editor with three figures",
          },
          {
            title: "Message request",
            text: (
              <> To create a chat from someone you don't know, activate <b>Message request</b> and select the sender. The recipient sees the request on Instagram. </>
            ),
            shot: "aplikasi/instagram/laptop-13",
            alt: "Simulated Instagram message request from Pak Joko",
          },
        ],
      },
      {
        id: "instagram-note",
        title: "Fake Instagram Notes",
        steps: [
          {
            title: "Notes with songs and close friends",
            text: (
              <> Add the <b>Instagram Notes</b> block and select the author account. Fill in notes up to 60 characters. Add notes for other characters, enter song titles and artists, or activate <b>Close friends only</b>. </>
            ),
            shot: "aplikasi/instagram/laptop-14",
            alt: "Instagram Direct with Notes Kinan, Rere, and Bagas",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Instagram follow notifications",
        steps: [
          {
            title: "Start following",
            text: (
              <> Add the <b>New follow</b> block, select Instagram, then select who follows and who to follow. Set the time. </>
            ),
            shot: "aplikasi/instagram/laptop-15",
            alt: "Instagram follow notification editor from Bagas to Kinan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake Instagram profile",
        steps: [
          {
            title: "Go to profile and fill in the grid",
            text: (
              <> Add <b>Open profile</b> block, select Instagram and the character whose profile you want to open. Click <b>Autofill</b> to fill in the character's old photo grid. </>
            ),
            shot: "aplikasi/instagram/laptop-16",
            alt: "Preview Bagas Instagram profile with photo grid",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Instagram account, profile photo and story line",
        steps: [
          {
            title: "Account name, bio, followers and blue ticks",
            text: (
              <> In the <b>Characters</b> menu, select a character then go to <b>Social media</b> → <b>Add account</b> → Instagram. Fill in your handle, display name, bio, followers and followers. Enable <b>Verified</b> or <b>Private</b> according to the story. </>
            ),
            shot: "aplikasi/instagram/laptop-17",
            alt: "Bagas Instagram account settings with bio and blue tick",
          },
          {
            title: "Instagram custom profile photo",
            text: (
              <> On the <b>Profile</b> tab, go to <b>Profile pictures by app</b>, click <b>Add photo</b>, select Instagram, then select an image. </>
            ),
            shot: "aplikasi/instagram/laptop-18",
            alt: "Special Instagram profile photo for Bagas",
          },
          {
            title: "Fill in the row of stories on the homepage",
            text: (
              <> Select the character who owns the phone then open <b>Social media</b> and their Instagram account. Fill in <b>Fill story row</b> to display other characters as stories that have been viewed. Click <b>Save</b> when finished. </>
            ),
            shot: "aplikasi/instagram/laptop-19",
            alt: "Settings Fill in a series of stories on Kinan's Instagram account",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is the fake Instagram in AU Studio connected to the real Instagram?",
        a: "No. All posts, stories, DMs and accounts are simulations for works of fiction such as AU. Nothing is sent to the original Instagram.",
      },
      {
        q: "How to make a fake Instagram chat or fake DM?",
        a: "Add a Direct message block, select Instagram and chat, then add a message. You can also create group chats, story replies, reactions, and typing indicators.",
      },
      {
        q: "Can you make a fake Instagram Story with a poll?",
        a: "Yes. Select Story in the Instagram Post block then open Advanced to add polls, mentions, songs and viewer lists.",
      },
      {
        q: "Can you make fake Instagram from your phone?",
        a: "Yes. Open AU Studio Lite at go.hubbit.city. Instagram blocks and settings are the same as the laptop version.",
      },
      {
        q: "How to download fake Instagram as an image?",
        a: "Click Download PNG above the phone preview, select an appropriate image size, or use Preview → Single chapter to download the entire chapter in a ZIP file.",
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
    summary: "Posts with photos and statistics, threads, quotes, polls, trending, DMs, to profiles with ticks.",
    // Google autocomplete Indonesia: fake tweet iPhone, generator, web, fake Twitter untuk AU, post, chat.
    heading: "How to make a fake tweet on X (Twitter) for AU: post, thread and DM",
    description: "How to make a fake tweet on X (Twitter) for AU: post with photos, threads, quotes, polls, trending, fake chat DM, and profile with blue tick.",
    keywords: ["fake tweets", "fake tweet generator", "fake tweet iphone", "fake tweet web", "fake twitter for au", "fake twitter post", "fake twitter generator", "fake twitter chat", "fake tweets ios"],
    intro: "Fake tweet is a simulation of X (Twitter) posts for fictional stories like AU. In AU Studio, you can create fake Twitter posts with photos, replies, threads, quotes, polls, trending lists, as well as fake DM chats and character profiles. Write the contents of the story in the editor and the results will immediately appear on the iPhone screen.",
    sections: [
      {
        id: "tweet",
        title: "How to make a fake tweet on X (Twitter)",
        steps: [
          {
            title: "Add Tweet block",
            text: (
              <> Open the scene on your character's phone, click <b>Add block</b>, search for “tweet”, then select <b>Tweet</b>. </>
            ),
            shot: "aplikasi/x/laptop-1",
            alt: "Add block menu with Tweet search and X block options",
          },
          {
            title: "Write a post with a photo",
            text: (
              <> Select a character in <b>Account</b>, write a post and hashtag in <b>Content</b>, then set the time. Click the <b>Media</b> box and select an image. One post can have up to four photos. </>
            ),
            shot: "aplikasi/x/laptop-2",
            alt: "Bagas Tweet Editor with two crop photos and post X view",
          },
          {
            title: "Set statistics in Advanced",
            text: (
              <> Move to <b>Advanced</b>. Fill in the number of <b>Replies</b>, <b>Reposts</b>, <b>Quotes</b>, <b>Like</b>, <b>Views</b>, and <b>Bookmarks</b>. Select a character in <b>Reposted by</b> to display reposts. </>
            ),
            shot: "aplikasi/x/laptop-3",
            alt: "Advanced Tweets with statistics and previews of X posts",
          },
          {
            title: "Permission to reply, community notes, and pin posts",
            text: (
              <> In <b>Who can reply</b>, select everyone, accounts the author follows, verified accounts, or mentioned accounts. Select <b>Liked by</b> to display notifications for the author. Fill in <b>Community note</b>, and activate <b>Pinned to profile</b> if the post must appear at the top. </>
            ),
            shot: "aplikasi/x/laptop-4",
            alt: "Advanced X settings for community notes, reply permissions, and pinned posts",
          },
          {
            title: "Add replies and reply to comments",
            text: (
              <> In the <b>Replies</b> section, click <b>Add reply</b>, select the author and enter the text. Set the date, time, statistics and photos for each reply. Click <b>Reply</b> to reply to a specific reply. On mobile, tap <b>Relevant</b> to sort replies. </>
            ),
            shot: "aplikasi/x/laptop-5",
            alt: "Kinan's reply and Bagas' reply on fake tweet details",
          },
          {
            title: "Posts longer than 280 characters",
            text: (
              <> Write long content in the Tweet block. When longer than 280 characters, on the homepage readers can tap <b>Show more</b> to read the full text. </>
            ),
            shot: "aplikasi/x/laptop-6",
            alt: "Fake tweet X contains a long story in the editor and homepage",
          },
          {
            title: "Video media",
            text: (
              <> Select an image in <b>Media</b>, then fill in <b>Video duration (seconds)</b> to display it as a video simulation. Fill in zero for regular photos. </>
            ),
            shot: "aplikasi/x/laptop-7",
            alt: "Tweet editor with single crop image and video duration",
          },
          {
            title: "Create a thread or Twitter thread",
            text: (
              <> Add another <b>Tweet</b> block from the same author account. In <b>Reply to post</b>, select the first post to appear as a thread. Select another author if you want to display replies from other people. </>
            ),
            shot: "aplikasi/x/laptop-8",
            alt: "Thread editor with Bagas Tweets replying to previous posts",
          },
          {
            title: "Quote or delete tweets",
            text: (
              <> To create a quote tweet, write the contents of the new post then select <b>Quote post</b> in Advanced. Enable <b>Deleted by author</b> and set the time so that the post disappears at that time in the story. </>
            ),
            shot: "aplikasi/x/laptop-9",
            alt: "Rere's tweet quote editor with quote and deletion settings",
          },
          {
            title: "Create a Twitter poll",
            text: (
              <> Write a question in <b>Content</b>, activate <b>Poll</b> in Advanced, then fill in two to four choices, the vote count, and the voters. One character can only choose one answer. Set the closing time in <b>Ends at</b>. </>
            ),
            shot: "aplikasi/x/laptop-10",
            alt: "Kinan's fake tweet poll with the choices of Bagas, Rere, and Pak Joko",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake tweet replies that came later",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> Add a <b>Comments</b> block to the next part of the story. Select X and the target post, then write a reply. </>
            ),
            shot: "aplikasi/x/laptop-11",
            alt: "Comment Editor X referring to the Bagas plant tweet",
          },
        ],
      },
      {
        id: "x-trending",
        title: "Make fake trending X (Twitter)",
        steps: [
          {
            title: "Trending",
            text: (
              <> Add <b>X trends</b> block. Fill in the location, time, topic name and category. In <b>Advanced</b>, fill in the number of posts and related trends. Add or move topics with the arrows to organize rankings. Tap a topic in the phone preview to see search results. </>
            ),
            shot: "aplikasi/x/laptop-12",
            alt: "Trending X Editor and trending list of #Kemuning Plants in Indonesia",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Follower notifications on X",
        steps: [
          {
            title: "Start following",
            text: (
              <> Add a <b>New follow</b> block, select X, then select who follows and who to follow. Set the time. A notification appears on the phone of the character being followed. </>
            ),
            shot: "aplikasi/x/laptop-13",
            alt: "Notification Bagas starts following Kinan on X",
          },
        ],
      },
      {
        id: "direct-message",
        title: "How to make a fake chat DM X (Twitter)",
        steps: [
          {
            title: "Write a DM and share the post",
            text: (
              <> Add a <b>Direct message</b> block, select participants, then select X in <b>Apps</b>. Click <b>Add message</b>, select the sender, fill in the message and the time. Select the <b>Post</b> type to share the tweet you have created. </>
            ),
            shot: "aplikasi/x/laptop-14",
            alt: "DM X editor with private messages and shared tweets",
          },
          {
            title: "Photos, videos, voice messages and stickers",
            text: (
              <> Select the <b>Photos</b> type and image, fill in the description if necessary. For <b>Video</b>, select the preview image and its duration. <b>Voice message</b> is filled with duration. Select an image for <b>Sticker</b>. </>
            ),
            shot: "aplikasi/x/laptop-15",
            alt: "DM X contains crop photos, videos, voice messages and stickers",
          },
          {
            title: "Location, songs, documents and system info",
            text: (
              <> Select <b>Location</b> and enter the name of the place, or <b>Song</b> and enter the title and artist. For <b>Document</b>, fill in the file name, size and page in Advanced. Use <b>System info</b> for information such as missed calls. </>
            ),
            shot: "aplikasi/x/laptop-16",
            alt: "DM X with location, songs, documents and system info",
          },
          {
            title: "Replies, reactions, status and typing indicators",
            text: (
              <> In <b>Advanced</b>, select the message to reply to, set the delivery status, check <b>Edited</b>, click the smile icon to react, or check <b>Cancelled</b> to withdraw the message. Select the character in <b>Typing indicator</b>. </>
            ),
            shot: "aplikasi/x/laptop-17",
            alt: "Advanced DM X contains replies, reactions, edited messages and typing indicators",
          },
          {
            title: "Message request",
            text: (
              <> Enable <b>Message request</b> on chats from strangers. The recipient will see a message request before accepting the conversation. </>
            ),
            shot: "aplikasi/x/laptop-18",
            alt: "Simulation of a DM X message request from Pak Joko",
          },
          {
            title: "DM X Group",
            text: (
              <> Add two or more people to chat with and name the group. Conversations can be <b>Pinned</b> or <b>Muted</b>. </>
            ),
            shot: "aplikasi/x/laptop-19",
            alt: "DM X Plant Guard group editor with three participants",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake profile X (Twitter)",
        steps: [
          {
            title: "Open old profiles and posts",
            text: (
              <> Add <b>Open profile</b> block, select X, then select character. Click <b>Autofill</b> to add old posts without a new block. Or upload a photo, select an asset, and use <b>Write in bulk</b> to create one post per line. </>
            ),
            shot: "aplikasi/x/laptop-20",
            alt: "X Bagas profile page and list of old posts in the editor",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "X account, blue tick and profile photo",
        steps: [
          {
            title: "Account, verification check and cover",
            text: (
              <> Go to <b>Characters</b> → <b>Social media</b> → account X. Fill in the handle, display name, bio, number of followers and followed. Enable <b>Verified</b> and select the blue, gold, or gray tick, or enable <b>Private</b>. Fill in the cover photo, location, link, and month of joining. </>
            ),
            shot: "aplikasi/x/laptop-21",
            alt: "X Bagas account settings with blue tick, bio, followers and cover",
          },
          {
            title: "X custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → X and select an image. Click <b>Save</b> when finished. </>
            ),
            shot: "aplikasi/x/laptop-22",
            alt: "Bagas special X profile photo settings",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Are fake tweets in AU Studio connected to real X?",
        a: "No. All posts, profiles and DMs are created as simulations for fictional stories such as AU. Nothing is posted to the original X.",
      },
      {
        q: "How to create a fake Twitter thread?",
        a: "Create multiple blocks of Tweets with the same author account, then select the previous post in Reply to post. Posts will appear as threads.",
      },
      {
        q: "Can you make fake tweets with photos and polls?",
        a: "Yes. Add photos via Media, or enable Polling in Advanced to determine your vote, vote and end time.",
      },
      {
        q: "Can you make fake tweets from your phone?",
        a: "Yes. Open AU Studio Lite at go.hubbit.city. Tweet blocks, Direct messages and X profile settings are the same as the laptop version.",
      },
      {
        q: "How do I save a fake tweet as an image?",
        a: "Click Download PNG on the phone preview and select the image size. For entire chapters at once, use Preview → Single chapter and download as ZIP.",
      },
    ],
  },

  ...additionalAppTutorials,
];

export const readyApps = appTutorials;
