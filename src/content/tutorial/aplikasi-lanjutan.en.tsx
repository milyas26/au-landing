import Link from "next/link";
import type { AppTutorial } from "./types";

/** Tutorials for the remaining AU Studio applications. Screenshots come from the example story. Keywords use relevant Google Indonesia autocomplete and feature-specific search phrases. */
export const additionalAppTutorials: AppTutorial[] = [
  {
    slug: "fake-chat-telegram",
    youtube: "1D0tGBSGEME",
    name: "Telegram",
    icons: ["telegram"],
    group: "Chat",
    heading: "How to make a fake Telegram chat for your AU: chats, groups and channels",
    description: "Make a fake Telegram chat for your AU, with round videos, voice notes, polls, ticks, pinned messages, groups, channels, calls and profiles.",
    keywords: ["fake chat telegram", "fake telegram chat", "fake chat telegram iphone", "fake chat telegram maker", "fake chat telegram group", "fake telegram channel", "fake video call telegram", "fake telegram poll"],
    summary: "Private chats, groups, channels, every message type, voice and video calls, profiles and chat backgrounds.",
    intro: "In AUs, Telegram is often the residents’ group, the gossip channel or the chat nobody else should know about. You can make all of those in AU Studio. This page starts with a private chat, then moves on to groups with polls, one-way channels, calls and profiles.",
    blocks: ["telegram", "phone-call", "video-call", "notification"],
    sections: [
      {
        id: "telegram",
        title: "How to make a fake Telegram chat between two people",
        steps: [
          {
            title: "Add a Telegram block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “telegram” and choose <b>Telegram</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-1",
            alt: "The Telegram block in the Add block menu",
          },
          {
            title: "Write a private chat",
            text: (
              <>
                Under <b>Participants</b>, choose one person. The phone owner is already in the chat. Click <b>Add message</b>, choose the sender, then write the text and set the time. You can move a message with the arrows or delete it with the trash icon. To add the next message faster, press ⌘/Ctrl + Enter.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-2",
            alt: "The Telegram editor with a private chat between Kinan and Rere",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "Every type of Telegram message",
        steps: [
          {
            title: "Photos and videos",
            text: (
              <>
                Change <b>Message type</b> to <b>Photos</b> or <b>Video</b> and choose an image. For a video, the image is the thumbnail and you enter the length in seconds. The caption is optional.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-3",
            alt: "A photo of the martabak order and a video in a fake Telegram chat",
          },
          {
            title: "Round videos and voice notes",
            text: (
              <>
                For one of Telegram’s round videos, choose Video, enter the length and check <b>Round video</b> in Advanced. A <b>Voice message</b> only needs a length. You don’t have to upload a recording.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-4",
            alt: "A round video and a voice message in a fake Telegram chat",
          },
          {
            title: "Stickers and song cards",
            text: (
              <>
                <b>Sticker</b>: upload or choose an image. <b>Song</b>: type it as title - artist, then choose a cover.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-5",
            alt: "A sticker and a song card for City Lights in a fake Telegram chat",
          },
          {
            title: "Documents and contact cards",
            text: (
              <>
                <b>Document</b>: type the file name, then set <b>Size</b> and <b>Page</b> in Advanced. <b>Contacts</b>: choose the character whose contact is shared, or type a name if that person isn’t one of your characters.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-6",
            alt: "A document and Pak Joko’s contact card in a fake Telegram chat",
          },
          {
            title: "Locations and system info",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check <b>Live</b> if the person is on the move. <b>System info</b> is the small text in the middle of the chat.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-7",
            alt: "A normal location, a live location and system info in a fake Telegram chat",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Ticks, replies, reactions and Advanced settings",
        steps: [
          {
            title: "One tick, two ticks and sending",
            text: (
              <>
                In <b>Advanced</b>, choose a status for the phone owner’s message: <b>Sending (clock)</b>, <b>Sent (one check)</b> or <b>Read (two checks)</b>. On Telegram, two ticks mean the message has been read.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-8",
            alt: "Three message statuses on Telegram: read, sent and sending",
          },
          {
            title: "Replies and reactions",
            text: (
              <>
                From the second message on, you can choose what it answers under <b>Replying to message</b>. To add a reaction, click the reaction icon, then choose who reacts and with which emoji. Click the emoji again to remove it.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-9",
            alt: "A reply from Kinan with a quoted message and emoji reactions",
          },
          {
            title: "Forwarded and pinned messages",
            text: (
              <>
                Check <b>Forwarded</b> and type the original person or channel in <b>Forwarded from</b>. Check <b>Pinned</b> to stick a message to the bar below the chat title. If you pin more than one, the last one is shown.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-10",
            alt: "A message forwarded from Info Kemuning and the pinned message bar",
          },
          {
            title: "Edited and deleted messages",
            text: (
              <>
                Check <b>Edited</b> on a message that was changed. Check <b>Cancelled</b> and the message disappears from the chat, just like on Telegram.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-11",
            alt: "The Telegram editor with an edited and a deleted message. The deleted one is gone from the preview",
          },
          {
            title: "Online status and last seen",
            text: (
              <>
                Below the messages, open <b>Subtitle below name</b>. You can choose Automatic, Online, Last seen or Last seen recently. For an exact time, fill in <b>Last seen at</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-12",
            alt: "The last seen setting in a Telegram block",
          },
          {
            title: "Typing indicator",
            text: (
              <>
                Under <b>Typing indicator at end</b>, choose who is typing. Choose None if nobody is.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-13",
            alt: "The typing indicator set to Rere in a Telegram block",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Telegram groups, polls and the chat list",
        steps: [
          {
            title: "Make a group",
            text: (
              <>
                Add a Telegram block, choose two or more people and fill in the <b>Group name</b>. Each member’s name gets its own color.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-14",
            alt: "A Telegram group for Tower B residents with three participants",
          },
          {
            title: "Run a poll",
            text: (
              <>
                Change the message type to <b>Poll</b>, write the question, add the options and choose who voted for what. People normally get one vote each. Turn on <b>Allow multiple selections</b> to let them pick more.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-15",
            alt: "A poll with two options and its voters in a Telegram group",
          },
          {
            title: "Pin or mute a chat",
            text: (
              <>
                Turn on <b>Pinned</b> to keep the chat at the top of the chat list, or <b>Muted</b> to mute it. To see the list, tap the back button on the phone.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-16",
            alt: "The Telegram chat list with a pinned group and a muted one",
          },
        ],
      },
      {
        id: "channel",
        title: "Make a fake Telegram channel",
        steps: [
          {
            title: "Set up a channel and its posts",
            text: (
              <>
                Turn on <b>Channel (one-way broadcast)</b>. The first participant owns the channel. Fill in the channel name, description and number of subscribers, then write the posts. In Advanced, you can set the <b>Views</b> on each post, add reactions or pin one. If you leave the views empty, they’re worked out from the number of subscribers.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-17",
            alt: "The Info Kemuning channel with announcements, subscribers, views and reactions",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Fake Telegram voice calls",
        steps: [
          {
            title: "Make a voice call",
            text: (
              <>
                Add a <b>Phone</b> block, choose who’s calling whom, then choose Telegram. The call can be incoming, outgoing, in progress, finished, missed or declined. Set the length and what they say in Advanced.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-18",
            alt: "The editor for a finished Telegram voice call",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake Telegram video calls",
        steps: [
          {
            title: "Make a video call",
            text: (
              <>
                Add a <b>Video call</b> block, choose who’s calling whom, choose Telegram, then set the status and time. Add lines under <b>Dialogue</b> to show captions during the call.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-19",
            alt: "A Telegram video call with captions",
          },
          {
            title: "The call in the chat",
            text: (
              <>
                Finished, declined and missed calls also show up in the chat between those two people. To see all calls, tap the Calls tab in the chat list.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-20",
            alt: "A past call in a Telegram chat, with the conversation continuing below it",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Contact info, profiles and chat backgrounds",
        steps: [
          {
            title: "Look at someone’s info",
            text: (
              <>
                On the phone, tap the name at the top of the chat. You’ll see their photo, status, username, made-up phone number, bio and shared media. For a group or channel, you’ll see the members or subscribers and the description.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-21",
            alt: "Rere’s contact info on Telegram",
          },
          {
            title: "Telegram username and bio",
            text: (
              <>
                In the <b>Characters</b> menu, choose the character, go to <b>Social media</b>, click Add account and choose Telegram. Fill in the handle, display name and bio. Their phone number is in the Profile tab. Always make one up, for example a number starting with 0841.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-22",
            alt: "Rere’s Telegram account in the Characters menu",
          },
          {
            title: "A profile photo just for Telegram",
            text: (
              <>
                In the <b>Profile</b> tab, go to Profile pictures by app, click Add photo, choose Telegram and pick an image. Only Telegram uses this photo.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-23",
            alt: "A separate Telegram profile photo for Rere",
          },
          {
            title: "Telegram chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for Telegram under the chat backgrounds. Every Telegram chat on that phone uses it. Click <b>Save</b> when you’re done.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-24",
            alt: "The Telegram chat background setting for Kinan’s phone",
          },
        ],
      },
      {
        id: "notification",
        title: "Fake Telegram notifications",
        steps: [
          {
            title: "Add a message notification",
            text: (
              <>
                Add a <b>Notifications</b> block and choose Telegram and the Chat type. Then choose the sender, write the message and set the time. To show several at once, add them to a Lock screen block.
              </>
            ),
            shot: "aplikasi/fake-chat-telegram/laptop-25",
            alt: "A Telegram notification from Rere on the phone preview",
          },
        ],
      },
    ],
    faq: [
      { q: "Is this fake Telegram chat connected to real Telegram?", a: "No. It only looks like Telegram, and it’s meant for fiction like AUs. Nothing is sent, and you don’t need a Telegram account." },
      { q: "What’s the difference between a Telegram group and a channel?", a: "In a group, everyone can write. In a channel, only the owner posts, and you can set the number of subscribers and views." },
      { q: "Can I make round videos, polls and pinned messages?", a: "Yes. For a round video, choose the Video type and check Round video in Advanced. For a poll, change the message type to Poll. To pin a message, check Pinned." },
      { q: "Can I make a fake Telegram chat on my phone?", a: "Yes. Open go.hubbit.city on your phone. The Telegram block has the same settings there as on a laptop." },
      { q: "How do I save a fake Telegram chat as an image?", a: "Click Download PNG above the phone and pick a size. To download a whole chapter as a ZIP, go to Preview → Whole chapter." },
    ],
  },
  {
    slug: "fake-chat-discord",
    youtube: "F9yLwzynF2U",
    name: "Discord",
    icons: ["discord"],
    group: "Chat",
    heading: "How to make a fake Discord chat for your AU: servers, voice channels and DMs",
    description: "Make a fake Discord for your AU: a server with text and voice channels, colored roles, member status, profiles, DMs, groups, replies and reactions.",
    keywords: ["fake chat discord", "fake discord dm", "fake discord message", "fake discord server", "fake chat discord maker", "fake discord chat editor", "fake discord voice channel", "fake discord profile"],
    summary: "Servers, text and voice channels, roles, member status, DMs, message types, groups, profiles and notifications.",
    intro: "Discord fits characters who play together, run a fandom server, or have never met outside a voice channel. You build the server first, with its channels and colored roles, and then write what people say in it. Private DMs and groups work without a server.",
    blocks: ["discord-message", "discord", "notification"],
    sections: [
      {
        id: "server-discord",
        title: "How to make a fake Discord server",
        steps: [
          {
            title: "Add a server and a text channel",
            text: (
              <>
                Go to <b>Details</b>, scroll to Discord servers and click <b>Add server</b>. Give it a name and an icon. Under Channels, click + Channel, choose Text and name it, for example general or find-a-team. Use the trash icon to remove a channel.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-1",
            alt: "The settings for a gaming server with its icon and text channels",
          },
          {
            title: "Roles, colors and member status",
            text: (
              <>
                Under <b>Roles (name colors)</b>, add roles such as Admin or Support and give each one a color. Then, under <b>Members and roles</b>, choose a character and set their role, whether they’re Online, Idle, Do not disturb or Offline, and a <b>Custom status</b> if you like.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-2",
            alt: "Discord roles and members with their status and colors",
          },
          {
            title: "Voice channels and who’s speaking",
            text: (
              <>
                Add another channel and set it to voice, which the menu calls <b>Votes</b>. Name it and choose who’s in it. Under <b>Speaking</b>, choose who’s talking, or leave it on No one speaking. On the phone, tap the voice channel to see everyone in it. Whoever is talking has a green ring.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-3",
            alt: "The settings for a voice channel, with its members and who’s speaking",
          },
        ],
      },
      {
        id: "discord-message",
        title: "How to write in a Discord channel",
        steps: [
          {
            title: "Add a Discord channel chat block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, search for “discord” and choose <b>Discord channel chat</b>. If you can’t pick a server, add one in Details first.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-4",
            alt: "Discord DM and Discord channel chat in the Add block menu",
          },
          {
            title: "Choose a channel and write",
            text: (
              <>
                Choose the server and the text channel, then click <b>Add message</b>. Choose who’s writing, set the time and type the message. Use the arrows to reorder messages and the trash icon to delete them. To continue the chat later in the story, add another block with the same channel.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-5",
            alt: "Messages from three members in a Discord text channel",
          },
          {
            title: "Replies and reactions in a channel",
            text: (
              <>
                In <b>Advanced</b>, choose the message being answered under <b>Replying</b>. Under <b>Reactions</b>, type each emoji followed by a number and separate them with spaces, for example 🔥3 😭1.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-6",
            alt: "A Discord channel with a quoted reply and reaction counts",
          },
          {
            title: "See the member list",
            text: (
              <>
                On the phone, tap the members icon at the top of the channel. Members are grouped by role, and anyone offline is listed separately.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-7",
            alt: "The Discord member list grouped by role",
          },
          {
            title: "Open a member’s profile",
            text: (
              <>
                Tap someone’s name or photo to open their profile. It shows the name, bio, role, status and photo you set for that character.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-8",
            alt: "Bagas’s Discord profile with his role and custom status",
          },
        ],
      },
      {
        id: "discord",
        title: "How to make a fake Discord DM",
        steps: [
          {
            title: "Write a DM",
            text: (
              <>
                Add a <b>Discord DM</b> block and choose who they’re talking to. The phone owner is already in the chat. Click <b>Add message</b>, choose the sender, then write the text and set the time. You can also press ⌘/Ctrl + Enter to add the next message.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-9",
            alt: "A Discord DM between Bagas and Rere",
          },
          {
            title: "Photos and videos",
            text: (
              <>
                Change <b>Message type</b> to a photo or video, choose an image and add a caption if you like. For a video, enter the length in seconds.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-10",
            alt: "A photo of the martabak order and a video in a Discord DM",
          },
          {
            title: "Voice messages and stickers",
            text: (
              <>
                A <b>Voice message</b> only needs a length. For a <b>Sticker</b>, choose an image. You can add text too.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-11",
            alt: "A voice message and a sticker in a Discord DM",
          },
          {
            title: "Locations and songs",
            text: (
              <>
                <b>Location</b>: type the name of the place, and check Live if the person is on the move. <b>Song</b>: type it as title - artist, then choose a cover.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-12",
            alt: "A location and a song card in a Discord DM",
          },
          {
            title: "Documents and system info",
            text: (
              <>
                <b>Document</b>: type the file name, then set the size and page count in Advanced. <b>System info</b> is the small text that says something happened in the chat.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-13",
            alt: "A document and system info in a Discord DM",
          },
          {
            title: "Replies, reactions and edited messages",
            text: (
              <>
                In <b>Advanced</b>, choose which message is being answered, or click the reaction icon to choose who reacts and with what. You can set a message status too, but Discord doesn’t show read ticks like WhatsApp does. Check Edited or Cancelled if the message was changed or deleted.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-14",
            alt: "A Discord DM with a reply, reactions and a deleted message",
          },
          {
            title: "Typing indicator",
            text: (
              <>
                Under <b>Typing indicator at end</b>, choose who is typing. Choose None if nobody is.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-15",
            alt: "The typing indicator setting in a Discord DM",
          },
          {
            title: "Group DMs",
            text: (
              <>
                Add a Discord DM block, choose two or more people and name the group. Then write the chat as usual. You can also pin or mute it.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-16",
            alt: "A Discord group for a ranked team with three characters",
          },
          {
            title: "The list of DMs",
            text: (
              <>
                On the phone, go back to the server list and tap the direct messages icon. All your DMs and groups are there.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-17",
            alt: "The list of Discord DMs and groups",
          },
        ],
      },
      {
        id: "notification",
        title: "Fake Discord notifications",
        steps: [
          {
            title: "Add a message notification",
            text: (
              <>
                Add a <b>Notifications</b> block and choose the Chat type and Discord. Then set the time, the sender and the message. To show several at once, use a Lock screen block.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-18",
            alt: "A Discord notification from Rere on the phone preview",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Discord profiles, photos and chat backgrounds",
        steps: [
          {
            title: "Discord username and bio",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, go to Social media, click Add account and choose Discord. Fill in the handle, display name and bio. Roles and status belong to the server, so you set those in Details.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-19",
            alt: "Bagas’s Discord account with a handle and bio",
          },
          {
            title: "A profile photo just for Discord",
            text: (
              <>
                In the <b>Profile</b> tab, go to Profile pictures by app, click Add photo, choose Discord and pick an image.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-20",
            alt: "A separate Discord profile photo for Bagas",
          },
          {
            title: "Discord chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for Discord under the chat backgrounds. Click Save when you’re done.
              </>
            ),
            shot: "aplikasi/fake-chat-discord/laptop-21",
            alt: "The Discord chat background setting for Bagas’s phone",
          },
        ],
      },
    ],
    faq: [
      { q: "Is this fake Discord connected to the real Discord?", a: "No. It only looks like Discord, and it’s meant for fiction like AUs. The servers and messages exist only in your story." },
      { q: "How do I make a Discord server and a voice channel?", a: "Go to Details and add a server, then add text and voice channels to it. For a voice channel, choose who’s in it and who’s speaking." },
      { q: "What’s the difference between Discord channel chat and Discord DM?", a: "Discord channel chat is a text channel on a server, with roles, members and reaction counts. Discord DM is for private chats and small groups." },
      { q: "Can I make a fake Discord chat on my phone?", a: "Yes. Open go.hubbit.city on your phone. The Discord blocks have the same settings there as on a laptop." },
      { q: "How do I save a fake Discord chat as an image?", a: "Click Download PNG above the phone and pick a size. To download a whole chapter as a ZIP, go to Preview → Whole chapter." },
    ],
  },
  {
    slug: "fake-chat-snapchat",
    youtube: "Uz82uAlwAWw",
    name: "Snapchat",
    icons: ["snapchat"],
    group: "Chat",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake snapchat", "fake snapchat streak", "fake snapchat streak screenshot",
    // "fake snapchat story", "fake snapchat screenshot", "snapchat fake group chat", "fake snapchat text caption").
    heading: "How to make a fake Snapchat: chats, streaks, Snaps and Stories",
    description:
      "Make a fake Snapchat for your AU: chats with streaks 🔥 and friend emojis, photo and video Snaps, screenshots, Stories with viewers and group chats.",
    keywords: ["fake snapchat", "fake snapchat chat", "fake snapchat streak", "fake snapchat stories", "fake snapchat screenshots", "snapchat fake group chat", "fake snapchat text caption"],
    summary: "Chats with streaks and friend emojis, photo and video Snaps, screenshots, Stories, disappearing chats and groups.",
    intro:
      "Snapchat gives you things to work with that other apps don’t: messages that vanish, a streak about to break, and a notice when someone takes a screenshot. This page shows you how to use all three, along with Stories, groups and friend profiles.",
    blocks: ["snapchat", "snap"],
    sections: [
      {
        id: "snapchat",
        title: "How to make a fake Snapchat chat with a streak",
        steps: [
          {
            title: "Add a Snapchat chat block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “snap” and choose <b>Snapchat chat</b>. For photos and videos, there’s a separate <b>Snap</b> block in the same menu.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-1",
            alt: "The Add block menu with “snap” typed in, showing Snapchat chat and Snap",
          },
          {
            title: "Streaks, friend emojis and disappearing chats",
            text: (
              <>
                Choose who they’re talking to under <b>Participants</b> and write the messages. Then enter the number of days in <b>Streak 🔥</b>. Is it about to break? Turn on <b>Ending soon ⌛️</b>. You can also choose a <b>Friend emoji</b>, for example 💛 for mutual best friends, and use <b>Delete chats</b> to decide when chats disappear: after viewing, after 24 hours, after 7 days or never.
              </>
            ),
            tip: "The streak and friend emoji show up in the chat list and on the friend’s profile.",
            shot: "aplikasi/fake-chat-snapchat/laptop-2",
            alt: "A Snapchat chat block with a 128-day streak, a friend emoji and chats that disappear after 24 hours",
          },
        ],
      },
      {
        id: "snap",
        title: "Fake Snaps: photos, videos, screenshots and Stories",
        steps: [
          {
            title: "Send a photo Snap",
            text: (
              <>
                Add a <b>Snap</b> block. Choose the <b>Sender</b>, who it’s <b>Sent to</b> and a photo. You can write <b>Text over photo</b> and set a <b>Timer (seconds)</b>, where 0 means no limit. Until it’s opened, the recipient sees “New Snap” in their chat list.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-3",
            alt: "A photo Snap of a martabak from Rere, shown as a New Snap in Kinan’s chat list",
          },
          {
            title: "Opened Snaps and screenshots",
            text: (
              <>
                In <b>Advanced</b>, set the <b>Recipient status</b>: unopened, opened, replayed, or pending if they aren’t friends yet. Turn on <b>Recipient took a screenshot</b> and the sender sees the notice in the chat. <b>Saved in chat</b> keeps the Snap there.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-4",
            alt: "An opened Snap that Renata took a screenshot of",
          },
          {
            title: "Video Snaps and big text",
            text: (
              <>
                Change <b>Type</b> to <b>Video with sound</b> for a purple icon, or <b>Video without sound</b> for a red one. Under <b>Text style</b>, choose Snapchat’s <b>Dark strip</b> or <b>Large text</b>, then drag the text to where you want it on the phone.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-5",
            alt: "A video Snap with sound and large text, shown as replayed in the chat",
          },
          {
            title: "Post to a Story",
            text: (
              <>
                To post only to a Story, leave <b>Sent to</b> empty and turn on <b>Share to Story</b>. To send it to a friend as well, turn on <b>Also share to Story</b>. Under <b>Viewed by</b> in <b>Advanced</b>, choose who has seen it. The list appears when the sender opens their own Story.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-6",
            alt: "Kinan’s fake Snapchat Story about the endless rain, with 2 viewers",
          },
        ],
      },
      {
        id: "pesan",
        title: "Saved and deleted messages, and typing",
        steps: [
          {
            title: "Message types and settings",
            text: (
              <>
                Snapchat messages can also be photos, videos, voice notes, stickers, locations, songs or documents. In <b>Advanced</b>, check <b>Saved</b> to stop a message from disappearing, <b>Edited</b> if it was changed, or <b>Cancelled</b> to show that a chat was deleted. Under <b>Typing indicator at end</b>, choose who is typing.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-7",
            alt: "A Snapchat chat with a saved photo, a voice note, a sticker, an edited message, a deleted one and a typing indicator",
          },
        ],
      },
      {
        id: "layar-snapchat",
        title: "The chat list and friend profiles",
        steps: [
          {
            title: "Chat list with streaks",
            text: (
              <>
                On the phone, open Snapchat’s Chat tab. Every row shows the latest status, such as New Snap, Typing or Opened, plus the time, the streak and the friend emoji.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-8",
            alt: "A Snapchat chat list where Renata Wijaya is typing, with a 128-day streak and a yellow heart",
          },
          {
            title: "A friend’s profile",
            text: (
              <>
                Tap a friend’s name at the top of a chat. Their profile has the Snap, Chat, Call and Video buttons, the photos <b>Saved in Chat</b>, and Charms such as your streak or Besties.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-9",
            alt: "Renata Wijaya’s Snapchat profile with saved photos and a 128-day streak under Charms",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Snapchat group chats",
        steps: [
          {
            title: "Make a group",
            text: (
              <>
                Add two or more people under <b>Participants</b> and name the group. Each sender’s name is shown in color above their message.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-10",
            alt: "A fake Snapchat group with messages from Rere, Bagas and Kinan",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Accounts, profile photos and chat backgrounds",
        steps: [
          {
            title: "Snapchat account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → Snapchat. Fill in the handle, display name and <b>Snapscore</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-11",
            alt: "Renata Wijaya’s Snapchat account with the handle rere.wjy, the display name Rere and a Snapscore",
          },
          {
            title: "A profile photo just for Snapchat",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Snapchat.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-12",
            alt: "Profile photos per app, with a separate Snapchat photo for Rere",
          },
          {
            title: "Snapchat chat background",
            text: (
              <>
                Choose the phone owner, open the <b>Phone</b> tab and add an image for Snapchat under <b>Chat backgrounds by app</b>. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-13",
            alt: "Chat backgrounds per app for Kinan’s phone, with an image for Snapchat",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Snapchat connected to real Snapchat?",
        a: "No. It only looks like Snapchat, and it’s meant for fiction like AUs. No Snaps or chats are sent.",
      },
      {
        q: "How do I make a fake Snapchat streak?",
        a: "In the Snapchat chat block, enter the number of days in Streak 🔥. Turn on Ending soon ⌛️ if it’s about to break. The streak shows up in the chat list and on the friend’s profile.",
      },
      {
        q: "Can I show that someone took a screenshot?",
        a: "Yes. In the Snap block, open Advanced, set the status to opened and turn on Recipient took a screenshot. The sender then sees the notice in the chat.",
      },
      {
        q: "Can I make a fake Snapchat Story?",
        a: "Yes. Add a Snap block and turn on Share to Story. You can choose who has seen it under Viewed by.",
      },
      {
        q: "How do I save a fake Snapchat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-tiktok",
    youtube: "KHrBSOWZ6Ko",
    name: "TikToks",
    icons: ["tiktok"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake tiktok", "fake tiktok video", "fake tiktok post", "fake tiktok comment",
    // "fake tiktok comment section", "fake tiktok comment reply", "fake tiktok dm", "fake tiktok profile", "fake tiktok for au").
    heading: "How to make a fake TikTok: videos, comments, DMs and profiles",
    description:
      "Make a fake TikTok for your AU: videos on the For You page with likes and comments, photo posts, video replies, DMs, follow notifications and profiles.",
    keywords: ["fake tiktok", "fake tiktok videos", "fake tiktok post", "fake tiktok comments", "fake tiktok dm", "fake tiktok profile", "fake tiktok for au"],
    summary: "For You videos with likes and views, comments and replies, photo posts, video replies, DMs, follow notifications and profiles.",
    intro:
      "Say your character’s video blows up overnight, and now everyone at school has seen it. For that scene you need the video, a wild comment section and maybe a DM or two. You can make all of it here with still images. There’s no need to film anything.",
    blocks: ["tiktok-video"],
    sections: [
      {
        id: "tiktok-video",
        title: "How to make a fake TikTok video",
        steps: [
          {
            title: "Add a TikTok video block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “tiktok” and choose <b>TikTok video</b>. <b>Direct message</b>, <b>New follow</b> and <b>Open profile</b> are in the same menu.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-1",
            alt: "The Add block menu with “tiktok” typed in, showing Direct message, TikTok video, New follow and Open profile",
          },
          {
            title: "Cover, creator and caption",
            text: (
              <>
                Choose a <b>Cover</b> image, the <b>Creator</b> and the <b>Time</b>. Write a <b>Caption</b> with #hashtags and @mentions. The video appears on the For You page right away.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-2",
            alt: "A TikTok video block by Bagas with the door of unit 1208 as its cover, shown as a fake TikTok on an iPhone",
          },
          {
            title: "Likes, reposts and views",
            text: (
              <>
                In <b>Advanced</b>, fill in the sound, the <b>Location</b> and the numbers under <b>Interactions</b>. Choose who reposted it under <b>Reposted by</b>, and their name appears above the creator’s. Anyone under <b>Liked by</b> shows up in the creator’s notifications. Turn on <b>Pinned to profile</b> to pin the video.
              </>
            ),
            tip: "Leave comments at 0 to use the number of comments you’ve written. Leave views at 0 and they’re worked out from the likes.",
            shot: "aplikasi/fake-tiktok/laptop-3",
            alt: "The Advanced tab of a TikTok video, reposted by Rere and liked by Kinan, with comment settings",
          },
          {
            title: "Comments and replies",
            text: (
              <>
                Under <b>Comments</b>, click <b>Add comment</b>, choose who’s writing and type it. Click <b>Reply</b> to answer a comment. In Advanced, you can set the likes on each one, or mark it <b>Liked by creator</b> or <b>Pinned</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-4",
            alt: "Comments on a TikTok video by Rere and Kinan, with a reply from Bagas",
          },
          {
            title: "Photo posts",
            text: (
              <>
                Add more images under <b>Additional photos</b>, and the video becomes a photo post you can swipe through.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-5",
            alt: "A TikTok photo post by Kinan with three photos and the sound City Lights",
          },
          {
            title: "Reply to a comment with a video",
            text: (
              <>
                Turn on <b>Reply to comment</b>, then choose who wrote the comment and type it. It appears as a sticker on the video.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-6",
            alt: "A TikTok video that replies to a comment shown as a sticker",
          },
        ],
      },
      {
        id: "social-comments",
        title: "TikTok comments that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                To let new comments arrive later in the story, add a <b>Comments</b> block. Choose <b>TikTok</b> and the video, then write them. The phone opens the video with its comments.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-7",
            alt: "A Comments block for Bagas’s TikTok, with 412 comments on an iPhone",
          },
        ],
      },
      {
        id: "direct-message",
        title: "Fake TikTok DMs",
        steps: [
          {
            title: "Send a message or share a video",
            text: (
              <>
                Add a <b>Direct message</b> block, set <b>Apps</b> to TikTok and choose who they’re talking to. To share one of the TikToks in your story, change the message type to <b>Post</b>. TikTok DMs can also have a streak 🔥, a <b>Message request</b>, reactions and replies.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-8",
            alt: "A fake TikTok DM where Kinan and Bagas share a video, with a laughing reaction",
          },
        ],
      },
      {
        id: "social-follow",
        title: "TikTok follow notifications",
        steps: [
          {
            title: "Someone starts following",
            text: (
              <>
                Add a <b>New follow</b> block, choose TikTok, then who follows whom. If they follow the phone owner, the notification shows up in the TikTok inbox.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-9",
            alt: "A TikTok notification about a new follower",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake TikTok profiles",
        steps: [
          {
            title: "Open a profile",
            text: (
              <>
                Add an <b>Open profile</b> block and choose TikTok and the character. You’ll see their numbers, bio and videos. Click <b>Autofill</b> or <b>Upload multiple photos</b> to add older videos without making a block for each one.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-10",
            alt: "Bagas’s fake TikTok profile with 211 following, 12.3K followers and a video grid",
          },
          {
            title: "TikTok account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → TikTok. Fill in the handle, display name, bio, link, followers and following. You can also make the account <b>Verified</b> or <b>Private</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-11",
            alt: "Bagas’s TikTok account with the handle bagasmahendra, 12,300 followers and a bio",
          },
          {
            title: "A profile photo just for TikTok",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → TikTok. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-12",
            alt: "Profile photos per app, with a separate TikTok photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake TikTok connected to the real TikTok?",
        a: "No. It only looks like TikTok, and it’s meant for fiction like AUs. Nothing is uploaded to TikTok.",
      },
      {
        q: "How do I make fake TikTok comments?",
        a: "Write them under Comments in the TikTok video block, and click Reply to answer one. If they should arrive later in the story, use the Comments block instead.",
      },
      {
        q: "Can I make a fake TikTok DM?",
        a: "Yes. Add a Direct message block and set the app to TikTok. You can send text, photos or a TikTok from your story.",
      },
      {
        q: "Can I make a fake TikTok profile with videos on it?",
        a: "Yes. Use the Open profile block. Autofill or Upload multiple photos will fill the grid with older videos.",
      },
      {
        q: "How do I save a fake TikTok as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 4:5 for the Instagram feed. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-threads",
    youtube: "HPDXPTyniJE",
    name: "Threads",
    icons: ["threads"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake threads", "fake threads post", "fake threads post generator",
    // "fake comment threads", "fake threads chat").
    heading: "How to make fake Threads posts: replies, polls and profiles",
    description:
      "Make fake Threads posts for your AU, with photos, topics, reply threads, polls, quotes, reposts, activity notifications and character profiles.",
    keywords: ["fake threads", "fake threads post", "fake threads post generator", "fake comment threads", "fake threads au", "threads au"],
    summary: "Posts with photos and topics, reply threads, polls, quotes, reposts, activity notifications and profiles.",
    intro:
      "Threads is good for the kind of post your character writes at midnight and half regrets by morning. Write the post, let the others argue in the replies, or have someone quote it. This page covers those, plus polls, follow notifications and profiles.",
    blocks: ["threads-post"],
    sections: [
      {
        id: "threads-post",
        title: "How to make a fake Threads post",
        steps: [
          {
            title: "Add a Threads post block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “threads” and choose <b>Threads post</b>.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-1",
            alt: "The Add block menu with “threads” typed in, showing Threads post and Open profile",
          },
          {
            title: "Account, text and photos",
            text: (
              <>
                Choose the <b>Account</b> and <b>Time</b>, then write the <b>Content</b>. You get 500 characters, the same as on Threads. <b>Photos</b> are optional.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-2",
            alt: "A Threads post by Kinan with a photo of a martabak, shown as a fake post on an iPhone",
          },
          {
            title: "Topics, numbers and replies",
            text: (
              <>
                In <b>Advanced</b>, add a <b>Topic</b> to show it next to the username, for example “› Apartment Life”. Enter the likes, replies, reposts and quotes, and choose who liked it under <b>Liked by</b>. Under <b>Reply thread</b>, click <b>Add reply</b>. Click <b>Reply</b> on a reply to keep the conversation going.
              </>
            ),
            tip: "If the phone owner is under Liked by, the heart is red.",
            shot: "aplikasi/fake-threads/laptop-3",
            alt: "A reply from Bagas on Threads, with Rere’s reply below it",
          },
          {
            title: "Polls",
            text: (
              <>
                Click <b>Add poll</b>, fill in the options and votes, then set <b>Hours remaining (0 to end)</b>. Use <b>My choice</b> to mark what the phone owner voted for.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-4",
            alt: "A fake Threads poll by Bagas, with 56% for sweet cheese and 44% for special egg",
          },
          {
            title: "Quotes and reposts",
            text: (
              <>
                Under <b>Quote post</b>, choose another Threads post from your story. Under <b>Reposted by</b>, choose who reposted it, and that’s shown above the post.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-5",
            alt: "A Threads post by Rere quoting Kinan’s post and photo",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Threads replies that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                To let replies arrive later in the story, add a <b>Comments</b> block. Choose <b>Threads</b> and the post, then write the reply.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-6",
            alt: "A Comments block for Threads, with Kinan’s reply below the post",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Threads activity notifications",
        steps: [
          {
            title: "Follows and the Activity tab",
            text: (
              <>
                Add a <b>New follow</b> block, choose Threads, then who follows whom. On the phone owner’s <b>Activity</b> tab, you’ll find follows, quotes, mentions and replies.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-7",
            alt: "The Threads Activity tab with a new follower, a quote and replies",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake Threads profiles",
        steps: [
          {
            title: "Open a profile",
            text: (
              <>
                Add an <b>Open profile</b> block and choose Threads and the character. The profile has their bio and follower count, with tabs for threads, replies and reposts. Click <b>Autofill</b>, <b>Upload multiple photos</b> or <b>Write in bulk</b> to add older posts without making a block for each one.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-8",
            alt: "Bagas Mahendra’s fake Threads profile with a bio, 3,400 followers and a poll",
          },
          {
            title: "Threads account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → Threads. Fill in the handle, display name, bio and followers. You can also make the account <b>Verified</b> or <b>Private</b>.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-9",
            alt: "Bagas’s Threads account with the handle bagasmahendra, 3,400 followers and a bio",
          },
          {
            title: "A profile photo just for Threads",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Threads. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-threads/laptop-10",
            alt: "Profile photos per app, with a separate Threads photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Are these fake Threads posts connected to real Threads?",
        a: "No. They only look like Threads, and they’re meant for fiction like AUs. Nothing is posted.",
      },
      {
        q: "Can I make a long chain of replies?",
        a: "Yes. Under Reply thread, click Add reply, then click Reply on that reply. Each new one appears below the last.",
      },
      {
        q: "Can I make a fake poll on Threads?",
        a: "Yes. Click Add poll in the Threads post block, fill in the options and votes, then set the time left. Use My choice to mark the phone owner’s vote.",
      },
      {
        q: "Can I make a fake Threads post on my phone?",
        a: "Yes. Open go.hubbit.city on your phone. The Threads post block is the same there as on a laptop.",
      },
      {
        q: "How do I save a fake Threads post as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 4:5 for the Instagram feed or 9:16 for TikTok. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-youtube",
    youtube: "ns5tMUSw3kI",
    name: "YouTube",
    icons: ["youtube"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake youtube", "fake youtube comment", "fake youtube comment reply",
    // "fake youtube channel", "fake youtube video", "fake youtube shorts", "fake youtube live chat").
    heading: "How to make a fake YouTube: videos, Shorts, live chat and comments",
    description:
      "Make a fake YouTube for your AU: videos with titles and thumbnails, Shorts, live streams with live chat and Super Chat, comments and channel pages.",
    keywords: ["fake youtube", "fake youtube comment", "fake youtube channel", "fake youtube videos", "fake youtube shorts", "fake youtube live chat"],
    summary: "Videos, Shorts, live streams with live chat and Super Chat, comments, replies and channel pages.",
    intro:
      "Got a character who streams, covers songs or accidentally ends up in someone’s vlog? You can make their video page, a Short, or a live stream with the chat going wild. You only need an image for the thumbnail.",
    blocks: ["youtube-video"],
    sections: [
      {
        id: "youtube-video",
        title: "How to make a fake YouTube video",
        steps: [
          {
            title: "Add a YouTube video block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “youtube” and choose <b>YouTube video</b>.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-1",
            alt: "The Add block menu with “youtube” typed in, showing YouTube video and Open profile",
          },
          {
            title: "Thumbnail, channel, title and description",
            text: (
              <>
                Choose the <b>Thumbnail</b>, <b>Channel</b> and <b>Type</b>: Video, Shorts or Live stream. Then fill in the <b>Title</b>, <b>Time</b> and <b>Description</b>. The phone shows the video page with the Subscribe button and the channel’s subscriber count.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-2",
            alt: "A YouTube video block for a tour of unit 1208, shown as a fake YouTube video on an iPhone",
          },
          {
            title: "Comments, replies and pinned comments",
            text: (
              <>
                Below the video settings, click <b>Add comment</b>, choose who’s writing and type it. Click <b>Reply</b> to answer one. In <b>Advanced</b>, set the likes on each comment, or mark it <b>Liked by creator</b> or <b>Pinned</b>. You can also set the <b>Views</b>, <b>Like</b> count and <b>Duration (seconds)</b>.
              </>
            ),
            tip: "If a comment should arrive later in the story, use the Comments block.",
            shot: "aplikasi/fake-youtube/laptop-3",
            alt: "YouTube comments with likes and replies, one of them pinned and liked by the creator",
          },
        ],
      },
      {
        id: "shorts-dan-live",
        title: "Fake YouTube Shorts and live streams",
        steps: [
          {
            title: "YouTube Shorts",
            text: (
              <>
                Set <b>Type</b> to <b>Shorts</b> and the video fills the screen, with the like, comment, share and remix buttons on the side.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-4",
            alt: "A fake YouTube Short in full screen about a neighbor’s lost martabak",
          },
          {
            title: "Live streams, live chat and Super Chat",
            text: (
              <>
                Set <b>Type</b> to <b>Live stream</b> and the comments become the live chat. Add an amount under <b>Super Chat</b>, for example Rp50,000, and that comment gets a color and moves above the chat. Views become the number of people watching now.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-5",
            alt: "A fake YouTube live stream with live chat and a Super Chat of Rp50,000",
          },
        ],
      },
      {
        id: "social-comments",
        title: "YouTube comments that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                Add a <b>Comments</b> block, choose <b>YouTube</b> and the video, then write the comment. The phone opens the comments with the Top and Newest tabs.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-6",
            alt: "YouTube comments with one pinned and a new one from Kinan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake YouTube channels",
        steps: [
          {
            title: "Open a channel",
            text: (
              <>
                Add an <b>Open profile</b> block and choose YouTube and the channel. The page has a banner, the subscriber count, a bio, and tabs for videos, Shorts and live streams. To add older videos without making a block for each one, click <b>Autofill</b>, <b>Upload multiple photos</b> or <b>Choose from assets</b>.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-7",
            alt: "Bagas Mahendra’s fake YouTube channel with 52 thousand subscribers, a live stream and videos",
          },
          {
            title: "YouTube account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → YouTube. Fill in the handle, display name, bio, subscribers, <b>Channel banner</b> and <b>Link</b>. Turn on <b>Verified</b> for the checkmark.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-8",
            alt: "Bagas’s YouTube account with the handle bagasmahendra, 52,000 subscribers, a bio and a banner",
          },
          {
            title: "A profile photo just for YouTube",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → YouTube. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-youtube/laptop-9",
            alt: "Profile photos per app, with a separate YouTube photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake YouTube connected to real YouTube?",
        a: "No. It only looks like YouTube, and it’s meant for fiction like AUs. Nothing is uploaded.",
      },
      {
        q: "How do I make fake YouTube comments?",
        a: "Write them in the YouTube video block and click Reply to answer one. If they should arrive later in the story, use the Comments block instead.",
      },
      {
        q: "Can I make a fake live chat with Super Chat?",
        a: "Yes. Set the type to Live stream and write a comment. Then add an amount under Super Chat, for example Rp50,000.",
      },
      {
        q: "Can I make a fake YouTube channel?",
        a: "Yes. Set up the character’s YouTube account in the Characters menu, then add an Open profile block to show the channel.",
      },
      {
        q: "How do I save a fake YouTube page as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or 16:9 for X. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-facebook",
    youtube: "0s8bdr6hvA0",
    name: "Facebook",
    icons: ["facebook", "messenger"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake facebook post", "fake facebook post and comments",
    // "fake facebook post for au", "fake facebook comment", "fake facebook group post", "fake facebook messenger chat", "fake fb post").
    heading: "How to make a fake Facebook post: groups, comments and Messenger",
    description:
      "Make a fake Facebook post for your AU, with photos or a colored background, groups, reactions, replies, friend requests and Messenger chats.",
    keywords: ["fake facebook post", "fake facebook posts and comments", "fake facebook post for au", "fake facebook comment", "fake facebook group post", "fake facebook messenger chat", "fake fb post"],
    summary: "Posts with photos, links or colored backgrounds, group posts, reactions, replies, friend requests and Messenger.",
    intro:
      "Every AU needs that one residents’ group where someone posts about a missing parcel and forty neighbors join in. Facebook is perfect for it. This page shows you how to write the post, fill the comments, send a friend request and carry on in Messenger.",
    blocks: ["facebook-post"],
    sections: [
      {
        id: "facebook-post",
        title: "How to make a fake Facebook post",
        steps: [
          {
            title: "Add a Facebook post block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “facebook” and choose <b>Facebook post</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-1",
            alt: "The Add block menu with “facebook” typed in and the Facebook post block",
          },
          {
            title: "Author, text and background color",
            text: (
              <>
                Choose the <b>Author</b>, the <b>Post destination</b> (their profile or a group) and the <b>Time</b>, then write the <b>Post text</b>. If there’s no photo or link, you can pick a <b>Background color</b>. The text is then shown large and centered.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-2",
            alt: "A fake Facebook post by Rere with a purple background and a feeling, shown on an iPhone",
          },
          {
            title: "Reactions, shares and comments",
            text: (
              <>
                Under <b>Reactions and shares</b>, enter how many of each reaction the post got, from Like to Angry, and how often it was shared. Under <b>Comments</b>, click <b>Add comment</b>. Click <b>Reply</b> to answer one.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-3",
            alt: "Facebook reaction settings, with a comment from Bagas and a reply from Kinan",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Facebook group posts",
        steps: [
          {
            title: "Post in a group and tag friends",
            text: (
              <>
                Under <b>Post destination</b>, choose the group, for example Warga Kemuning Tower B. Add a <b>Photo / album</b>, tag people under <b>Tag friends</b>, and fill in the <b>Location</b> or a <b>Feeling</b>. They’re all shown next to the author’s name.
              </>
            ),
            tip: "Posts in a group use the group’s privacy setting.",
            shot: "aplikasi/fake-facebook/laptop-4",
            alt: "A fake post by Bagas in the group Warga Kemuning Tower B, with two photos and Kinan tagged",
          },
          {
            title: "Links and privacy",
            text: (
              <>
                To share a link, fill in <b>Link (optional)</b> and <b>Link title</b>. Under <b>Who can see this</b>, choose <b>Public</b>, <b>Friends</b> or <b>Only me</b>. The matching icon appears next to the time.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-5",
            alt: "A Facebook post by Kinan with a link about a water outage, shared with friends only",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Facebook comments that come in later",
        steps: [
          {
            title: "Add a Comments block",
            text: (
              <>
                Add a <b>Comments</b> block, choose <b>Facebook</b> and the post, then write the comment. The phone shows the post with the new comments below it.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-6",
            alt: "A comment from Joko Susilo below Bagas’s group post",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Facebook friend requests",
        steps: [
          {
            title: "Send a friend request",
            text: (
              <>
                Add a <b>New follow</b> block and choose <b>Facebook (friend request)</b>, then who sent it and who received it. If it was sent to the phone owner, they’ll see it under <b>Friends</b> and <b>Notifications</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-7",
            alt: "The Facebook home page on an iPhone with new alerts under Friends and Notifications",
          },
        ],
      },
      {
        id: "messenger",
        title: "Fake Messenger chats",
        steps: [
          {
            title: "Write a Messenger chat",
            text: (
              <>
                Add a <b>Direct message</b> block, set <b>Apps</b> to Messenger and choose who they’re talking to. You can change the <b>Chat color</b> and the <b>Quick emoji</b> next to the message field. Reactions, replies and message status work as in the other chat apps.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-8",
            alt: "A fake Messenger chat between Kinan and Bagas with purple bubbles and an orange heart as quick emoji",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Facebook accounts and profile photos",
        steps: [
          {
            title: "Facebook account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → Facebook. Fill in the display name, bio, <b>Cover photo</b>, <b>Relationship status</b>, <b>Works at</b> and <b>School / university</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-9",
            alt: "Bagas’s Facebook account with a bio, cover photo, relationship status, workplace and school",
          },
          {
            title: "A profile photo just for Facebook",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Facebook. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-facebook/laptop-10",
            alt: "Profile photos per app, with a separate Facebook photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Facebook post connected to real Facebook?",
        a: "No. It only looks like Facebook, and it’s meant for fiction like AUs. Nothing is posted.",
      },
      {
        q: "Can I make a fake post in a Facebook group?",
        a: "Yes. In the Facebook post block, choose the group under Post destination. The group’s name appears at the top of the post.",
      },
      {
        q: "How do I make fake Facebook comments?",
        a: "Write them under Comments in the Facebook post block and click Reply to answer one. If they should arrive later in the story, use the Comments block instead.",
      },
      {
        q: "Can I make a fake Messenger chat?",
        a: "Yes. Add a Direct message block and set the app to Messenger. You can also choose the chat color and quick emoji.",
      },
      {
        q: "How do I save a fake Facebook post as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 4:5 for the Instagram feed or 1:1 for Facebook. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-linkedin",
    youtube: "VX8fpjHo1Ww",
    name: "LinkedIn",
    icons: ["linkedin"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake linkedin post", "fake linkedin post generator", "fake linkedin message",
    // "fake linkedin profile", "fake linkedin chat", "fake linkedin notification").
    heading: "How to make a fake LinkedIn: posts, notifications and messages",
    description:
      "Make a fake LinkedIn for your AU: work posts with reactions and comments, profile views, new job notifications and messages from recruiters.",
    keywords: ["fake linkedin", "fake linkedin post", "fake linkedin message", "fake linkedin profile", "fake linkedin chat", "fake linkedin notification"],
    summary: "Work posts with reactions and comments, profile views, new job and company notifications, and LinkedIn messages.",
    intro:
      "Writing an office AU? Sooner or later someone will check someone else’s LinkedIn profile and get caught, because LinkedIn tells them. This page shows you how to make that notification, along with new job posts, congratulations and messages from recruiters.",
    blocks: ["linkedin", "linkedin-post", "linkedin-activity"],
    sections: [
      {
        id: "linkedin-post",
        title: "How to make a fake LinkedIn post",
        steps: [
          {
            title: "Add a LinkedIn post block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “linkedin” and choose <b>LinkedIn post</b>. <b>LinkedIn message</b> and <b>LinkedIn profile activity</b> are in the same menu.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-1",
            alt: "The Add block menu with “linkedin” typed in, showing the message, post and profile activity blocks",
          },
          {
            title: "Author, text and image",
            text: (
              <>
                Choose the <b>Author</b> and <b>Time</b>, then write the <b>Post text</b>. The <b>Image (optional)</b> field is there if you want a picture.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-2",
            alt: "A LinkedIn post by Bagas about his new job at Lumbung, shown with a picture on an iPhone",
          },
          {
            title: "Reactions, reposts and comments",
            text: (
              <>
                In <b>Advanced</b>, enter the number of <b>Reactions</b> and <b>Repost</b>. Under <b>Comments</b>, click <b>Add comment</b>, choose who’s writing and type it.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-3",
            alt: "Comments from Rere and Kinan on Bagas’s LinkedIn post",
          },
        ],
      },
      {
        id: "linkedin-activity",
        title: "Fake LinkedIn notifications",
        steps: [
          {
            title: "Someone viewed your profile",
            text: (
              <>
                Add a <b>LinkedIn profile activity</b> block and set <b>Type</b> to <b>Profile view</b>. Choose who did it under <b>Who</b>, and whose profile it was under <b>Profile viewed</b>. If it was the phone owner’s, they’ll see it under Notifications.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-4",
            alt: "A LinkedIn notification saying Bagas Mahendra viewed your profile",
          },
          {
            title: "New job",
            text: (
              <>
                Set <b>Type</b> to <b>New job</b> and fill in the <b>Company</b> and <b>Job title</b>. The notification suggests congratulating them.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-5",
            alt: "A LinkedIn notification suggesting you congratulate Bagas on his new job as Lead UI Designer at Lumbung",
          },
          {
            title: "Joined a company",
            text: (
              <>
                Set <b>Type</b> to <b>Joined company</b> and fill in the company. The notification says they just joined.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-6",
            alt: "A LinkedIn notification saying Renata Wijaya just joined Studio Teras",
          },
        ],
      },
      {
        id: "linkedin",
        title: "Fake LinkedIn messages",
        steps: [
          {
            title: "Write a LinkedIn message",
            text: (
              <>
                Add a <b>LinkedIn message</b> block and choose who they’re talking to under <b>Participants</b>. Click <b>Add message</b> and write it. In <b>Advanced</b>, you’ll find the message status, replies, reactions, and edited or deleted messages.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-7",
            alt: "A fake LinkedIn message where Bagas offers Kinan a job as UI designer",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "LinkedIn accounts and profile photos",
        steps: [
          {
            title: "LinkedIn account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → LinkedIn. Fill in the display name, bio, <b>Headline</b>, <b>Current company</b>, <b>Education</b> and work history. Put each job on its own line: Job title | Company | Year.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-8",
            alt: "Bagas’s LinkedIn account with a headline, current company, education and work history",
          },
          {
            title: "A profile photo just for LinkedIn",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → LinkedIn. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-9",
            alt: "Profile photos per app, with a separate LinkedIn photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake LinkedIn connected to real LinkedIn?",
        a: "No. It only looks like LinkedIn, and it’s meant for fiction like AUs. Nothing is posted or sent.",
      },
      {
        q: "Can I make a “viewed your profile” notification?",
        a: "Yes. Add a LinkedIn profile activity block, set the type to Profile view, and choose the phone owner as the profile that was viewed.",
      },
      {
        q: "Can I make a message from a recruiter?",
        a: "Yes. Add a LinkedIn message block, choose the recruiter as a participant and write it like any other chat.",
      },
      {
        q: "How can I use LinkedIn in an office AU?",
        a: "Announce a new job in a LinkedIn post, show who’s been looking at a profile with LinkedIn profile activity, and use LinkedIn messages for the polite work chats.",
      },
      {
        q: "How do I save a fake LinkedIn post as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 4:5 for the Instagram feed or 16:9 for LinkedIn. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-pinterest",
    youtube: "sCvmK3PPnn8",
    name: "Pinterest",
    icons: ["pinterest"],
    group: "Social media",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake pinterest", "fake pinterest post", "fake pinterest board",
    // "fake pinterest board template", "fake pinterest account").
    heading: "How to make a fake Pinterest: moodboards and Pins",
    description:
      "Make a fake Pinterest for your AU: moodboards with sections and collaborators, secret boards, and Pins with hearts, saves, comments and links.",
    keywords: ["fake pinterest", "fake pinterest post", "fake pinterest board", "fake pinterest board template", "fake pinterest account", "moodboard pinterest au"],
    summary: "Moodboards with sections and collaborators, secret boards, and Pins with hearts, saves, comments and links.",
    intro:
      "You can learn a lot about a character from what they save. Maybe it’s a apartment they can’t afford, or a secret board full of someone’s favourite things. This page shows you how to make boards and Pins, and how to share a board between characters.",
    blocks: ["pin", "pinterest-board"],
    sections: [
      {
        id: "pinterest-board",
        title: "How to make a fake Pinterest board",
        steps: [
          {
            title: "Add a Pinterest board block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “pinterest” and choose <b>Pinterest board</b>. The <b>Pin</b> block is in the same menu.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-1",
            alt: "The Add block menu with “pinterest” typed in, showing the board and Pin blocks",
          },
          {
            title: "Owner, name and images",
            text: (
              <>
                Choose the <b>Owner</b>, fill in the <b>Board name</b> and <b>Time</b>, then add images with <b>Add one image</b> or <b>Choose from assets</b>. You can give each image a title and put it in a section. The cover uses the newest Pins first, then the images at the top.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-2",
            alt: "A fake Pinterest board called Unit 1207 with bedroom and kitchen sections on an iPhone",
          },
          {
            title: "Sections, collaborators and private boards",
            text: (
              <>
                In <b>Advanced</b>, click <b>Add section</b> to group images, for example “Bedroom” and “Kitchen”. Add people under <b>Collaborators</b> to share the board, and they’ll get an invitation in their inbox. You can also write a <b>Description</b>, or turn on <b>Private board</b> so only the owner and collaborators can see it.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-3",
            alt: "Advanced settings for a Pinterest board with Rere as collaborator, a description and two sections",
          },
          {
            title: "Secret boards",
            text: (
              <>
                When <b>Private board</b> is on, “Private board” appears under the name. Use it when a character is saving something they don’t want anyone to find.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-7",
            alt: "Kinan’s fake private Pinterest board",
          },
        ],
      },
      {
        id: "pin",
        title: "How to make fake Pinterest Pins",
        steps: [
          {
            title: "Image, creator, title and board",
            text: (
              <>
                Add a <b>Pin</b> block. Choose the <b>Image</b>, <b>Creator</b> and <b>Time</b>, then add a <b>Title</b> and <b>Description</b>. Under <b>Saved to board</b>, type the name exactly as it is in the board block, and the Pin shows up on that board.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-4",
            alt: "A fake Pin by Kinan of a homemade martabak, saved to the Unit 1207 board",
          },
          {
            title: "Hearts, saves, links and comments",
            text: (
              <>
                In <b>Advanced</b>, enter the <b>Hearts</b>, <b>Comment count</b> and <b>Save count</b>. Only the creator can see the saves. A <b>Website link</b> adds the Visit site button. Anyone you choose under <b>Saved by</b> appears in the creator’s inbox. You can write comments under <b>Comments</b>.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-5",
            alt: "Pin settings with 45 hearts, 8 comments, 120 saves, a website link and Bagas under Saved by",
          },
          {
            title: "Someone else’s Pin",
            text: (
              <>
                If the Pin was made by someone else, the phone owner sees a red <b>Save</b> button and a field asking what they think of it.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-6",
            alt: "A Pin by Bagas about a minimalist front door on Kinan’s phone, with the red Save button",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pinterest accounts and profile photos",
        steps: [
          {
            title: "Pinterest account",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character, then go to <b>Social media</b> → <b>Add account</b> → Pinterest. Fill in the handle, display name, bio, followers and following.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-8",
            alt: "Kinan’s Pinterest account with the handle kinanprmswr, 410 followers and a bio",
          },
          {
            title: "A profile photo just for Pinterest",
            text: (
              <>
                In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Pinterest. Remember to click <b>Save</b>.
              </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-9",
            alt: "Profile photos per app, with a separate Pinterest photo for Kinan",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Pinterest connected to real Pinterest?",
        a: "No. It only looks like Pinterest, and it’s meant for fiction like AUs. Nothing is saved to Pinterest.",
      },
      {
        q: "Can I make a moodboard for my character?",
        a: "Yes. Add a Pinterest board block and fill it with images. You can group them into sections, for example by room.",
      },
      {
        q: "Can I make a secret Pinterest board?",
        a: "Yes. Turn on Private board in Advanced. Only the owner and any collaborators can see it.",
      },
      {
        q: "How do I get a Pin onto a board?",
        a: "In the Pin block, type the board’s name under Saved to board. It has to match the name in the board block exactly.",
      },
      {
        q: "How do I save a fake Pinterest board as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 3:4 for the Instagram grid or 9:16 for TikTok. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-telepon-dan-video-call",
    youtube: "R-TYzwQ1bD0",
    name: "Phone & video calls",
    icons: ["phone", "facetime"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake call iphone", "fake call iphone screen", "fake incoming call iphone",
    // "fake video call", "fake facetime", "fake facetime call", "fake missed call iphone", "fake missed call notification").
    heading: "How to make fake iPhone calls: incoming, missed and FaceTime",
    description:
      "Make fake iPhone calls for your AU: an incoming call, one in progress with captions, a missed call, FaceTime, WhatsApp video calls and notifications.",
    keywords: ["fake call iphone", "fake incoming call iphone", "fake video call", "fake facetime", "fake facetime call", "fake missed call iphone", "fake call au"],
    summary: "Incoming, outgoing, missed and ongoing calls with captions, the Recents list, FaceTime, video calls in chat apps and notifications.",
    intro:
      "A phone ringing at 2 a.m. can start a whole chapter, and so can a missed call nobody explains. This page shows you how to make each stage of a call on an iPhone, add what the characters say as captions, and do the same with FaceTime or a video call on WhatsApp, LINE and other apps.",
    blocks: ["phone-call", "video-call"],
    sections: [
      {
        id: "phone-call",
        title: "How to make a fake iPhone call",
        steps: [
          {
            title: "Add a Phone block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b> and type “call”. Choose <b>Phone</b> for a voice call or <b>Video call</b> for a video call.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-1",
            alt: "The Add block menu with “call” typed in, showing Phone and Video call",
          },
          {
            title: "Incoming call",
            text: (
              <>
                Choose the <b>Caller</b>, the <b>Recipient</b> and Phone under <b>Apps</b>, then set <b>Status</b> to <b>Incoming call (ringing)</b>. If the phone owner is being called, you’ll see the iPhone’s incoming call screen with Decline and Accept.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-2",
            alt: "A fake incoming call from Bagas Mahendra on an iPhone with Decline and Accept",
          },
          {
            title: "Calling and ringing",
            text: (
              <>
                If the phone owner is the one calling, choose <b>Calling</b> while the call is still connecting, or <b>Calling (ringing)</b> once the other phone is ringing.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-3",
            alt: "An iPhone calling Joko Susilo while his phone rings",
          },
          {
            title: "Ongoing calls with dialogue",
            text: (
              <>
                Choose <b>In progress</b> and enter the <b>Duration (seconds)</b>. Under <b>Dialogue (shown as captions)</b>, click <b>Add line</b>, choose who’s speaking and write what they say. It appears as a caption on the call screen.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-4",
            alt: "A call with Bagas, 2:06 in, with captions on the iPhone screen",
          },
          {
            title: "Missed, declined and finished calls",
            text: (
              <>
                Choose <b>Missed</b>, <b>Declined</b> or <b>Finished</b>. The screen tells you what happened, for example “Missed call”, and has a button to call again.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-5",
            alt: "A missed call from Renata Wijaya on an iPhone",
          },
          {
            title: "The Recents list",
            text: (
              <>
                On the phone, open the Phone app. Every Phone block in your story is listed under <b>Recent</b>. Missed calls are red, and outgoing calls have an arrow.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-6",
            alt: "The Recents list on an iPhone with a missed call from Renata Wijaya in red",
          },
        ],
      },
      {
        id: "video-call",
        title: "How to make fake FaceTime and other video calls",
        steps: [
          {
            title: "FaceTime with both cameras on",
            text: (
              <>
                Add a <b>Video call</b> block and set <b>Apps</b> to FaceTime. In <b>Advanced</b>, choose an image for <b>Other person’s video</b>, which fills the screen, and one for <b>Phone owner’s video</b>, the small one. If you leave them empty, their profile photos are used.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-7",
            alt: "A fake FaceTime call with Bagas on the full screen and Kinan in the small window",
          },
          {
            title: "Camera off and FaceTime Audio",
            text: (
              <>
                Turn on <b>Other person’s camera off</b> to show their profile photo instead. Turn on <b>FaceTime Audio</b> for a voice call.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-8",
            alt: "A FaceTime call saying Renata’s camera is off",
          },
          {
            title: "Video calls on WhatsApp, Telegram, LINE and others",
            text: (
              <>
                Set <b>Apps</b> to WhatsApp, Telegram, LINE, Messenger or KakaoTalk, and the call screen changes to match. Finished, missed and declined calls also show up in the chat in that app.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-9",
            alt: "A finished WhatsApp video call with Bagas Mahendra",
          },
        ],
      },
      {
        id: "notifikasi-panggilan",
        title: "Fake missed call notifications",
        steps: [
          {
            title: "Add a call notification",
            text: (
              <>
                Add a <b>Notifications</b> block, set <b>Type</b> to <b>Call</b>, then choose the app and who it’s <b>From</b>. Under <b>Call</b>, choose Missed and enter how many times they called. Leave <b>Text</b> empty to use the app’s usual wording.
              </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-10",
            alt: "An iPhone banner showing two missed calls from Rere",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Does this call a real phone?",
        a: "No. It only shows a call screen, and it’s meant for fiction like AUs. Nobody is called.",
      },
      {
        q: "How do I make a fake incoming call on an iPhone?",
        a: "Add a Phone block, choose the caller and make the phone owner the recipient. Then set the status to Incoming call (ringing).",
      },
      {
        q: "Can I make a fake FaceTime call?",
        a: "Yes. Add a Video call block and choose FaceTime. In Advanced, add one image for the other person’s video and one for the phone owner’s.",
      },
      {
        q: "Can I make a missed call notification?",
        a: "Yes. Add a Notifications block, choose the Call type and Missed, then enter the number of calls. The banner appears at the top of the screen.",
      },
      {
        q: "How do I save a fake call as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-notifikasi-dan-layar-kunci",
    youtube: "7YsJB-v7abI",
    name: "Notifications & lock screen",
    icons: ["notification", "lock"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake iphone notification", "fake notification iphone", "fake lock screen iphone",
    // "fake iphone lock screen notifications", "fake whatsapp notification iphone", "fake text message notification iphone", "fake lockscreen").
    heading: "How to make fake iPhone notifications and a fake lock screen",
    description:
      "Make fake iPhone notifications for your AU: message banners, group chats, emails, hidden content and a lock screen full of notifications.",
    keywords: ["fake iphone notification", "fake notification iphone", "fake lock screen iphone", "fake iphone lock screen notifications", "fake whatsapp notification iphone", "fake lockscreen"],
    summary: "Banners for chats, groups, calls and apps, hidden content, and lock screens with stacked, listed or counted notifications.",
    intro:
      "Sometimes the notification says enough. A name on the lock screen, a message your character sees but doesn’t open, or 27 unread notifications after a fight. This page shows you how to make single banners first, then a full lock screen with its own wallpaper.",
    blocks: ["notification", "lock-screen"],
    sections: [
      {
        id: "notification",
        title: "How to make fake iPhone notifications",
        steps: [
          {
            title: "Add a Notifications block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “notifications” and choose <b>Notifications</b>. The <b>Lock screen</b> block is in the same menu.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-1",
            alt: "The Add block menu with “notifications” typed in, showing Notifications and Lock screen",
          },
          {
            title: "Message notifications",
            text: (
              <>
                Set <b>Type</b> to <b>Chat</b>, then choose the <b>Apps</b> and <b>Time</b>. Under <b>From</b>, choose a chat or character, or type any name. Then write the <b>Message content</b>. The banner appears on the phone with the sender’s photo.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-2",
            alt: "A fake WhatsApp notification from Bagas Mahendra at the top of an iPhone home screen",
          },
          {
            title: "Group chat notifications",
            text: (
              <>
                Under <b>From</b>, choose the group chat, then the sender next to it. The banner shows the group’s name, with the sender’s name before the message.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-3",
            alt: "A WhatsApp notification from the Tower B residents’ group, where Renata asks who ordered martabak",
          },
          {
            title: "App and email notifications",
            text: (
              <>
                Set <b>Type</b> to <b>Notification</b>. Fill in the <b>Title</b>, or leave it empty to use the app’s name, then the <b>Subtitle</b>, such as an email subject, and the <b>Content</b>. Turn on <b>Keep visible</b> so the banner stays on screen while you download the image.
              </>
            ),
            tip: "Missed call notifications are covered in the tutorial about calls.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-4",
            alt: "A Mail notification from the Tower B management about a power cut",
          },
          {
            title: "Hide the content",
            text: (
              <>
                Turn on <b>Hide content</b> and the banner only shows the app’s name and “Notifications”, like an iPhone with previews turned off. Readers will know someone wrote, but not what.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-5",
            alt: "A Messages notification with its content hidden",
          },
        ],
      },
      {
        id: "lock-screen",
        title: "How to make a fake iPhone lock screen",
        steps: [
          {
            title: "Set the clock and add notifications",
            text: (
              <>
                Add a <b>Lock screen</b> block and set the <b>On-screen time</b>. Click <b>Add notification</b> for each one and fill in the type, app, time, sender and content. The <b>Incoming transfer</b> buttons for myBCA, OVO and GoPay quickly add a notification about money coming in.
              </>
            ),
            tip: "Notifications from earlier blocks in the same scene show up on the lock screen too.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-6",
            alt: "A fake iPhone lock screen at 23.00 with stacked WhatsApp, Mail and Instagram notifications",
          },
          {
            title: "Wallpaper and layout",
            text: (
              <>
                In <b>Advanced</b>, choose a <b>Wallpaper</b>, or leave it empty to use the workspace’s. Under <b>Notification layout</b>, choose <b>Stack</b> to group them by app like an iPhone does by default, <b>Joined</b> for a list, or <b>Amount</b> for just the number.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-7",
            alt: "An iPhone lock screen with notifications in a list",
          },
          {
            title: "Show only the number",
            text: (
              <>
                With <b>Amount</b>, only a line such as “8 Notifications” is shown at the bottom. It works well when a character has been ignoring their phone.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-8",
            alt: "An iPhone lock screen showing only 8 Notifications",
          },
          {
            title: "A wallpaper for each character",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character and go to the <b>Phone</b> tab. Add images under <b>Lock screen</b> and <b>Home screen</b>. They’re used whenever that character’s phone is on screen, unless a Lock screen block has its own wallpaper.
              </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-9",
            alt: "The Phone tab for Kinan with lock screen and home screen wallpapers",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake WhatsApp notification on an iPhone?",
        a: "Add a Notifications block, choose the Chat type and WhatsApp, then choose the sender and write the message. The banner appears at the top of the screen.",
      },
      {
        q: "Can I make a lock screen with lots of notifications?",
        a: "Yes. Add a Lock screen block, set the clock, then add as many notifications as you need. You can change how they’re grouped in Advanced.",
      },
      {
        q: "How do I keep the banner on screen while I download it?",
        a: "Turn on Keep visible in the Notifications block. The banner then stays where it is.",
      },
      {
        q: "Can I hide what the notification says?",
        a: "Yes. Turn on Hide content and only the app’s name and “Notifications” are shown.",
      },
      {
        q: "How do I save a fake notification as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "foto-dan-polaroid",
    youtube: "iuoeWoWOIlc",
    name: "Photos & Polaroids",
    icons: ["photos", "polaroid"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("polaroid frame online", "polaroid frame aesthetic online", "polaroid template",
    // "fake polaroid", "fake polaroid template", "fake iphone photos app").
    heading: "How to make a Polaroid frame online and iPhone photos for your AU",
    description:
      "Make a Polaroid frame online for your AU with 7 frame styles, one or two photos, a title, date and tape. Plus photos and videos in the iPhone Photos app.",
    keywords: ["polaroid frames online", "polaroid frames aesthetic online", "polaroid templates", "fake polaroid", "fake iphone photos app", "photo au"],
    summary: "Polaroids with 7 frame styles, one or two photos, text, backgrounds, tape and corner decorations, plus the iPhone Photos app.",
    intro:
      "There are two ways to show a photo in AU Studio. Use the Photos block when readers should see it in the character’s iPhone gallery, or the Polaroid block when the moment deserves more attention. This page covers both, including the Hidden and Recently Deleted albums.",
    blocks: ["polaroid", "image"],
    sections: [
      {
        id: "image",
        title: "Photos and videos in the iPhone Photos app",
        steps: [
          {
            title: "Add a Photos block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “photo” and choose <b>Photos</b>. The <b>Polaroid</b> block is in the same menu.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-1",
            alt: "The Add block menu with “photo” typed in, showing Photos and Polaroid",
          },
          {
            title: "Photo, caption and location",
            text: (
              <>
                Choose a photo, then fill in the <b>Caption</b>, when it was <b>Taken</b> and the <b>Location</b>. Turn on <b>Favorite</b> to fill in the heart. The photo opens in the iPhone Photos app with the place and time at the top.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-2",
            alt: "A photo of the rain in the iPhone Photos app, taken in South Jakarta and marked as a favorite",
          },
          {
            title: "Videos and albums",
            text: (
              <>
                Enter a <b>Video duration (seconds)</b> to turn the photo into a video with a play button. To put it in an album, type a name under <b>Album</b>, for example “Unit 1207”.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-3",
            alt: "A 12-second video in the iPhone Photos app, saved in the album Unit 1207",
          },
          {
            title: "Hidden and Recently Deleted",
            text: (
              <>
                Photos go to the Library unless you change <b>Saved in</b>. Choose <b>Hidden (locked)</b> for something the character is keeping secret, or <b>Recently Deleted</b> for something they tried to get rid of.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-4",
            alt: "A photo of a martabak in the Hidden (locked) album",
          },
          {
            title: "Using deleted photos in the story",
            text: (
              <>
                A deleted photo can say a lot. Maybe your character regrets it, or someone else is about to find it.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-5",
            alt: "A photo of the door of unit 1208 in the Recently Deleted album",
          },
        ],
      },
      {
        id: "polaroid",
        title: "How to make a Polaroid frame online",
        steps: [
          {
            title: "Frame style, photos and text",
            text: (
              <>
                Add a <b>Polaroid</b> block and choose a <b>Frame style</b>. There are seven, including Instant, Photobooth, Film and Stamp. Add one or two photos. You can also fill in the <b>Small text at top</b>, the <b>Title or names</b> and the <b>Date or caption</b>, or leave them all empty.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-6",
            alt: "A Classic Polaroid with a martabak photo, the title Kinan and Bagas, and a date",
          },
          {
            title: "Two photos, background, tilt and tape",
            text: (
              <>
                Two photos sit side by side, or on top of each other in the Photobooth style. In <b>Advanced</b>, choose a <b>Background</b>, <b>Tilt</b> the frame left or right, and turn on <b>Tape</b> to stick it down at the top.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-7",
            alt: "A Photobooth Polaroid with two photos on a pink background, tilted and taped at the top",
          },
          {
            title: "Film frame and corner decorations",
            text: (
              <>
                The <b>Film</b> style looks like a strip of film. <b>Corner decoration</b> adds flowers in all four corners. The Polaroid fills the whole screen, so you can download it right away.
              </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-8",
            alt: "A Polaroid in the Film style on a night background with corner decorations",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can I make a Polaroid frame online?",
        a: "Yes. Add a Polaroid block, choose one of the 7 styles, add one or two photos, then write a title and date. You can download it as an image.",
      },
      {
        q: "Which Polaroid styles are there?",
        a: "Plain, Instant, Classic, Black, Photobooth, Film and Stamp. For the background, you can choose cream, pink, sage, blue, white or night.",
      },
      {
        q: "Can I show a photo as hidden or deleted?",
        a: "Yes. In the Photos block, choose Hidden (locked) or Recently Deleted under Saved in.",
      },
      {
        q: "Can I show a video in the Photos app?",
        a: "Yes. Enter a video duration in the Photos block and the photo is shown as a video.",
      },
      {
        q: "How do I save a Polaroid as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 4:5 for the Instagram feed or 9:16 for Stories. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-email-dan-browser",
    youtube: "xY73PWFFIGg",
    name: "Email & web",
    icons: ["gmail", "safari"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake email iphone", "fake iphone email screenshot", "fake gmail message",
    // "fake email message generator", "fake news article generator", "fake berita").
    heading: "How to make fake emails, Google searches and news articles for your AU",
    description:
      "Make fake iPhone Mail and Gmail emails for your AU, with attachments, inbox and sent mail, plus fake Google searches, web pages and news articles.",
    keywords: ["fake email iphone", "fake iphone email screenshot", "fake gmail message", "fake email message generator", "fake news article generator", "fake news"],
    summary: "Emails in Mail and Gmail, Google and other searches, web pages and news articles.",
    intro:
      "What a character searches for at night can tell readers more than a page of dialogue. An email they’ve been dreading or a news story about someone they know can do the same. This page covers three blocks: Email, Browser and News article.",
    blocks: ["email", "browser", "news-article"],
    sections: [
      {
        id: "email",
        title: "How to make fake iPhone and Gmail emails",
        steps: [
          {
            title: "An email in the Mail app",
            text: (
              <>
                Add an <b>Email</b> block and set <b>Apps</b> to <b>Mail</b>. Fill in the <b>Sender name</b>, <b>Sender address</b>, <b>To</b>, <b>Cc</b>, <b>Subject</b>, <b>Time</b> and <b>Content</b>. You can mark it <b>Unread</b> or <b>Flagged</b>.
              </>
            ),
            tip: "Emails with the same subject, or with Re: in front of it, are grouped into one thread.",
            shot: "aplikasi/fake-email-dan-browser/laptop-2",
            alt: "A fake email about a scheduled power cut in the iPhone Mail app",
          },
          {
            title: "A Gmail email with an attachment",
            text: (
              <>
                Set <b>Apps</b> to <b>Gmail</b> and choose an <b>Inbox tab</b>, for example Social or Promotions. Click <b>Add attachment</b> to add a file with a name, size and image. Turn on <b>Important</b> for Gmail’s yellow marker.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-3",
            alt: "A fake Gmail email from Bagas Mahendra with an attached receipt",
          },
          {
            title: "Sent mail, drafts and spam",
            text: (
              <>
                Under <b>Mailbox</b>, choose <b>Sent</b> or <b>Draft</b> for emails the phone owner wrote, or <b>Spam</b> for junk mail. A reply with “Re:” in the subject joins the thread of the original email.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-4",
            alt: "A Gmail thread with Bagas’s email and Kinan’s reply in Sent",
          },
        ],
      },
      {
        id: "browser",
        title: "Fake Google searches and web pages",
        steps: [
          {
            title: "Add a Browser block",
            text: (
              <>
                Click <b>Add block</b>, type “web” and choose <b>Browser</b>. The <b>News article</b> block is in the same <b>Web &amp; news</b> section.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-1",
            alt: "The Add block menu with “web” typed in and the Browser block",
          },
          {
            title: "Google search results",
            text: (
              <>
                Choose <b>Search results</b> and type the <b>Keywords</b>. Click <b>Add result</b> for each result, then fill in the title, address and preview text. The phone shows the results page in Safari.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-5",
            alt: "A fake Google search for martabak near Kemuning Tower with three results",
          },
          {
            title: "Search engine, images and private tabs",
            text: (
              <>
                In <b>Advanced</b>, change the <b>Search engine</b> to Google, Bing, DuckDuckGo or Yahoo. You can add <b>Search result images</b>, or turn on <b>Private tab</b> for Safari’s dark private browsing.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-6",
            alt: "A Bing search in a private Safari tab with images in the results",
          },
          {
            title: "Web pages",
            text: (
              <>
                Choose <b>Web page</b> and fill in the <b>URL</b>, <b>Page title</b> and <b>Page content</b>. You can also use a screenshot of the page.
              </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-7",
            alt: "A web page in Safari about a power cut in Tower B",
          },
        ],
      },
      {
        id: "news-article",
        title: "How to make fake news articles",
        steps: [
          {
            title: "Write a news article",
            text: (
              <>
                Add a <b>News article</b> block. Fill in the <b>Media</b> name, <b>Author</b>, <b>Published</b> date, <b>Section</b>, <b>Title</b>, <b>Subtitle</b> and <b>URL</b>, then add an <b>Image</b> and write the <b>Article body</b>. For related stories below the article, type one title per line under <b>Read more</b>.
              </>
            ),
            tip: "Make up a name for the news outlet. Don’t use a real one.",
            shot: "aplikasi/fake-email-dan-browser/laptop-8",
            alt: "A fake news article about apartment residents during a power cut",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake iPhone email?",
        a: "Add an Email block, choose Mail or Gmail, then fill in the sender, recipient, subject, time and text.",
      },
      {
        q: "Can I add attachments?",
        a: "Yes. Click Add attachment and fill in the file name, size and image.",
      },
      {
        q: "Can I make a fake Google search?",
        a: "Yes. Add a Browser block, choose Search results, type the keywords and add the results. You can also use Bing, DuckDuckGo or Yahoo.",
      },
      {
        q: "Can I make a news article for my AU?",
        a: "Yes. Add a News article block and fill in the outlet, title, author, image and text. Please use a made-up outlet, so nobody mistakes it for real news.",
      },
      {
        q: "How do I save a fake email as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "catatan-dan-memo-suara",
    youtube: "6caLsPE79To",
    name: "Notes & voice memos",
    icons: ["notes", "voicememos"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake iphone notes", "fake iphone notes app", "fake notes iphone",
    // "iphone notes app aesthetic", "fake voice memo", "fake voice memo iphone", "fake voice note").
    heading: "How to make fake iPhone notes and voice memos for your AU",
    description:
      "Make fake iPhone notes for your AU with checklists, bold text, images and locked notes, plus voice memos with a transcript that plays along.",
    keywords: ["fake iphone notes", "fake iphone notes app", "fake notes iphone", "iphone notes app aesthetic", "fake voice memo", "fake voice memo iphone"],
    summary: "iPhone notes with checklists, formatting, images, folders and locks, plus voice memos with a transcript.",
    intro:
      "Unsent apologies, a list of reasons to stay, a shopping list with one strange item. Characters write things in Notes they’d never send to anyone. This page shows you how to make those notes, lock them, and record a voice memo with a transcript.",
    blocks: ["note", "voice-memo"],
    sections: [
      {
        id: "note",
        title: "How to make fake iPhone notes",
        steps: [
          {
            title: "Add a Notes block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “notes” and choose <b>Notes</b>. The <b>Voice recording</b> block is in the same section.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-1",
            alt: "The Add block menu with “notes” typed in and the Notes block",
          },
          {
            title: "Checklists and formatting",
            text: (
              <>
                Fill in the <b>Title</b>, when it was <b>Edited</b> and the <b>Note content</b>. For a checklist, start a line with <b>[ ]</b>, or <b>[x]</b> if it’s done. Start with <b>-</b> for a normal list and <b>#</b> for a heading. Write <b>&#42;&#42;bold&#42;&#42;</b> or <b>~~strikethrough~~</b> to format text. In <b>Advanced</b>, turn on <b>Pinned</b> to keep the note at the top of the list.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-2",
            alt: "A fake iPhone note about moving, with headings, a checklist, bold text and strikethrough",
          },
          {
            title: "Images and folders",
            text: (
              <>
                You can add an <b>Image</b> to the note. To sort notes into folders, type a name under <b>Folders</b>, for example “Tower B”. If it’s empty, the note goes into the normal Notes folder.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-3",
            alt: "A note about the neighbor in 1208 in the Tower B folder, with two images",
          },
          {
            title: "Locked notes",
            text: (
              <>
                Turn on <b>Locked</b> and the phone only says “This note is locked.” Readers know there’s a secret, but they can’t read it yet.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-4",
            alt: "A locked note on an iPhone",
          },
        ],
      },
      {
        id: "voice-memo",
        title: "How to make a fake iPhone voice memo",
        steps: [
          {
            title: "Recording and transcript",
            text: (
              <>
                Add a <b>Voice recording</b> block and fill in the <b>Title</b>, <b>Time</b>, <b>Duration (seconds)</b> and <b>Location</b>. For the transcript, click <b>Add line</b>, choose who’s speaking and write what they say. The lines follow along as the recording plays. Turn on <b>Favorite</b> for the heart.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-5",
            alt: "A fake iPhone voice memo with a transcript of Kinan and Bagas",
          },
          {
            title: "Still recording",
            text: (
              <>
                Turn on <b>Still recording</b> to show the recording screen, with the red sound wave and the timer.
              </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-6",
            alt: "An iPhone voice memo still recording, with a red sound wave",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake iPhone note?",
        a: "Add a Notes block, then fill in the title, the time it was edited and the text. It opens in the Notes app on the phone.",
      },
      {
        q: "Can I make a checklist?",
        a: "Yes. Start a line with [ ] for something that’s still open and [x] for something that’s done.",
      },
      {
        q: "Can I lock a note?",
        a: "Yes. Turn on Locked in Advanced, and the phone says the note is locked instead of showing the text.",
      },
      {
        q: "Can I add a transcript to a voice memo?",
        a: "Yes. In the Voice recording block, add a line, choose who’s speaking and write what they say. The lines follow along as the recording plays.",
      },
      {
        q: "How do I save a fake note as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "kalender-pengingat-dan-alarm",
    youtube: "MAZ29KypiVY",
    name: "Calendar, reminders & alarms",
    icons: ["calendar", "reminders", "clock"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake alarm iphone", "fake iphone alarm screen", "fake iphone alarm clock",
    // "fake calendar events iphone", "iphone fake calendar app", "fake iphone reminder").
    heading: "How to make a fake iPhone alarm, calendar event and reminders for your AU",
    description:
      "Make a ringing iPhone alarm for your AU, calendar events with invitations to accept or decline, and reminder lists with dates and priorities.",
    keywords: ["fake alarm iphone", "fake iphone alarm screen", "fake iphone alarm clock", "fake calendar events iphone", "iphone fake calendar app", "fake iphone reminder"],
    summary: "Calendar events and invitations, reminder lists with due dates and priorities, and alarms that are set or ringing.",
    intro:
      "These three apps are easy to forget, but they’re great for small moments: an anniversary only one of them put in the calendar, a reminder to call Mom that’s never checked off, or an alarm going off on the wrong day.",
    blocks: ["calendar-event", "reminder", "alarm"],
    sections: [
      {
        id: "calendar-event",
        title: "Fake iPhone calendar events",
        steps: [
          {
            title: "Add a Calendar event block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “calendar” and choose <b>Calendar event</b>. The <b>Reminders</b> and <b>Alarm</b> blocks are in the same section.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-1",
            alt: "The Add block menu with “calendar” typed in and the Calendar event block",
          },
          {
            title: "The character’s own event",
            text: (
              <>
                Fill in the <b>Event title</b>, <b>Start</b>, <b>Duration (minutes)</b> and <b>Location</b>. In <b>Advanced</b>, you can choose the <b>Calendar color</b> and <b>Calendar name</b>, make it <b>Repeat</b>, and set an <b>Alert</b>. You can also add <b>Invitees</b> from your characters and write <b>Notes</b>. Turn on <b>All day</b> if it lasts all day.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-2",
            alt: "A fake iPhone calendar event for the Tower B residents’ meeting with a location, repeat, alert and invitees",
          },
          {
            title: "Invitations from other characters",
            text: (
              <>
                Under <b>Invited by</b>, choose who sent the invitation. The phone owner then sees <b>Accept</b>, <b>Maybe</b> and <b>Decline</b>. To show their answer, set <b>Phone owner’s response</b>.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-3",
            alt: "An invitation from Bagas Mahendra to eat martabak together, with Accept, Maybe and Decline",
          },
        ],
      },
      {
        id: "reminder",
        title: "Fake iPhone reminders",
        steps: [
          {
            title: "Reminder list",
            text: (
              <>
                Add a <b>Reminders</b> block, type the <b>List name</b> and choose a <b>List color</b>. Click <b>Add item</b> for each task. You can mark it as done, set a <b>Due date</b> and <b>Priority</b>, add notes, or mark it <b>Flagged</b>.
              </>
            ),
            tip: "Blocks with the same list name update the same list, so a task can be checked off in a later scene.",
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-4",
            alt: "A reminder list about moving with finished tasks, due dates, priorities and flags",
          },
        ],
      },
      {
        id: "alarm",
        title: "How to make a fake iPhone alarm",
        steps: [
          {
            title: "Alarm time and repeat days",
            text: (
              <>
                Add an <b>Alarm</b> block and fill in the <b>Alarm time</b>, <b>Label</b> and <b>Story time</b>. Choose the days under <b>Repeat every</b>, then decide if the alarm is <b>Active</b> and whether to <b>Allow snooze</b>. The phone shows it in the Clock app.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-5",
            alt: "A 06.30 iPhone alarm labeled Work, active on weekdays",
          },
          {
            title: "A ringing alarm",
            text: (
              <>
                Turn on <b>Ringing</b> to show the alarm going off, with the <b>Snooze</b> button and the slider to stop it. If you turn off <b>Allow snooze</b>, your character can only stop it.
              </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-6",
            alt: "A fake iPhone alarm ringing at 08.30 with the Snooze button",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I show an iPhone alarm going off?",
        a: "Add an Alarm block, fill in the time and label, then turn on Ringing. The phone shows the alarm screen with a Snooze button.",
      },
      {
        q: "Can another character send a calendar invitation?",
        a: "Yes. In the Calendar event block, choose them under Invited by. The phone owner can accept, decline or say maybe.",
      },
      {
        q: "Can a reminder be checked off in a later scene?",
        a: "Yes. Add a Reminders block with the same list name in that scene and mark the item as done.",
      },
      {
        q: "Can I make an alarm for every weekday?",
        a: "Yes. Choose Monday to Friday under Repeat every.",
      },
      {
        q: "How do I save a fake alarm as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-lokasi",
    youtube: "-ywreu9sMFM",
    name: "Location",
    icons: ["maps"],
    group: "Phone apps",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake shared location", "fake share live location", "fake share my location",
    // "cara fake shared location", "fake google maps current location", "fake google maps route", "fake location iphone").
    heading: "How to make a fake shared location and live location for your AU",
    description:
      "Make a fake shared location for your AU: a place on the map, a live location with route and arrival time, arrival notifications and your own map image.",
    keywords: ["fake shared location", "fake share live location", "fake share my location", "how to fake shared location", "fake google maps route", "fake location iphone"],
    summary: "Current and live locations with a route, transport, distance and arrival time, arrival notifications and 6 map designs.",
    intro:
      "“I’m downstairs” hits harder with a map. With the Location block, you can show where a character is, follow them on the way to someone, or let the phone announce that they’ve arrived. The maps are fictional, so you won’t point readers to a real address.",
    blocks: ["location"],
    sections: [
      {
        id: "location",
        title: "How to make a fake shared location",
        steps: [
          {
            title: "Add a Location block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “location” and choose <b>Location</b>.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-1",
            alt: "The Add block menu with “location” typed in and the Location block",
          },
          {
            title: "Current location",
            text: (
              <>
                Under <b>Who</b>, choose whose location it is. Then fill in the <b>Time</b>, <b>Place name</b>, <b>Address</b> and <b>Place type</b>, for example Cafe. The phone shows a pin on the map with a card for the place.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-2",
            alt: "A fake shared location of Renata Wijaya at a coffee shop, with a pin on the map",
          },
        ],
      },
      {
        id: "live",
        title: "Fake live locations and routes",
        steps: [
          {
            title: "Live location with route",
            text: (
              <>
                Turn on <b>Live location</b>, then fill in the destination, <b>Estimated arrival (minutes)</b> and <b>Distance (km)</b>. Under <b>Travel mode</b>, choose how they’re getting there, for example by car, on foot or by motorbike taxi. The phone shows the route and the arrival time.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-3",
            alt: "A fake live location of Bagas walking to Kemuning Tower B, 8 minutes and 0.6 km away",
          },
          {
            title: "Arrival notification",
            text: (
              <>
                Turn on <b>Arrived (notification)</b> and a message such as “Bagas has arrived at Kemuning Tower B” appears over the map.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-4",
            alt: "A notification saying Bagas has arrived at Kemuning Tower B",
          },
          {
            title: "Map design",
            text: (
              <>
                In <b>Advanced</b>, choose one of six designs under <b>Map style</b>. It changes every map in the workspace. To use your own image in just this block, choose <b>Upload your own</b>.
              </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-5",
            alt: "The riverside map design with Kinan’s motorbike taxi route to Tebet Station",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake shared location?",
        a: "Add a Location block, choose the character, then fill in the name and address of the place. It appears as a pin on the map.",
      },
      {
        q: "Can I make a fake live location?",
        a: "Yes. Turn on Live location, then fill in the destination, arrival time, travel mode and distance.",
      },
      {
        q: "Can I show that someone has arrived?",
        a: "Yes. Turn on Arrived (notification), and it appears over the map.",
      },
      {
        q: "Can I use my own map?",
        a: "Yes. Under Map style, choose Upload your own. Only that block uses the image. The built-in designs change every map in the workspace.",
      },
      {
        q: "How do I save a fake location as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-gojek-grab",
    youtube: "rWAuX3DeBa0",
    name: "Gojek / Grab",
    icons: ["ride"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat ojol", "fake grab", "fake grab booking", "fake grab driver",
    // "fake grab order", "ss orderan gojek", "ss pesan gojek").
    heading: "How to make a fake Gojek or Grab chat, ride and food order for your AU",
    description:
      "Make a fake Gojek or Grab chat for your AU, plus motorbike and car rides with fares, ratings and cancellations, and food orders sent to someone else.",
    keywords: ["fake chat ojol", "fake grab", "fake grab booking", "fake grab driver", "fake grab order", "ss Gojek order"],
    summary: "Driver chats, motorbike and car rides with fares, tips, ratings and cancellations, and GoFood or GrabFood orders for someone else.",
    intro:
      "If your AU is set in Indonesia, someone is going to order an ojol, a motorbike taxi you book in an app. Gojek and Grab are the two big ones. This page covers chatting with the driver, following the ride, and sending food to someone who hasn’t eaten.",
    blocks: ["ride", "ride-trip", "food-order"],
    sections: [
      {
        id: "ride",
        title: "How to make a fake driver chat",
        steps: [
          {
            title: "Choose a block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b> and type “gojek”. You’ll see three blocks: <b>Gojek / Grab driver chat</b>, <b>Gojek / Grab ride</b> and <b>GoFood / GrabFood</b>.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-1",
            alt: "The Add block menu with “gojek” typed in, showing the driver chat, ride and GoFood / GrabFood blocks",
          },
          {
            title: "Chat with the driver",
            text: (
              <>
                Add a <b>Gojek / Grab driver chat</b> block. The driver is one of your characters, so choose them under <b>Participants</b>. Then write the messages and photos the same way as in a <Link href="fake-chat-whatsapp">fake WhatsApp chat</Link>. The app’s quick replies appear below the chat.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-2",
            alt: "A fake chat with the driver Joko Susilo, who sends a photo of the gate and says he’s in front",
          },
        ],
      },
      {
        id: "ride-trip",
        title: "Fake Gojek and Grab rides",
        steps: [
          {
            title: "Driver on the way",
            text: (
              <>
                Add a <b>Gojek / Grab ride</b> block. Choose the <b>Passenger</b> and fill in the <b>Pickup</b> and <b>Destination</b>. Then add the driver’s photo, name, <b>License plate (fictional)</b> and <b>Vehicle</b>, and choose a motorbike or car under <b>Type</b>. <b>Status</b> follows the ride, from finding a driver to finished or cancelled.
              </>
            ),
            tip: "Make up the license plate. Don’t use a real one.",
            shot: "aplikasi/fake-gojek-grab/laptop-3",
            alt: "A GoRide trip where Pak Joko arrives in 4 minutes, with license plate B 4127 KMN",
          },
          {
            title: "On the road, fare and payment",
            text: (
              <>
                Fill in <b>Estimate (minutes)</b> and <b>Fare</b>, where 0 hides the fare. Under <b>Payment</b>, choose a digital wallet or cash. For GoCar or GrabCar, set the type to <b>Car</b>.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-4",
            alt: "A silver Toyota Avanza on the way, arriving in 12 minutes, with a fare of Rp42,000",
          },
          {
            title: "Finished rides, ratings and tips",
            text: (
              <>
                Set the status to <b>Finished</b>, then add a <b>Rating</b> from 0 to 5, a <b>Review</b> and a <b>Tip</b> for the driver.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-5",
            alt: "A finished ride with five stars, a review and a Rp5,000 tip for Pak Joko",
          },
          {
            title: "Cancelled rides, and switching to Grab",
            text: (
              <>
                Set the status to <b>Cancelled</b>, then choose the passenger or the driver under <b>Cancelled by</b>. Under <b>Appearance</b>, choose <b>Gojek</b> or <b>Grab</b>. It changes all ride and food blocks in the workspace.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-7",
            alt: "A GrabBike ride cancelled by the driver, in the Grab design",
          },
        ],
      },
      {
        id: "food-order",
        title: "Fake GoFood and GrabFood orders",
        steps: [
          {
            title: "Order food for someone else",
            text: (
              <>
                Add a <b>GoFood / GrabFood</b> block. Choose who it’s <b>Ordered by</b> and the <b>Recipient</b>. If they’re different people, one is sending food to the other. Fill in the <b>Restaurant</b>, <b>Status</b>, driver, <b>Delivery fee</b>, <b>Discount / promo</b> and <b>Notes for driver or restaurant</b>. Click <b>Add dish</b> for each item.
              </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-6",
            alt: "A fake GoFood order from Martabak Bang Udin that Kinan sent to Bagas Mahendra, arriving in 10 minutes",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake driver chat?",
        a: "Add a Gojek / Grab driver chat block, choose the driver from your characters and write the messages.",
      },
      {
        q: "Can I use Grab instead of Gojek?",
        a: "Yes. Choose Grab under Appearance in any of these blocks. The others in the workspace change with it.",
      },
      {
        q: "Can I show a cancelled ride?",
        a: "Yes. Set the status to Cancelled and choose whether the passenger or the driver cancelled it.",
      },
      {
        q: "Can a character send food to someone else?",
        a: "Yes. In the GoFood / GrabFood block, choose a recipient who isn’t the person ordering.",
      },
      {
        q: "How do I save a fake driver chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-belanja-online",
    youtube: "E9yEF7r9w14",
    name: "Online shopping",
    icons: ["shop"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chat shopee", "fake shopee", "fake shopee chat", "fake shopee seller",
    // "fake shopee delivery", "fake shopee review").
    heading: "How to make a fake Shopee chat, product page and parcel tracking for your AU",
    description:
      "Make a fake Shopee chat for your AU: messages with the seller, product pages with reviews, someone’s cart, secret gifts and parcel tracking.",
    keywords: ["fake chat shopee", "fake shopee", "fake shopee chat", "fake shopee seller", "fake shopee delivery", "fake shopee review"],
    summary: "Seller chats, product pages with reviews, another character’s cart, order details, secret gifts and parcel tracking.",
    intro:
      "Shopee is one of the biggest shopping apps in Southeast Asia, and it’s full of story ideas. A character asks a seller far too many questions, sends a gift without saying who it’s from, or leaves something revealing in the cart. This page shows you how to make each one.",
    blocks: ["shop", "product", "shop-order"],
    sections: [
      {
        id: "shop",
        title: "How to make a fake Shopee chat",
        steps: [
          {
            title: "Choose a block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b> and type “shopee”. You’ll see three blocks: <b>Seller chat</b>, <b>Product</b> and <b>Order &amp; tracking</b>.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-1",
            alt: "The Add block menu with “shopee” typed in, showing the seller chat, product and order blocks",
          },
          {
            title: "Chat with the seller",
            text: (
              <>
                Add a <b>Seller chat</b> block and choose the seller under <b>Participants</b>. Then write the messages and send product photos the same way as in a <Link href="fake-chat-whatsapp">fake WhatsApp chat</Link>.
              </>
            ),
            tip: "Add the seller as a character with a shop name, for example “Daun Kecil”. Their photo is then used on products and orders too.",
            shot: "aplikasi/fake-belanja-online/laptop-2",
            alt: "A fake Shopee chat between Kinan and the seller Daun Kecil about a monstera in a white pot",
          },
        ],
      },
      {
        id: "product",
        title: "Product pages and the cart",
        steps: [
          {
            title: "Product, price and reviews",
            text: (
              <>
                Add a <b>Product</b> block. Add a <b>Product photo</b>, then fill in the <b>Product name</b>, <b>Price</b> and, for a discount, the <b>Original price</b>. You can also add details such as the <b>Store</b>, <b>Ships from</b>, <b>Variant</b>, <b>Rating</b> and <b>Sold</b>, and write a <b>Description</b>. Turn on <b>Free shipping</b> or <b>Cash on delivery available</b> if they apply. For reviews from your characters, click <b>Add review</b>.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-3",
            alt: "A product page for a monstera in a ceramic pot, Rp149,000, from the Star+ shop Daun Kecil",
          },
          {
            title: "What’s in the cart",
            text: (
              <>
                Under <b>In cart</b>, choose which character has the product in their cart. It’s a good one for when somebody borrows their phone and sees it.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-4",
            alt: "A three-tier wooden plant rack in Bagas Mahendra’s cart",
          },
        ],
      },
      {
        id: "shop-order",
        title: "Fake orders and parcel tracking",
        steps: [
          {
            title: "Order details and secret gifts",
            text: (
              <>
                Add an <b>Order &amp; tracking</b> block and choose a <b>Status</b>, for example Unpaid or Shipped. Fill in the product, <b>Buyer</b>, <b>Recipient</b> and <b>Address</b>, then the price, delivery fee, voucher and <b>Payment method</b>. If it’s a secret gift, turn on <b>Hide recipient</b>.
              </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-5",
            alt: "Order details for a monstera sent as a secret gift, with the recipient’s name hidden",
          },
          {
            title: "Tracking and proof of delivery",
            text: (
              <>
                Under <b>Phone screen</b>, choose <b>Track package</b>. Fill in the <b>Carrier</b>, <b>Tracking number (fictional)</b>, <b>Estimated arrival</b> and <b>Courier name</b>. If it has been delivered, add who it was <b>Received by</b> and a <b>Proof of delivery photo</b>. To write your own tracking steps, click <b>Add update</b>.
              </>
            ),
            tip: "Make up the tracking number. Don’t use one from a real parcel.",
            shot: "aplikasi/fake-belanja-online/laptop-6",
            alt: "Parcel tracking for a delivered order, received at the security post, with a delivery photo",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake Shopee chat?",
        a: "Add a Seller chat block, choose the seller from your characters and write the messages. You can send product photos too.",
      },
      {
        q: "Can my characters write product reviews?",
        a: "Yes, inside your story. In the Product block, click Add review, choose the character, then add the stars, variant, text and photo.",
      },
      {
        q: "Can I make a secret gift order?",
        a: "Yes. In the Order & tracking block, turn on Hide recipient and their name is masked.",
      },
      {
        q: "Can I show a parcel until it’s delivered?",
        a: "Yes. Choose Track package under Phone screen, then fill in the carrier, a made-up tracking number, the courier and who received it.",
      },
      {
        q: "How do I save a fake Shopee chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "simulasi-bukti-pembayaran",
    youtube: "McSfdKAlDr4",
    name: "Proof of payment",
    icons: ["bca", "gopay"],
    group: "Everyday life",
    // Deliberately no "fake bukti transfer" keywords: the block is for fiction, and every screen carries the SIMULASI watermark.
    heading: "How to make a simulated payment receipt for your AU",
    description:
      "Make a simulated payment receipt for a scene in your AU, with myBCA, GoPay or OVO. Every receipt has a SIMULATION watermark you can’t remove.",
    keywords: ["simulation of proof of payment au", "transfer simulation for au", "fictional transaction proof", "gopay au simulation", "bca au simulation"],
    summary: "Simulated myBCA, GoPay and OVO payments with fictional details, a status, fees and a permanent SIMULATION watermark.",
    intro:
      "Characters pay each other back, split the bill, or stare at a failed transfer at the worst moment. The Payment receipt block lets you show that with Indonesian banking and wallet apps: myBCA, GoPay and OVO. Every receipt carries a SIMULATION watermark and a stamp saying it isn’t proof of a real transaction. You can’t turn either of them off.",
    blocks: ["payment-receipt"],
    sections: [
      {
        id: "payment-receipt",
        title: "Simulated transfers and payments",
        steps: [
          {
            title: "Add a Payment receipt block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “receipt” and choose <b>Payment receipt</b>.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-1",
            alt: "The Add block menu with the Payment receipt block",
          },
          {
            title: "A myBCA transfer to someone",
            text: (
              <>
                Set <b>Apps</b> to myBCA and <b>Type</b> to <b>Transfer to a person</b>. Choose the <b>Sender</b> and <b>Recipient (character)</b>, then fill in made-up account numbers for both. Add the <b>Destination bank</b>, <b>Amount</b>, <b>Admin fee</b>, <b>Status</b>, <b>Time</b> and <b>Memo</b>. If you leave the <b>Reference number</b> empty, one is made for you.
              </>
            ),
            tip: "The watermark and the stamp are always on the receipt, so a screenshot can’t be used to fool anyone.",
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-2",
            alt: "A simulated myBCA transfer of Rp65,000 from Kinanti Prameswari to Bagas Mahendra with a SIMULATION watermark",
          },
          {
            title: "Pay a shop with GoPay",
            text: (
              <>
                Set <b>Apps</b> to GoPay and <b>Type</b> to <b>Pay a store or merchant</b>. Fill in the <b>Merchant name</b>, <b>Amount</b> and <b>Admin fee</b>. To type the shop’s name yourself, leave Recipient (character) empty.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-3",
            alt: "A simulated GoPay payment of Rp81,000 to Martabak Bang Udin",
          },
          {
            title: "An OVO transfer that’s still processing",
            text: (
              <>
                Set <b>Apps</b> to OVO and fill in a made-up <b>Phone / account number (fictional)</b>. Then set <b>Status</b> to <b>Processing</b> for a transfer that hasn’t gone through yet.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-4",
            alt: "A simulated OVO transfer of Rp25,000 to Renata Wijaya that is still processing",
          },
          {
            title: "A failed transfer",
            text: (
              <>
                Set <b>Status</b> to <b>Failed</b> if the transfer didn’t work. If the recipient isn’t one of your characters, such as the building management, just type the name.
              </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-5",
            alt: "A simulated myBCA transfer to Mandiri that failed",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this a real transaction?",
        a: "No. It’s a simulation for your story. No money moves, and it isn’t connected to any bank or wallet.",
      },
      {
        q: "Why is there a SIMULATION watermark?",
        a: "So that nobody can pass the screenshot off as a real receipt. The watermark and the stamp are always there and can’t be turned off.",
      },
      {
        q: "Which apps can I use?",
        a: "myBCA, GoPay and OVO. Each one can show a transfer to a person or a payment to a shop, and it can be successful, processing or failed.",
      },
      {
        q: "Can I do this on my phone?",
        a: "Yes. Open go.hubbit.city on your phone and add the Payment receipt block to your scene.",
      },
      {
        q: "How do I save the simulated receipt as an image?",
        a: "Click Download PNG above the phone and pick a size. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-chat-tinder-bumble",
    youtube: "rJpiYLvDEaE",
    name: "Tinder / Bumble",
    icons: ["dating"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake tinder chat", "fake tinder chat maker", "fake tinder profile",
    // "fake tinder match", "fake bumble chat", "fake bumble profile").
    heading: "How to make a fake Tinder or Bumble chat, profile and match for your AU",
    description:
      "Make a fake Tinder or Bumble chat for your AU, with dating profiles, likes, SuperSwipes, the It’s a match screen, Opening Moves and expired matches.",
    keywords: ["fake tinder chat", "fake tinder chat maker", "fake tinder profile", "fake tinder match", "fake bumble chat", "fake bumble profile"],
    summary: "Dating profiles, likes and SuperSwipes with compliments, the match screen, Opening Moves, chats and expired matches.",
    intro:
      "Two neighbors who can’t stand each other, and then the app says it’s a match. If your AU has a scene like that, start here. You’ll set up a dating profile for each character, make the match happen (or let it expire), and write the first awkward messages.",
    blocks: ["dating-match", "dating"],
    sections: [
      {
        id: "profile",
        title: "Fake Bumble and Tinder profiles",
        steps: [
          {
            title: "Set up a dating profile",
            text: (
              <>
                Open the <b>Characters</b> menu, choose the character and go to the <b>Social media</b> tab. Click <b>Add account</b> and choose <b>Bumble / Tinder</b>. Fill in the <b>Display name</b>, <b>Bio</b> and <b>Age</b>, plus as much as you like of the rest, such as <b>Distance (km)</b>, <b>Looking for</b>, <b>Job</b>, <b>Interests</b>, <b>Basics</b> and <b>Additional photos</b>. Click <b>Add prompt</b> for questions such as “Ideal first date”.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-6",
            alt: "Bagas’s Bumble / Tinder profile, 28, architect from South Jakarta who likes plants, coffee and hiking",
          },
        ],
      },
      {
        id: "dating-match",
        title: "Fake matches and likes",
        steps: [
          {
            title: "Choose a block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b> and type “tinder”. You’ll see two blocks: <b>Bumble / Tinder chat</b> and <b>Bumble / Tinder match</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-1",
            alt: "The Add block menu with “tinder” typed in, showing the chat and match blocks",
          },
          {
            title: "One-sided likes, SuperSwipes and compliments",
            text: (
              <>
                Add a <b>Bumble / Tinder match</b> block. Under <b>Event</b>, choose <b>One-sided like</b>, then fill in <b>Liked by</b> and <b>Liked person</b>. You can turn on SuperSwipe (Super Like on Tinder) and add a <b>Compliment</b>. The person who sent the like sees the other’s profile. The person who got it sees a blurred photo in the Likes tab.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-2",
            alt: "Bagas’s profile with a SuperSwipe and a compliment about unit 1207",
          },
          {
            title: "It's a match and Opening Move",
            text: (
              <>
                Choose <b>Mutual like (match)</b> and the phone shows the match screen. You can also write an <b>Opening Move</b>, Bumble’s first question, which appears at the top of the chat.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-3",
            alt: "The It’s a match screen on Bumble for Kinan and Bagas, with an Opening Move about sweet or egg martabak",
          },
        ],
      },
      {
        id: "dating",
        title: "How to make a fake Tinder or Bumble chat",
        steps: [
          {
            title: "Chat with a match",
            text: (
              <>
                Add a <b>Bumble / Tinder chat</b> block and choose the match under <b>Participants</b>. Then write the messages the same way as in a <Link href="fake-chat-whatsapp">fake WhatsApp chat</Link>. The Opening Move is shown above them.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-4",
            alt: "A fake Bumble chat between Kinan and Bagas with the Opening Move at the top",
          },
          {
            title: "Expired matches, and switching to Tinder",
            text: (
              <>
                Choose <b>Match expired</b> if nobody said hello in time, or <b>Unmatched</b> to make the match and chat disappear. Under <b>Appearance</b>, choose <b>Bumble</b> or <b>Tinder</b>. It changes all dating blocks in the workspace.
              </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-5",
            alt: "An expired match with Renata Wijaya in the Tinder design",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake Tinder chat?",
        a: "Add a Bumble / Tinder chat block, choose the match and write the messages. Set Appearance to Tinder.",
      },
      {
        q: "Can I make a fake Tinder profile for my character?",
        a: "Yes. In the character’s Social media tab, add a Bumble / Tinder account. Then fill in the bio, age, job, interests, photos and prompts.",
      },
      {
        q: "Can I show the It’s a match screen?",
        a: "Yes. In the Bumble / Tinder match block, choose Mutual like (match).",
      },
      {
        q: "What is an Opening Move?",
        a: "It’s a question Bumble shows at the top of a new chat. You write it in the match block, and the other person can answer it right away.",
      },
      {
        q: "How do I save a fake Tinder chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "lagu-dan-playlist",
    youtube: "9ellam8WeKM",
    name: "Music & playlists",
    icons: ["music"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake spotify", "fake spotify now playing", "fake spotify playlist",
    // "fake spotify playlist maker", "fake spotify song template", "fake playlist maker").
    heading: "How to make a fake Spotify now playing screen and playlist for your AU",
    description:
      "Make a fake Spotify now playing screen for your AU, with lyrics that follow the song, liked songs, and playlists your characters share.",
    keywords: ["fake spotify", "fake spotify now playing", "fake spotify playlist", "fake spotify playlist maker", "fake spotify song template", "fake playlist maker"],
    summary: "A now playing screen with cover, position, lyrics and liked status, plus playlists with collaborators.",
    intro:
      "The song playing in the background can tell readers how a scene feels. It can also give a character away, like a playlist named after somebody’s apartment number. This page covers the Song and Playlist blocks. Please make up the song titles and artists, and write your own lyrics.",
    blocks: ["song", "playlist"],
    sections: [
      {
        id: "song",
        title: "How to make a fake Spotify now playing screen",
        steps: [
          {
            title: "Add a Song block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “song” and choose <b>Song</b>. The <b>Playlist</b> block is in the same section.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-1",
            alt: "The Add block menu with “song” typed in, showing Song and Playlist",
          },
          {
            title: "The song and its lyrics",
            text: (
              <>
                Add a <b>Cover</b>, then fill in the <b>Title</b>, <b>Artist</b>, <b>Album</b>, <b>Duration</b> and <b>Playback position</b>. Under <b>Listening character</b>, choose who’s listening. If it’s the phone owner, the song also shows up on the lock screen and in the Dynamic Island. Write the <b>Lyrics</b> one line at a time, and they follow the song.
              </>
            ),
            tip: "Use made-up song titles and artists, and write the lyrics yourself.",
            shot: "aplikasi/lagu-dan-playlist/laptop-2",
            alt: "A fake Spotify now playing screen for the song Unit Sebelah, with lyrics that follow the song",
          },
          {
            title: "Paused or not liked yet",
            text: (
              <>
                Turn off <b>Now playing</b> to pause the song. Turn off <b>Saved to Liked Songs</b> and the green checkmark becomes a plus sign.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-3",
            alt: "A paused song that isn’t in Liked Songs yet",
          },
        ],
      },
      {
        id: "playlist",
        title: "How to make a fake Spotify playlist",
        steps: [
          {
            title: "A shared playlist",
            text: (
              <>
                Add a <b>Playlist</b> block. Add a <b>Cover</b>, then fill in the <b>Playlist title</b>, <b>Description</b>, <b>Creator</b> and <b>Saves (count)</b>. If several people made it, add them under <b>Collaborators</b>. Click <b>Add song</b> for each song, and use <b>E</b> for explicit ones. The song marked <b>Now playing</b> turns green.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-4",
            alt: "A fake Spotify playlist for overtime nights at 1207 and 1208, with collaborators and the current song",
          },
          {
            title: "Someone else’s playlist",
            text: (
              <>
                Under <b>Creator</b>, choose someone other than the phone owner. It then looks like your character found the playlist on that person’s profile.
              </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-5",
            alt: "Bagas Mahendra’s playlist for watering plants in the morning",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake Spotify now playing screen?",
        a: "Add a Song block, fill in the title, artist, cover and playback position, then turn on Now playing.",
      },
      {
        q: "Can I show lyrics that follow the song?",
        a: "Yes. Write them in the Song block, one line at a time. Please use your own lyrics.",
      },
      {
        q: "Can the song show up on the lock screen?",
        a: "Yes. Choose the phone owner under Listening character. The song then appears on the lock screen and in the Dynamic Island.",
      },
      {
        q: "Can two characters share a playlist?",
        a: "Yes. Add them under Collaborators in the Playlist block. Their photos appear next to the creator’s.",
      },
      {
        q: "How do I save a fake Spotify screen as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-chat-chatgpt",
    youtube: "HAOLL9b3hDU",
    name: "ChatGPT",
    icons: ["assistant"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake chatgpt conversation", "fake chatgpt chat maker",
    // "fake chatgpt conversation generator", "fake chatgpt response", "fake chat gpt").
    heading: "How to make a fake ChatGPT chat for your AU",
    description:
      "Make a fake ChatGPT conversation for your AU: questions with photos, formatted answers, a thinking screen, and answers that stop halfway or fail.",
    keywords: ["fake chat gpt conversation", "fake chatgpt chat maker", "fake chatgpt conversation generator", "fake chatgpt response", "fake chat gpt", "fake chat chatgpt"],
    summary: "A character’s chat with ChatGPT, with photos, formatted answers, and answers that are thinking, stopped or failed.",
    intro:
      "Some characters ask their best friend for advice. Others ask ChatGPT how to reply to “haha ok”. This page shows you how to write that conversation. No AI is involved: you write both the questions and the answers, so they can be as wise or as useless as your story needs.",
    blocks: ["ai-chat"],
    sections: [
      {
        id: "ai-chat",
        title: "How to make a fake ChatGPT conversation",
        steps: [
          {
            title: "Add a ChatGPT block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “chatgpt” and choose <b>ChatGPT</b>.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-1",
            alt: "The Add block menu with “chatgpt” typed in and the ChatGPT block",
          },
          {
            title: "Write the questions and answers",
            text: (
              <>
                Fill in the <b>Chat title</b> and <b>Time</b>, and choose who’s asking under <b>Character asking</b>. Click <b>Character message</b> to write a question. You can add photos to it. Click <b>AI answer</b> to write the reply. To format it, use <b>&#42;&#42;bold&#42;&#42;</b>, start a line with <b>-</b> or <b>1.</b> for a list and <b>##</b> for a heading, and put code between three backticks.
              </>
            ),
            tip: "You write the AI’s answers yourself.",
            shot: "aplikasi/fake-chat-chatgpt/laptop-2",
            alt: "A fake ChatGPT conversation where Kinan sends a photo of a martabak and gets a list of reply ideas",
          },
          {
            title: "Continue the chat, or leave it thinking",
            text: (
              <>
                To continue the chat in a later scene, add a block with the same <b>Chat title</b>. If the answer hasn’t come yet, set <b>Response state</b> to <b>Thinking</b>. That’s a nice place to end a chapter.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-3",
            alt: "A ChatGPT block in the Advanced tab with an answer that is still thinking",
          },
          {
            title: "Answers that stop or fail",
            text: (
              <>
                Choose <b>Stopped midway</b> to cut the answer off, or <b>Failed (error)</b> to show an error.
              </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-4",
            alt: "A ChatGPT answer about wall shelves that stops halfway",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake ChatGPT conversation?",
        a: "Add a ChatGPT block and choose which character is asking. Then add their messages and the AI’s answers.",
      },
      {
        q: "Does a real AI write the answers?",
        a: "No. You write them yourself, so they can say whatever your story needs.",
      },
      {
        q: "Can I use bold text and lists in the answers?",
        a: "Yes. Use **bold** for bold text, - or 1. for lists, ## for headings, and three backticks around code.",
      },
      {
        q: "Can the conversation continue in the next scene?",
        a: "Yes. Add a ChatGPT block with the same chat title and it picks up where the last one ended.",
      },
      {
        q: "How do I save a fake ChatGPT chat as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
  {
    slug: "fake-zoom-meeting",
    youtube: "rVoQ5YGYgRM",
    name: "Zoom",
    icons: ["meet"],
    group: "Everyday life",
    // Keywords: Google id-ID autocomplete, Dec 2026 ("fake zoom meeting screen", "fake zoom call", "fake zoom meeting template",
    // "fake zoom meeting screen phone", "fake zoom call screen", "fake zoom meeting camera off").
    heading: "How to make a fake Zoom meeting for your AU",
    description:
      "Make a fake Zoom meeting for your AU, with microphones and cameras on or off, raised hands, reactions, screen sharing, chat, captions and a waiting room.",
    keywords: ["fake zoom meeting screen", "fake zoom call", "fake zoom meeting template", "fake zoom meeting screen phone", "fake zoom call screen", "fake zoom meeting camera off"],
    summary: "Participants with their mic and camera on or off, raised hands, reactions, screen sharing, recording, chat, captions and a waiting room.",
    intro:
      "Morning class with every camera off. A residents’ meeting that should have been an email. Someone whispering in the private chat while the boss shares their screen. You can make all of these with the Zoom meeting block, and this page shows you how.",
    blocks: ["meeting"],
    sections: [
      {
        id: "meeting",
        title: "How to make a fake Zoom meeting",
        steps: [
          {
            title: "Add a Zoom meeting block",
            text: (
              <>
                Open a scene on your character’s phone, click <b>Add block</b>, type “zoom” and choose <b>Zoom meeting</b>.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-1",
            alt: "The Add block menu with “zoom” typed in and the Zoom meeting block",
          },
          {
            title: "Host, participants, mics and cameras",
            text: (
              <>
                Fill in the <b>Meeting title</b>, <b>Host</b>, <b>Elapsed time</b>, <b>Time</b> and <b>Fictional meeting link</b>. Click <b>Add participant</b> for everyone in the meeting, then set their <b>Mic</b>, <b>Camera</b>, <b>Raise hand</b> and <b>Reactions</b>. Need a bigger crowd? Enter a number under <b>Other participants (count)</b>. The <b>Gallery</b> view shows everyone in a grid.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-2",
            alt: "A fake Zoom meeting of the Tower B residents in gallery view, with reactions and raised hands",
          },
        ],
      },
      {
        id: "share",
        title: "Screen sharing, recording and meeting chat",
        steps: [
          {
            title: "Active speaker, screen sharing and recording",
            text: (
              <>
                To put one person in focus, set <b>Appearance</b> to <b>Active speaker</b> and choose who’s talking. Under <b>Screen sharing</b>, add the image and choose who it’s <b>Shared by</b>. Turn on <b>Meeting is being recorded</b> for the red recording label at the top.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-3",
            alt: "A Zoom meeting where Joko Susilo shares his screen and the meeting is being recorded",
          },
          {
            title: "Meeting chat and captions",
            text: (
              <>
                Under <b>Meeting chat</b>, click <b>Add message</b> and choose the sender. Send it to <b>Everyone</b>, or to one person as a private message. For captions below the video, click <b>Add line</b> under <b>Captions</b>.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-4",
            alt: "Zoom meeting chat with a message to everyone and a private one from Bagas to Kinan, plus captions of Joko speaking",
          },
          {
            title: "Waiting room",
            text: (
              <>
                Turn on <b>Phone owner is still in the waiting room</b>, and the phone says the host will let them in soon.
              </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-5",
            alt: "The Zoom waiting room, saying the host will let you in soon",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do I make a fake Zoom meeting?",
        a: "Add a Zoom meeting block and fill in the title and host. Then add the participants and set their mics and cameras.",
      },
      {
        q: "Can I show someone with their camera off?",
        a: "Yes. Turn off Camera for that participant, and their profile photo is shown instead.",
      },
      {
        q: "Can I show someone sharing their screen?",
        a: "Yes. Add an image under Screen sharing and choose who shares it. Use the Active speaker view to make it large.",
      },
      {
        q: "Can I add a private message to the meeting chat?",
        a: "Yes. When you add the message, choose one participant instead of Everyone.",
      },
      {
        q: "How do I save a fake Zoom meeting as an image?",
        a: "Click Download PNG above the phone and pick a size, for example 9:16 for Stories and TikTok or the original size for an X thread. To download a whole chapter as a ZIP, go to Preview → Whole chapter.",
      },
    ],
  },
];
