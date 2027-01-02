import type { Metadata } from "next";
import Link from "next/link";
import { QuietLink, Screen, SmauFrame, StartButton } from "@/components/smau-parts";
import { slugify } from "@/lib/slug";
import { SMAU_GUIDE, SMAU_MAKER, SMAU_PUBLISHED, SMAU_UPDATED, smauCrumbs, smauMetadata } from "@/lib/smau";
import { BASE, JsonLd } from "@/lib/tutorial-seo";

const title = "How to Make a SMAU (Social Media AU), Step by Step";
const description =
  "Plan, write and post a SMAU: choose whose phone we see, set up the cast, mix chats with tweets, pace the thread and download images in order.";

export const metadata: Metadata = smauMetadata({ title, description, path: SMAU_GUIDE, type: "article" });

type Step = { title: string; body: string[]; studio?: string; screen?: { name: string; alt: string; caption: string } };

const steps: Step[] = [
  {
    title: "Start with one small problem",
    body: [
      "A SMAU moves fast, so the first few screens need something to go wrong. It can be tiny. In our sample story, Nora’s boss sends round her slides as his own, and her typo is still on slide nine. She writes back to tell him so, and the whole office gets it.",
      "Write that problem down in one sentence. If you can’t, the thread will probably wander.",
    ],
    screen: { name: "email", caption: "The problem, in one email.", alt: "A fake email from Nora to everyone at Fernway: Slide 9 still says stragety. That’s my typo. It’s my deck." },
  },
  {
    title: "Decide whose phone we’re looking at",
    body: [
      "Readers only know what’s on the screen in front of them. On Nora’s phone, Daniel is a stranger from another team who texts at 11 p.m. On his, he’s been sitting on the same proof for two years, and somebody has finally hit Reply All.",
      "Stay on one phone for a while before you switch. Changing it every two screens makes people lose track of who is texting.",
    ],
    studio: "In AU Studio, set the Phone owner of each scene. Their messages go on the right.",
  },
  {
    title: "Set up the cast before you write",
    body: [
      "Give everyone a display name, a username and a photo. Then decide how they type. One person sends five short messages in a row, another uses full stops, and a third only replies with stickers. Readers should be able to tell them apart with the names covered.",
      "Make up the phone numbers and don’t use a real person’s.",
    ],
    studio: "In AU Studio, add people under Characters. Every app picks up the same name and photo.",
  },
  {
    title: "Let private chats and public posts disagree",
    body: [
      "This is what the format does best. A character can say one thing in the group chat and post something else for everyone to see. The reader has seen both, and the love interest has only seen the post.",
      "Try writing the chat first, then ask what this person would tweet ten minutes later.",
    ],
    studio: "In AU Studio, click Add block and search for the app, for example iMessage or X.",
    screen: { name: "tweet", caption: "What she tells everyone else.", alt: "A fake tweet by @norahayes: some people steal lunches from the office fridge. some people aim higher" },
  },
  {
    title: "Use narration where a phone can’t help",
    body: [
      "Some moments don’t happen on a screen: a knock on the door, a power cut, two people sharing a table. One or two lines of narration will cover it. A time skip does the same when nothing interesting happens until Friday.",
      "Some writers use no prose at all, and that works too, as long as the reader can follow what happened between two chats.",
    ],
    studio: "In AU Studio, add a Narration block. Change its style to Time skip to jump ahead.",
    screen: { name: "time-skip", caption: "A time skip between two scenes.", alt: "A time skip screen that says: Friday, 8:40 AM. Nobody in the elevator says good morning." },
  },
  {
    title: "Read it like a stranger would",
    body: [
      "Go through the chapter from the first screen without stopping to edit. Check the times on the messages, because a reply sent before the question is the mistake readers notice first. Then look for any screen you could remove without anyone missing it.",
    ],
    studio: "With AU Studio on a laptop, press play above the phone and the messages arrive one by one. On a phone, tap the eye on a block to check its screen.",
  },
  {
    title: "Download the images and post the thread",
    body: [
      "A post on X takes up to four images, and people see them cropped in the timeline until they tap. If a screen has to be read right away, give it a post of its own.",
      "Use the first post for the title, the ship or characters, the genre and any content warnings. Say that it’s fiction, especially if your screens look like real apps. When you add a chapter, reply to the last post so the thread stays in one piece.",
    ],
    studio: "AU Studio gives you one PNG at a time, or a whole chapter as a numbered ZIP on a laptop. Original suits X, 9:16 suits TikTok and Stories.",
  },
];

const mistakes = [
  ["Every message is a full sentence", "People text in fragments. Break long messages up, and let someone leave the chat on read."],
  ["Too many characters in the first chapter", "Two or three people are enough to begin with. Bring in the group chat once readers know who they’re rooting for."],
  ["Icons and usernames that change", "Readers use the profile photo to follow who’s talking. If you change one on purpose, show a character noticing it."],
  ["Screens with nothing at stake", "A good morning text is only worth posting if somebody was waiting for it."],
];

export default function SmauGuidePage() {
  return (
    <SmauFrame path={SMAU_GUIDE} idHref="/tutorial/dasar/satu-bab-utuh-dari-nol">
      <JsonLd
        graph={[
          smauCrumbs("How to make a SMAU", SMAU_GUIDE),
          {
            "@type": "Article",
            headline: title,
            description,
            inLanguage: "en",
            datePublished: SMAU_PUBLISHED,
            dateModified: SMAU_UPDATED,
            image: `${BASE}/smau/share.jpg`,
            author: { "@type": "Organization", name: "Hubbit", url: BASE },
            publisher: { "@type": "Organization", name: "Hubbit", url: BASE, logo: `${BASE}/logomark.png` },
            mainEntityOfPage: BASE + SMAU_GUIDE,
          },
          {
            "@type": "HowTo",
            name: "How to make a SMAU",
            description,
            inLanguage: "en",
            step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body.join(" "), url: `${BASE}${SMAU_GUIDE}#${slugify(s.title)}` })),
          },
        ]}
      />
      <article className="mx-auto max-w-5xl px-5 pt-12 pb-20 md:pt-16">
        <header className="max-w-3xl">
          <h1 className="text-4xl leading-[1.12] font-extrabold tracking-tight text-balance sm:text-6xl">How to make a SMAU</h1>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            Last updated <time dateTime={SMAU_UPDATED}>January 2, 2027</time>
          </p>
          <p className="mt-6 text-lg leading-relaxed sm:text-xl">
            A SMAU, or social media AU, tells a story through the things characters post and text. You don’t need to draw or write long chapters. You do need a cast that sounds like different people, and an order that makes readers tap the next image.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            The advice here works with any tool. Where it helps, we show how to do it in{" "}
            <Link href={SMAU_MAKER} className="font-semibold text-brand underline underline-offset-4">
              AU Studio
            </Link>
            , the SMAU maker we build.
          </p>
        </header>

        <nav aria-label="Steps" className="mt-10 max-w-3xl rounded-2xl border border-border bg-surface px-5 py-3">
          <ol>
            {steps.map((s, i) => (
              <li key={s.title}>
                <a href={`#${slugify(s.title)}`} className="flex min-h-11 items-center gap-3 py-1.5 leading-snug font-semibold hover:text-brand">
                  <span className="w-5 shrink-0 text-coral tabular-nums">{i + 1}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <ol className="mt-16 flex flex-col gap-16">
          {steps.map((s, i) => (
            <li key={s.title} className={s.screen ? "grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-16" : ""}>
              <div className="max-w-2xl">
                <h2 id={slugify(s.title)} className="scroll-mt-16 text-2xl leading-snug font-extrabold tracking-tight text-balance sm:text-3xl">
                  <span className="mr-2 text-coral tabular-nums">{i + 1}.</span>
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-4 text-lg leading-relaxed">
                    {p}
                  </p>
                ))}
                {s.studio && <p className="mt-5 rounded-2xl bg-brand-soft px-5 py-4 leading-relaxed">{s.studio}</p>}
              </div>
              {s.screen && (
                <figure className="mx-auto w-52 md:w-60">
                  <Screen name={s.screen.name} alt={s.screen.alt} sizes="240px" />
                  <figcaption className="mt-4 text-center text-sm font-semibold text-muted-foreground">{s.screen.caption}</figcaption>
                </figure>
              )}
            </li>
          ))}
        </ol>

        <section aria-labelledby="mistakes" className="mt-20 max-w-3xl border-t border-border pt-12">
          <h2 id="mistakes" className="text-2xl font-extrabold tracking-tight sm:text-3xl">What makes readers drop a thread</h2>
          <dl className="mt-6 space-y-6">
            {mistakes.map(([name, fix]) => (
              <div key={name}>
                <dt className="text-lg font-bold">{name}</dt>
                <dd className="mt-1 text-lg leading-relaxed text-muted-foreground">{fix}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="try" className="mt-20 rounded-[28px] bg-brand-soft px-7 py-10 sm:px-10">
          <h2 id="try" className="text-2xl font-extrabold tracking-tight sm:text-3xl">Write the first scene tonight</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Five screens are enough to find out if the idea works. You can write them on a laptop without an account, then sign in with Google if you want to keep going.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <StartButton>Start your SMAU, free</StartButton>
            <QuietLink href="/en/tutorial/basics/a-full-chapter-from-scratch">See a full chapter built</QuietLink>
          </div>
        </section>
      </article>
    </SmauFrame>
  );
}
