import type { Metadata } from "next";
import Link from "next/link";
import { Bubble } from "@/components/bubble";
import { QuietLink, ScreenRow, SmauFrame, StartButton } from "@/components/smau-parts";
import { APP_COUNT } from "@/lib/app-catalog";
import { APP_URL } from "@/lib/i18n";
import { SMAU_GUIDE, SMAU_MAKER, smauCrumbs, smauMetadata } from "@/lib/smau";
import { JsonLd } from "@/lib/tutorial-seo";

const title = "SMAU Maker: Write a Social Media AU, Free";
const description =
  "Make a SMAU with texts, tweets, Instagram posts and lock screens that share one cast. Write it in your browser and download the images for your thread.";

export const metadata: Metadata = smauMetadata({ title, description, path: SMAU_MAKER, type: "website" });

const screens = [
  { name: "lock-screen", caption: "Her boss has news", alt: "A fake iPhone lock screen at 6:42 PM with an email from Grant Cole about the Halden campaign and a WhatsApp message from Priya" },
  { name: "whatsapp", caption: "It’s her deck, typo and all", alt: "A fake WhatsApp chat where Nora tells Priya the slides are hers because her boss left her typo in" },
  { name: "email", caption: "She hits Reply All", alt: "A fake email from Nora to everyone at Fernway: Slide 9 still says stragety. That’s my typo. It’s my deck." },
  { name: "tweet", caption: "She tweets about it anyway", alt: "A fake tweet by @norahayes: some people steal lunches from the office fridge. some people aim higher" },
  { name: "imessage", caption: "Someone kept the receipts", alt: "A fake iMessage chat where Daniel tells Nora he has the version history with her name on all 41 edits" },
];

const features = [
  {
    title: "Set up the cast once",
    body: "Give each character a name, photo and username. Their texts, tweets and posts all use it, so nobody’s icon changes halfway through chapter three.",
  },
  {
    title: "Pick whose phone it is",
    body: "Every scene belongs to one character. Switch the phone owner and the readers see the same mess from the other side.",
  },
  {
    title: "Keep the thread in order",
    body: "Screens sit in scenes, and scenes sit in chapters. Drag them around until the pacing works. The downloads are numbered to match.",
  },
  {
    title: "Fix a typo in one place",
    body: "Your screens stay editable. Change the line and download that image again. There is no template to rebuild.",
  },
];

const faqs = [
  {
    q: "What does SMAU stand for?",
    a: "SMAU is short for social media AU, a story set in an alternate universe and told through posts, texts and profiles. Most are read as threads on X (Twitter), and some mix in a few paragraphs of prose.",
  },
  {
    q: "Is AU Studio free?",
    a: "Yes. AU Studio is in prelaunch, so every app and feature is free, with up to 5 workspaces per account. The launch date hasn’t been set. After launch there will be paid plans next to the Free one, and the stories you’ve written stay in your account.",
  },
  {
    q: "Do I need an account?",
    a: "Not to try it on a laptop. You can write one scene of up to 5 blocks and download the images. Sign in with Google for longer stories, or to write on your phone.",
  },
  {
    q: "Can I make a SMAU on my phone?",
    a: "Yes. AU Studio runs in your phone’s browser, and the story syncs with your laptop when you use the same Google account. On a phone you download images one at a time. On a laptop you can also get a whole chapter as a ZIP.",
  },
  {
    q: "Can I use my own characters and faceclaims?",
    a: "You upload the photos, so the cast is up to you. Only use pictures you’re allowed to use, make up the phone numbers, and tell your readers the story is fiction.",
  },
];

export default function SmauMakerPage() {
  return (
    <SmauFrame path={SMAU_MAKER} idHref="/id">
      <JsonLd
        graph={[
          smauCrumbs("SMAU maker", SMAU_MAKER),
          {
            "@type": "SoftwareApplication",
            name: "AU Studio",
            alternateName: "AU Studio SMAU maker",
            url: APP_URL,
            applicationCategory: "DesignApplication",
            operatingSystem: "Web",
            inLanguage: "en",
            description,
            offers: { "@type": "Offer", price: "0", priceCurrency: "IDR", description: "Every feature is free during prelaunch" },
          },
          { "@type": "FAQPage", inLanguage: "en", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />

      <section className="mx-auto max-w-4xl px-5 pt-14 pb-12 text-center md:pt-20">
        <h1 className="text-[2.6rem] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-6xl">
          A SMAU maker for <Bubble>the whole story</Bubble>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Write the texts, the tweets and the 2 a.m. lock screen in one place, with the same characters in all of them. Download the images when the chapter is ready to post.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <StartButton>Start your SMAU, free</StartButton>
          <QuietLink href={SMAU_GUIDE}>Read the guide</QuietLink>
        </div>
        <p className="mt-4 text-sm font-medium text-muted-foreground">On a laptop, you can write your first scene without signing up.</p>
      </section>

      <section aria-labelledby="sample" className="bg-brand-soft pt-14 pb-6">
        <div className="mx-auto max-w-3xl px-5 pb-8 text-center">
          <h2 id="sample" className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">One typo, five screens</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            These come from Reply All, an office drama we wrote in AU Studio. Nora’s boss takes credit for her campaign, and he forgets to fix her typo on slide nine.
          </p>
        </div>
        <ScreenRow label="Five screens from the sample story" screens={screens} />
      </section>

      <section aria-labelledby="why" className="mx-auto max-w-5xl px-5 py-20">
        <h2 id="why" className="max-w-2xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">What changes when the story lives in one place</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="border-t-2 border-foreground pt-4">
              <dt className="text-xl font-extrabold">{f.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{f.body}</dd>
            </div>
          ))}
        </dl>
        <figure className="mt-16">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, both sizes are pre-made */}
          <img
            src="/smau/editor.webp"
            srcSet="/smau/editor-800.webp 800w, /smau/editor.webp 1600w"
            sizes="(min-width: 1064px) 984px, 94vw"
            width={1600}
            height={1000}
            loading="lazy"
            alt="The AU Studio editor: chapters and scenes on the left, an iMessage chat being written in the middle, and the finished chat on an iPhone on the right"
            className="h-auto w-full rounded-2xl border border-border shadow-float"
          />
          <figcaption className="mt-4 text-sm text-muted-foreground">Write on the left and the phone on the right follows along.</figcaption>
        </figure>
      </section>

      <section aria-labelledby="apps" className="border-y border-border bg-surface">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 id="apps" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Which apps can you use?</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            There are {APP_COUNT}, plus the lock screen and notifications. These guides cover the ones SMAU writers tend to need first:{" "}
            {[
              ["fake-tweet-x", "tweets and threads"],
              ["fake-chat-imessage", "iMessage"],
              ["fake-instagram", "Instagram posts, stories and DMs"],
              ["fake-chat-whatsapp", "WhatsApp"],
              ["fake-chat-kakaotalk", "KakaoTalk"],
              ["fake-chat-discord", "Discord"],
            ].map(([slug, name], i, all) => (
              <span key={slug}>
                {i === all.length - 1 && "and "}
                <Link href={`/en/tutorial/apps/${slug}`} className="font-semibold text-brand underline underline-offset-4">
                  {name}
                </Link>
                {i === all.length - 1 ? "." : ", "}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section aria-labelledby="compare" className="mx-auto max-w-3xl px-5 py-20">
        <h2 id="compare" className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Do you need this, or just a fake text generator?</h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed">
          <p>If you want one chat screenshot for a joke, a single-screen generator is quicker. You fill in a form, save the picture and you’re done.</p>
          <p>Editing real screenshots by hand gives you full control of every pixel. It also means redoing the picture each time you change a line.</p>
          <p>AU Studio makes sense when the story has more than a handful of screens, or a second chapter. That’s when names, icons and image order start going wrong.</p>
        </div>
      </section>

      <section aria-labelledby="faq" className="mx-auto max-w-3xl px-5 pb-20">
        <h2 id="faq" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Questions</h2>
        <dl className="mt-8 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-6">
              <dt className="text-lg font-bold">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 flex flex-wrap gap-3">
          <StartButton>Write your first scene</StartButton>
        </div>
      </section>
    </SmauFrame>
  );
}
