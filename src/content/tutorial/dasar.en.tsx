import { Kbd } from "@/components/kbd";
import type { Lesson } from "./types";

/*
 * The basic series, in the order of the YouTube playlists "Bikin Fake Chat di Laptop" and "… di HP"
 * (scripts: youtube/production/epNN/{laptop,hp}/naskah.md). Names in bold are the exact labels in the app.
 * The example story is the demo "Unit Sebelah": Kinan, Bagas, Rere and Pak Joko.
 */
export const lessons: Lesson[] = [
  {
    slug: "kenalan-tampilan-au-studio",
    heading: "How to start making AU chats: a first look at AU Studio",
    description: "New to AU Studio? Open it on your laptop or phone, sign in with Google, and find your way around the menu, the editor and the phone preview.",
    keywords: ["how to create an au chat", "applications for creating au chat", "au studio", "fake chat for au"],
    intro: "In AU Studio, you tell a story through a character’s phone: their WhatsApp chats, Instagram DMs, tweets and so on. It all runs in your browser. In this first lesson, you’ll open the studio, sign in with Google and see where everything is before you start writing.",
    title: "Getting started with AU Studio",
    laptop: {
      youtube: "9zSQS0kmjvk",
      steps: [
        {
          title: "Open the studio",
          shot: "dasar/kenalan/laptop-1",
          alt: "The New AU workspace box with fields for title, genre, description and template",
          text: (
              <>
                Open <b>hubbit.city</b> in your laptop browser and click <b>Start writing</b>. The <b>New workspace</b> box opens right away. If you’d rather look around first, click <b>Cancel</b>.
              </>
            ),
          tip: "The Workspace page has a demo story called “Unit Sebelah”. You can read all of it, but you can’t change it.",
        },
        {
          title: "Sign in with Google",
          shot: "dasar/kenalan/laptop-2",
          alt: "The AU Studio sign-in page with a Continue with Google button",
          text: (
              <>
                You can try AU Studio without an account. To save your story and continue it on your phone, click <b>Sign in</b> at the top right, then <b>Continue with Google</b>, and pick your account. If it’s your first time, this also creates your AU Studio account.
              </>
            ),
        },
        {
          title: "The menu on the left",
          shot: "dasar/kenalan/laptop-3",
          alt: "The left menu with Workspace, Story, Characters, Assets and Details, next to the list of chapters and scenes",
          text: (
              <>
                <b>Workspace</b> lists all your stories. <b>Story</b> is where you write. <b>Characters</b> is for the people in your story, and <b>Assets</b> is for your images. In <b>Details</b>, you can change the title, genre and phone settings.
              </>
            ),
        },
        {
          title: "The editor and the phone preview",
          shot: "dasar/kenalan/laptop-4",
          alt: "AU Studio with the scene list on the left, a LINE chat block in the middle and the same chat on the phone preview on the right",
          text: (
              <>
                Open the <b>Story</b> menu. Your chapters, scenes and editor are in the middle, and the phone preview is on the right. Whatever you type shows up on the phone. Use the play button above it to run the story, or <b>Download PNG</b> to save the image.
              </>
            ),
        },
        {
          title: "Collapse the menu",
          shot: "dasar/kenalan/laptop-5",
          alt: "The studio with the left menu collapsed to icons, leaving more room to write",
          text: (
              <>
                Need more room? Click <b>Collapse menu</b> at the bottom left. The menu shrinks to a row of icons.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "LGUcuwPbQlo",
      steps: [
        {
          title: "Open it on your phone",
          shot: "dasar/kenalan/hp-1",
          alt: "The AU Studio home page on a phone, with a Sign in with Google button and the Unit Sebelah sample story",
          text: (
              <>
                Open <b>hubbit.city</b> in your phone browser and tap <b>Start writing</b>. This takes you to the phone version of AU Studio. The sample story “Unit Sebelah” is already there for you to read.
              </>
            ),
        },
        {
          title: "Add it to your home screen",
          text: (
              <>
                You can add AU Studio to your home screen and open it like any other app. There’s nothing to download from an app store. <br /> <b>iPhone:</b> open it in Safari, tap <b>Share</b>, choose <b>Add to Home Screen</b>, then <b>Add</b>. <br /> <b>Android:</b> open it in Chrome, tap the three-dot menu, choose <b>Install app</b>, then <b>Install</b>.
              </>
            ),
          tip: "AU Studio also shows an Install button after you download your first image.",
        },
        {
          title: "Sign in with Google",
          shot: "dasar/kenalan/hp-3",
          alt: "The AU Studio home page on a phone after signing in, with a greeting, a Continue card and the New workspace button",
          text: (
              <>
                Open AU Studio from the icon, tap <b>Sign in with Google</b> and pick your account. You’ll see your name at the top, with the <b>New workspace</b> button below it.
              </>
            ),
        },
        {
          title: "Find your way around",
          shot: "dasar/kenalan/hp-4",
          alt: "A workspace on a phone, with chapters and scenes listed and the Story, Characters and More tabs at the bottom",
          text: (
              <>
                Inside a workspace, there are three tabs at the bottom: <b>Story</b>, <b>Characters</b> and <b>More</b>. When you open a scene, you’ll see two modes at the top right. <b>Write</b> is for adding and editing blocks, and <b>View</b> shows how they look.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-workspace",
    heading: "How to create your first AU workspace",
    description: "Create a workspace for your AU in AU Studio, blank or from a template, and give it a title and genre. Steps for both laptop and phone.",
    keywords: ["how to create au chat", "how to make au", "workspace au", "au studio"],
    intro: "Every AU you write gets its own workspace. That’s where its characters, chapters and scenes are kept. You can start with a blank one, or pick a template that already has a short story in it.",
    title: "Create the first workspace",
    laptop: {
      youtube: "MPJS3DzAmu8",
      steps: [
        {
          title: "Click New workspace",
          shot: "dasar/workspace/laptop-1",
          alt: "The New AU workspace box filled in with the title Unit Sebelah, a genre and a description",
          text: (
              <>
                Open the <b>Workspace</b> menu and click <b>New workspace</b> at the top right. Give it a title, for example “Unit Sebelah”. You can skip the genre and description, but they help you tell your stories apart later.
              </>
            ),
        },
        {
          title: "Pick a template or start blank",
          shot: "dasar/workspace/laptop-2",
          alt: "The Use a template list open, showing No template and a few sample stories",
          text: (
              <>
                <b>Use a template</b> has a few short stories you can play with. If you want a blank workspace, leave it on <b>No template</b>. Then click <b>Create workspace</b>.
              </>
            ),
        },
        {
          title: "Fill in the details",
          shot: "dasar/workspace/laptop-3",
          alt: "The workspace Details page with cover, title, genre, status and description",
          text: (
              <>
                Your new workspace shows up in the list. Click its card to open it, then go to the <b>Details</b> menu. Come back here any time to change the cover, title, genre or description.
              </>
            ),
        },
        {
          title: "Your workspace is ready",
          shot: "dasar/workspace/laptop-4",
          alt: "The workspace list with the demo workspace and the new Unit Sebelah workspace",
          text: (
              <>
                Open the <b>Story</b> menu and you’ll find one chapter with one empty scene. In the <b>Workspace</b> menu, your story now sits next to the demo. Click its card whenever you want to keep writing.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "aIctcFwxMdQ",
      steps: [
        {
          title: "Tap New workspace",
          shot: "dasar/workspace/hp-1",
          alt: "The New workspace sheet on a phone, with templates and a blank workspace to choose from",
          text: (
              <>
                On the home page, tap <b>New workspace</b>. Pick a template that already has a story in it, or choose <b>Blank workspace</b>.
              </>
            ),
          tip: "On a phone, you need to sign in with Google before you can create a workspace.",
        },
        {
          title: "Name your story",
          shot: "dasar/workspace/hp-2",
          alt: "An empty Scene 1 on a phone with the Add first block button",
          text: (
              <>
                Type your <b>AU title</b> and tap <b>Create workspace</b>. A template already comes with a title, and you can change it. Your workspace then shows up on the home page. Tap it to open it, then tap <b>Scene 1</b> to start writing. You can still rename the story later under <b>More</b> → <b>Name</b>.
              </>
            ),
        },
        {
          title: "Find it on the home page",
          shot: "dasar/workspace/hp-3",
          alt: "The phone home page with the new workspace under Continue",
          text: (
              <>
                Go back to the home page and you’ll see your story under <b>Continue</b>. If you’ve already changed something, you’ll be asked <b>Save changes?</b> Tap <b>Save</b>.
              </>
            ),
          tip: "The workspace is saved to your account, so you can open it on your laptop with the same Google account.",
        },
      ],
    },
  },
  {
    slug: "cara-bikin-karakter",
    heading: "How to make characters for AU chat and fake chat",
    description: "Create AU characters with names, profile photos, chat names and fictional phone numbers. Set them up once and reuse them across every fake chat.",
    keywords: ["how to make au characters", "au chat characters", "fake chat for au", "how to create an au chat"],
    intro: "You only have to set up a character once. The name, photo and made-up phone number you enter in the Characters menu are used in every fake chat you write, whether it’s on WhatsApp, iMessage, LINE or Instagram. They show up in lock screen notifications too.",
    title: "Create your characters",
    laptop: {
      youtube: "sDdtP0YxRZg",
      steps: [
        {
          title: "Add a character",
          shot: "dasar/karakter/laptop-1",
          alt: "The New character box with the full name Kinanti Prameswari, an empty username and the main character role",
          text: (
              <>
                Open the <b>Characters</b> menu and click <b>New character</b>. Type the full name, pick a role, then click <b>Create character</b>.
              </>
            ),
          tip: "You can leave the username empty. AU Studio makes one from the name.",
        },
        {
          title: "Photo and display name",
          shot: "dasar/karakter/laptop-2",
          alt: "Kinan’s character page with a photo, a display name and tabs for Profile, Social media, Phone, Contacts and Relationships",
          text: (
              <>
                Click the photo circle, then <b>Upload</b>. <b>Display name</b> is the name people see in chats, for example just “Kinan”. Every app on the character’s phone uses this photo and name.
              </>
            ),
          tip: "Want a different photo in one app? Add it under the profile photos per app.",
        },
        {
          title: "Phone number",
          shot: "dasar/karakter/laptop-3",
          alt: "The made-up phone number +62 841-7714-1207 typed into the phone field",
          text: (
              <>
                Make up a phone number, and never use a real person’s. The bio and personality can wait.
              </>
            ),
        },
        {
          title: "Save, then add the next one",
          shot: "dasar/karakter/laptop-4",
          alt: "The character list with Kinanti, Bagas, Renata and Joko, grouped into main and supporting characters",
          text: (
              <>
                Click <b>Save</b> at the top. To add someone else, click <b>Add character</b> under Lead or Supporting character. Do this for everyone who will chat or post in your story.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "h6z_wvI28es",
      steps: [
        {
          title: "Add a character",
          shot: "dasar/karakter/hp-1",
          alt: "The Characters tab on a phone with the character list and the New character button",
          text: (
              <>
                Open the workspace, tap the <b>Characters</b> tab at the bottom, then <b>New character</b>.
              </>
            ),
        },
        {
          title: "Photo and name",
          shot: "dasar/karakter/hp-2",
          alt: "The New character sheet on a phone with the photo circle, the name Kinan and color choices",
          text: (
              <>
                Tap the photo circle and pick an image from your gallery. If you skip the photo, the character gets their initials on a color you choose. Type the name, then tap <b>Add character</b>.
              </>
            ),
          tip: "Your first character automatically becomes the phone owner, so readers see the story on their phone. You can change this in each scene.",
        },
        {
          title: "Add the details",
          shot: "dasar/karakter/hp-3",
          alt: "Kinan’s details on a phone: display name, username, made-up phone number and role",
          text: (
              <>
                Tap the character’s name to add a username, phone number, role and bio. Make the number up.
              </>
            ),
        },
        {
          title: "Save",
          text: (
              <>
                Tap <b>Characters</b> at the top left to go back, then tap <b>Save</b>. To add another character, tap <b>New character</b> below the list.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "bab-scene-dan-pemilik-hp",
    heading: "How to organize chapters, scenes and phone POV in an AU chat",
    description: "Organize AU chapters and scenes in AU Studio and choose the phone owner for each scene, so readers know whose point of view (POV) they are seeing.",
    keywords: ["how to create an au chat", "pov au chat", "chapters and scenes au", "ways to make au"],
    intro: "Readers follow an AU chat by looking at one character’s phone. In AU Studio, you choose whose phone that is for every scene. That character is the phone owner, and their messages are always on the right. Scenes are grouped into chapters.",
    title: "Chapters, scenes and phone owners",
    laptop: {
      youtube: "SHl0hk6O0Kw",
      steps: [
        {
          title: "Name the chapter",
          shot: "dasar/bab-scene/laptop-1",
          alt: "The list of chapters and scenes while the title Chapter 1 · Wrong Address is being edited",
          text: (
              <>
                Open the <b>Story</b> menu. Chapter 1 and Scene 1 are already there. Click the chapter title, type a new one, then click <b>Save</b> at the top.
              </>
            ),
        },
        {
          title: "Name the scene",
          shot: "dasar/bab-scene/laptop-2",
          alt: "The top of the scene Eleven o’clock Martabak with its summary, location and phone owner",
          text: (
              <>
                Click Scene 1 and type a title. Add a summary and a location too if you want a reminder of what happens in the scene.
              </>
            ),
        },
        {
          title: "Choose the phone owner",
          shot: "dasar/bab-scene/laptop-3",
          alt: "The Phone owner list open with Kinanti, Bagas, Renata and Joko",
          text: (
              <>
                Under <b>Phone owner</b>, choose the character whose phone your readers will see. That character’s messages go on the right, and everyone else’s go on the left.
              </>
            ),
          tip: "New scenes keep the same owner until you change it.",
        },
        {
          title: "Add another scene",
          shot: "dasar/bab-scene/laptop-4",
          alt: "The second scene, Tetangga 1208, with Bagas as phone owner and his phone in the preview",
          text: (
              <>
                Click <b>Add scene</b> when the story moves on, then click the new scene in the list. If you change the phone owner, the phone on the right changes too. The small photos in the list on the left show who owns the phone in each scene.
              </>
            ),
        },
        {
          title: "Change the order",
          text: (
              <>
                Drag scenes up or down to reorder them. To add a chapter, click the <b>+</b> button above the list. The new chapter appears at the bottom. Click <b>Save</b> when you’re done.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "aMqNFDcsix0",
      steps: [
        {
          title: "Name the chapter",
          shot: "dasar/bab-scene/hp-1",
          alt: "The three-dot menu for a chapter on a phone, with Add scene and Rename chapter",
          text: (
              <>
                In the <b>Story</b> tab, you’ll find Chapter 1 and Scene 1. Tap the three dots next to Chapter 1, choose <b>Rename chapter</b>, type the title and tap <b>Save</b>.
              </>
            ),
        },
        {
          title: "Scene info and phone owner",
          shot: "dasar/bab-scene/hp-2",
          alt: "The scene info sheet on a phone with title, summary, location, story time and phone owner",
          text: (
              <>
                Tap the three dots on Scene 1 and choose <b>Title & scene info</b>. Type a title. The summary, location and time can wait. Under <b>Phone owner</b>, choose whose phone your readers will see, then tap <b>Save</b>.
              </>
            ),
        },
        {
          title: "Add another scene",
          shot: "dasar/cek-cerita/hp-4",
          alt: "The scene switcher on a phone with the phone owner choices and the scene list",
          text: (
              <>
                Tap <b>New scene</b> below the chapter’s scenes. The new scene appears in the list; tap it to open it. Tap the character’s photo at the top right to choose the phone owner.
              </>
            ),
          tip: "The photo on each scene shows whose phone it is.",
        },
        {
          title: "Save",
          text: (
              <>
                Tap the back arrow, then <b>Save</b>. Remember to save before you leave the workspace.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-chat-pertama",
    heading: "How to make a fake chat for your AU: private and group chats",
    description: "Create fake chats in AU Studio: add a chat block, select participants, write messages, add reactions and make group chats in LINE and Telegram.",
    keywords: ["how to make a fake chat for au", "how to make a fake chat au", "how to make au chat wa", "fake chat group"],
    intro: "Now for the fun part: the chat itself. In AU Studio, one block is one phone screen. You add a chat block, choose who’s talking and type the messages, and the phone preview shows them right away. We’ll use LINE and Telegram here, but WhatsApp, iMessage and the other chat apps work the same way.",
    title: "Write your first chat",
    laptop: {
      youtube: "_uObiw5eWB0",
      steps: [
        {
          title: "Add a block",
          shot: "dasar/chat-pertama/laptop-1",
          alt: "The Add block menu with “line” typed in the search field and the LINE block below it",
          text: (
              <>
                Open the scene and click <b>Add block</b>. Type the name of the app you want, for example “line”, and select it.
              </>
            ),
          tip: (
            <> Faster: press <Kbd>⌘ K</Kbd> on Mac or <Kbd>Ctrl K</Kbd> on Windows. </>
          ),
        },
        {
          title: "Choose who they’re talking to",
          shot: "dasar/chat-pertama/laptop-2",
          alt: "The Add participant list open with the characters to choose from",
          text: (
              <>
                The phone owner is already in the chat. Click <b>Add participant</b> and choose who they’re talking to.
              </>
            ),
        },
        {
          title: "Write the messages",
          shot: "dasar/chat-pertama/laptop-3",
          alt: "A LINE block with four messages, and the fake LINE chat between Kinan and Rere on the phone preview",
          text: (
              <>
                Click <b>Add message</b> and start typing. The sender switches with every new message, so you can write a back-and-forth quickly. You can change the message type and time above each message.
              </>
            ),
          tip: (
            <> <Kbd>⌘ Enter</Kbd> or <Kbd>Ctrl Enter</Kbd> adds the next message. </>
          ),
        },
        {
          title: "Add a reaction in Advanced",
          shot: "dasar/chat-pertama/laptop-4",
          alt: "The Advanced tab of a LINE block with read status, reactions, replies and canceled messages",
          text: (
              <>
                Switch to <b>Advanced</b>, click the smiley on a message and pick an emoji. This is also where you’ll find message status, replies and settings that only exist in that app. Click <b>Save</b> when you’re done.
              </>
            ),
        },
        {
          title: "Make a group chat",
          shot: "dasar/chat-pertama/laptop-5",
          alt: "A Telegram block for the group Warga Tower B with three participants, shown on Bagas’s phone",
          text: (
              <>
                Add another block, for example Telegram. If you choose two or more people, it becomes a group. Name the group and write the messages. To change who’s speaking, click the name above a message.
              </>
            ),
          tip: "Messages from the scene’s phone owner are always on the right.",
        },
      ],
    },
    hp: {
      youtube: "8eXCC8Fgta8",
      steps: [
        {
          title: "Add a block",
          shot: "dasar/chat-pertama/hp-1",
          alt: "The Add block sheet on a phone with a list of chat apps",
          text: (
              <>
                Open the scene and tap <b>Add first block</b>. Then choose the app, for example LINE.
              </>
            ),
        },
        {
          title: "Choose who’s talking and write",
          shot: "dasar/chat-pertama/hp-2",
          alt: "The LINE editor on a phone with Kinan and Rere as participants and the message list below",
          text: (
              <>
                The phone owner is already in the chat. Tap <b>Add participant</b> and choose who they’re talking to. Then tap <b>Add message</b> and type. The sender switches with every new message.
              </>
            ),
        },
        {
          title: "Add a reaction in Advanced",
          shot: "dasar/chat-pertama/hp-3",
          alt: "The Advanced tab of a LINE block on a phone with message status, reactions and replies",
          text: (
              <>
                Switch to <b>Advanced</b>, tap the smiley on a message and pick an emoji.
              </>
            ),
        },
        {
          title: "Check it, then tap Done",
          shot: "dasar/chat-pertama/hp-4",
          alt: "The fake LINE chat previewed on a phone, with image sizes, Share and Download",
          text: (
              <>
                Tap the eye icon at the top to see the chat, then <b>Edit</b> to go back to writing. Tap <b>Done</b> to save it.
              </>
            ),
        },
        {
          title: "Make a group chat",
          text: (
              <>
                Add another block, for example Telegram. If you choose two or more people, it becomes a group. Name the group and write the messages. To change who’s speaking, tap the name above a message.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "narasi-dan-urutan-blok",
    heading: "How to add narration to your AU and arrange the blocks",
    description: "Add narration to AU chats, including opening text, atmosphere and time jumps. Arrange your blocks in the order your readers will see them.",
    keywords: ["narrative au", "how to create an au chat", "time jump au", "ways to make au"],
    intro: "Some things don’t fit in a chat, like the rain outside or what a character isn’t saying. That’s what narration is for. In this lesson, you’ll add narration and a time skip, then put the blocks in the right order.",
    title: "Narration and block order",
    laptop: {
      youtube: "9MU1nnXSzqo",
      steps: [
        {
          title: "Add narration",
          shot: "dasar/narasi/laptop-1",
          alt: "A Narration block with the Advanced tab open for style, font, size and the Night background, next to the phone preview",
          text: (
              <>
                Click <b>Add block</b>, choose <b>Narration</b> and write your text. In <b>Advanced</b>, you can change the font, size and background. Try the Night background for a late scene.
              </>
            ),
        },
        {
          title: "Move it to the top",
          shot: "dasar/narasi/laptop-2",
          alt: "The blocks of a scene, Narration, LINE and Narration, each with a dotted handle on the left",
          text: (
              <>
                New blocks are added at the bottom. To move one, drag the dots on its left side and drop it where you want.
              </>
            ),
          tip: "Readers see the blocks in the same order as this list.",
        },
        {
          title: "Add a time skip",
          shot: "dasar/narasi/laptop-3",
          alt: "A Narration block in the Time skip style that says 30 minutes later, shown on the phone preview",
          text: (
              <>
                To jump ahead in the story, add another narration and change its style to <b>Time skip</b>. Then write something like “30 minutes later”.
              </>
            ),
        },
        {
          title: "Add a block in between",
          shot: "dasar/narasi/laptop-4",
          alt: "The plus sign between two blocks for adding a new one there",
          text: (
              <>
                You can also add a block between two others. Move your cursor to the gap and click the <b>+</b> that appears. Click <b>Save</b> when the order looks right.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "qNtGvgXHU84",
      steps: [
        {
          title: "Add narration",
          shot: "dasar/narasi/hp-1",
          alt: "The narration editor on a phone with the Advanced tab open and the Night background selected",
          text: (
              <>
                Tap <b>Add block</b>, search for “narration”, choose <b>Narration</b> and write your text. In <b>Advanced</b>, you can change the font, size and background. Tap the eye icon to see how it looks.
              </>
            ),
        },
        {
          title: "Change the order",
          shot: "dasar/narasi/hp-2",
          alt: "Reorder mode on a phone, showing three blocks with handles on the right",
          text: (
              <>
                New blocks are added at the bottom. Tap <b>Reorder</b>, drag a block by the handle on its right, then tap <b>Done</b>.
              </>
            ),
          tip: "Readers see the blocks in the same order as this list.",
        },
        {
          title: "Add a time skip",
          text: (
              <>
                Add another narration, change its style to <b>Time skip</b> and write the text. Tap <b>Done</b> to save.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "putar-dan-cek-cerita",
    heading: "How to check your AU chat before posting",
    description: "Play your AU story from the beginning, with messages appearing one by one and typing indicators. Review and fix the story on a laptop or phone before posting.",
    keywords: ["how to create an au chat", "check au before posting", "au studio", "fake chat"],
    intro: "Before you post, read the whole thing the way your readers will. On a laptop, you can play the story and watch the messages come in one by one. On a phone, View mode shows each screen just as it will look when you download it.",
    title: "Play and check your story",
    laptop: {
      youtube: "nBlB6HMGKeY",
      steps: [
        {
          title: "Play it from the start",
          shot: "dasar/cek-cerita/laptop-1",
          alt: "The phone preview playing a story, with LINE messages coming in one by one",
          text: (
              <>
                Open the first scene, collapse any open blocks, then click the play button above the phone. Messages come in one by one, with a typing indicator. When the scene ends, the next one starts, and the phone changes if the owner is different.
              </>
            ),
        },
        {
          title: "Change the speed",
          shot: "dasar/cek-cerita/laptop-2",
          alt: "The toolbar above the phone with the play button and the playback speed",
          text: (
              <>
                Too slow or too fast? Click the number next to the play button to switch between 1x, 2x and 0.5x.
              </>
            ),
        },
        {
          title: "Pause to fix something",
          shot: "dasar/cek-cerita/laptop-3",
          alt: "A story paused at 2x speed, with the LINE block on screen open for editing",
          text: (
              <>
                Click the play button again to pause. The block you were watching opens, so you can fix it on the spot. Remember to click <b>Save</b>.
              </>
            ),
        },
        {
          title: "Presentation mode",
          shot: "dasar/cek-cerita/laptop-4",
          alt: "Presentation mode, with a large phone on a dark screen",
          text: (
              <>
                To see the phone bigger, click <b>Presentation mode</b>. Press <Kbd>Esc</Kbd> to leave.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "UQ4q1xbtwtM",
      steps: [
        {
          title: "Write and View",
          shot: "dasar/cek-cerita/hp-1",
          alt: "A scene in Write mode on a phone, with the block list and the Write and View buttons at the top right",
          text: (
              <>
                There are two modes at the top right of a scene. <b>Write</b> is for adding and editing blocks, and <b>View</b> shows how they look.
              </>
            ),
        },
        {
          title: "Read block by block",
          shot: "dasar/cek-cerita/hp-2",
          alt: "View mode on a phone, showing a fake LINE chat with arrows and dots for the position",
          text: (
              <>
                Tap <b>View</b> to go through the blocks one at a time. They look just like the images you’ll download. Use the arrows to go forward or back. The dots in the middle show where you are.
              </>
            ),
        },
        {
          title: "Fix what’s off",
          text: (
              <>
                Spotted a typo? Go back to <b>Write</b>, tap the block, correct the text and tap <b>Done</b>.
              </>
            ),
        },
        {
          title: "Switch scenes",
          shot: "dasar/cek-cerita/hp-4",
          alt: "The scene switcher on a phone with the scenes and their phone owners",
          text: (
              <>
                Tap the scene title at the top to go to another scene, then tap <b>View</b> again.
              </>
            ),
        },
      ],
    },
  },
  {
    slug: "cara-unduh-dan-posting",
    heading: "How to download an AU chat and post it on X (Twitter), TikTok or Instagram",
    description: "Download your AU chat one screen at a time or a whole chapter as a ZIP. Pick the right size for an X (Twitter) thread, TikTok, or an Instagram post or Story.",
    keywords: ["how to make an au on twitter", "how to make an au on tiktok", "application for creating instagram au", "download fake chat"],
    intro: "Your AU is done, so it’s time to turn it into images. The best size depends on where you’re posting: an X (Twitter) thread, a TikTok carousel or an Instagram post. You can download a single screen or, on a laptop, a whole chapter.",
    title: "Download and post",
    laptop: {
      youtube: "8Bm8maUhQq8",
      steps: [
        {
          title: "Download one screen",
          shot: "dasar/unduh/laptop-1",
          alt: "The image size menu next to Download PNG: iPhone Screen (original), 9:16, 4:5, 3:4, 1:1, 16:9 and Custom",
          text: (
              <>
                Click the block, then <b>Download PNG</b>. Choose the size from the menu next to the button. Original works well for X threads, 9:16 for Stories and TikTok, and 4:5 for the Instagram feed.
              </>
            ),
          tip: "The frame on the phone shows what will be in the image. Drag it to move it.",
        },
        {
          title: "Download a whole chapter",
          shot: "dasar/unduh/laptop-2",
          alt: "The preview of a whole chapter with its blocks in order and a button to download 4 images",
          text: (
              <>
                Click <b>Preview</b>, then <b>Whole chapter</b> to see all its blocks in order. If you only need one scene, choose <b>This scene only</b>. Click <b>Download</b> and you’ll get a ZIP file with the images numbered in story order.
              </>
            ),
        },
        {
          title: "Post it",
          text: (
              <>
                Upload the images as a thread or carousel. If you’d rather use the narration as a caption, copy the text from the narration block.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "EnneP7WMqK4",
      steps: [
        {
          title: "Open View mode",
          shot: "dasar/unduh/hp-1",
          alt: "View mode on a phone with image sizes and the Share and Download buttons",
          text: (
              <>
                In the scene, tap <b>View</b>, then go to the block you want to download.
              </>
            ),
        },
        {
          title: "Choose a size",
          shot: "dasar/unduh/hp-2",
          alt: "The 4:5 size selected on a phone, with a 1080×1350 frame over the chat",
          text: (
              <>
                The sizes are listed below the phone. Use Original for X threads, 9:16 for TikTok, Reels and Stories, or 4:5 for the Instagram feed. There’s also 3:4, 1:1, 16:9 and Custom.
              </>
            ),
        },
        {
          title: "Download or share",
          text: (
              <>
                Tap <b>Download</b> to save the image to your phone. Or tap <b>Share</b> to save it to Photos or send it straight to Instagram or TikTok.
              </>
            ),
          tip: "On a phone, you download images one at a time. To get a whole chapter as a ZIP, use the laptop version.",
        },
      ],
    },
  },
  {
    slug: "satu-bab-utuh-dari-nol",
    heading: "How to make an AU chat from scratch: a whole chapter in 8 steps",
    description: "Make an AU chat from scratch in 8 steps: workspace, characters, scenes, fake chats, narration, and a finished chapter you can post.",
    keywords: ["how to create au chat", "how to create an au chat", "how to make au", "fake chat for au"],
    intro: "This is the whole basic series on one page. Follow the eight steps to go from an empty workspace to a chapter you can post on X, TikTok or Instagram. If you get stuck on a step, its full lesson is in the basic series list.",
    title: "A whole chapter from scratch",
    laptop: {
      youtube: "Q1xY3EH_Imk",
      steps: [
        {
          title: "Workspace",
          text: (
              <>
                Click <b>New workspace</b>, type a title, then click <b>Create workspace</b>.
              </>
            ),
        },
        { title: "Characters", text: (
              <>
                Add everyone in your story by name, then give them a photo and a made-up phone number.
              </>
            ) },
        { title: "Chapters and scenes", text: (
              <>
                Name the first chapter and scene, then choose the phone owner.
              </>
            ) },
        {
          title: "Chat",
          text: (
              <>
                Add a chat block, choose who’s talking and write the messages. They show up on the phone on the right as you type.
              </>
            ),
        },
        { title: "Narration", text: (
              <>
                Add some opening narration and drag it to the top. Below the chat, add a time skip.
              </>
            ) },
        {
          title: "Second scene",
          text: (
              <>
                Add a scene on someone else’s phone, write a group chat and end it with narration. Remember to click <b>Save</b>.
              </>
            ),
        },
        { title: "Check the story", text: (
              <>
                Go back to the first scene and click the play button. Read it to the end as if you were seeing it for the first time.
              </>
            ) },
        {
          title: "Download",
          text: (
              <>
                Click <b>Preview</b>, choose <b>Whole chapter</b>, then click <b>Download</b>. You’ll get all the images in one ZIP file.
              </>
            ),
        },
      ],
    },
    hp: {
      youtube: "3gcZydGY8GY",
      steps: [
        {
          title: "Workspace",
          text: (
              <>
                Tap <b>New workspace</b>, choose <b>Blank workspace</b>, type a title, then tap <b>Create workspace</b>.
              </>
            ),
        },
        {
          title: "Characters",
          text: (
              <>
                Tap <b>New character</b>, pick a photo and type the name.
              </>
            ),
        },
        {
          title: "Chapters and scenes",
          text: (
              <>
                Rename the chapter, then open <b>Title & scene info</b>. Type a title and choose the character under <b>Phone owner</b>.
              </>
            ),
        },
        { title: "Chat", text: (
              <>
                Add a LINE block, choose who’s talking and write the messages.
              </>
            ) },
        {
          title: "Narration",
          text: (
              <>
                Add some opening narration and move it to the top with <b>Reorder</b>. Below the chat, add a time skip.
              </>
            ),
        },
        { title: "Second scene", text: (
              <>
                Add a scene on another character’s phone, write a group chat and end it with narration.
              </>
            ) },
        {
          title: "Check the story",
          text: (
              <>
                Tap <b>View</b> and use the arrows to go from the first block to the last.
              </>
            ),
        },
        {
          title: "Download",
          text: (
              <>
                Pick a size and tap <b>Download</b>, or tap <b>Share</b> to send it to Instagram or X.
              </>
            ),
        },
      ],
    },
  },
];
