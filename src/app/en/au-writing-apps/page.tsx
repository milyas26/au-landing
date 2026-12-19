import { pageAlternates, studioUrl } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePage } from "@/components/article-page";
import { OG_IMAGE } from "@/lib/og";

const APP_URL = studioUrl("en");

const TITLE = "Apps for writing chat AUs in 2026";
const DESCRIPTION = "Compare AU Studio, FauxChat, Faker 2, MeMi Message, TryMyPost and fakedetail for writing chat stories and making fictional screenshots for X or TikTok.";
const UPDATED = "14 December 2026";

export const metadata: Metadata = {
  title: `${TITLE} · AU Studio`,
  description: DESCRIPTION,
  alternates: pageAlternates("apps", "en"),
  openGraph: { locale: "en_US", title: TITLE, description: DESCRIPTION, url: "/en/au-writing-apps", images: [OG_IMAGE] },
};

const tools: { name: string; href: string; platform: string; fit: string; note: string }[] = [
  {
    name: "AU Studio",
    href: APP_URL,
    platform: "Web (phone and laptop)",
    fit: "Long AUs with many characters and apps",
    note: "English and Indonesian menus on both phone and laptop. All apps and features are free during prelaunch.",
  },
  {
    name: "FauxChat",
    href: "https://apps.apple.com/app/id6739962058",
    platform: "iPhone",
    fit: "Chatfic and texting AUs on iPhone",
    note: "Free with in-app purchases. English interface.",
  },
  {
    name: "Faker 2",
    href: "https://apps.apple.com/app/id1435496848",
    platform: "iPhone",
    fit: "Chat images from several messaging apps",
    note: "Free with in-app purchases. Designed for entertainment.",
  },
  {
    name: "MeMi Message",
    href: "https://apps.apple.com/app/id1530440904",
    platform: "iPhone",
    fit: "Fanfiction told through chats",
    note: "English interface.",
  },
  {
    name: "TryMyPost",
    href: "https://www.trymypost.com/id/chat",
    platform: "Web",
    fit: "A quick chat or post without signing up",
    note: "Available in Indonesian. Downloads have a small watermark.",
  },
  {
    name: "fakedetail",
    href: "https://fakedetail.com",
    platform: "Web",
    fit: "A single WhatsApp conversation screen",
    note: "Choose an iPhone or Android layout and download an image.",
  },
];

const faqs = [
  {
    q: "Which app works best for chat AUs?",
    a: "For long stories with many characters and apps, try AU Studio. For a quick chat screen, use a web generator like TryMyPost or fakedetail. For writing on an iPhone, try FauxChat.",
  },
  {
    q: "Are there free fake chat apps for AUs?",
    a: "Yes. AU Studio offers all apps and features free during prelaunch. TryMyPost and fakedetail are free without registration. FauxChat and Faker 2 are free with in-app purchases.",
  },
  {
    q: "Can I write chat AUs on Android?",
    a: "Yes. AU Studio and web generators run in Android browsers, though AU Studio is easier to use on a laptop. FauxChat, Faker 2 and MeMi Message are iPhone-only.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      dateModified: "2026-12-14",
      author: { "@type": "Organization", name: "Hubbit", url: "https://hubbit.city" },
      publisher: { "@type": "Organization", name: "Hubbit", url: "https://hubbit.city" },
      mainEntityOfPage: "https://hubbit.city/en/au-writing-apps",
    },
    {
      "@type": "ItemList",
      name: "Apps and websites for writing chat AUs",
      itemListElement: tools.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: t.href })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ComparisonPage() {
  return (
    <ArticlePage
      page="apps"
      lang="en"
      title={TITLE}
      updated={UPDATED}
      jsonLd={jsonLd}
      answer={
        <p>For a chat AU with many characters and apps, try <b>AU Studio</b>. It runs in your browser on a phone or laptop, with menus in English and Indonesian. All features are free during prelaunch. For one quick chat screen, try <b>TryMyPost</b> or <b>fakedetail</b>. If you prefer a dedicated iPhone app, try <b>FauxChat</b>.</p>
      }
    >
      <p>We make AU Studio, so we have a stake in this comparison. We stick to details you can check on each tool’s official page and include our own limitations. Prices and features may change. Check each listing before you choose.</p>

      <h2>Quick comparison</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[560px] text-left text-[15px]">
          <thead className="bg-surface">
            <tr>
              <th className="p-3 font-bold">Tool</th>
              <th className="p-3 font-bold">Platform</th>
              <th className="p-3 font-bold">Best for</th>
              <th className="p-3 font-bold">Notes</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.name} className="border-t border-border align-top">
                <td className="p-3 font-semibold">
                  <a href={t.href} rel={t.href === APP_URL ? undefined : "nofollow noopener"}>
                    {t.name}
                  </a>
                </td>
                <td className="p-3">{t.platform}</td>
                <td className="p-3">{t.fit}</td>
                <td className="p-3">{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How to choose</h2>
      <p>Most chat AUs span multiple screens. Consider five questions before choosing a tool.</p>
      <ol>
        <li><b>How many apps appear in your story?</b> If your characters move from WhatsApp to Instagram to a ride-hailing app, a single-app tool will have you switching generators.</li>
        <li><b>Do characters return?</b> Retyping names and usernames and choosing photos for every screen makes it easy to introduce inconsistencies.</li>
        <li><b>How long is the story?</b> An X thread can run to dozens or hundreds of images. File order and chapters start to matter.</li>
        <li><b>Where do you write?</b> An iPhone app works well for a quick scene. A laptop gives you more room for longer stories.</li>
        <li><b>Which languages and payment options do you need?</b> Check whether the menus are available in your preferred language and whether you can pay with QRIS or an e-wallet.</li>
      </ol>

      <h2>AU Studio</h2>
      <p>AU Studio runs in a browser with a story editor on the left and an iPhone simulator on the right. Set up each character’s name, photo, number and social accounts once. Then build chapters and scenes from blocks such as chats, posts, comments, calls, notifications, lock screens and narration.</p>
      <ul>
        <li>More than 30 app simulations include WhatsApp, iMessage, LINE, Telegram, Instagram, X, TikTok, Facebook, Gojek/Grab and Bumble/Tinder.</li>
        <li>Preview plays the story block by block. Download PNGs sized for X, Instagram, TikTok or YouTube with filenames that follow the story order.</li>
        <li>Until the official launch, every account gets all apps and features free, with up to five workspaces.</li>
        <li><b>Limitations.</b> For batch downloads, use the desktop editor. There is no direct video export yet. For TikTok, record your screen in Preview.</li>
      </ul>
      <p>Read the <Link href="/en/guide">step-by-step guide</Link> or <a href={APP_URL}>open the demo workspace</a>.</p>

      <h2>FauxChat</h2>
      <p>This iPhone app is designed for chatfic and texting AUs. Set up participants, usernames and messages, then export the conversation as an image. The app is in English and free with in-app purchases.</p>

      <h2>Faker 2</h2>
      <p>This iPhone app makes images of conversations in messaging apps such as WhatsApp, Telegram and Snapchat. The developer describes it as entertainment. It does not send real messages.</p>

      <h2>MeMi Message</h2>
      <p>An iPhone app for writing fanfiction through chats.</p>

      <h2>TryMyPost and fakedetail</h2>
      <p>These web generators make individual chat, DM or post screens without registration. TryMyPost has an Indonesian version and adds a small watermark to downloads. With fakedetail you can make WhatsApp chats in iPhone or Android layouts.</p>

      <h2>Use these tools for fiction</h2>
      <p>These tools simulate app screens. Use them for storytelling and label your work as fiction when sharing it. Never use them to fabricate evidence or deceive anyone.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </ArticlePage>
  );
}
