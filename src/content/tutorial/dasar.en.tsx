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
    heading: "How to start making AU chats: get to know AU Studio",
    description: "Start making AU and fake chats. Open AU Studio on your laptop or phone, sign in with Google, and explore the menu, editor and phone preview.",
    keywords: ["how to create an au chat", "applications for creating au chat", "au studio", "fake chat for au"],
    intro: "AU Studio is an application for creating AU chats directly in the browser: you write stories via the character's phone screen, starting from WhatsApp chats, Instagram DMs, to tweets. In this first lesson, you open the studio, log in with your Google account, and get to know the parts of the screen before starting to write.",
    title: "Getting started with AU Studio",
    laptop: {
      youtube: "9zSQS0kmjvk",
      steps: [
        {
          title: "Open the studio",
          shot: "dasar/kenalan/laptop-1",
          alt: "New AU Workspace box with Title, Genre, Description and Use template fields",
          text: (
            <> Open <b>hubbit.city</b> in your laptop browser, then click <b>Start writing</b>. The <b>New workspace</b> box opens immediately. If you want to take a look first, click <b>Cancel</b>. </>
          ),
          tip: "On the Workspace page there is a demo workspace “Unit Sebelah”. You can open it and read it, but you can't change it.",
        },
        {
          title: "Sign in with Google",
          shot: "dasar/kenalan/laptop-2",
          alt: "AU Studio Login Page with Continue with Google button",
          text: (
            <> Even without an account, you can try. So that your story is saved in your account and can be continued from your phone, click <b>Sign in</b> at the top right, then <b>Continue with Google</b> and select your account. If it's your first time, your account will be created immediately. </>
          ),
        },
        {
          title: "Get to know the menu on the left",
          shot: "dasar/kenalan/laptop-3",
          alt: "The left menu contains Workspace, Story, Characters, Assets, and Details, alongside a list of chapters and scenes",
          text: (
            <> <b>Workspace</b> contains a list of all your stories. <b>Story</b> to write chapters, scenes and content. <b>Characters</b> for the list of characters. <b>Assets</b> for the images you use. <b>Details</b> for title, genre, and phone settings in the story. </>
          ),
        },
        {
          title: "Writing place and phone preview",
          shot: "dasar/kenalan/laptop-4",
          alt: "Studio AU Studio: scene list on the left, LINE chat block in the middle, and phone preview showing the chat on the right",
          text: (
            <> In the <b>Story</b> menu, the middle section contains a list of chapters and scenes, as well as a place to write the contents. On the right there is a phone preview: everything you write immediately appears there. Above the phone there is a play button to run the story and <b>Download PNG</b> to download the image. </>
          ),
        },
        {
          title: "Collapse menu",
          shot: "dasar/kenalan/laptop-5",
          alt: "Studio with the left menu collapsed into an icon, making the writing space wider",
          text: (
            <> To make the screen more spacious when writing, click <b>Collapse menu</b> at the bottom left. The menu is just an icon, and the writing area is wider. </>
          ),
        },
      ],
    },
    hp: {
      youtube: "LGUcuwPbQlo",
      steps: [
        {
          title: "Open on phone",
          shot: "dasar/kenalan/hp-1",
          alt: "phone version of AU Studio homepage with Sign in with Google button and example of the Unit Sebelah story",
          text: (
            <> Open <b>hubbit.city</b> in the phone browser, then tap <b>Start writing</b>. You immediately enter the phone version of AU Studio. There is already an example of the "Unit Sebelah" story that you can read. </>
          ),
        },
        {
          title: "Install on home screen",
          text: (
            <> So that it can be opened from an icon like an application, install it on the main screen. No need to download from app store. <br /> <b>iPhone:</b> open in Safari, tap <b>Share</b>, select <b>Add to Home Screen</b>, then <b>Add</b>. <br /> <b>Android:</b> open in Chrome, tap the three-dot menu, select <b>Install app</b>, then <b>Install</b>. </>
          ),
          tip: "Once you download the first image, AU Studio also offers an Install button.",
        },
        {
          title: "Sign in with Google",
          shot: "dasar/kenalan/hp-3",
          alt: "Home AU Studio on Mobile after logging in: greeting, Continue card, and new Workspace button",
          text: (
            <> Open AU Studio from the icon, tap <b>Sign in with Google</b>, then select your account. Your name appears at the top, and the <b>New workspace</b> button is below it. </>
          ),
        },
        {
          title: "Get to know the display",
          shot: "dasar/kenalan/hp-4",
          alt: "Contents of workspace on phone: list of chapters and scenes, with Story, Characters, and More tabs below",
          text: (
            <> Within the workspace there are three tabs below: <b>Story</b>, <b>Characters</b>, and <b>More</b>. In the scene, top right there are two modes: <b>Write</b> to add and edit blocks, <b>View</b> to see the results. </>
          ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-workspace",
    heading: "How to create your first AU workspace in AU Studio",
    description: "Create an AU Studio workspace from scratch or from a template, with a title and genre. Each workspace holds one AU story. For laptop and phone.",
    keywords: ["how to create au chat", "how to make au", "workspace au", "au studio"],
    intro: "Before writing an AU chat, first prepare the workspace. Workspace is a place for one AU story, complete with characters, chapters, and scenes: one AU title, one workspace. You can start from scratch or from a template that already has content.",
    title: "Create the first workspace",
    laptop: {
      youtube: "MPJS3DzAmu8",
      steps: [
        {
          title: "Click New Workspace",
          shot: "dasar/workspace/laptop-1",
          alt: "New AU Workspace box filled with Unit Sebelah title, genre, and description",
          text: (
            <> Open the <b>Workspace</b> menu, then click <b>New workspace</b> at the top right. Fill in the title, for example "Unit Sebelah". Genre and description can be left blank, but they help differentiate your story later. </>
          ),
        },
        {
          title: "Choose a template or start from scratch",
          shot: "dasar/workspace/laptop-2",
          alt: "Options Use open templates: No templates and some story examples",
          text: (
            <> In <b>Use a template</b> there are examples of short stories that you can try straight away. To start from scratch, leave <b>No template</b>, then click <b>Create workspace</b>. </>
          ),
        },
        {
          title: "Complete in Details",
          shot: "dasar/workspace/laptop-3",
          alt: "Workspace Details page: cover, title, genre, status and description",
          text: (
            <> The workspace is created immediately, and you are taken to the <b>Details</b> page. The cover, title, genre and description can be changed at any time here. </>
          ),
        },
        {
          title: "Ready to fill",
          shot: "dasar/workspace/laptop-4",
          alt: "The Workspace List contains the demo workspace and the newly created Unit Sebelah workspace",
          text: (
            <> Open the <b>Story</b> menu: there is already one chapter and one empty scene. In the <b>Workspace</b> menu, your story is now next to the demo workspace. Click the card every time you want to continue writing. </>
          ),
        },
      ],
    },
    hp: {
      youtube: "aIctcFwxMdQ",
      steps: [
        {
          title: "Tap new Workspace",
          shot: "dasar/workspace/hp-1",
          alt: "New Workspace sheet on phone: template options and empty Workspace",
          text: (
            <> On Home, tap <b>New workspace</b>. You can start from a template that already has content, or select <b>Blank workspace</b> to start from scratch. </>
          ),
          tip: "On a phone, you need to log in with Google first before creating a workspace.",
        },
        {
          title: "Give the story a name",
          shot: "dasar/workspace/hp-2",
          alt: "Scene 1 which is still empty on the phone, with the Add first block button",
          text: (
            <> You are immediately taken to Scene 1. To change the workspace name, tap the back arrow, open the workspace card, then go to the <b>More</b> → <b>Name</b> tab. Fill in the title, then tap <b>Save</b>. </>
          ),
        },
        {
          title: "Save the changes",
          shot: "dasar/workspace/hp-3",
          alt: "phone Home with new workspace in the Continue section",
          text: (
            <> When returning to Home, the question <b>Save changes?</b> appears. Tap <b>Save</b>. Your story is now in the <b>Continue</b> section. </>
          ),
          tip: "This workspace is saved in your account, so it can be continued on a laptop with the same Google account.",
        },
      ],
    },
  },
  {
    slug: "cara-bikin-karakter",
    heading: "How to make characters for AU chat and fake chat",
    description: "Create AU characters with names, profile photos, chat names and fictional phone numbers. Set them up once and reuse them across every fake chat.",
    keywords: ["how to make au characters", "au chat characters", "fake chat for au", "how to create an au chat"],
    intro: "You only need to create your AU character once. The name, profile photo and fictitious number that you fill in the Character menu are immediately used in all fake chats: WhatsApp, iMessage, LINE, Instagram, even notifications on the lock screen.",
    title: "Create a character",
    laptop: {
      youtube: "sDdtP0YxRZg",
      steps: [
        {
          title: "New characters",
          shot: "dasar/karakter/laptop-1",
          alt: "New Character Box with full name Kinanti Prameswari, empty username, and main character role",
          text: (
            <> Open the <b>Characters</b> menu, then click <b>New character</b>. Fill in the full name and select the role, then click <b>Create character</b>. </>
          ),
          tip: "Username can be left blank, it will be created automatically from the name.",
        },
        {
          title: "Photo and display name",
          shot: "dasar/karakter/laptop-2",
          alt: "Character profiles with photos, Kinan's display name, and tabs Profile, Social media, Phone, Contacts, Relationships",
          text: (
            <> Click the photo circle, then <b>Upload</b>. <b>Display name</b> is the name that appears in the chat, for example simply “Kinan”. This photo and name also appear in all applications on the phone story. </>
          ),
          tip: "If you want the photo to be different in a particular application, add it to the profile photo per application.",
        },
        {
          title: "Phone number",
          shot: "dasar/karakter/laptop-3",
          alt: "Fill in (fictitious) telephone number +62 841-7714-1207",
          text: <> Fill in the phone number with a fictitious number, not a real person's number. Bio and personality can be filled in later. </>,
        },
        {
          title: "Save, then next character",
          shot: "dasar/karakter/laptop-4",
          alt: "The character list contains Kinanti, Bagas, Renata, and Joko, grouped into main and supporting characters",
          text: (
            <> Click <b>Save</b> above. For the next character, click the <b>+</b> button in the character list. Repeat for each character who will chat or upload something. </>
          ),
        },
      ],
    },
    hp: {
      youtube: "h6z_wvI28es",
      steps: [
        {
          title: "New characters",
          shot: "dasar/karakter/hp-1",
          alt: "Character tab on mobile with list of characters and new character button",
          text: (
            <> Open the workspace, tap the <b>Characters</b> tab below, then tap <b>New character</b>. </>
          ),
        },
        {
          title: "Photo and name",
          shot: "dasar/karakter/hp-2",
          alt: "New Character Sheet on phone: photo circle, Kinan's name, and color choices",
          text: (
            <> Tap the photo circle and select an image from the gallery. Without photos, the characters appear with initials, and you can choose the color. Fill in the name, then tap <b>Add character</b>. </>
          ),
          tip: "The first character automatically becomes the phone owner: the story is seen from his phone. Later it can be changed in each scene.",
        },
        {
          title: "Complete the details",
          shot: "dasar/karakter/hp-3",
          alt: "Details of Kinan's character on phone: display name, username, fictitious telephone number, and role",
          text: <> Tap the character's name to fill in the username, telephone number, role, and bio. Use a fictitious number. </>,
        },
        {
          title: "Save",
          text: (
            <> Tap <b>Characters</b> at the top left to return, then tap <b>Save</b>. The next character does the same: tap <b>New character</b> again below the list. </>
          ),
        },
      ],
    },
  },
  {
    slug: "bab-scene-dan-pemilik-hp",
    heading: "How to organize chapters, scenes, and phone POV in AU chat",
    description: "Organize AU chapters and scenes in AU Studio and choose the phone owner for each scene, so readers know whose point of view (POV) they are seeing.",
    keywords: ["how to create an au chat", "pov au chat", "chapters and scenes au", "ways to make au"],
    intro: "AU chat read on one character's phone. In AU Studio, your story is divided into chapters, and each chapter contains scenes. Each scene has a phone owner: from his phone the reader views the chat, and the message always appears on the right.",
    title: "Chapters, scenes and phone owners",
    laptop: {
      youtube: "SHl0hk6O0Kw",
      steps: [
        {
          title: "Give the chapter a title",
          shot: "dasar/bab-scene/laptop-1",
          alt: "List of Chapters and scenes with the title Chapter 1 · Wrong Address is being edited",
          text: (
            <> Open the <b>Story</b> menu. Chapter 1 and Scene 1 have been made. Click the chapter title, replace it, then click <b>Save</b> above. </>
          ),
        },
        {
          title: "Give the scene a title",
          shot: "dasar/bab-scene/laptop-2",
          alt: "Eleven o'clock Martabak scene head with summary, location and phone owner",
          text: <> Click Scene 1 and fill in the title. You can fill in the summary and location, so you can easily remember the contents of the scene. </>,
        },
        {
          title: "Select the phone owner",
          shot: "dasar/bab-scene/laptop-3",
          alt: "Phone Owner's Choice opens with a list of characters: Kinanti, Bagas, Renata, Joko",
          text: (
            <> In <b>Phone owner</b>, select the character whose phone the reader sees. In chat, the message appears on the right, and the other person's message on the left. </>
          ),
          tip: "The next scene goes with the same owner until you change it.",
        },
        {
          title: "Add scene",
          shot: "dasar/bab-scene/laptop-4",
          alt: "Second scene of Tetangga 1208 with phone owner Bagas; The preview phone changed to Bagas phone",
          text: (
            <> Click <b>Add scene</b> for the next scene. Change the owner of the phone if necessary, and the phone on the right immediately changes. The small photo in the left list shows the phone owner of each scene. </>
          ),
        },
        {
          title: "Set order",
          text: (
            <> Drag scenes up or down to change their order. For a new chapter, click the <b>+</b> button above the list. If it is correct, click <b>Save</b>. </>
          ),
        },
      ],
    },
    hp: {
      youtube: "aMqNFDcsix0",
      steps: [
        {
          title: "Rename chapters",
          shot: "dasar/bab-scene/hp-1",
          alt: "Three chapter dot menu on phone with options Add scene and Rename chapter",
          text: (
            <> In the <b>Story</b> tab, Chapter 1 and Scene 1 have been created. Tap the three dots next to Chapter 1, select <b>Rename chapter</b>, fill in, then tap <b>Save</b>. </>
          ),
        },
        {
          title: "Scene and viewpoint info",
          shot: "dasar/bab-scene/hp-2",
          alt: "phone scene info sheet: title, summary, location, story time, and point of view",
          text: (
            <> Tap the three dots in Scene 1, then select <b>Scene info</b>. Fill in the title. Summary, location and time can be filled in later. In <b>Point of view</b>, select the character whose phone the reader sees, then tap <b>Save</b>. </>
          ),
        },
        {
          title: "Add scene",
          shot: "dasar/cek-cerita/hp-4",
          alt: "Sheet Moving scenes on phone: phone owner's choice and scene list",
          text: (
            <> Tap the three dots in the previous chapter, then select <b>Add scene</b>. A new scene opens immediately. Tap the title above to select the owner of the phone. </>
          ),
          tip: "Photos in each scene show whose phone is being used.",
        },
        {
          title: "Save",
          text: (
            <> Tap the back arrow, then <b>Save</b>. Don't forget to save time to leave the workspace. </>
          ),
        },
      ],
    },
  },
  {
    slug: "cara-bikin-chat-pertama",
    heading: "How to make a fake chat for AU: private chat and group chat",
    description: "Create fake chats in AU Studio: add a chat block, select participants, write messages, add reactions and make group chats in LINE and Telegram.",
    keywords: ["how to make a fake chat for au", "how to make a fake chat au", "how to make au chat wa", "fake chat group"],
    intro: "This is what AU chat is all about: conversations that look like they do in the original app. In AU Studio, one block is one phone screen. You just add a chat block, select the person you are talking to, then type the message, and the results will immediately appear on the phone preview. The method is the same for WhatsApp, iMessage, LINE, and other chat applications.",
    title: "Write the first chat",
    laptop: {
      youtube: "_uObiw5eWB0",
      steps: [
        {
          title: "Add block",
          shot: "dasar/chat-pertama/laptop-1",
          alt: "Add block menu with line search and LINE block options",
          text: (
            <> Open the scene, then click <b>Add block</b>. All types of blocks are here. Type the name of the application, for example "line", then select it. </>
          ),
          tip: (
            <> Faster: press <Kbd>⌘ K</Kbd> on Mac or <Kbd>Ctrl K</Kbd> on Windows. </>
          ),
        },
        {
          title: "Select chat partner",
          shot: "dasar/chat-pertama/laptop-2",
          alt: "The Add participant button opens with a list of figures to choose from",
          text: (
            <> Phone owners have automatically participated. Click <b>Add participant</b>, then select the chat partner. </>
          ),
        },
        {
          title: "Write the message",
          shot: "dasar/chat-pertama/laptop-3",
          alt: "The LINE block contains four messages, and the phone preview displays a fake LINE chat between Kinan and Rere",
          text: (
            <> Click <b>Add message</b>, then type. The sender of the next message turns automatically, and the phone on the right immediately displays the results. The message type and time can be changed at the top of each message. </>
          ),
          tip: (
            <> <Kbd>⌘ Enter</Kbd> or <Kbd>Ctrl Enter</Kbd> adds the next message. </>
          ),
        },
        {
          title: "Add reactions in Advanced",
          shot: "dasar/chat-pertama/laptop-4",
          alt: "Advanced tab in LINE block: Read, reaction, reply, and Canceled status on each message",
          text: (
            <> Move to <b>Advanced</b>, click the smile icon in the message, then select an emoji. In Advanced there are also message statuses, replies and other settings that are different for each application. If so, click <b>Save</b>. </>
          ),
        },
        {
          title: "Create a group chat",
          shot: "dasar/chat-pertama/laptop-5",
          alt: "Tower B Citizen group Telegram block with three participants, appearing on Bagas phone",
          text: (
            <> Add more blocks, for example Telegram. Select two or more people, and the chat automatically becomes a group. Give the group a name, then write the message. To change the sender, click their name above the message. </>
          ),
          tip: "Messages from the phone owner of the scene always appear on the right.",
        },
      ],
    },
    hp: {
      youtube: "8eXCC8Fgta8",
      steps: [
        {
          title: "Add block",
          shot: "dasar/chat-pertama/hp-1",
          alt: "Sheet Add block on phone with list of chat applications",
          text: (
            <> Open the scene, then tap <b>Add first block</b>. All types of blocks are here. Select the application, for example LINE. </>
          ),
        },
        {
          title: "Select a chat partner and write a message",
          shot: "dasar/chat-pertama/hp-2",
          alt: "LINE block editor on phone: Kinan and Rere participants, then message list",
          text: (
            <> Phone owners have automatically participated. Tap <b>Add participant</b> and select the chat partner. Tap <b>Add message</b>, then type. The sender of the next message turns automatically. </>
          ),
        },
        {
          title: "Add reactions in Advanced",
          shot: "dasar/chat-pertama/hp-3",
          alt: "Advanced tab blocks LINE on phone with message status, reactions and replies",
          text: (
            <> Move to <b>Advanced</b>, tap the smile icon, then select the emoji. </>
          ),
        },
        {
          title: "View the results, then Finish",
          shot: "dasar/chat-pertama/hp-4",
          alt: "Preview fake LINE chat on mobile with size, Share and Download options",
          text: (
            <> Tap the eye icon above to see the results, then <b>Edit</b> to return to writing. If so, tap <b>Finished</b> to save. </>
          ),
        },
        {
          title: "Create a group chat",
          text: (
            <> Add more blocks, for example Telegram. Select two or more people, and the chat automatically becomes a group. Give the group a name, then write the message. To change the sender, tap their name above the message. </>
          ),
        },
      ],
    },
  },
  {
    slug: "narasi-dan-urutan-blok",
    heading: "How to write AU narration between chats and arrange the order",
    description: "Add narration to AU chats, including opening text, atmosphere and time jumps. Arrange your blocks in the order your readers will see them.",
    keywords: ["narrative au", "how to create an au chat", "time jump au", "ways to make au"],
    intro: "AU chat is rarely just chat. Narration is text between chats to tell the atmosphere, the contents of a character's head, or what is happening. In this lesson, add narration and time jumps, then arrange the blocks so your story flows.",
    title: "Narration and block order",
    laptop: {
      youtube: "9MU1nnXSzqo",
      steps: [
        {
          title: "Add narration",
          shot: "dasar/narasi/laptop-1",
          alt: "Narrative Block with Advanced tab: style, font, size, and background Night, appears in phone preview",
          text: (
            <> Click <b>Add block</b>, then select <b>Narration</b> and write the text. In <b>Advanced</b>, you can change the font, size and background, for example the Night background. </>
          ),
        },
        {
          title: "Move to top",
          shot: "dasar/narasi/laptop-2",
          alt: "List of scene blocks: Narration, LINE, and Narration, each with a dotted handle on the left",
          text: (
            <> New blocks always go at the bottom. To move it, drag the dots to the left of the block, then drop it where you want. </>
          ),
          tip: "The order of the blocks is the same as the order the reader sees.",
        },
        {
          title: "Time jump",
          shot: "dasar/narasi/laptop-3",
          alt: "Time jump style Narrative Block containing 30 minutes later, appears in phone preview",
          text: (
            <> Want to jump in time? Add more narration, change the style to <b>Time skip</b>, then write the text. </>
          ),
        },
        {
          title: "Insert block in the middle",
          shot: "dasar/narasi/laptop-4",
          alt: "A plus sign appears between two blocks to insert a new block",
          text: (
            <> Move the cursor to the boundary between blocks, then click the <b>+</b> sign that appears. If the order is correct, click <b>Save</b>. </>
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
          alt: "Narrative Editor on phone, Advanced tab with Night background selected",
          text: (
            <> Tap <b>Add block</b>, search for “narration”, then select <b>Narration</b> and write the text. In <b>Advanced</b>, you can change the font, size, and background. Tap the eye icon to see the results. </>
          ),
        },
        {
          title: "Set order",
          shot: "dasar/narasi/hp-2",
          alt: "Mode Arrange the order in phone: three blocks with a handle on the right",
          text: (
            <> New blocks always go at the bottom. Tap <b>Reorder</b>, drag the handle on the right of the blocks to the position you want, then tap <b>Finished</b>. </>
          ),
          tip: "The order of the blocks is the same as the order the reader sees.",
        },
        {
          title: "Time jump",
          text: (
            <> Add more narration, change the style to <b>Time skip</b>, then write the text. Tap <b>Finished</b> to save. </>
          ),
        },
      ],
    },
  },
  {
    slug: "putar-dan-cek-cerita",
    heading: "How to check AU chat before posting",
    description: "Play your AU story from the beginning, with messages appearing one by one and typing indicators. Review and fix the story on a laptop or phone before posting.",
    keywords: ["how to create an au chat", "check au before posting", "au studio", "fake chat"],
    intro: "Before uploading, read your AU chat first like the reader will read it. On a laptop, the story can be played with messages appearing one by one. On phone, View mode displays each screen exactly as the image will be downloaded.",
    title: "Play and check your story",
    laptop: {
      youtube: "nBlB6HMGKeY",
      steps: [
        {
          title: "Play from the beginning",
          shot: "dasar/cek-cerita/laptop-1",
          alt: "phone preview is playing the story: LINE messages appear one by one",
          text: (
            <> Open the first scene and fold the open blocks, then click the play button above the phone. Messages appear one by one complete with signs of typing. After the first scene, the story continues to the next scene, and the phone also changes if the owner is different. </>
          ),
        },
        {
          title: "Set speed",
          shot: "dasar/cek-cerita/laptop-2",
          alt: "phone toolbar preview with play buttons and speed numbers",
          text: <> Click the number next to the spin button to change the speed: 1x, 2x, or 0.5x. </>,
        },
        {
          title: "Pause and fix",
          shot: "dasar/cek-cerita/laptop-3",
          alt: "Story paused at 2x speed, currently showing LINE block open for repair",
          text: (
            <> Click the play button again to pause. The currently displayed block is automatically opened, so it can be repaired immediately. Don't forget to click <b>Save</b>. </>
          ),
        },
        {
          title: "Presentation mode",
          shot: "dasar/cek-cerita/laptop-4",
          alt: "Presentation mode: phone appears large on a dark screen",
          text: (
            <> Want to see your phone bigger? Click <b>Presentation mode</b>. Press <Kbd>Esc</Kbd> to exit. </>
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
          alt: "Scene in phone Write mode: list of blocks and Write and View buttons at the top right",
          text: (
            <> At the top right of the scene there are two modes. <b>Write</b> to add and edit blocks. <b>View</b> to see the results. </>
          ),
        },
        {
          title: "Read one by one",
          shot: "dasar/cek-cerita/hp-2",
          alt: "View mode on phone: fake LINE chat appears like the image to be downloaded, with arrows and position points",
          text: (
            <> Tap <b>View</b>. Each block appears one by one, exactly like the image that will be downloaded later. Tap the right arrow for the next block and the left arrow to go back. The dot in the middle shows your position. </>
          ),
        },
        {
          title: "Fix",
          text: (
            <> Go back to <b>Write</b>, tap the block, then <b>Edit</b>. Correct the text, then tap <b>Finished</b>. </>
          ),
        },
        {
          title: "Switch scenes",
          shot: "dasar/cek-cerita/hp-4",
          alt: "Sheet for moving scenes on phone with a list of scenes and phone owners",
          text: <> Tap the scene title above to move to another scene, then tap View again. </>,
        },
      ],
    },
  },
  {
    slug: "cara-unduh-dan-posting",
    heading: "How to download AU chat and post to X (Twitter), TikTok, or Instagram",
    description: "How to download AU chat from AU Studio: one screen or one chapter in a ZIP file, with sizes for X threads (Twitter), TikTok, Story and Instagram feed.",
    keywords: ["how to make an au on twitter", "how to make an au on tiktok", "application for creating instagram au", "download fake chat"],
    intro: "The finished AU chat just needs to be downloaded as an image, then uploaded as a thread on X (Twitter), TikTok carousel, or Instagram post. Choose the size according to the posting location, then download one screen or one chapter at a time.",
    title: "Download and post",
    laptop: {
      youtube: "8Bm8maUhQq8",
      steps: [
        {
          title: "Download one screen",
          shot: "dasar/unduh/laptop-1",
          alt: "Image size menu next to Download PNG: iPhone Screen (original), 9:16, 4:5, 3:4, 1:1, 16:9, and Custom",
          text: (
            <> Click the block, then click <b>Download PNG</b>. The image size can be selected next to the download button: Original for thread X, 9:16 for Story and TikTok, 4:5 for Instagram feed. </>
          ),
          tip: "The box on the phone shows the parts that are downloaded, and you can swipe.",
        },
        {
          title: "Download one chapter at a time",
          shot: "dasar/unduh/laptop-2",
          alt: "Single chapter preview: all blocks arranged in sequence, with Download button 4 images",
          text: (
            <> Click <b>Preview</b>, then select <b>Whole chapter</b>. All blocks are arranged sequentially. Select <b>This scene only</b> if you only need one scene. Click <b>Download</b>: the result is a ZIP file containing images that have been numbered according to the story sequence. </>
          ),
        },
        {
          title: "Posts",
          text: <> Upload the image as a thread or carousel. Do you want the narrative to be a caption? Copy the text from the narrative block. </>,
        },
      ],
    },
    hp: {
      youtube: "EnneP7WMqK4",
      steps: [
        {
          title: "Open View mode",
          shot: "dasar/unduh/hp-1",
          alt: "Mobile View Mode with image size options and Share and Download buttons",
          text: (
            <> In the scene, tap <b>View</b>, then move to the block you want to download. </>
          ),
        },
        {
          title: "Select image size",
          shot: "dasar/unduh/hp-2",
          alt: "Size 4:5 selected on phone: 1080×1350 cropped box appears above chat",
          text: <> Under phone there are size options: Original for thread X, 9:16 for TikTok, Reels, and Story, 4:5 for Instagram feed, then 3:4, 1:1, 16:9, or Custom. </>,
        },
        {
          title: "Download or Share",
          text: (
            <> Tap <b>Download</b> to save the image to your phone. Tap <b>Share</b> to go straight to your phone's sharing menu: save to Photos, or send to Instagram and TikTok. </>
          ),
          tip: "On mobile, images are downloaded one by one. To download one chapter at a time in one ZIP file, use the laptop version.",
        },
      ],
    },
  },
  {
    slug: "satu-bab-utuh-dari-nol",
    heading: "How to create an AU chat from scratch: a whole chapter in 8 steps",
    description: "Make an AU chat from scratch, from your first workspace, characters and scenes to fake chats, narration and a full chapter ready to post.",
    keywords: ["how to create au chat", "how to create an au chat", "how to make au", "fake chat for au"],
    intro: "Here's a summary of the entire basic series: how to create an AU chat from a blank workspace to a chapter ready to upload to X, TikTok, or Instagram. If you missed a step, open the lesson from the basic series list.",
    title: "A whole chapter from scratch",
    laptop: {
      youtube: "Q1xY3EH_Imk",
      steps: [
        {
          title: "Workspace",
          text: (
            <> Click <b>New workspace</b>, fill in the title, then click <b>Create workspace</b>. </>
          ),
        },
        { title: "Characters", text: <> Fill in the name of each character, then attach their photo and fictitious number. </> },
        { title: "Chapters and scenes", text: <> Give the first chapter and scene a title, then select the owner of the phone. </> },
        {
          title: "Chat",
          text: <> Add a chat block, select the person you are talking to, then write the messages one by one. The results immediately appear on the phone on the right. </>,
        },
        { title: "Narrative", text: <> Add opening narration and drag to the top. Under chat, add a time jump. </> },
        {
          title: "Second scene",
          text: (
            <> Add a scene with other phone owners, write the group chat, then close with narration. Don't forget to click <b>Save</b>. </>
          ),
        },
        { title: "Check the story", text: <> Return to the first scene, then click the play button. Read from start to finish, like your future readers. </> },
        {
          title: "Download",
          text: (
            <> Click <b>Preview</b>, select <b>Whole chapter</b>, then click <b>Download</b>. All the images go into one ZIP file, ready to be a thread or carousel. </>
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
            <> Tap <b>New workspace</b>, select <b>Blank workspace</b>, then rename it in the <b>More</b> tab. </>
          ),
        },
        {
          title: "Characters",
          text: (
            <> Tap <b>New character</b>, select a photo, then fill in the name. </>
          ),
        },
        {
          title: "Chapters and scenes",
          text: (
            <> Rename the chapter, then go to <b>Scene info</b>. Fill in the title and select the character in <b>Point of view</b>. </>
          ),
        },
        { title: "Chat", text: <> Add a LINE block, select the person you are talking to, then write the messages one by one. </> },
        {
          title: "Narrative",
          text: (
            <> Add opening narration, then move it to the top via <b>Reorder</b>. Under chat, add a time jump. </>
          ),
        },
        { title: "Second scene", text: <> Add a scene from another character's phone, write about the group chat, then close with narration. </> },
        {
          title: "Check the story",
          text: (
            <> Tap <b>View</b>, then swipe with the arrows from the first block to the last. </>
          ),
        },
        {
          title: "Download",
          text: (
            <> Select the size, then tap <b>Download</b>, or directly <b>Share</b> to Instagram or X. </>
          ),
        },
      ],
    },
  },
];
