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
    heading: "How to make a fake Telegram chat for AU: chat, group, channel and call",
    description: "How to make a fake Telegram chat for AU: photo, round video, voice note, poll, tick, pinned message, group, channel, phone and profile.",
    keywords: ["fake chat telegram", "fake telegram chat", "fake chat telegram iphone", "fake chat telegram maker", "fake chat telegram group", "fake telegram channel", "fake video call telegram", "fake telegram poll"],
    summary: "Private chats, groups, channels, all types of messages, status, phone, video calls, profiles and chat backgrounds.",
    intro: "Fake chat Telegram is a Telegram conversation simulation for works of fiction such as AU. In AU Studio, you can create private or group chats, channel broadcasts, polls, round videos, voice notes, ticks, forwarded messages, calls and character profiles. Write the conversation in a laptop or phone editor, then see the results on the simulated iPhone screen.",
    blocks: ["telegram", "phone-call", "video-call", "notification"],
    sections: [
      {
        id: "telegram",
        title: "How to create a private fake Telegram chat",
        steps: [
          {
            title: "Add Telegram block",
            text: (<> Open the scene from the phone owner's perspective, click <b>Add block</b>, type “telegram”, then select <b>Telegram</b>. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-1",
            alt: "Telegram option in the Add block menu",
          },
          {
            title: "Write private conversations",
            text: (<> In <b>Participants</b>, select one person to talk to. phone owners automatically participate. Click <b>Add message</b>, select the sender and Text type, then fill in the message and time. To move or delete messages, use the arrows and trash icon. Press ⌘/Ctrl + Enter in the message field to add the next message. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-2",
            alt: "Telegram Editor contains private conversations between Kinan and Rere",
          },
        ],
      },
      {
        id: "jenis-pesan",
        title: "All types of Telegram messages",
        steps: [
          {
            title: "Photos and videos",
            text: (<> In <b>Message type</b>, select <b>Photos</b> or <b>Video</b>. Select the image as a photo or video clip, fill in the caption if necessary, and set the video duration in seconds. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-3",
            alt: "Order martabak photos and videos on Telegram",
          },
          {
            title: "Round video and voice notes",
            text: (<> Select Video and fill in the duration, then in Advanced check <b>Round video</b> for Telegram's typical video message form. For <b>Voice message</b>, select the sender and fill in the duration without uploading the recording. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-4",
            alt: "Round video and Telegram voice messages with duration",
          },
          {
            title: "Stickers and song cards",
            text: (<> Select <b>Sticker</b>, upload or select a sticker image and fill in the text if necessary. For <b>Song</b>, write the title and artist in title — artist format and select a cover image. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-5",
            alt: "City Lights stickers and song cards in Telegram chat",
          },
          {
            title: "Documents and contact cards",
            text: (<> Select <b>Document</b>, write the file name, then in Advanced fill in <b>Size</b> and <b>Page</b>. For <b>Contacts</b>, select the character to share, or enter the contact name if no character is selected. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-6",
            alt: "Deposit List Document.pdf and contact Pak Joko on Telegram",
          },
          {
            title: "Regular location, live location and system info",
            text: (<> Select <b>Location</b> and fill in the name of the place. Check <b>Live</b> to show the location in motion. For notifications in the middle of a conversation, select <b>System info</b> and write the contents. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-7",
            alt: "Regular location card, live location and system info in Telegram",
          },
        ],
      },
      {
        id: "pengaturan-pesan",
        title: "Ticks, replies, reactions and Advanced settings",
        steps: [
          {
            title: "Check one, check two and the message sends",
            text: (<> Move to <b>Advanced</b>. On the phone owner's message, select <b>Sending (clock)</b>, <b>Sent (one check)</b>, or <b>Read (two checks)</b>. On Telegram, two ticks indicate a message has been read. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-8",
            alt: "Three Telegram message statuses: read, sent and sending",
          },
          {
            title: "Reply to messages and add reactions",
            text: (<> In the second or next message, select the previous message in <b>Replying to message</b>. Click the add reaction icon, select characters and emoji. Click an emoji you've added to remove it. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-9",
            alt: "Kinan replies with Telegram message quotes and emoji reactions",
          },
          {
            title: "Forward and pin messages",
            text: (<> Check <b>Forwarded</b>, fill in <b>Forwarded from</b> with the name of the person or channel. Check <b>Pinned</b> on important messages so they appear in the bar below the chat title; the last pinned message appears there. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-10",
            alt: "Messages forwarded from Kemuning Info and Pinned Messages bar",
          },
          {
            title: "Messages edited and cancelled",
            text: (<> Check <b>Edited</b> to display the message description that has been changed. Check <b>Cancelled</b> to delete the message from Telegram display. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-11",
            alt: "Telegram editor with edited and undone messages; Drawn messages do not appear in the preview",
          },
          {
            title: "Online status and last seen",
            text: (<> Under the message list, go to <b>Subtitle below name</b>. Select Automatic, Online, Last seen or Last seen recently. If you select a specific time, fill in <b>Last seen at</b>. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-12",
            alt: "Telegram last seen time settings in Advanced",
          },
          {
            title: "Typing indicators",
            text: (<> In <b>Typing indicator at end</b>, select a character other than the phone owner. Typing captions appear when the block is displayed. Select None if the character stops typing. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-13",
            alt: "Setting the Rere typing indicator on the Telegram block",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Telegram group chat, polls and chat lists",
        steps: [
          {
            title: "Create a group and give it a name",
            text: (<> Add a Telegram block, select at least two people to chat with, then fill in the <b>Group name</b>. Write messages from different members; the sender's name and distinctive color will appear in the group. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-14",
            alt: "Tower B Residents Telegram Group with three participants",
          },
          {
            title: "Create polls in groups",
            text: (<> Select the <b>Poll</b> type, fill in the question, then add choices and determine who voted for each. Enable <b>Allow multiple selections</b> so that the character can choose several answers; if it is turned off one person can only choose one. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-15",
            alt: "Telegram polls groups with two choices and voters",
          },
          {
            title: "Pin and mute chat",
            text: (<> In the participant settings section, enable <b>Pinned</b> to have the chat at the top of the chat list, or <b>Muted</b> to mute the chat. Tap again on the phone preview to see the chat list. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-16",
            alt: "Telegram chat list with pinned and muted groups",
          },
        ],
      },
      {
        id: "channel",
        title: "Create a fake Telegram channel",
        steps: [
          {
            title: "Broadcast channels and posts",
            text: (<> Activate <b>Channel (one-way broadcast)</b>, select the channel owner as the first participant and other members if necessary. Fill in the channel name, channel description, and number of subscribers. Write a message as a broadcast; in Advanced fill in <b>Views</b> per post, reaction or pinned message. If the view count is left blank, the simulator counts it against the customer. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-17",
            alt: "Channel Info Kemuning with announcements, subscribers, views and reactions",
          },
        ],
      },
      {
        id: "phone-call",
        title: "Fake Telegram phone",
        steps: [
          {
            title: "Telegram voice call",
            text: (<> Select <b>Phone</b>, specify the caller, recipient and Telegram application. Select incoming, outgoing, in progress, completed, missed or rejected status. In Advanced, fill in the seconds duration as well as dialogue if necessary. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-18",
            alt: "Complete Telegram voice call editor",
          },
        ],
      },
      {
        id: "video-call",
        title: "Fake video call Telegram",
        steps: [
          {
            title: "Make a video call",
            text: (<> Select <b>Video call</b>, specify the caller and recipient, select Telegram, then set the status and time. Fill in the duration and <b>Dialogue</b> line for the caption during the call. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-19",
            alt: "Telegram video call with caption dialogue",
          },
          {
            title: "Call history in chat",
            text: (<> After the call is completed, rejected or missed, open the same chat again. Calls that have occurred are displayed as part of the chat history if they involve that participant. Tap the Calls tab from the chat list to view call history. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-20",
            alt: "Telegram call history and advanced conversations",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Telegram contact info, profile and chat background",
        steps: [
          {
            title: "View contact and media info",
            text: (<> In phone preview, tap the name of the person you are talking to at the top of the chat to see their profile photo, name, status, username, fictitious number, bio and a list of shared media. For groups or channels, the info screen displays member or subscriber details and a channel description. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-21",
            alt: "Telegram Rere contact info screen",
          },
          {
            title: "Set Telegram account and bio",
            text: (<> In the <b>Characters</b> menu, select the character, go to <b>Social media</b>, click Add account and select Telegram. Fill in the Handle, Display name and Bio. In Profile, fill in a fictitious telephone number if necessary; use an example number like 0841. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-22",
            alt: "Rere Telegram account settings in the Character menu",
          },
          {
            title: "Telegram custom photos",
            text: (<> In the <b>Profile</b> tab, select Profile photo per app, click Add photo, then Telegram and select an image. This photo is used specifically for Telegram. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-23",
            alt: "Rere's special Telegram profile photo",
          },
          {
            title: "Telegram chat background",
            text: (<> Select the phone owner character, open the <b>Phone</b> tab, look for chat backgrounds per application and install the Telegram image. This setting applies to all Telegram conversations on the character's phone. Click <b>Save</b> when finished. </>),
            shot: "aplikasi/fake-chat-telegram/laptop-24",
            alt: "Telegram chat background settings on Kinan's phone",
          },
        ],
      },
      {
        id: "notification",
        title: "Fake Telegram notifications on the phone screen",
        steps: [
          {
            title: "Telegram message notifications",
            text: <> Add <b>Notifications</b> block, select Telegram and Chat type, then select the sender and message content and time. Notifications can also be added to the Lock screen block to display multiple messages at once. </>,
            shot: "aplikasi/fake-chat-telegram/laptop-25",
            alt: "Telegram chat notification from Rere on phone preview",
          },
        ],
      },
    ],
    faq: [
      { q: "Does the fake Telegram chat on AU Studio connect to real Telegram?", a: "No. All messages, channels, calls and profiles are simulations for fictional stories. No messages are sent to the original Telegram." },
      { q: "What is the difference between Telegram groups and channels?", a: "Group contains several participants sending messages. Channels are one-way broadcasts with the number of subscribers and post views that can be filled." },
      { q: "Can you make round videos, polls and Telegram embedded messages?", a: "Yes. Select the Video type and check Round video in Advanced. For polls, select Poll as the message type. Check Pinned on important messages to display the pinned messages bar." },
      { q: "Can you make a fake Telegram chat from your phone?", a: "Yes. Open AU Studio Lite at go.hubbit.city. Telegram block settings are the same as the laptop version." },
      { q: "How to download Telegram simulation?", a: "Click Download PNG in phone preview and select the image size. To download all screens in one chapter, use Preview → Single chapter and save the ZIP file." },
    ],
  },
  {
    slug: "fake-chat-discord",
    youtube: "F9yLwzynF2U",
    name: "Discord",
    icons: ["discord"],
    group: "Chat",
    heading: "How to make a fake Discord chat for AU: server, channel, voice and DM",
    description: "How to make a fake Discord chat for AU: text and voice servers, color roles, members, profiles, DMs, groups, photos, voice notes, replies and reactions.",
    keywords: ["fake chat discord", "fake discord dm", "fake discord message", "fake discord server", "fake chat discord maker", "fake discord chat editor", "fake discord voice channel", "fake discord profile"],
    summary: "Servers, text and voice channels, roles, member status, DMs, message types, groups, profiles and notifications.",
    intro: "Fake chat Discord is a simulation of Discord servers and conversations for AU, for example love stories, communities or online friends. AU Studio provides server settings, text channels, voice channels, color roles, member status, profiles, private and group DMs. Fill in the scene in the editor, then see the results directly in phone Preview.",
    blocks: ["discord-message", "discord", "notification"],
    sections: [
      {
        id: "server-discord",
        title: "How to create a fake Discord server on the Details page",
        steps: [
          {
            title: "Add server and text channel",
            text: (<> Go to <b>Details</b>, scroll to Discord Servers, click <b>Add server</b>, fill in the server name, and select the icon. In the Channel section, click the + Channel button, select Text and give it a name like general or search-team. Use the trash icon to delete unnecessary channels. </>),
            shot: "aplikasi/fake-chat-discord/laptop-1",
            alt: "Mabar Headquarters server settings along with icons and text channels",
          },
          {
            title: "Member roles, colors and status",
            text: (<> In the <b>Roles (name colors)</b> section, add a role such as Admin or Support, specify the name color. In <b>Members and roles</b>, select the character, role, Online, Idle, Do not disturb or Offline status, and <b>Custom status</b>. </>),
            shot: "aplikasi/fake-chat-discord/laptop-2",
            alt: "Setting Discord roles and members with status and color",
          },
          {
            title: "Discord voice channel and speaking indicator",
            text: (<> Add Channel, select <b>Votes</b> and give it a name. Select who is in the voice channel, then under <b>Speaking</b> select the character who is actively talking or No one is talking. Tap a voice channel in the phone preview to see the list of participants and green markers. </>),
            shot: "aplikasi/fake-chat-discord/laptop-3",
            alt: "Voice channel settings, participants and characters who are speaking",
          },
        ],
      },
      {
        id: "discord-message",
        title: "Chat Discord channel",
        steps: [
          {
            title: "Select the Discord channel Chat block",
            text: (<> Open the scene from the character's perspective, click <b>Add block</b>, search for “discord”, then select <b>Discord channel chat</b>. Set up the server first in Details so that it is available in the selector. </>),
            shot: "aplikasi/fake-chat-discord/laptop-4",
            alt: "The Add block menu displays Discord DM and Discord channel chat",
          },
          {
            title: "Select server, channel and write a message",
            text: (<> Select Server and Text channel, then click <b>Add message</b>. Choose a writer, set the time and content of the message. Use the arrows to change the order and the trash icon to delete them. Add a new block with the same channel when you need to continue the conversation at a different time. </>),
            shot: "aplikasi/fake-chat-discord/laptop-5",
            alt: "Message three members in a Discord public text channel",
          },
          {
            title: "Replies and reactions on text channels",
            text: (<> Go to <b>Advanced</b>, select the previous message in <b>Replying</b>. In <b>Reactions</b>, write an emoji followed by the number of reactions, for example 🔥3 😭1, separated by a space. Messages display reaction quotes and numbers. </>),
            shot: "aplikasi/fake-chat-discord/laptop-6",
            alt: "Advanced chat channel Discord with reply quotes and number of reactions",
          },
          {
            title: "View the list of server members",
            text: (<> Tap the member icon in the channel header to display a list of members by role and status. Offline members appear separately. </>),
            shot: "aplikasi/fake-chat-discord/laptop-7",
            alt: "Discord member list grouped by role",
          },
          {
            title: "Open the server member profile",
            text: (<> Tap a character's name or photo in a channel or member list to open a profile. Name, handle, bio, role, color, status and photo follow server and character settings. </>),
            shot: "aplikasi/fake-chat-discord/laptop-8",
            alt: "Bagas Discord profile with Mainstay Support role and custom status",
          },
        ],
      },
      {
        id: "discord",
        title: "How to make a fake DM Discord",
        steps: [
          {
            title: "Discord private messages",
            text: (<> Add <b>Discord DM</b> block, select the person you are talking to in Participants. phone owners automatically participate. Click <b>Add message</b>, select the sender and time, then write the text. You can also add a message with ⌘/Ctrl + Enter in the message column. </>),
            shot: "aplikasi/fake-chat-discord/laptop-9",
            alt: "Bagas and Rere Discord private conversation",
          },
          {
            title: "Photos and videos",
            text: (<> Select Photo or Video in <b>Message type</b>, select image from assets, add caption. For Video, set the duration in seconds so that it appears as a simulated clip. </>),
            shot: "aplikasi/fake-chat-discord/laptop-10",
            alt: "Order martabak photos and videos in DM Discord",
          },
          {
            title: "Voice messages and stickers",
            text: (<> Select <b>Voice message</b> and enter the duration. For <b>Sticker</b>, select the sticker image or fill in the text if needed. </>),
            shot: "aplikasi/fake-chat-discord/laptop-11",
            alt: "Voice messages and stickers in Discord DM",
          },
          {
            title: "Locations and songs",
            text: (<> Select <b>Location</b>, fill in the name of the place and tick Live if the location moves. For <b>Song</b>, fill in the title — artist and select the cover. </>),
            shot: "aplikasi/fake-chat-discord/laptop-12",
            alt: "Discord DMs contain location and song cards",
          },
          {
            title: "Documents and system info",
            text: (<> Select <b>Document</b>, fill in the file name, size and number of pages in Advanced. Select <b>System info</b> to create an event description. </>),
            shot: "aplikasi/fake-chat-discord/laptop-13",
            alt: "DM Discord with documents and system info",
          },
          {
            title: "Replies, reactions, statuses and messages changed",
            text: (<> In <b>Advanced</b>, select Reply to message to quote the previous message. Use the add reaction icon to select characters and emojis. Fill in the delivery status; Discord doesn't show read ticks like WhatsApp. Check Edited or Canceled to change the state of the message. </>),
            shot: "aplikasi/fake-chat-discord/laptop-14",
            alt: "Advanced DM Discord with replies, reactions and undo messages",
          },
          {
            title: "Typing indicators",
            text: (<> In <b>Typing indicator at end</b>, select the person you are talking to who is typing. Select None to stop it. </>),
            shot: "aplikasi/fake-chat-discord/laptop-15",
            alt: "Typing indicator writer settings in DM Discord",
          },
          {
            title: "Discord DM Group",
            text: (<> Add a Discord DM block, select two or more people to chat with, name the group and structure the conversation from each member. Enable Pinned and Mute according to the storyline. </>),
            shot: "aplikasi/fake-chat-discord/laptop-16",
            alt: "Ranked Team Discord Group with three figures",
          },
          {
            title: "Discord private messages list",
            text: (<> In phone preview, return to the server list then tap the Direct message icon to see the DMs and groups that have been created. </>),
            shot: "aplikasi/fake-chat-discord/laptop-17",
            alt: "List of private messages and Discord DM groups",
          },
        ],
      },
      {
        id: "notification",
        title: "Discord Notifications",
        steps: [
          {
            title: "Discord message notifications",
            text: (<> Select the <b>Notifications</b> block, determine the Chat type, Discord application, time, sender and message content. To display several notifications at once, use the Lock screen block. </>),
            shot: "aplikasi/fake-chat-discord/laptop-18",
            alt: "Discord chat notification from Rere on phone preview",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Discord profiles, photos and backgrounds",
        steps: [
          {
            title: "Discord account name and bio",
            text: (<> Select the <b>Characters</b> menu, open the desired character, select Social media, click Add account and select Discord. Fill in the Handle, Display name and Bio for the profile. Discord roles and status are set on the server in the Details menu. </>),
            shot: "aplikasi/fake-chat-discord/laptop-19",
            alt: "Bagas Discord account with handle and bio",
          },
          {
            title: "Discord custom photos",
            text: (<> In the <b>Profile</b> tab, Profile photos per app section, click Add photo and select Discord. Select the character photo you want to display in the application. </>),
            shot: "aplikasi/fake-chat-discord/laptop-20",
            alt: "Special Discord profile photo in the Bagas Character menu",
          },
          {
            title: "Discord chat background",
            text: (<> Select the phone owner, go to the <b>Phone</b> tab, the Chat background section per application, and add a Discord image. Click Save to save changes. </>),
            shot: "aplikasi/fake-chat-discord/laptop-21",
            alt: "Discord DM background settings on Bagas phone",
          },
        ],
      },
    ],
    faq: [
      { q: "Is this fake Discord connected to the real Discord?", a: "No. All servers, profiles, channels and messages are simulations for fictional stories like AU." },
      { q: "How to create a Discord server and voice channel for AU?", a: "Go to Details, add servers, then create text and voice channels. For voice channels, select the participant and who is speaking." },
      { q: "What is the difference between Discord channel chat and Discord DM?", a: "Chat channel displays messages in a text channel on the server, with role, member status, replies and number of reactions. Discord DMs are used for private or group messages." },
      { q: "Can you make a fake Discord chat from your phone?", a: "Yes. Open AU Studio Lite at go.hubbit.city. The Discord blocks and settings available are the same as the laptop version." },
      { q: "How to download fake Discord?", a: "Click Download PNG in phone preview and select the image size. To download a chapter, use Preview → Single chapter and save the ZIP file." },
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
    heading: "How to make fake Snapchat: chat, streak, Snap, and Story",
    description:
      "How to make a fake Snapchat for AU: chat with streak 🔥 and friends' emojis, Snap photos and videos, screenshots, Stories with viewers, even group chats.",
    keywords: ["fake snapchat", "fake snapchat chat", "fake snapchat streak", "fake snapchat stories", "fake snapchat screenshots", "snapchat fake group chat", "fake snapchat text caption"],
    summary: "Chat with friends' streaks and emojis, Snap photos and videos, screenshots, Stories, lost chats, even groups.",
    intro:
      "Fake Snapchat is a simulation of Snapchat displays for fictional stories such as AU: chats that disappear after viewing, streak 🔥, friend emojis, Snaps that are opened or screenshotted, to Stories. In AU Studio, you write everything from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all fake Snapchat features one by one.",
    blocks: ["snapchat", "snap"],
    sections: [
      {
        id: "snapchat",
        title: "How to make a fake Snapchat chat with streak",
        steps: [
          {
            title: "Add Snapchat Chat block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “snap”, then select <b>Snapchat chat</b>. The <b>Snap</b> blocks for photos and videos are in the same menu. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-1",
            alt: "Menu Add block with snap search: Chat Snapchat and Snap",
          },
          {
            title: "Participants, streaks, friend emojis, and chats are lost",
            text: (
              <> Select the chat partner in <b>Participants</b>, then write the message. On the same line, fill in <b>Streak 🔥</b> (number of days), turn on <b>Almost finished ⌛</b> if the streak is about to break, and select <b>Friend emoji</b>, for example 💛 Mutual #1. <b>Delete chats</b> set when the chat is deleted: after viewing, 24 hours, 7 days, or never. </>
            ),
            tip: "Friends streaks and emojis appear in the chat list and on friends' profiles.",
            shot: "aplikasi/fake-chat-snapchat/laptop-2",
            alt: "Block Chat Snapchat with streak 128, Mutual friend emoji #1, and Chat disappear 24 hours",
          },
        ],
      },
      {
        id: "snap",
        title: "Fake Snap: photos, videos, screenshots and Stories",
        steps: [
          {
            title: "Send Snap photo",
            text: (
              <> Add <b>Snap</b> block. Select <b>Sender</b>, the recipient in <b>Sent to</b>, then the Snap photo. Write <b>Text over photo</b>, and set <b>Timer (seconds)</b>: 0 means no limit. Unopened Snaps appear as “New Snap” in the recipient's chat list. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-3",
            alt: "Martabak photo snap from Rere, appears as a New Snap on Kinan's Snapchat chat list",
          },
          {
            title: "Opened and screenshot",
            text: (
              <> In <b>Advanced</b>, select <b>Recipient status</b>: Sent unopened, Opened, Played back, or Pending (unfriended). Turn on <b>Recipient took a screenshot</b>, and the sender's chat displays a screenshot notification. <b>Saved in chat</b> saves the Snap in chat. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-4",
            alt: "Opened and screenshotted Snap: Renata took a screenshot of the Snap",
          },
          {
            title: "Snap videos and large texts",
            text: (
              <> Change <b>Type</b> to <b>Video with sound</b> (purple icon) or <b>Video without sound</b> (red icon, as in photo). In <b>Text style</b>, select Snapchat's <b>Dark strip</b> or <b>Large text</b>, then drag the text directly on your phone. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-5",
            alt: "Video snaps with sound and large text, appear in chat as replayed Snaps",
          },
          {
            title: "Snap to Story",
            text: (
              <> Clear <b>Sent to</b> and turn on <b>To Story (24 hours)</b>, or turn on <b>Also share to Story</b> for Snaps sent to friends at once. In <b>Advanced</b>, the content <b>Viewed by</b>: viewers list appears when the sender opens their own Story. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-6",
            alt: "Kinan's Fake Snapchat Story with the text continuous rain and 2 viewers",
          },
        ],
      },
      {
        id: "pesan",
        title: "Messages saved, deleted and currently typing",
        steps: [
          {
            title: "Message types and their settings",
            text: (
              <> Apart from text, messages in Snapchat chat can be photos, videos, voice notes, stickers, locations, songs, or documents. In <b>Advanced</b>, check <b>Saved</b> so messages don't disappear, <b>Edited</b> for changed messages, and <b>Cancelled</b> for deleted messages: chat displays “You deleted Chat”. Select the character at <b>Typing indicator at end</b> to indicate typing. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-7",
            alt: "Chat Snapchat with saved photos, voice notes, stickers, Edited messages, you deleted Chats, and typing marks",
          },
        ],
      },
      {
        id: "layar-snapchat",
        title: "Chat list and friend profiles",
        steps: [
          {
            title: "Register chat with streak",
            text: (
              <> In the phone preview, open the Snapchat Chat tab. Each row displays the last status (New Snap, Typing, Opened), time, streak number 🔥, and friend emoji. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-8",
            alt: "Fake Snapchat chat list: Renata Wijaya is typing with streak 128 and yellow emoji",
          },
          {
            title: "Friends profiles",
            text: (
              <> Tap a friend's name at the top of the chat to open their profile: Snap button, Chat, Call, Video, photos <b>Saved in Chat</b>, and Charms like number of streak days and Besties. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-9",
            alt: "Renata Wijaya Snapchat Profile with Saved in Chats and Charms 128 day streak",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Snapchat group chat",
        steps: [
          {
            title: "Create a group",
            text: (
              <> Add two or more people to <b>Participants</b>, then fill in the group name. The sender's name appears in color above each message, just like on Snapchat. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-10",
            alt: "Fake Kos Lama Snapchat group chat with messages from Rere, Bagas, and Kinan",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Snapchat account, profile photo and chat background",
        steps: [
          {
            title: "Snapchat Accounts",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → Snapchat. Fill in the username (handle), display name, and <b>Snapscore</b>. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-11",
            alt: "Renata Wijaya's Snapchat account with handle rere.wjy, display name Rere, and Snapscore",
          },
          {
            title: "Custom Snapchat profile photos",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Snapchat. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-12",
            alt: "Profile photos per app: special Snapchat photos for Rere",
          },
          {
            title: "Snapchat chat background",
            text: (
              <> Select the phone owner, open the <b>Phone</b> tab, then in <b>Chat backgrounds by app</b> put an image for Snapchat Chat. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-chat-snapchat/laptop-13",
            alt: "Chat backgrounds per app on Kinan's phone: images for Snapchat Chat",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Snapchat connected to real Snapchat?",
        a: "No. AU Studio only creates simulations of Snapchat views for works of fiction like AU. No Snaps or chats are sent.",
      },
      {
        q: "How to make a fake Snapchat streak?",
        a: "In the Snapchat Chat block, fill in Streak 🔥 with the number of days. Turn on Almost finished ⌛ if the streak is almost broken. The numbers appear in the chat list and on friends' profiles.",
      },
      {
        q: "Can you make Snapchat screenshot notifications?",
        a: "Yes. In the Snap block, go to Advanced, select the Opened status, then turn on Recipients take screenshots. The sender's chat displays the notification.",
      },
      {
        q: "Can you make a fake Snapchat Story?",
        a: "Yes. Add a Snap block, turn on Go to Story (24 hours), then fill in Seen by for the viewer list.",
      },
      {
        q: "How to save fake Snapchat as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
      "How to make a fake TikTok for AU: FYP video with likes and comments, reply to comments, photo mode, video reply, TikTok DM, follow notification, to profile.",
    keywords: ["fake tiktok", "fake tiktok videos", "fake tiktok post", "fake tiktok comments", "fake tiktok dm", "fake tiktok profile", "fake tiktok for au"],
    summary: "FYP videos with statistics, comments and replies, photo mode, video reply to comments, DM, follow notifications, to profile.",
    intro:
      "Fake TikTok is a TikTok display simulation for fictional stories such as AU: videos on For You complete with likes, comments and reposts, as well as DMs and creator profiles. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the fake TikTok features one by one, from the first video to the profile page.",
    blocks: ["tiktok-video"],
    sections: [
      {
        id: "tiktok-video",
        title: "How to make fake TikTok videos",
        steps: [
          {
            title: "Add TikTok Video block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “tiktok”, then select <b>TikTok video</b>. In the same menu there are <b>Direct message</b>, <b>New follow</b>, and <b>Open profile</b>. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-1",
            alt: "Menu Add block with TikTok search: Direct message, TikTok Video, Start following, and Open profile",
          },
          {
            title: "Cover, creator and caption",
            text: (
              <> Select <b>Cover</b> (video image), <b>Creator</b>, and <b>Time</b>. Write <b>Caption</b> complete with #hashtag and @username. phone preview immediately displays the video in For You with the creator's name, description and voice. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-2",
            alt: "Bagas TikTok Video Block with unit 1208 door cover, appears as a fake TikTok video on iPhone",
          },
          {
            title: "Likes, reposts and statistics",
            text: (
              <> In <b>Advanced</b>, fill in <b>Votes</b>, <b>Location</b>, and <b>Interactions</b> numbers: likes, comments, favorites, shares, and impressions. Select a character in <b>Reposted by</b> (appears above the creator's name) and <b>Liked by</b> (the creator gets a notification). Turn on <b>Pinned to profile</b> for pinned videos. </>
            ),
            tip: "Comments 0 means according to the number of comments written. 0 impressions are counted from the number of likes.",
            shot: "aplikasi/fake-tiktok/laptop-3",
            alt: "TikTok Video Advanced Tab: Reposted by Rere, Liked by Kinan, and comment settings",
          },
          {
            title: "Comments and replies",
            text: (
              <> In the <b>Comments</b> section, click <b>Add comment</b>, select the author, then write the content. Click <b>Reply</b> in a comment to make a reply. In Advanced, set the number of likes per comment, <b>Liked by creator</b>, and <b>Pinned</b>. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-4",
            alt: "List of TikTok video comments: Rere's comments, Bagas' replies, and Kinan's comments",
          },
          {
            title: "Photo modes",
            text: (
              <> Add images in <b>Additional photos</b>, and the video turns into a swipeable photo mode post. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-5",
            alt: "Kinan's TikTok photo mode post with three photos and the sound of City Lights",
          },
          {
            title: "Comment reply video",
            text: (
              <> Turn on <b>Reply to comment</b>, then select the author and fill in the comment. The comments appear as stickers on the video, like answer videos on TikTok. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-6",
            alt: "TikTok video replying to comments with comment stickers THIS IS NOT WHAT IT IS",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake TikTok comments that came later",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> If a new comment appears in the next scene, add the <b>Comments</b> block, select <b>TikTok</b> and the commented video, then write the comment. phone preview opens the video's comment sheet, complete with the number of comments. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-7",
            alt: "Comment Block for TikTok Bagas videos, appears as a sheet of 412 comments on iPhone",
          },
        ],
      },
      {
        id: "direct-message",
        title: "Fake DM TikTok",
        steps: [
          {
            title: "Send messages and share videos",
            text: (
              <> Add a <b>Direct message</b> block, change <b>Apps</b> to TikTok, then select the chat partner. Change the message type to <b>Post</b> to share the TikTok video in stories. TikTok DMs also have <b>Streets 🔥</b>, <b>Message request</b>, reactions, and replies. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-8",
            alt: "Fake DM TikTok Kinan and Bagas who shared the video, with a laughing reaction",
          },
        ],
      },
      {
        id: "social-follow",
        title: "TikTok follow notifications",
        steps: [
          {
            title: "Start following",
            text: (
              <> Add the <b>New follow</b> block, select TikTok, then following and followed people. If the phone owner follows, a notification "starting following you" appears in the TikTok Inbox. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-9",
            alt: "New Follower Notification on TikTok: Nice to start following you",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake TikTok profile",
        steps: [
          {
            title: "Open profile",
            text: (
              <> Add <b>Open profile</b> block, select TikTok and the character. The profile displays the number of follows, followers, and likes, a bio, and a video grid. Click <b>Autofill</b> or <b>Upload multiple photos</b> to fill in old videos without creating new blocks. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-10",
            alt: "Fake TikTok Bagas profile with 211 following, 12.3K followers, and video grid",
          },
          {
            title: "TikTok account in the Character menu",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → TikTok. Fill in your handle, display name, bio, link, number of followers, and who you follow. Turn on <b>Verified</b> or <b>Private</b> if necessary. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-11",
            alt: "Bagas TikTok account: handle bagasmahendra, 12,300 followers, and bio UI designer",
          },
          {
            title: "Custom TikTok profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → TikTok. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-tiktok/laptop-12",
            alt: "Profile photos per app: special TikTok photos for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake TikTok connected to the real TikTok?",
        a: "No. AU Studio only creates TikTok display simulations for fictional works like AU. No videos uploaded to TikTok.",
      },
      {
        q: "How to make fake TikTok comments?",
        a: "Write a comment in the Comments section of the TikTok Video block, then click Reply for a reply. For comments that appear later in the story, use the Comments block and select the video.",
      },
      {
        q: "Can you make fake DM TikTok?",
        a: "Yes. Add a Direct message block and change the application to TikTok. The message can be a text, photo, or shared TikTok video.",
      },
      {
        q: "Can you make a fake TikTok profile complete with videos?",
        a: "Yes. The Open profile block displays the character's profile complete with the video grid. Autofill or Upload multiple photos adds old videos without creating a new block.",
      },
      {
        q: "How to save fake TikTok as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 4:5 for Instagram feed. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make fake Threads: posts, reply threads, polls, and profiles",
    description:
      "How to make fake Threads for AU: posts with photos and topics, reply threads, polls, quotes, reposts, Activity notifications, to Threads account profiles.",
    keywords: ["fake threads", "fake threads post", "fake threads post generator", "fake comment threads", "fake threads au", "threads au"],
    summary: "Posts with photos and topics, reply threads, polls, quotes, reposts, Activity notifications, to profiles.",
    intro:
      "Fake Threads is a simulation of the appearance of Threads for fictional stories such as AU: posts with photos, continuous reply threads, polls, even quotes and reposts. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the fake Threads features one by one, from the first post to the profile page.",
    blocks: ["threads-post"],
    sections: [
      {
        id: "threads-post",
        title: "How to make fake post Threads",
        steps: [
          {
            title: "Add Post Threads block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “threads”, then select <b>Threads post</b>. </>
            ),
            shot: "aplikasi/fake-threads/laptop-1",
            alt: "Menu Add block with threads search: Post Threads and Open profile",
          },
          {
            title: "Account, contents and photos",
            text: (
              <> Select <b>Account</b> and <b>Time</b>, then write the <b>Content</b> of the post. The limit is 500 characters, like original Threads. Add <b>Photos</b> if necessary. phone preview immediately displays posts on the Threads page. </>
            ),
            shot: "aplikasi/fake-threads/laptop-2",
            alt: "Kinan's Post Threads block with a photo of martabak, appears as a fake post Threads on iPhone",
          },
          {
            title: "Topics, statistics and reply threads",
            text: (
              <> In <b>Advanced</b>, select the <b>Topic</b> that appears next to the account name, for example “› Apartment Life”, then fill in the number of likes, replies, reposts, and quotes. Select a character in <b>Liked by</b>. In the <b>Reply thread</b>, click <b>Add reply</b>, then click <b>Reply</b> in a reply for a continuous reply. </>
            ),
            tip: "The owner of the phone is liked by means the heart button is red.",
            shot: "aplikasi/fake-threads/laptop-3",
            alt: "Reply thread Threads: Bagas' reply and Rere's reply continued below",
          },
          {
            title: "Poll",
            text: (
              <> Click <b>Add poll</b>, fill in the options and vote count, then set <b>Hours remaining (0 to end)</b>. Mark <b>My choice</b> for the phone owner's choice: on the phone it appears with a check mark. </>
            ),
            shot: "aplikasi/fake-threads/laptop-4",
            alt: "Fake poll Threads Bagas: Sweet cheese 56% with tick and special egg 44%",
          },
          {
            title: "Quotes and reposts",
            text: (
              <> In <b>Quote post</b>, select another Threads post in the story, and that post appears in the quote. Select the character in <b>Reposted by</b> for the “reposted” caption above the post. </>
            ),
            shot: "aplikasi/fake-threads/laptop-5",
            alt: "Post Threads Rere quoting Kinan's post along with the photo",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Replies to Threads that came later",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> If a new reply appears in the next scene, add a <b>Comments</b> block, select <b>Threads</b> and post the destination, then write the reply. </>
            ),
            shot: "aplikasi/fake-threads/laptop-6",
            alt: "Block Comment Threads: Kinan's reply appears below his post thread",
          },
        ],
      },
      {
        id: "social-follow",
        title: "Threads Activity Notifications",
        steps: [
          {
            title: "Start following and Activity",
            text: (
              <> Add a <b>New follow</b> block, select Threads, then following and following characters. The <b>Activity</b> tab on the owner's phone collects it all: follows, quotes, mentions, and replies. </>
            ),
            shot: "aplikasi/fake-threads/laptop-7",
            alt: "Threads Activity Tab: Good luck following you, Rere quotes threads, and replies",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake Threads profile",
        steps: [
          {
            title: "Open profile",
            text: (
              <> Add <b>Open profile</b> block, select Threads and character. The profile displays name, handle, bio, number of followers, as well as Threads, Replies, and Repost tabs. Click <b>Autofill</b>, <b>Upload multiple photos</b>, or <b>Write in bulk</b> to fill old posts without creating a new block. </>
            ),
            shot: "aplikasi/fake-threads/laptop-8",
            alt: "Fake Threads profile Bagas Mahendra with bio, 3,400 followers, and post poll",
          },
          {
            title: "Account Threads in the Character menu",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → Threads. Fill in the handle, display name, bio, and number of followers. Turn on <b>Verified</b> or <b>Private</b> if necessary. </>
            ),
            shot: "aplikasi/fake-threads/laptop-9",
            alt: "Bagas Threads Account: handle bagasmahendra, 3,400 followers, and bio",
          },
          {
            title: "Threads custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Threads. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-threads/laptop-10",
            alt: "Profile photos per app: Threads specific photos for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Are these fake Threads connected to real Threads?",
        a: "No. AU Studio only simulates the appearance of Threads for works of fiction like AU. No posts uploaded to Threads.",
      },
      {
        q: "Can you make a continuous reply thread?",
        a: "Yes. In the Reply thread, click Add reply, then click Reply in a reply. Subsequent replies appear in a series below.",
      },
      {
        q: "Can you make fake poll Threads?",
        a: "Yes. Click Add poll in the Post Threads block, fill in the choices and vote count, then set the remaining time. The phone owner's choices are marked via My choices.",
      },
      {
        q: "Can you make fake post threads from your phone?",
        a: "Yes. Open the phone version of AU Studio at go.hubbit.city. The Post Threads block is the same as the laptop version.",
      },
      {
        q: "How do I save fake Threads as images?",
        a: "Click Download PNG above the phone preview and choose the size, for example 4:5 for Instagram feed or 9:16 for TikTok. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make fake YouTube: videos, Shorts, live chat, and comments",
    description:
      "How to make fake YouTube for AU: videos with titles and thumbnails, Shorts, live broadcasts with live chat and Super Chat, comments, to channel pages.",
    keywords: ["fake youtube", "fake youtube comment", "fake youtube channel", "fake youtube videos", "fake youtube shorts", "fake youtube live chat"],
    summary: "Videos, Shorts, live broadcasts with live chat and Super Chat, comments and replies, to channel pages.",
    intro:
      "Fake YouTube is a YouTube display simulation for fictional stories such as AU: videos with titles and thumbnails, Shorts, live broadcasts with live chat, to channel pages. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all fake YouTube features one by one.",
    blocks: ["youtube-video"],
    sections: [
      {
        id: "youtube-video",
        title: "How to make fake YouTube videos",
        steps: [
          {
            title: "Add YouTube Video block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “youtube”, then select <b>YouTube video</b>. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-1",
            alt: "Menu Add block with youtube search: YouTube videos and Go to profile",
          },
          {
            title: "Thumbnail, channel, title and description",
            text: (
              <> Select <b>Thumbnail</b>, <b>Channel</b>, and <b>Type</b> (Video, Shorts, or Live). Write <b>Title</b>, <b>Time</b>, and <b>Description</b>. phone preview immediately displays the video page complete with a Subscribe button and the number of channel subscribers. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-2",
            alt: "Block YouTube Video Room tour unit 1208, appears as a fake YouTube video on iPhone",
          },
          {
            title: "Comments, replies and pinned comments",
            text: (
              <> In <b>Initial comment</b>, click <b>Add comment</b>, select the author, then write the content. Click <b>Reply</b> for a reply. In <b>Advanced</b>, enter the number of likes for each comment, then check <b>Liked by creator</b> or <b>Pinned</b>. Also fill in the numbers <b>Views</b>, <b>Like</b>, and <b>Duration (seconds)</b>. </>
            ),
            tip: "Comments that come later in the story are added via the Comments block.",
            shot: "aplikasi/fake-youtube/laptop-3",
            alt: "YouTube video comments with likes, Good replies, and creator Liked and Pinned ticks",
          },
        ],
      },
      {
        id: "shorts-dan-live",
        title: "Fake YouTube Shorts and live broadcasts",
        steps: [
          {
            title: "YouTube Shorts",
            text: (
              <> Change <b>Type</b> to <b>Shorts</b>. On mobile, videos appear full screen with like, comment, share, and remix buttons on the side, just like original Shorts. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-4",
            alt: "Fake YouTube Shorts full screen: POV of stray neighbor's martabak",
          },
          {
            title: "Live broadcast, live chat and Super Chat",
            text: (
              <> Change <b>Type</b> to <b>Live stream</b>. Initial comments appear as live chat. Fill in <b>Super Chat</b> in a comment, for example IDR 50,000, and the comment appears in color above the chat. Views appear as the number of people currently watching. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-5",
            alt: "Fake live YouTube with labels LIVE, live chat and Super Chat Rp. 50,000",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake YouTube comments that came later",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> Add a <b>Comments</b> block, select <b>YouTube</b> and the commented video, then write the comment. phone preview opens a comments sheet with Top and Recent tabs. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-6",
            alt: "YouTube comment sheet with pinned comments and new comments from Kinan",
          },
        ],
      },
      {
        id: "social-profile",
        title: "Fake YouTube channel",
        steps: [
          {
            title: "Open channel",
            text: (
              <> Add <b>Open profile</b> block, select YouTube and the channel. The channel page displays a banner, name, handle, number of subscribers, bio, as well as Home, Video, Shorts, and Live tabs. Click <b>Autofill</b>, <b>Upload multiple photos</b>, or <b>Choose from assets</b> to fill in old videos without creating a new block. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-7",
            alt: "Fake YouTube channel Bagas Mahendra with 52 thousand subscribers, live videos and video list",
          },
          {
            title: "YouTube account in the Character menu",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → YouTube. Fill in the handle, display name, bio, <b>Subscriber</b>, <b>Channel banner</b>, and <b>Link</b>. Turn on <b>Verified</b> for the checkmark. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-8",
            alt: "Bagas YouTube account: handle bagasmahendra, 52,000 subscribers, bio and channel banner",
          },
          {
            title: "Custom YouTube profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → YouTube. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-youtube/laptop-9",
            alt: "Profile photo per app: special YouTube photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake YouTube connected to real YouTube?",
        a: "No. AU Studio only creates YouTube display simulations for works of fiction like AU. No videos uploaded to YouTube.",
      },
      {
        q: "How to make fake YouTube comments?",
        a: "Write your comment in the Initial comments of the YouTube Video block, then click Reply for a reply. For comments that appear later in the story, use the Comments block and select the video.",
      },
      {
        q: "Can you make a fake YouTube live chat with Super Chat?",
        a: "Yes. Change the video type to Live broadcast, write a comment, then fill in the Super Chat in the comment you want to donate, for example IDR 50,000.",
      },
      {
        q: "Can you make a fake YouTube channel?",
        a: "Yes. Fill in the character's YouTube account in the Character menu (subscriber, bio, banner), then add the Open profile block to display the channel page.",
      },
      {
        q: "How to save fake YouTube as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 9:16 for TikTok or 16:9 for posting images on X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make a fake Facebook post: groups, comments, and Messenger",
    description:
      "How to make fake Facebook posts for AU: posts with photos or colored backgrounds, groups, responses, level comments, friend requests, and even Messenger chat.",
    keywords: ["fake facebook post", "fake facebook posts and comments", "fake facebook post for au", "fake facebook comment", "fake facebook group post", "fake facebook messenger chat", "fake fb post"],
    summary: "Post with photos, links, or color backgrounds, post in groups, responses, level comments, friend requests, to Messenger.",
    intro:
      "Fake Facebook post is a simulation of the Facebook display for fictional stories such as AU: posts on profiles or community groups, responses from Likes to Haha, level comments, to Messenger chat. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the fake Facebook features one by one.",
    blocks: ["facebook-post"],
    sections: [
      {
        id: "facebook-post",
        title: "How to make a fake Facebook post",
        steps: [
          {
            title: "Add Facebook Post block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “facebook”, then select <b>Facebook post</b>. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-1",
            alt: "Add block menu with Facebook search and Facebook Post options",
          },
          {
            title: "Author, content, and background color",
            text: (
              <> Select <b>Author</b>, <b>Post destination</b> (author profile or group), and <b>Time</b>, then write <b>Post text</b>. For posts without photos and links, select a <b>Background color</b> (blue, purple, red, orange, or green): the text appears large in the center, like a colored Facebook status. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-2",
            alt: "Fake Rere's Facebook post with a purple background and a feeling of amusement, appears on iPhone",
          },
          {
            title: "Multilevel responses, shares and comments",
            text: (
              <> In <b>Reactions and shares</b>, fill in the number of each response: Like, Super, Care, Haha, Wow, Sad, and Angry, then the number of shares. In <b>Comments</b>, click <b>Add comment</b>, then click <b>Reply</b> for a nested reply. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-3",
            alt: "Facebook response settings and Bagas comments with Kinan replies",
          },
        ],
      },
      {
        id: "grup",
        title: "Fake Facebook group post",
        steps: [
          {
            title: "Post in groups with photos and tag friends",
            text: (
              <> In <b>Post destination</b>, select the group, for example Warga Kemuning Tower B. Add <b>Photo / album</b>, select the character in <b>Tag friends</b>, then fill in <b>Location</b> and <b>Feeling</b> (for example “🙏 feel grateful”). On phone, the author's name appears "alongside" the tagged friends, complete with location and group name. </>
            ),
            tip: "Post in groups using group privacy.",
            shot: "aplikasi/fake-facebook/laptop-4",
            alt: "Fake Facebook group post Bagas at Warga Kemuning Tower B with two photos and tagging Kinan",
          },
          {
            title: "Links and privacy",
            text: (
              <> Fill in <b>Link (optional)</b> and <b>Link title</b> to share the link. Under <b>Who can see this</b>, select <b>Public</b>, <b>Friends</b>, or <b>Only me</b>: a small icon appears next to the post time. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-5",
            alt: "Kinan's Facebook post with link Water outage schedule and Friends privacy",
          },
        ],
      },
      {
        id: "social-comments",
        title: "Fake Facebook comments that came later",
        steps: [
          {
            title: "Comment Block",
            text: (
              <> Add a <b>Comments</b> block, select <b>Facebook</b> and the post you commented on, then write the comment. phone preview shows the post with its new comments in the Most relevant section. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-6",
            alt: "Joko Susilo's comment appears under the Bagas group post",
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
              <> Add the <b>New follow</b> block and select <b>Facebook (friend request)</b>, then the person who sent and who received. If the recipient is a phone owner, the <b>Friends</b> and <b>Notifications</b> tabs on the Facebook homepage display new alerts. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-7",
            alt: "Facebook homepage on iPhone with new tags in Friends and Notifications tabs",
          },
        ],
      },
      {
        id: "messenger",
        title: "Fake chat Messenger",
        steps: [
          {
            title: "Chat Messenger",
            text: (
              <> Add a <b>Direct message</b> block, change <b>Apps</b> to Messenger, then select the chat partner. Select <b>Chat color</b> for the phone owner bubble and <b>Quick emoji</b> next to the type column. Like other chats, messages can be given reactions, replies and status. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-8",
            alt: "Fake chat Messenger Kinan and Bagas with purple bubble and orange heart quick emoji",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Facebook account and profile photo",
        steps: [
          {
            title: "Facebook account in the Character menu",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → Facebook. Fill in your display name, bio, <b>Cover photo</b>, <b>Relationship status</b>, <b>Works at</b>, and <b>School / university</b>. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-9",
            alt: "Bagas Facebook account with bio, Cover photo, Relationship status, Works at, and School",
          },
          {
            title: "Custom Facebook profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Facebook. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-facebook/laptop-10",
            alt: "Profile photo per app: special Facebook photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Facebook post connected to real Facebook?",
        a: "No. AU Studio only creates Facebook display simulations for works of fiction like AU. There are no posts uploaded to Facebook.",
      },
      {
        q: "Can you make a fake Facebook group post?",
        a: "Yes. In the Facebook Posts block, select the group in Post location. Group posts use group privacy and display the group name at the top of the post.",
      },
      {
        q: "How to make fake Facebook comments?",
        a: "Write your comment in the Comments section of the Facebook Post block, then click Reply for a multi-level reply. For comments that appear later, use the Comments block.",
      },
      {
        q: "Can you make a fake Messenger chat?",
        a: "Yes. Add a Direct message block, change the application to Messenger, then set the chat color and quick emoji.",
      },
      {
        q: "How to save a fake Facebook post as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 4:5 for Instagram feeds or 1:1 for Facebook feeds. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make fake LinkedIn: posts, notifications and messages",
    description:
      "How to make fake LinkedIn for AU: professional posts with reactions and comments, notifications for viewing profiles, new jobs, joining, and LinkedIn messages.",
    keywords: ["fake linkedin", "fake linkedin post", "fake linkedin message", "fake linkedin profile", "fake linkedin chat", "fake linkedin notification"],
    summary: "Professional posts with reactions and comments, notifications for viewing profiles, new jobs, joining, and LinkedIn messages.",
    intro:
      "Fake LinkedIn is a simulation of the appearance of LinkedIn for fictional stories such as AU, especially office AU: new job announcement posts, \"viewing your profile\" notifications, to messages from recruiters. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the fake LinkedIn features one by one.",
    blocks: ["linkedin", "linkedin-post", "linkedin-activity"],
    sections: [
      {
        id: "linkedin-post",
        title: "How to make a fake LinkedIn post",
        steps: [
          {
            title: "Add LinkedIn Post block",
            text: (
              <> Open the scene seen on your character's phone, click <b>Add block</b>, type “linkedin”, then select <b>LinkedIn post</b>. In the same menu there are <b>LinkedIn message</b> and <b>LinkedIn profile activity</b>. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-1",
            alt: "Menu Add block with linkedin search: LinkedIn Messages, LinkedIn Posts, and LinkedIn profile activity",
          },
          {
            title: "Author, content, and images",
            text: (
              <> Select <b>Author</b> and <b>Time</b>, write <b>Post text</b>, then add <b>Image (optional)</b>. phone preview immediately displays LinkedIn posts complete with the author's name and photo. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-2",
            alt: "LinkedIn Post Block Bagas about new job in Lumbung, appears with picture on iPhone",
          },
          {
            title: "Reactions, reposts and comments",
            text: (
              <> In <b>Advanced</b>, enter the number of <b>Reactions</b> and <b>Repost</b>. In <b>Comments</b>, click <b>Add comment</b>, select the author, and then write the content. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-3",
            alt: "Rere and Kinan's comments on Bagas' LinkedIn post",
          },
        ],
      },
      {
        id: "linkedin-activity",
        title: "Fake LinkedIn notification",
        steps: [
          {
            title: "View your profile",
            text: (
              <> Add a <b>LinkedIn profile activity</b> block, select <b>Type</b> = <b>Profile view</b>, then figure in <b>Who</b> and <b>Profile viewed</b>. If the phone owner sees it, the notification "viewing your profile" appears on the Notifications tab. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-4",
            alt: "LinkedIn Notification: Bagas Mahendra viewed your profile",
          },
          {
            title: "New job",
            text: (
              <> Select <b>Type</b> = <b>New job</b>, then fill in <b>Company</b> and <b>Job title</b>. The notification invites congratulations, complete with a Congratulations button. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-5",
            alt: "LinkedIn Notification: congratulate Bagas on his new position as Lead UI Designer at Lumbung",
          },
          {
            title: "Join the company",
            text: (
              <> Select <b>Type</b> = <b>Joined company</b>, then fill in the company. The notification appears as “just joined…”. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-6",
            alt: "LinkedIn Notification: Renata Wijaya has just joined Studio Teras",
          },
        ],
      },
      {
        id: "linkedin",
        title: "Fake LinkedIn messages",
        steps: [
          {
            title: "LinkedIn Message",
            text: (
              <> Add a <b>LinkedIn message</b> block, select the chat partner in <b>Participants</b>, then click <b>Add message</b> and write the content. In <b>Advanced</b>, set the message status, reply, reaction, Edited, and Canceled. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-7",
            alt: "Fake LinkedIn message from Bagas offering Kinan the position of UI designer",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "LinkedIn profile in the Character menu",
        steps: [
          {
            title: "LinkedIn Account",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → LinkedIn. Fill in your display name, bio, <b>Headline</b>, <b>Current company</b>, <b>Education</b>, and <b>Employment history</b> (one line: Job Title | Company | Year). </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-8",
            alt: "Bagas LinkedIn Account with Headline, Current Company, Education, and Work History",
          },
          {
            title: "Custom LinkedIn profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → LinkedIn. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-linkedin/laptop-9",
            alt: "Profile photo per app: LinkedIn custom photo for Bagas",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake LinkedIn connected to real LinkedIn?",
        a: "No. AU Studio only creates LinkedIn display simulations for works of fiction like AU. No posts or messages were sent.",
      },
      {
        q: "Can you create a “viewed your profile” notification on LinkedIn?",
        a: "Yes. Add a LinkedIn profile Activity block, select the View profile type, then select the phone owner as the viewed profile.",
      },
      {
        q: "Can you create fake LinkedIn messages from recruiters?",
        a: "Yes. Add a LinkedIn Message block, select the recruiter as a participant, then write the message like a normal chat.",
      },
      {
        q: "Can you make an office AU with LinkedIn?",
        a: "Yes. Combine LinkedIn Posts for new job announcements, Profile activity for notifications, and LinkedIn Messages for professional chats between personalities.",
      },
      {
        q: "How to save fake LinkedIn as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 4:5 for Instagram feed or 16:9 for LinkedIn. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make a fake Pinterest: moodboard and Pins",
    description:
      "How to make a fake Pinterest for AU: moodboard with sections and collaborators, secret boards, Pins with saves, hearts, comments and sitelinks.",
    keywords: ["fake pinterest", "fake pinterest post", "fake pinterest board", "fake pinterest board template", "fake pinterest account", "moodboard pinterest au"],
    summary: "Moodboard with sections and collaborators, secret boards, Pins with saves, hearts, comments and site links.",
    intro:
      "Fake Pinterest is a simulation of the Pinterest display for fictional stories such as AU: character moodboards, saved Pins, and even secret boards. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the fake Pinterest features one by one.",
    blocks: ["pin", "pinterest-board"],
    sections: [
      {
        id: "pinterest-board",
        title: "How to make a fake Pinterest board",
        steps: [
          {
            title: "Add Pinterest Board block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “pinterest”, then select <b>Pinterest board</b>. The <b>Pin</b> block is in the same menu. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-1",
            alt: "Menu Add block with pinterest search: Pinterest Pins and Boards",
          },
          {
            title: "Owner, board name and image",
            text: (
              <> Select <b>Owner</b>, fill in <b>Board name</b> and <b>Time</b>, then add an image via <b>Add one image</b> or <b>Choose from assets</b>. Each image can be given a title and included in a section of the board. The board cover uses the most recent Pins, then the top image. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-2",
            alt: "Fake Pinterest board Unit 1207 with Bedroom and Kitchen sections, showing on iPhone",
          },
          {
            title: "Boards, collaborators and private boards sections",
            text: (
              <> In <b>Advanced</b>, click <b>Add section</b> for a group within the board, for example “Rooms” and “Kitchen”. Select characters in <b>Collaborators</b> for the group board: they get invitations in the Inbox. Turn on <b>Private board</b> so only the owner and collaborators can see. Also fill in the <b>Description</b>. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-3",
            alt: "Advanced settings of Pinterest boards: Rere collaborators, descriptions, and Rooms and Kitchens sections",
          },
          {
            title: "Secret board",
            text: (
              <> With <b>Private board</b> on, the board appears with the caption “Private board” under its name, perfect for scenes of characters secretly saving something. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-7",
            alt: "Fake Kinan's secret Pinterest board with private board description",
          },
        ],
      },
      {
        id: "pin",
        title: "How to make fake Pinterest Pins",
        steps: [
          {
            title: "Images, creators, titles and boards",
            text: (
              <> Add <b>Pin</b> block. Select <b>Image</b>, <b>Creator</b>, and <b>Time</b>, then fill in the <b>Title</b> and <b>Description</b>. The content is <b>Saved to board</b> with the same name as the board block, and the Pin appears on that board. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-4",
            alt: "Fake Pin Pinterest Kinan's homemade sweet cheese martabak, saved on the Unit 1207 board",
          },
          {
            title: "Heart, save, link and comment",
            text: (
              <> In <b>Advanced</b>, fill in <b>Hearts</b>, <b>Comment count</b>, and <b>Save count</b> (only visible to the creator, as Pin Performance). <b>Website link</b> brings up the Visit site button. Select a character in <b>Saved by</b>: so updates in the creator's Inbox. Write a comment in the <b>Comments</b> section. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-5",
            alt: "Pin Settings: 45 hearts, 8 comments, 120 saves, sitelinks, and saved by Bagas",
          },
          {
            title: "Pins belong to other characters",
            text: (
              <> If the person who created the Pin is not the owner of the phone, the Pin appears with a red <b>Save</b> button and a “What do you think?” column, just like when viewing other people's Pins. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-6",
            alt: "Pin Bagas Minimalist unit door idea seen from phone Kinan, with red Save button",
          },
        ],
      },
      {
        id: "pengaturan-karakter",
        title: "Pinterest account and profile photo",
        steps: [
          {
            title: "Pinterest Accounts",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then <b>Social media</b> → <b>Add account</b> → Pinterest. Fill in your handle, display name, bio, number of followers, and who you follow. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-8",
            alt: "Kinan's Pinterest account: handle kinanprmswr, 410 followers, and bio",
          },
          {
            title: "Pinterest custom profile photo",
            text: (
              <> In the <b>Profile</b> tab, go to <b>Profile pictures by app</b> → <b>Add photo</b> → Pinterest. Don't forget to click <b>Save</b>. </>
            ),
            shot: "aplikasi/fake-pinterest/laptop-9",
            alt: "Profile photos per app: Pinterest-only photos for Kinan",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake Pinterest connected to real Pinterest?",
        a: "No. AU Studio only creates Pinterest display simulations for works of fiction like AU. No Pins or boards uploaded to Pinterest.",
      },
      {
        q: "Can you make fake Pinterest boards for character moodboards?",
        a: "Yes. Add a Pinterest Board block, fill in the images, then group them into board sections like Room or Kitchen.",
      },
      {
        q: "Can you create a secret Pinterest board?",
        a: "Yes. Turn on Private boards in Advanced. Boards are visible only to their owners and collaborators.",
      },
      {
        q: "How do Pins appear on boards?",
        a: "Content Saved to the board in the Pin block with the exact same name as the board name. The pin also appears on the board.",
      },
      {
        q: "How to save fake Pinterest as an image?",
        a: "Click Download PNG above the phone preview and choose the size, for example 3:4 for Instagram grid or 9:16 for TikTok. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make fake iPhone calls: incoming, FaceTime, and missed calls",
    description:
      "How to make a fake iPhone call for AU: incoming phone, ringing, in progress with dialogue, missed, FaceTime, WhatsApp video call, and notifications.",
    keywords: ["fake call iphone", "fake incoming call iphone", "fake video call", "fake facetime", "fake facetime call", "fake missed call iphone", "fake call au"],
    summary: "Incoming calls, calling, in progress with dialogue, missed, Recents list, FaceTime, chat app video calls, and notifications.",
    intro:
      "Fake call iPhone is a simulation of a telephone screen and video call on an iPhone for fictional stories like AU: incoming phone ringing, ongoing calls complete with dialogue, missed calls, even FaceTime. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all call states one by one.",
    blocks: ["phone-call", "video-call"],
    sections: [
      {
        id: "phone-call",
        title: "How to make a fake iPhone phone",
        steps: [
          {
            title: "Add Phone block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “call”, then select <b>Phone</b> for voice calls or <b>Video call</b> for video calls. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-1",
            alt: "Menu Add block with call search: Telephone and Video call",
          },
          {
            title: "Incoming call",
            text: (
              <> Select <b>Caller</b>, <b>Recipient</b>, and <b>Apps</b> (Phone), then select <b>Status</b> = <b>Incoming call (ringing)</b>. If the recipient is a phone owner, the iPhone incoming call screen appears complete with Reject and Accept buttons. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-2",
            alt: "Fake incoming iPhone call from Bagas Mahendra with Reject and Accept buttons",
          },
          {
            title: "Calling and ringing",
            text: (
              <> If the phone owner is calling, select <b>Calling</b> (still on the line) or <b>Calling (ringing)</b> (the other person's phone is already ringing). </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-3",
            alt: "iPhone calling screen: rings to Joko Susilo",
          },
          {
            title: "In progress with dialogue",
            text: (
              <> Select <b>In progress</b> and enter <b>Duration (seconds)</b>. In <b>Dialogue (shown as captions)</b>, click <b>Add line</b>, select the speaker, then write the sentence: the dialogue appears as caption on the phone screen. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-4",
            alt: "Bagas call in progress 2:06 with dialogue captions on iPhone screen",
          },
          {
            title: "Unanswered, rejected and completed",
            text: (
              <> Select <b>Missed</b>, <b>Declined</b>, or <b>Finished</b>. The screen displays a description of the call, for example “Missed call”, with Hang Up and Call again buttons. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-5",
            alt: "Missed call screen from Renata Wijaya on iPhone",
          },
          {
            title: "Latest call list",
            text: (
              <> Open the Phone app on the phone preview. All phone blocks in the story appear in the <b>Recent</b> list: missed calls are in red, and dialed calls are marked with arrow icons. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-6",
            alt: "iPhone Recent calls list with Renata Wijaya's missed calls in red",
          },
        ],
      },
      {
        id: "video-call",
        title: "How to make fake FaceTime and video calls",
        steps: [
          {
            title: "FaceTime with two cameras",
            text: (
              <> Add <b>Video call</b> block and select <b>Apps</b> = FaceTime. In <b>Advanced</b>, select images for <b>Other person’s video</b> (large screen) and <b>Phone owner’s video</b> (small square). Blank means using a profile photo. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-7",
            alt: "Fake FaceTime iPhone with Bagas video on the big screen and Kinan video on the small box",
          },
          {
            title: "Camera off and FaceTime Audio",
            text: (
              <> Turn on <b>Other person’s camera off</b> for screens with profile photos and camera captions off. Turn on <b>FaceTime Audio</b> for voice calls via FaceTime. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-8",
            alt: "FaceTime with the caption Renata's camera is off",
          },
          {
            title: "Video call WhatsApp, Telegram, LINE, and others",
            text: (
              <> Change <b>Apps</b> to WhatsApp, Telegram, LINE, Messenger, or KakaoTalk, and the screen follows the appearance of that application. Completed, missed, or rejected calls also appear as history in the app's chat. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-9",
            alt: "WhatsApp video call screen ending with Bagas Mahendra",
          },
        ],
      },
      {
        id: "notifikasi-panggilan",
        title: "Fake missed call notification",
        steps: [
          {
            title: "Call notification",
            text: (
              <> Add <b>Notifications</b> block, select <b>Type</b> = <b>Call</b> and the application, then figure in <b>From</b>. In <b>Call</b>, select Missed and enter the number of times. Leave <b>Text</b> blank to use the application's default text. </>
            ),
            shot: "aplikasi/fake-telepon-dan-video-call/laptop-10",
            alt: "iPhone notification banner: Rere (2) missed",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this fake call really calling?",
        a: "No. AU Studio only creates iPhone phone screen simulations for works of fiction like AU. No call was made.",
      },
      {
        q: "How to make a fake phone call on an iPhone?",
        a: "Add Phone block, select the caller and recipient, then select Incoming call (ringing) status. If the recipient is a phone owner, the incoming call screen appears with Reject and Accept buttons.",
      },
      {
        q: "Can you make fake FaceTime?",
        a: "Yes. Add the Video call block, select the FaceTime application, then install images for the video of the person you are talking to and the video of the phone owner in Advanced.",
      },
      {
        q: "Can you make missed call notifications?",
        a: "Yes. Use the Notification block with Call type, select Missed, and fill in the amount. The banner appears at the top of the screen.",
      },
      {
        q: "How do I save a fake call as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make fake iPhone notifications and lock screen",
    description:
      "How to make fake iPhone notifications for AU: WhatsApp chat banners, groups, emails, hidden content, even fake iPhone lock screens with stacks of notifications.",
    keywords: ["fake iphone notification", "fake notification iphone", "fake lock screen iphone", "fake iphone lock screen notifications", "fake whatsapp notification iphone", "fake lockscreen"],
    summary: "Chat, group, call and application notification banners, hidden content, to lock screen with stack, list or number of notifications.",
    intro:
      "Fake iPhone notifications are simulations of notification banners and iPhone lock screens for fictional stories like AU: incoming WhatsApp messages, important emails, to lock screens full of notifications. In AU Studio, you compose it from your laptop or phone, and the results immediately appear on the iPhone screen. This guide discusses all the iPhone notification and fake lock screen features.",
    blocks: ["notification", "lock-screen"],
    sections: [
      {
        id: "notification",
        title: "How to make fake iPhone notifications",
        steps: [
          {
            title: "Add Notification block",
            text: (
              <> Open the scene seen on your character's phone, click <b>Add block</b>, type “notifications”, then select <b>Notifications</b>. The <b>Lock screen</b> block is in the same menu. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-1",
            alt: "Menu Add block with notification search: Notifications and Lock screen",
          },
          {
            title: "Chat notifications",
            text: (
              <> Select <b>Type</b> = <b>Chat</b>, <b>Apps</b>, and <b>Time</b>. In <b>From</b>, select a chat or character, or type any name, then write <b>Message content</b>. The banner appears on the phone screen, complete with the sender's photo. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-2",
            alt: "Fake WhatsApp iPhone notification from Bagas Mahendra on top of the main screen",
          },
          {
            title: "Group notifications",
            text: (
              <> Select the group chat in <b>From</b>, then the sender next to it. The banner displays the group name as the title and “Name:” in front of the message. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-3",
            alt: "Tower B Resident WhatsApp group notification: Renata asks who ordered martabak",
          },
          {
            title: "App and email notifications",
            text: (
              <> Select <b>Type</b> = <b>Notification</b> for app notifications. Fill in <b>Title</b> (blank = app name), <b>Subtitle</b> (for example email subject), and <b>Content</b>. Turn on <b>Keep visible</b> so that the banner doesn't close itself when the picture is taken. </>
            ),
            tip: "Call Type for missed phone notifications is discussed in the telephone and video call tutorial.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-4",
            alt: "Mail Notification from Tower B Management with subtitle Power outage schedule",
          },
          {
            title: "Hide content",
            text: (
              <> Turn on <b>Hide content</b>, and the banner only shows the app name and “Notifications”, like the iPhone sets notification previews to never. Suitable for messages that make you curious. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-5",
            alt: "Message Notifications with hidden content: only Messages and Notifications",
          },
        ],
      },
      {
        id: "lock-screen",
        title: "How to make a fake iPhone lock screen",
        steps: [
          {
            title: "Clock and notification list",
            text: (
              <> Add <b>Lock screen</b> block. Set <b>On-screen time</b>, then click <b>Add notification</b> for each notification: type, application, time, sender, and content. The <b>Incoming transfer</b> button (myBCA, OVO, GoPay) adds quick notification of incoming money. </>
            ),
            tip: "Notifications from the previous Notification block in the same scene also appear on the lock screen.",
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-6",
            alt: "Fake iPhone lock screen at 23.00 with stack of WhatsApp, Mail and Instagram notifications",
          },
          {
            title: "Wallpaper and notification display",
            text: (
              <> In <b>Advanced</b>, select <b>Wallpaper</b> (blank = workspace wallpaper), then <b>Notification layout</b>: <b>Stack</b> (iPhone default, grouped by app), <b>Joined</b>, or <b>Amount</b>. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-7",
            alt: "iPhone lock screen with notifications in List view",
          },
          {
            title: "Amount Display",
            text: (
              <> With <b>Amount</b>, the lock screen only displays the number of notifications at the bottom, for example “8 Notifications”, for scenes where the phone is left unopened. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-8",
            alt: "iPhone lock screen with display Number: 8 Notifications",
          },
          {
            title: "Default wallpaper for each character",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then the <b>Phone</b> tab. Install <b>Lock screen</b> and <b>Home screen</b>: this wallpaper is used in every scene where the character's phone is used, unless the Lock screen block chooses its own wallpaper. </>
            ),
            shot: "aplikasi/fake-notifikasi-dan-layar-kunci/laptop-9",
            alt: "Kinan Mobile Tab with Lock screen and Home screen wallpapers",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make fake WhatsApp notifications on iPhone?",
        a: "Add a Notification block, select Chat type and WhatsApp application, then select the sender and write the contents of the message. The banner appears at the top of the iPhone screen.",
      },
      {
        q: "Can you make a fake iPhone lock screen with lots of notifications?",
        a: "Yes. Add a Lock screen block, set the clock, then add notifications one by one. Select Stack, List, or Sum view in Advanced.",
      },
      {
        q: "How to prevent the banner from disappearing when downloading?",
        a: "Turn on Keep showing in Advanced Notification block. The banner does not close itself, so it can be downloaded as an image.",
      },
      {
        q: "Can you create notifications with hidden content?",
        a: "Yes. Turn on Hide content, and notifications only show the app name and Notifications.",
      },
      {
        q: "How do I save a fake notification as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make Polaroid frames online and iPhone gallery photos for AU",
    description:
      "How to make polaroid frames online for AU: 7 frame styles, 1 or 2 photos, title, date, tape, background, plus photos and videos in the iPhone Photos app.",
    keywords: ["polaroid frames online", "polaroid frames aesthetic online", "polaroid templates", "fake polaroid", "fake iphone photos app", "photo au"],
    summary: "Polaroid with 7 frame styles, 1 or 2 photos, text, backgrounds, tape, ornaments, plus photos and videos in the iPhone Photos app.",
    intro:
      "In AU Studio, photos can appear two ways: as polaroids for special moments in the story, or as photos in your character's iPhone Photos app. This online Polaroid frame has 7 frame styles, can be filled with one or two photos, title and date. This guide discusses all the Polaroid block and Photo block features one by one, from a laptop or phone.",
    blocks: ["polaroid", "image"],
    sections: [
      {
        id: "image",
        title: "Photos and videos in the iPhone Photos app",
        steps: [
          {
            title: "Add Photo block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “photo”, then select <b>Photos</b>. The <b>Polaroid</b> block is in the same menu. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-1",
            alt: "Menu Add block with photo search: Photos and Polaroids in the Media and documents section",
          },
          {
            title: "Photos, captions, locations and favorites",
            text: (
              <> Select the photo, then fill in <b>Caption</b>, <b>Taken</b> (date and time), and <b>Location</b>. Turn on <b>Favorite</b> for the full heart icon. phone preview displays the photo in the iPhone Photos app, complete with the location and time at the top. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-2",
            alt: "Rain photos in the iPhone Photos app with South Jakarta locations and favorites",
          },
          {
            title: "Videos and albums",
            text: (
              <> Fill in <b>Video duration (seconds)</b>, and the photo turns into a video with the play button and duration. Fill in <b>Album</b> to place it in a specific album, for example “Unit 1207”. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-3",
            alt: "12 second video in iPhone Photos app, saved in album Unit 1207",
          },
          {
            title: "Hidden and Recently Deleted",
            text: (
              <> In <b>Saved in</b>, select <b>Hidden (locked)</b> for secret photos, or <b>Recently Deleted</b> for photos whose characters have been deleted. The default option is Library. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-4",
            alt: "Martabak photos stored in the Hidden (locked) album",
          },
          {
            title: "Recently deleted photos",
            text: <> Photos in Recently Deleted are great for scenes of regretful characters, or evidence that is nearly lost. </>,
            shot: "aplikasi/foto-dan-polaroid/laptop-5",
            alt: "Photo of unit 1208 door in the Recently Deleted album",
          },
        ],
      },
      {
        id: "polaroid",
        title: "How to make Polaroid frames online",
        steps: [
          {
            title: "Frame, photo and text styles",
            text: (
              <> Add <b>Polaroid</b> block. Select <b>Frame style</b>: Plain, Instant, Classic, Black, Photobooth, Film, or Postage. Install one photo (filling the frame) or two photos. Fill in <b>Small text at top</b> (for example “The Wedding of”), <b>Title or names</b>, and <b>Date or caption</b>. All text can be left blank. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-6",
            alt: "Classic Polaroid with photo of martabak, text Neighbors since, title Kinan and Bagas, and date",
          },
          {
            title: "Two photos, background, tilt and tape",
            text: (
              <> Two photos appear side by side, or stacked for Photobooth style. In <b>Advanced</b>, select <b>Background</b> (beige, pink, sage, blue, white, or night), set the <b>Tilt</b> to left or right, then turn on <b>Tape</b> on the top edge. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-7",
            alt: "Polaroid photobooth two stacked photos on pink background, tilted with tape",
          },
          {
            title: "Film frames and corner ornaments",
            text: (
              <> <b>Movie</b> style displays photos like movie clichés. Light the <b>Corner decoration</b> for the flower tendrils at the four corners. The Polaroid appears to fill the screen, ready to be downloaded as an image. </>
            ),
            shot: "aplikasi/foto-dan-polaroid/laptop-8",
            alt: "Polaroid of a film frame entitled The Lights Go Out on a night background with corner ornaments",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Can you make Polaroid frames online at AU Studio?",
        a: "Yes. Add a Polaroid block, choose one of 7 frame styles, attach a photo or two, then fill in the title and date. The results can be downloaded as images.",
      },
      {
        q: "What polaroid styles are available?",
        a: "Plain, Instant, Classic, Black, Photobooth, Film, and Stamps, with 6 background options: cream, pink, sage, blue, white, and night.",
      },
      {
        q: "Can you hide or delete photos?",
        a: "Yes. In the Photos block, select Hidden (locked) or Recently Deleted in Saved in.",
      },
      {
        q: "Can I display videos in the Photos app?",
        a: "Yes. Fill in the video duration (seconds) in the Photo block, and the photo appears as a video with the duration.",
      },
      {
        q: "How do I save a polaroid as a picture?",
        a: "Click Download PNG above the phone preview and choose the size, for example 4:5 for Instagram feeds or 9:16 for Stories. For one chapter at a time, use Preview → Single chapter, then download as a ZIP file.",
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
    heading: "How to make fake iPhone emails, Gmail, Google searches and news articles",
    description:
      "How to make fake iPhone and Gmail emails for AU: attachments, inbox, sent emails, plus fake Google searches, web pages, and news articles.",
    keywords: ["fake email iphone", "fake iphone email screenshot", "fake gmail message", "fake email message generator", "fake news article generator", "fake news"],
    summary: "Emails in Mail and Gmail (attachments, Cc, inbox, sent), Google or Bing searches, web pages and news articles.",
    intro:
      "Fake iPhone email is an email simulation in the Mail or Gmail app for fictional stories like AU: announcements, important letters, or replies your character is waiting for. In AU Studio, you can also simulate Google searches, web pages in Safari, and news articles. This guide discusses all the features of the Email, Browser and News articles blocks one by one.",
    blocks: ["email", "browser", "news-article"],
    sections: [
      {
        id: "email",
        title: "How to make fake iPhone and Gmail emails",
        steps: [
          {
            title: "Email in the Mail app",
            text: (
              <> Add the <b>Email</b> block, then select <b>Apps</b> = <b>Mail</b>. Fill in <b>Sender name</b>, <b>Sender address</b>, <b>To</b>, <b>Cc</b>, <b>Subject</b>, <b>Time</b>, and <b>Content</b>. Turn on <b>Unread</b> and <b>Flagged</b> for unopened and flagged emails. </>
            ),
            tip: "Emails with the same subject, or starting with Re:, were combined into one thread.",
            shot: "aplikasi/fake-email-dan-browser/laptop-2",
            alt: "Fake iPhone email in the Mail app from Tower B Manager regarding scheduled power outages",
          },
          {
            title: "Gmail emails with attachments",
            text: (
              <> Select <b>Apps</b> = <b>Gmail</b>, then <b>Inbox tab</b>: Home, Social, Promotions, Latest Info, or Forums. Click <b>Add attachment</b> to add a file with its name, size and image. Turn on <b>Important</b> for Gmail's yellow bookmark. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-3",
            alt: "Fake Gmail email from Bagas Mahendra with attachment receipt-martabak.jpg",
          },
          {
            title: "Sent and draft emails",
            text: (
              <> In <b>Mailbox</b>, select <b>Sent</b> or <b>Draft</b> for emails written by the phone owner, or <b>Spam</b> (Junk in Mail) for junk emails. Replies with the subject “Re:” appear in one thread with the original email. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-4",
            alt: "Gmail thread: Bagas email and Kinan's reply in the Sent box",
          },
        ],
      },
      {
        id: "browser",
        title: "Fake Google searches and web pages",
        steps: [
          {
            title: "Add Browser block",
            text: (
              <> Click <b>Add block</b>, type “web”, then select <b>Browser</b>. The <b>News article</b> block is in the same <b>Web &amp; news</b> section. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-1",
            alt: "Menu Add block with web search: Browser block in the Web and news section",
          },
          {
            title: "Google search results",
            text: (
              <> Select <b>Search results</b>, fill in <b>Keywords</b>, then click <b>Add result</b> for each result: title, site address, and snippet. phone preview displays Google search results page in Safari. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-5",
            alt: "Fake Google search for sweet martabak near Kemuning Tower with three results",
          },
          {
            title: "Search engine, images and private tabs",
            text: (
              <> In <b>Advanced</b>, select <b>Search engine</b>: Google, Bing, DuckDuckGo, or Yahoo. Add <b>Search result images</b>, then turn on <b>Private tab</b> for Safari's dark Private Browsing. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-6",
            alt: "Bing search in Safari private tab with images in search results",
          },
          {
            title: "Web page",
            text: (
              <> Select <b>Web page</b>, then fill in the <b>URL</b>, <b>Page title</b>, and <b>Page content</b>. You can also post a screenshot of the page instead. </>
            ),
            shot: "aplikasi/fake-email-dan-browser/laptop-7",
            alt: "Tower B power outage announcement web page in Safari",
          },
        ],
      },
      {
        id: "news-article",
        title: "How to make fake news articles",
        steps: [
          {
            title: "News articles",
            text: (
              <> Add <b>News article</b> block. Fill in <b>Media</b> (name of fictitious media), <b>Author</b>, <b>Published</b>, <b>Section</b>, <b>Title</b>, <b>Subtitle</b>, <b>Image</b> with description, <b>URL</b>, and <b>Article body</b>. Fill in <b>Read more</b> with one title per line for related news below the article. </>
            ),
            tip: "Use fictitious media names, not real media names.",
            shot: "aplikasi/fake-email-dan-browser/laptop-8",
            alt: "Fake City News news article in the Megapolitan column about apartment residents during a power outage",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake iPhone email?",
        a: "Add an Email block, select the Mail or Gmail application, then fill in the sender, recipient, subject, time and content. Email appears on the phone preview like on the iPhone.",
      },
      {
        q: "Can you add attachments to fake emails?",
        a: "Yes. Click Add attachment, then fill in the file name, size and image.",
      },
      {
        q: "Can you make a fake Google search?",
        a: "Yes. Add a Browser block, select Search results, fill in keywords, then add the results. The search engine can be changed to Bing, DuckDuckGo, or Yahoo.",
      },
      {
        q: "Can you make fake news articles for AU?",
        a: "Yes. Add a news article block, then fill in the media, title, author, image and content. Use fictitious media names.",
      },
      {
        q: "How do I save a fake email as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make fake iPhone notes and fake voice memos for AU",
    description:
      "How to make fake iPhone notes for AU: checklist, bold text, images, locked notes, plus fake iPhone voice memo with running transcript.",
    keywords: ["fake iphone notes", "fake iphone notes app", "fake notes iphone", "iphone notes app aesthetic", "fake voice memo", "fake voice memo iphone"],
    summary: "iPhone notes with checklists, text formats, images, folders, pins, and locks, plus voice memos with transcript and recording status.",
    intro:
      "Fake iPhone notes is an iPhone Notes app simulation for fictional stories like AU: shopping lists, venting, or secrets your character has locked away. In AU Studio, you can also create a fake iPhone voice memo with a running transcript while the recording is playing. This guide discusses all the features of the Notes and Voice recording blocks, from a laptop or phone.",
    blocks: ["note", "voice-memo"],
    sections: [
      {
        id: "note",
        title: "How to make fake iPhone notes",
        steps: [
          {
            title: "Add Notes block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “notes”, then select <b>Notes</b> in the Media &amp; documents section. The <b>Voice recording</b> block is in the same section. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-1",
            alt: "Menu Add block with note search: Notes block in the Media and documents section",
          },
          {
            title: "Checklist and text format",
            text: (
              <> Fill in <b>Title</b>, <b>Edited</b>, and <b>Note content</b>. Write <b>[ ]</b> and <b>[x]</b> for checklists, <b>-</b> for regular lists, <b>#</b> for section headings, <b>**bold**</b>, and <b>~~strikethrough~~</b>. In <b>Advanced</b>, turn on <b>Pinned</b> so that the note is at the top of the list. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-2",
            alt: "Fake iPhone notes Moving shopping with section headings, checklists, bold text, and strikethrough text",
          },
          {
            title: "Images and folders",
            text: (
              <> Add <b>Image</b> to notes, then fill in <b>Folders</b> to group notes, for example “Tower B”. Empty = default Notes folder. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-3",
            alt: "Neighbor Note 1208 in Tower B folder with two images",
          },
          {
            title: "Notes are locked",
            text: (
              <> Turn on <b>Locked</b>, and the phone preview only shows “This note is locked.” Suitable for secrets that readers are not allowed to read. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-4",
            alt: "Locked notes on iPhone: This note is locked",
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
              <> Add <b>Voice recording</b> block. Fill in <b>Title</b>, <b>Time</b>, <b>Duration (seconds)</b>, and <b>Location</b>. Click <b>Add line</b> for transcript: select who is speaking, then write the sentence. Transcript lines run as the recording plays. Turn on <b>Favorite</b> for the heart icon. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-5",
            alt: "Fake iPhone voice memo Kemuning Tower B 3 with Kinan and Bagas transcript",
          },
          {
            title: "Still recording",
            text: (
              <> Turn on <b>Still recording</b>, and phone preview displays the recording in progress screen: a red sound wave and a timer. </>
            ),
            shot: "aplikasi/catatan-dan-memo-suara/laptop-6",
            alt: "iPhone voice memo that is still recording with red sound waves",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make fake iPhone notes?",
        a: "Add a Notes block, then fill in the title, time modified, and contents. Notes appear in the phone preview like the iPhone Notes app.",
      },
      {
        q: "Can you make a checklist in your notes?",
        a: "Yes. Write [ ] for unchecked items and [x] for those that have. Use - for regular lists and # for section titles.",
      },
      {
        q: "Can you create locked notes?",
        a: "Yes. Turn on Locked in the Advanced Note block, and its contents are hidden behind the screen. This note is locked.",
      },
      {
        q: "Can you make fake voice memos with transcripts?",
        a: "Yes. Add a transcript line in the Voice recording block, select who is speaking, and write the sentence. The line runs as the recording plays.",
      },
      {
        q: "How do I save fake notes into images?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make fake iPhone alarms, calendar events, and reminders for AU",
    description:
      "How to make a fake iPhone alarm that sounds, fake iPhone calendar events with Accept/Reject invitations, and a list of reminders with priority for AU.",
    keywords: ["fake alarm iphone", "fake iphone alarm screen", "fake iphone alarm clock", "fake calendar events iphone", "iphone fake calendar app", "fake iphone reminder"],
    summary: "Calendar events and invitations, reminder lists with due dates and priorities, active or currently sounding alarms.",
    intro:
      "Fake iPhone alarms, calendar events, and reminders are built-in iPhone app simulations for fictional stories like AU: a date scheduled in Calendar, your character's to-do list, or an alarm that goes off at the wrong morning. This guide discusses all the features of the calendar Events, Reminders and Alarms block one by one, from a laptop or phone.",
    blocks: ["calendar-event", "reminder", "alarm"],
    sections: [
      {
        id: "calendar-event",
        title: "Fake calendar events iPhone",
        steps: [
          {
            title: "Add calendar Event block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “calendar”, then select <b>Calendar event</b>. The <b>Reminders</b> and <b>Alarm</b> blocks are in the same Phone &amp; system section. </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-1",
            alt: "Menu Add block with calendar search: Calendar events block",
          },
          {
            title: "Own event",
            text: (
              <> Fill in <b>Event title</b>, <b>Start</b>, <b>Duration (minutes)</b>, and <b>Location</b>. In <b>Advanced</b>, select <b>Calendar color</b>, <b>Calendar name</b>, <b>Repeat</b> (every day, week, month, or year), and <b>Alert</b>. Add <b>Invitees</b> from the character list, then write <b>Notes</b>. Turn on <b>All day</b> for all-day events. </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-2",
            alt: "Fake calendar event iPhone Tower B citizen meeting with location, green calendar, repeat, alert, and invitation",
          },
          {
            title: "Invitations from other characters",
            text: (
              <> In <b>Invited by</b>, select the inviting character. The phone owner sees <b>Accept</b>, <b>Maybe</b>, and <b>Decline</b> buttons. Set <b>Phone owner’s response</b> to display the answer. </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-3",
            alt: "Calendar invitation to Eat martabak together from Bagas Mahendra with Accept, Maybe, Reject buttons",
          },
        ],
      },
      {
        id: "reminder",
        title: "Fake iPhone reminder",
        steps: [
          {
            title: "Reminder list",
            text: (
              <> Add a <b>Reminders</b> block, fill in <b>List name</b>, and select <b>List color</b>. Click <b>Add item</b> for each task: check when completed, fill in <b>Due date</b>, notes, <b>Priority</b> (! until !!!), and <b>Flagged</b>. </>
            ),
            tip: "Blocks with the same list name update the same list, so tasks can be checked in the next scene.",
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-4",
            alt: "Moving reminder list with completed items, due dates, high priority and flags",
          },
        ],
      },
      {
        id: "alarm",
        title: "How to make a fake iPhone alarm",
        steps: [
          {
            title: "Alarms and repeating days",
            text: (
              <> Add <b>Alarm</b> block. Fill in <b>Alarm time</b>, <b>Label</b>, and <b>Story time</b>. Select a day in <b>Repeat every</b>, then set <b>Active</b> and <b>Allow snooze</b>. phone preview displays a list of alarms in the Clock app. </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-5",
            alt: "iPhone alarm 06.30 labeled Work which is active on weekdays",
          },
          {
            title: "The alarm is sounding",
            text: (
              <> Turn on <b>Ringing</b> for the iPhone alarm screen that sounds, with the <b>Snooze</b> button and swipe to stop. Turn off <b>Allow snooze</b> so that only the stop button appears. </>
            ),
            shot: "aplikasi/kalender-pengingat-dan-alarm/laptop-6",
            alt: "Fake iPhone alarm screen 08.30 Unplug the charger that is beeping with the Snooze button",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake iPhone alarm sound?",
        a: "Add an Alarm block, fill in the hour and label, then turn on Sounding in Advanced. phone preview displays an alarm screen with a Snooze button.",
      },
      {
        q: "Can you make calendar invitations from other characters?",
        a: "Yes. In the Calendar events block, select the character in Invite from. The phone owner sees Accept, Maybe, and Reject buttons.",
      },
      {
        q: "Can you check the reminder in the next scene?",
        a: "Yes. Add a Reminder block with the same list name in the next scene, then check the completed items.",
      },
      {
        q: "Can you make an alarm that repeats every working day?",
        a: "Yes. Choose a day to repeat every, for example Monday to Friday.",
      },
      {
        q: "How do I save a fake alarm as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make a fake shared location and live location on the map for AU",
    description:
      "Make fake shared locations for AU, including current and live locations, routes, estimated arrival times, arrival notifications and custom map designs.",
    keywords: ["fake shared location", "fake share live location", "fake share my location", "how to fake shared location", "fake google maps route", "fake location iphone"],
    summary: "Current location, live location with route, transportation, distance, and estimated arrival time, arrival notification, and 6 map designs.",
    intro:
      "Fake share location is a simulation of sharing location on a map for fictional stories like AU: your character sends the location of a cafe, shares a live location when picking up, or arriving in front of an apartment. In AU Studio, everything is organized with Location blocks and appears in the map app in phone preview. This guide discusses all the features one by one, from a laptop or phone.",
    blocks: ["location"],
    sections: [
      {
        id: "location",
        title: "How to make a fake shared location",
        steps: [
          {
            title: "Add Location block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “location”, then select <b>Location</b> in the Phone &amp; system section. </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-1",
            alt: "Menu Add block with location search: Location block",
          },
          {
            title: "Current location",
            text: (
              <> Select <b>Who</b> whose location is displayed, then fill in <b>Time</b>, <b>Place name</b>, <b>Address</b>, and <b>Place type</b> (for example Cafe). The phone preview displays pins on the map with their place cards. </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-2",
            alt: "Fake share location Renata Wijaya at Second Floor Coffee with pin on map",
          },
        ],
      },
      {
        id: "live",
        title: "Fake share live location and route",
        steps: [
          {
            title: "Live location with route",
            text: (
              <> Turn on <b>Live location</b>, then fill in <b>Route: destination</b>, <b>Estimated arrival (minutes)</b>, <b>Travel mode</b> (car, walking, public transportation, bicycle, or motorbike taxi and online taxi), and <b>Distance (km)</b>. phone preview displays directions and estimated arrival time. </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-3",
            alt: "Fake share live location Bagas walk to Kemuning Tower B, 8 minutes, 0.6 km",
          },
          {
            title: "Notification has arrived",
            text: (
              <> Turn on <b>Arrived (notification)</b>, and the notification “Bagas has arrived at Kemuning Tower B” appears on the map. </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-4",
            alt: "Tracking Notification: Bagas arrives at Kemuning Tower B",
          },
          {
            title: "Map design",
            text: (
              <> In <b>Advanced</b>, select <b>Map style</b>: City, Riverfront, Roundabout, Residential, City center, or Waterfront. This design applies to all maps in the workspace. Select <b>Upload your own</b> to use your own map image in this block only. </>
            ),
            shot: "aplikasi/fake-lokasi/laptop-5",
            alt: "Riverbank map design with online motorbike taxi route from Kinan to Tebet Station",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake shared location?",
        a: "Add a Location block, select the character, then fill in the place name and address. The location appears as a pin on the phone preview map.",
      },
      {
        q: "Can you make a fake share live location?",
        a: "Yes. Turn on Live location, then fill in the destination, estimated arrival time, transportation, and distance.",
      },
      {
        q: "Can you display a notification that the character has arrived?",
        a: "Yes. Turn on Arrival (notification), and a notification that the character arrived at that place appears on top of the map.",
      },
      {
        q: "Can you use your own map image?",
        a: "Yes. In Map design, select Upload your own. The image is only used in that block, while the design preset applies to all maps in the workspace.",
      },
      {
        q: "How do I save a fake location as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make a fake ride-hailing chat, Gojek / Grab rides, and GoFood for AU",
    description:
      "How to make a fake Ojol chat and fake Grab booking for AU: chat driver, motorbike or car trip status, rating, cancellation, and GoFood for other people.",
    keywords: ["fake chat ojol", "fake grab", "fake grab booking", "fake grab driver", "fake grab order", "ss Gojek order"],
    summary: "Chat with drivers, motorbike or car trips with status, fares, tips, ratings and cancellations, GoFood for other people, Gojek or Grab views.",
    intro:
      "Fake chat ojol is a chat simulation with an online motorbike taxi driver and his trip status for a fictional story like AU: the driver waiting at the gate, the awkward journey home, or the food being delivered to the Unit Sebelah. In AU Studio, the display can be Gojek or Grab. This guide discusses all driver chat, travel, and GoFood / GrabFood features one by one.",
    blocks: ["ride", "ride-trip", "food-order"],
    sections: [
      {
        id: "ride",
        title: "How to make a fake ojol chat",
        steps: [
          {
            title: "Three blocks of ojol",
            text: (
              <> Open the scene seen on your character's phone, click <b>Add block</b>, then type “gojek”. There are three blocks: <b>Gojek / Grab driver chat</b>, <b>Gojek / Grab ride</b>, and <b>GoFood / GrabFood</b>. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-1",
            alt: "Menu Add block with Gojek search: Chat driver, Travel, and GoFood / GrabFood",
          },
          {
            title: "Chat with drivers",
            text: (
              <> Add <b>Gojek / Grab driver chat</b> block. Select the drivers in <b>Participants</b> from the character list, then write the messages one by one, including photos, as in <Link href="fake-chat-whatsapp">fake chat WhatsApp</Link>. The driver's quick reply appears below the chat. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-2",
            alt: "Fake ojol chat with driver Joko Susilo: photo of the gate and message Ma'am, I'm already in front",
          },
        ],
      },
      {
        id: "ride-trip",
        title: "Fake Grab booking and Gojek trips",
        steps: [
          {
            title: "Driver to the location",
            text: (
              <> Add <b>Gojek / Grab ride</b> block. Select <b>Passenger</b>, fill in <b>Pickup</b> and <b>Destination</b>, then driver data: <b>Driver photo</b>, <b>Driver name</b>, <b>License plate (fictional)</b>, <b>Vehicle</b>, and <b>Type</b> (motorbike or car). In <b>Status</b>, select Looking for a driver, Driver to location, Driver at pick-up point, On the way, Completed, or Canceled. </>
            ),
            tip: "Use a fictitious number plate, not a real vehicle plate.",
            shot: "aplikasi/fake-gojek-grab/laptop-3",
            alt: "GoRide trip: driver Pak Joko will arrive in 4 minutes, plate B 4127 KMN",
          },
          {
            title: "In transit, fares and payments",
            text: (
              <> Fill in <b>Estimate (minutes)</b>, <b>Tariff</b> (0 = not displayed), and <b>Payment</b>: digital wallet or cash. Select the <b>Car</b> type for a GoCar or GrabCar trip. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-4",
            alt: "Toyota Avanza Silver car on the way, arrives in 12 minutes, fare IDR 42,000",
          },
          {
            title: "Finishes, ratings and tips",
            text: (
              <> Select the status <b>Finished</b>, then fill in the <b>Rating</b> (0–5), <b>Review</b>, and <b>Tip</b> for the driver. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-5",
            alt: "Trip finished with a five star rating, review and IDR 5,000 tip for Mr Joko",
          },
          {
            title: "Canceled and Grab display",
            text: (
              <> Select the status <b>Cancelled</b>, then <b>Cancelled by</b> the passenger or driver. In <b>Appearance</b>, select <b>Gojek</b> or <b>Grab</b>: this option applies to all ojol blocks in the workspace. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-7",
            alt: "Grab View: GrabBike with order canceled by driver",
          },
        ],
      },
      {
        id: "food-order",
        title: "Fake GoFood / GrabFood",
        steps: [
          {
            title: "Order food for others",
            text: (
              <> Add <b>GoFood / GrabFood</b> block. Select <b>Ordered by</b> and <b>Recipient</b>: if different, the food is sent to someone else. Fill in <b>Restaurant</b>, <b>Status</b>, driver data, <b>Postage</b>, <b>Discount / promo</b>, and <b>Notes for driver or restaurant</b>. Click <b>Add dish</b> for each menu: quantity, name, and unit price. </>
            ),
            shot: "aplikasi/fake-gojek-grab/laptop-6",
            alt: "Fake GoFood Martabak Bang Udin from Kinan for Bagas Mahendra, delivered in 10 minutes",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How do you make a fake ojol chat?",
        a: "Add a Gojek / Grab driver Chat block, select the driver from the character list, then write the messages one by one.",
      },
      {
        q: "Can I change the display from Gojek to Grab?",
        a: "Yes. Select Grab on the Display on any ojol block. This option applies to all ojol blocks in the workspace.",
      },
      {
        q: "Can you make up a canceled trip?",
        a: "Yes. Select Canceled status, then choose whether it was canceled by the passenger or driver.",
      },
      {
        q: "Can you send GoFood to other characters?",
        a: "Yes. In the GoFood / GrabFood block, select a different recipient than the orderer, and the food appears delivered to that person.",
      },
      {
        q: "How do you save a fake Ojol chat as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to create fake Shopee chat, products and package tracking for AU",
    description:
      "How to make a fake Shopee chat for AU: seller chat, product page with reviews, discovered basket, secret gift, and track the package until it arrives.",
    keywords: ["fake chat shopee", "fake shopee", "fake shopee chat", "fake shopee seller", "fake shopee delivery", "fake shopee review"],
    summary: "Seller chat, product page with variations and reviews, other character baskets, order details, secret gifts and package tracking.",
    intro:
      "Fake chat Shopee is a shopping simulation in the marketplace for fictional stories like AU: asking the seller for stock, secret gifts for your crush, or a shopping basket that gets discovered. In AU Studio, everything is organized with blocks Chat seller, Products, and Orders & package tracking. This guide discusses all the features one by one, from a laptop or phone.",
    blocks: ["shop", "product", "shop-order"],
    sections: [
      {
        id: "shop",
        title: "How to make a fake chat on Shopee",
        steps: [
          {
            title: "Three online shopping blocks",
            text: (
              <> Open the scene seen on your character's phone, click <b>Add block</b>, then type “shopee”. There are three blocks: <b>Seller chat</b>, <b>Product</b>, and <b>Order &amp; tracking</b>. </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-1",
            alt: "Menu Add block with shopee search: Chat sellers, Products, and Orders and track packages",
          },
          {
            title: "Chat with seller",
            text: (
              <> Add <b>Seller chat</b> block. Select sellers in <b>Participants</b> from the list of characters, then write the messages one by one, including product photos, as in <Link href="fake-chat-whatsapp">fake chat WhatsApp</Link>. </>
            ),
            tip: "Create a seller as a character with a shop name, for example “Leaf Kecil”, so that his photo appears on products and orders.",
            shot: "aplikasi/fake-belanja-online/laptop-2",
            alt: "Fake chat Shopee Kinan with the seller Daun Kecil about the white potted monstera",
          },
        ],
      },
      {
        id: "product",
        title: "Product and cart pages",
        steps: [
          {
            title: "Products, prices and reviews",
            text: (
              <> Add <b>Product</b> block. Attach <b>Product photo</b>, fill in <b>Product name</b>, <b>Price</b>, and <b>Cross out price</b> for a discount. Fill in <b>Store</b>, <b>Store label</b> (Star, Star+, or Mall), <b>Ships from</b>, <b>Variant</b> (separate with commas), <b>Rating</b>, <b>Sold</b>, and <b>Description</b>. Turn on <b>Free shipping</b> and <b>Cash on delivery available</b>, then click <b>Add review</b> for reviews from other characters. </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-3",
            alt: "Monstera Deliciosa Ceramic Pot product page Rp. 149,000 from Daun Kecil shop with Star+ label",
          },
          {
            title: "Caught basket",
            text: (
              <> In <b>In cart</b>, select the character who has the product in their cart. Suitable for the scene where the character's phone is borrowed and the basket is discovered. </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-4",
            alt: "3-tier wooden plant rack product in Bagas Mahendra's basket",
          },
        ],
      },
      {
        id: "shop-order",
        title: "Fake orders and track packages",
        steps: [
          {
            title: "Order details and secret gifts",
            text: (
              <> Add <b>Order &amp; tracking</b> block. Select <b>Status</b> (Unpaid, Packed, Shipped, Arrived, Completed, or Canceled), then fill in the product, <b>Buyer</b>, <b>Recipient</b>, and <b>Address</b>. Turn on <b>Disguise recipient</b> for a secret gift. Fill in the price, shipping costs, voucher, and <b>Payment method</b>. </>
            ),
            shot: "aplikasi/fake-belanja-online/laptop-5",
            alt: "Monstera order details are sent with the recipient's name disguised as a secret gift",
          },
          {
            title: "Track packages and proof of delivery",
            text: (
              <> On the <b>Phone screen</b>, select <b>Track package</b>. Fill in <b>Carrier</b>, <b>Tracking number (fictional)</b>, <b>Estimated arrival</b>, <b>Courier name</b>, <b>Received by</b> (eg security post), and <b>Proof of delivery photo</b>. Click <b>Add update</b> for the sending steps themselves. </>
            ),
            tip: "Use a fictitious receipt number, not a real receipt.",
            shot: "aplikasi/fake-belanja-online/laptop-6",
            alt: "Track parcel: order arrived, received by security post, with proof of delivery and history",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake Shopee chat?",
        a: "Add a seller Chat block, select the seller from the character list, then write the message one by one, including product photos.",
      },
      {
        q: "Can you make fake product reviews?",
        a: "Yes. In the Product block, click Add review, select the author character, then fill in the stars, variety, review content, and photo.",
      },
      {
        q: "Can you make a secret gift order?",
        a: "Yes. In the Orders & package tracking block, turn on Mask recipient, and the recipient's name appears disguised.",
      },
      {
        q: "Can you track the package until it arrives?",
        a: "Yes. Select Track package on screen on phone, then fill in delivery service, fictitious receipt number, courier, recipient, photo evidence and history.",
      },
      {
        q: "How do I save fake Shopee chat as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to simulate proof of payment for AU stories",
    description:
      "How to simulate proof of payment for AU: myBCA transfer, GoPay payment, OVO transfer, status successful, processed, or failed, with watermark.",
    keywords: ["simulation of proof of payment au", "transfer simulation for au", "fictional transaction proof", "gopay au simulation", "bca au simulation"],
    summary: "Simulation of myBCA, GoPay and OVO transfers or payments with fictitious data, status, admin fees, news and SIMULATION watermarks.",
    intro:
      "Payment proof simulation is a fictional transaction screen for an AU story scene: a character changing martabak money, paying for coffee, or a failed transfer at a critical moment. In AU Studio, the screen imitates the appearance of myBCA, GoPay, or OVO, and is always marked with a SIMULATION watermark and the stamp \"Not proof of genuine transaction\". This guide covers all the features of the Proof of payment block.",
    blocks: ["payment-receipt"],
    sections: [
      {
        id: "payment-receipt",
        title: "Simulation of transfers and payments",
        steps: [
          {
            title: "Add Proof of payment block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “proof”, then select <b>Payment receipt</b> in the Phone &amp; system section. </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-1",
            alt: "Menu Add block with proof search: Proof of payment block",
          },
          {
            title: "Transfer myBCA to another person",
            text: (
              <> Select <b>Apps</b> = myBCA and <b>Type</b> = <b>Transfer to a person</b>. Select <b>Sender</b> and <b>Recipient (character)</b>, then fill in <b>No. sender's account</b> and <b>No. fictitious destination account</b>, <b>Destination bank</b>, <b>Nominal</b>, <b>Admin fees</b>, <b>Status</b>, <b>Time</b>, and <b>Memo</b>. <b>Reference number</b>is created automatically if left blank. </>
            ),
            tip: "The proof screen is always marked with a SIMULATION watermark and stamped \"Not proof of a genuine transaction\", so that the screenshot cannot be misused.",
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-2",
            alt: "Simulated myBCA transfer Rp. 65,000 from Kinanti Prameswari to Bagas Mahendra with SIMULATION watermark",
          },
          {
            title: "Pay at the store with GoPay",
            text: (
              <> Select <b>Apps</b> = GoPay and <b>Type</b> = <b>Pay a store or merchant</b>, then fill in <b>Merchant name</b>, <b>Nominal</b>, and <b>Admin fee</b>. Leave Recipient (characters) blank to type your own store name. </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-3",
            alt: "Simulated GoPay payment to Martabak Bang Udin merchant Rp. 81,000",
          },
          {
            title: "OVO transfer still being processed",
            text: (
              <> Select <b>Apps</b> = OVO, fill in <b>No. Fictitious phone / account</b>, then select <b>Status</b> = <b>Processing</b> for transfers that have not been completed. </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-4",
            alt: "Simulation of IDR 25,000 OVO transfer to Renata Wijaya with Transfer Processed status",
          },
          {
            title: "Transaction failed",
            text: (
              <> Select <b>Status</b> = <b>Failed</b> for unsuccessful transfer scenes. Type your own recipient name for recipients who are not characters, for example building managers. </>
            ),
            shot: "aplikasi/simulasi-bukti-pembayaran/laptop-5",
            alt: "Simulation of myBCA transfer to Mandiri with Transaction Failed status",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Is this proof of payment a real transaction?",
        a: "No. Proof of payment is a simulation for the story and does not move money or be connected to a bank or digital wallet.",
      },
      {
        q: "Why is there a SIMULATION watermark on the proof screen?",
        a: "So that the screenshot cannot be misused as proof of the original transaction. Watermarks and stamps are not proof of the original transaction, always appear and cannot be turned off.",
      },
      {
        q: "What apps are available?",
        a: "myBCA, GoPay, and OVO, respectively for transfers to people or payments to shops, with statuses Successful, Processed, or Failed.",
      },
      {
        q: "Can I make proof of payment for AU from phone?",
        a: "Yes. Open AU Studio Lite at go.hubbit.city, then use the Proof of payment block appropriate to the scene.",
      },
      {
        q: "How to download a simulated proof of payment?",
        a: "Click Download PNG in phone preview and select the image size. To download all screens in one chapter, use Preview → Single chapter and save the ZIP file.",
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
    heading: "How to make a fake Tinder chat, profile and Bumble match for AU",
    description:
      "How to make fake Tinder chat and fake Bumble chat for AU: dating profile, likes and SuperSwipe, It's a match screen, Opening Move, and expired matches.",
    keywords: ["fake tinder chat", "fake tinder chat maker", "fake tinder profile", "fake tinder match", "fake bumble chat", "fake bumble profile"],
    summary: "Dating profiles per character, likes and SuperSwipe with compliments, match screen, Opening Move, chat, expired matches, Bumble or Tinder views.",
    intro:
      "Fake Tinder chat is a dating application simulation for fictional stories like AU: two characters who end up swiping at each other, a compliment that makes you embarrassed, or a match that expires because no one said hello. In AU Studio, the display can be Bumble or Tinder. This guide discusses dating profiles, Match blocks, and Bumble/Tinder Chat blocks one by one.",
    blocks: ["dating-match", "dating"],
    sections: [
      {
        id: "profile",
        title: "Fake Tinder profile",
        steps: [
          {
            title: "Personality dating profiles",
            text: (
              <> Open the <b>Characters</b> menu, select the character, then the <b>Social media</b> tab. Click <b>Add account</b> and select <b>Bumble / Tinder</b>. Fill in <b>Display name</b>, <b>Bio</b>, <b>Age</b>, <b>Distance (km)</b>, <b>Looking for</b>, <b>Job</b>, <b>School / university</b>, <b>Lives in</b>, <b>Interests</b>, <b>Basics</b>, and <b>Additional photos</b>. Click <b>Add prompt</b> for questions and answers like “Ideal first date.” </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-6",
            alt: "Bumble / Tinder profile Bagas, 28: architect, ITB, South Jakarta, interested in plants, coffee, mountain climbing",
          },
        ],
      },
      {
        id: "dating-match",
        title: "Fake Tinder match and likes",
        steps: [
          {
            title: "Two blocks dating app",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, then type “tinder”. There are two blocks: <b>Bumble / Tinder chat</b> and <b>Bumble / Tinder match</b>. </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-1",
            alt: "Menu Add block with tinder search: Chat Bumble / Tinder and Match Bumble / Tinder",
          },
          {
            title: "One-sided likes, SuperSwipes and compliments",
            text: (
              <> Add <b>Bumble / Tinder match</b> block. In <b>Event</b>, select <b>One-sided like</b>, then <b>Liked by</b> and <b>Liked person</b>. Turn on SuperSwipe (Super Like on Tinder) and write a <b>Compliment</b> sent along with the like. On the phone that likes the profile appears, on the phone that likes the Likes tab appears with a blurry photo. </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-2",
            alt: "Profile of Bagas, 28 with SuperSwipe and your praise at 1207, right?",
          },
          {
            title: "It's a match and Opening Move",
            text: (
              <> Select <b>Mutual like (match)</b>, and the phone displays the “It's a match” screen. Contents <b>Opening Move</b>: opening question from Bumble that appears at the top of the chat. </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-3",
            alt: "Screen It's a match Bumble Kinan and Bagas with Opening Move team sweet martabak or eggs",
          },
        ],
      },
      {
        id: "dating",
        title: "How to make a fake Tinder chat",
        steps: [
          {
            title: "Chat with matches",
            text: (
              <> Add a <b>Bumble / Tinder chat</b> block, select the match in <b>Participants</b>, then write the messages one by one, as in <Link href="fake-chat-whatsapp">fake WhatsApp chat</Link>. Opening Move appears above the chat. </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-4",
            alt: "Fake Bumble chat Kinan and Bagas with Opening Move above the conversation",
          },
          {
            title: "Match expiration and Tinder views",
            text: (
              <> Select <b>Match expired</b> if no one greets you until the time is up, or <b>Unmatched</b> so that the match and chat disappear from the list. In <b>Appearance</b>, select <b>Bumble</b> or <b>Tinder</b>: this selection applies to all dating app blocks in the workspace. </>
            ),
            shot: "aplikasi/fake-chat-tinder-bumble/laptop-5",
            alt: "Tinder view with expired Renata Wijaya matches",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake Tinder chat?",
        a: "Add a Bumble / Tinder Chat block, select the match, then write the messages one by one. Select Tinder in Appearance for the Tinder view.",
      },
      {
        q: "Can you make a fake Tinder profile?",
        a: "Yes. Add a Bumble / Tinder account in the character's Social Media tab, then fill in the bio, age, job, interests, photo, and prompt.",
      },
      {
        q: "Can I display the It's a match screen?",
        a: "Yes. In the Bumble / Tinder Match block, select Match, and the phone displays the It's a match screen.",
      },
      {
        q: "What is Opening Move?",
        a: "Opening question from Bumble that appears at the top of the chat. Fill in the Match block, and match can answer it directly.",
      },
      {
        q: "How to save a fake Tinder chat as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make fake Spotify now playing and playlists for AU",
    description:
      "How to make fake Spotify now playing for AU: songs playing with running lyrics, play position, liked songs, plus fake Spotify playlist collaboration.",
    keywords: ["fake spotify", "fake spotify now playing", "fake spotify playlist", "fake spotify playlist maker", "fake spotify song template", "fake playlist maker"],
    summary: "Currently playing songs with cover, album, position, lyrics and liked status, plus playlists with collaborators and songs playing.",
    intro:
      "Fake Spotify now playing is a simulation of the song being played for a fictional story like an AU: a song that accompanies your character on a rainy day, lyrics that fit the scene, or a shared playlist that is secretly filled with a crush. In AU Studio, you organize them with Song and Playlist blocks. This guide discusses all its features. Use fictitious song titles and artist names.",
    blocks: ["song", "playlist"],
    sections: [
      {
        id: "song",
        title: "How to make fake Spotify now playing",
        steps: [
          {
            title: "Add Song block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “song”, then select <b>Song</b>. The <b>Playlist</b> block is in the same Media &amp; documents section. </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-1",
            alt: "Menu Add blocks with song search: Songs and Playlist blocks",
          },
          {
            title: "Currently playing song and lyrics",
            text: (
              <> Install <b>Cover</b>, fill in <b>Title</b>, <b>Artist</b>, <b>Album</b> (appears in “Playing from album”), <b>Duration</b>, and <b>Play position</b>. Select <b>Listening character</b>: if the phone is the owner, the song also appears on the lock screen and Dynamic Island. Write <b>Lyrics</b> one line at a time, and the lyrics run as the song plays. </>
            ),
            tip: "Use fictional song titles and artist names, and write your own lyrics.",
            shot: "aplikasi/lagu-dan-playlist/laptop-2",
            alt: "Fake Spotify now playing the song Unit Sebelah by Senja Floor 12 with walking lyrics",
          },
          {
            title: "Paused and not yet liked",
            text: (
              <> Turn off <b>Now playing</b> for paused songs, and turn off <b>Saved to Liked Songs</b> so the green check icon changes to a plus sign. </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-3",
            alt: "Paused song Rain in Tebet and not yet saved to Liked Songs",
          },
        ],
      },
      {
        id: "playlist",
        title: "How to make a fake Spotify playlist",
        steps: [
          {
            title: "Shared playlists",
            text: (
              <> Add <b>Playlist</b> block. Install <b>Cover</b>, fill in <b>Playlist title</b>, <b>Description</b>, <b>Creator</b>, and <b>Saves (count)</b>. Add <b>Collaborators</b>: their thumbnails appear next to the creator. Click <b>Add song</b> for each song: title, artist, duration, cover, and <b>E</b> label for explicit songs. Mark <b>Now playing</b>, and the song appears green. </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-4",
            alt: "Fake Spotify playlist for overtime 1207 & 1208 with collaborators and currently playing song",
          },
          {
            title: "Playlists belonging to other characters",
            text: (
              <> Select another character in <b>Creator</b> for playlists your character found on other people's profiles, for example Bagas' morning playlist. </>
            ),
            shot: "aplikasi/lagu-dan-playlist/laptop-5",
            alt: "Bagas Mahendra's morning plant watering playlist",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make fake Spotify now playing?",
        a: "Add a Song block, fill in the title, artist, cover and play position, then turn on Now playing.",
      },
      {
        q: "Can display running lyrics?",
        a: "Yes. Write the lyrics one line per line in the Song block, and the lyrics run as the song plays. Use your own lyrics.",
      },
      {
        q: "Can songs appear on the lock screen?",
        a: "Yes. Select the phone owner in Who's playing, and the song appears on the lock screen and Dynamic Island.",
      },
      {
        q: "Can you make a playlist together?",
        a: "Yes. Add collaborators in the Playlist block, and their thumbnails appear next to the playlist creator.",
      },
      {
        q: "How to save fake Spotify as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make a fake ChatGPT chat for AU: AI conversation simulation",
    description:
      "How to make a fake ChatGPT conversation for AU: character messages with photos, AI answers with bold text and lists, thinking, and stopped answers.",
    keywords: ["fake chat gpt conversation", "fake chatgpt chat maker", "fake chatgpt conversation generator", "fake chatgpt response", "fake chat gpt", "fake chat chatgpt"],
    summary: "Character chats with ChatGPT: photos, formatted answers, continued chat, thinking, stopped, or failed.",
    intro:
      "Fake ChatGPT conversation is a simulation of character chat with ChatGPT for fictional stories such as AU: asking for advice on repaying a crush's kindness, venting in the middle of the night, or questions that haven't been answered. You write all AI messages and answers yourself. This guide discusses all ChatGPT block features one by one, from a laptop or phone.",
    blocks: ["ai-chat"],
    sections: [
      {
        id: "ai-chat",
        title: "How to make a fake ChatGPT conversation",
        steps: [
          {
            title: "Add ChatGPT block",
            text: (
              <> Open the scene viewed on your character's phone, click <b>Add block</b>, type “chatgpt”, then select <b>ChatGPT</b> in the Chat application section. </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-1",
            alt: "Menu Add block with chatgpt search: ChatGPT block",
          },
          {
            title: "Character messages and AI answers",
            text: (
              <> Fill in <b>Chat title</b>, <b>Time</b>, and <b>Character asking</b>. Click <b>Character message</b> for questions, and post photos sent to AI if necessary. Click <b>AI answer</b> for the answer: write <b>**bold**</b>, list <b>- </b> and <b>1. </b>, the title <b>## </b>, and the code between the three backticks. </>
            ),
            tip: "You write all the AI ​​answers yourself, according to your storyline.",
            shot: "aplikasi/fake-chat-chatgpt/laptop-2",
            alt: "Fake ChatGPT conversation: Kinan sends a photo of martabak and AI replies with a list of reply ideas",
          },
          {
            title: "Continued chat and thinking",
            text: (
              <> Blocks with the same <b>Chat title</b> continue the same chat in the next scene. Select <b>Response state</b> = <b>Thinking</b> for an answer that hasn't appeared yet, perfect for a cliffhanger at the end of a chapter. </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-3",
            alt: "Advanced ChatGPT chat with thinking AI answers",
          },
          {
            title: "Answer stopped or failed",
            text: (
              <> Select <b>Stopped midway</b> for a truncated answer, or <b>Failed (error)</b> for an error answer. </>
            ),
            shot: "aplikasi/fake-chat-chatgpt/laptop-4",
            alt: "ChatGPT answers about wall shelves that stop in the middle",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake ChatGPT conversation?",
        a: "Add a ChatGPT block, select the character asking the question, then add the character's message and AI answer one by one.",
      },
      {
        q: "Are the answers generated by real AI?",
        a: "No. You write all the answers yourself, so the content can be adjusted to suit the storyline.",
      },
      {
        q: "Can write bold text and lists in AI answers?",
        a: "Yes. AI answers support **bold**, list - and 1., title ##, and code between three backticks.",
      },
      {
        q: "Can you continue the conversation in the next scene?",
        a: "Yes. Add a ChatGPT block with the same chat title, and the message continues the previous chat.",
      },
      {
        q: "How do I save a fake ChatGPT chat as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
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
    heading: "How to make a fake Zoom meeting for AU: meeting, participants and chat",
    description:
      "Make a fake Zoom meeting for AU, with participant microphones and cameras, raised hands, reactions, screen sharing, recording, chat and waiting rooms.",
    keywords: ["fake zoom meeting screen", "fake zoom call", "fake zoom meeting template", "fake zoom meeting screen phone", "fake zoom call screen", "fake zoom meeting camera off"],
    summary: "Zoom meetings with host, participants, mic, camera, raise hand, reaction, gallery or speaker view, screen sharing, recording, chat, talk text, waiting room.",
    intro:
      "Fake Zoom meeting is a simulation of an online meeting or class on a phone for fictional stories like AU: awkward community meetings, morning classes with the camera off, or private chats sent when other people share the screen. This guide discusses all the Zoom Meeting block features one by one, from a laptop or phone.",
    blocks: ["meeting"],
    sections: [
      {
        id: "meeting",
        title: "How to make a fake Zoom meeting screen",
        steps: [
          {
            title: "Add Zoom Meeting block",
            text: (
              <> Open the scene viewed from your character's phone, click <b>Add block</b>, type “zoom”, then select <b>Zoom meeting</b>. </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-1",
            alt: "Menu Add block with zoom search: Zoom Meeting block",
          },
          {
            title: "Host, participants, mic and camera",
            text: (
              <> Fill in <b>Meeting title</b>, <b>Host</b>, <b>Running time</b>, <b>Time</b>, and <b>Fictional meeting link</b>. Click <b>Add participant</b>, then set <b>Mic</b>, <b>Camera</b>, <b>Raise hand</b>, and <b>Reactions</b> for each participant. Fill in <b>Other participants (count)</b> for participants without characters. The <b>Gallery</b> view displays all participants in a grid. </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-2",
            alt: "Fake Zoom meeting Tower B Residents' Meeting in gallery view with reactions and hands up",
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
              <> Select <b>Appearance</b> = <b>Active speaker</b> and the character in <b>Active speaker</b>. In <b>Screen sharing</b>, attach a screen image and select <b>Shared by</b>. Turn on <b>Meeting is being recorded</b> for the red “Recording” at the top. </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-3",
            alt: "Zoom meeting with Joko Susilo screen sharing and Recording sign",
          },
          {
            title: "Chat meeting and text talk",
            text: (
              <> Click <b>Add message</b> in <b>Meeting chat</b>, select the sender, then <b>Everyone</b> or to one participant for a private message. Click <b>Add line</b> in <b>Captions</b> for the sentence to appear as text below the video. </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-4",
            alt: "Chat Zoom meeting to everyone and private message Bagas to Kinan, with text talking to Joko",
          },
          {
            title: "Waiting room",
            text: (
              <> Turn on <b>Phone owner is still in the waiting room</b>, and the phone preview displays the screen “Please wait, the meeting host will immediately let you in”. </>
            ),
            shot: "aplikasi/fake-zoom-meeting/laptop-5",
            alt: "Zoom waiting room: please wait, the meeting host will let you in shortly",
          },
        ],
      },
    ],
    faq: [
      {
        q: "How to make a fake Zoom meeting?",
        a: "Add a Zoom Meeting block, fill in the title and host, then add participants with their mic, camera, and reactions.",
      },
      {
        q: "Can I show participants with the camera off?",
        a: "Yes. Turn off Camera in that participant's row, and the box displays a profile photo.",
      },
      {
        q: "Can I show the person sharing the screen?",
        a: "Yes. Put the image in Screen sharing and choose who shares it. Use Active Speaker display so that the screen appears large.",
      },
      {
        q: "Can you make a private message in the meeting chat?",
        a: "Yes. In Meeting chat, select recipients of one participant, not All.",
      },
      {
        q: "How to save a fake Zoom meeting as an image?",
        a: "Click Download PNG above the phone preview and choose a size, for example 9:16 for Story and TikTok or original size for thread X. For one chapter at a time, use Preview → One chapter, then download as a ZIP file.",
      },
    ],
  },
];
