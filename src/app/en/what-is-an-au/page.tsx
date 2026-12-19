import { pageAlternates } from "@/lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePage } from "@/components/article-page";
import { OG_IMAGE } from "@/lib/og";

const TITLE = "What is an AU? Alternate universes and fanfiction terms";
const DESCRIPTION = "Learn how alternate universe stories work on X, what chatfic means and how writers use angst, fluff, POV and other fanfiction terms.";
const UPDATED = "14 December 2026";

export const metadata: Metadata = {
  title: `${TITLE} · AU Studio`,
  description: DESCRIPTION,
  alternates: pageAlternates("glossary", "en"),
  openGraph: { locale: "en_US", title: TITLE, description: DESCRIPTION, url: "/en/what-is-an-au", images: [OG_IMAGE] },
};

const terms: { term: string; meaning: string }[] = [
  { term: "AU (alternate universe)", meaning: "A story that gives familiar characters a different world, job or situation. An idol might live next door or work in the same office as the narrator." },
  { term: "X AU / Twitter AU", meaning: "An AU posted as a thread on X (formerly Twitter). Short passages of prose alternate with images, often chats or social media screenshots made by the writer." },
  { term: "Chatfic / social media AU", meaning: "A story told mainly through app screens, including WhatsApp chats, Instagram DMs, tweets, comments and notifications. Writers also call these chat AUs or socmed AUs." },
  { term: "Narration", meaning: "Prose between chat images that sets the mood, marks the time or reveals a character’s thoughts." },
  { term: "POV (point of view)", meaning: "The perspective readers follow. In a chat AU, this usually determines whose phone they see." },
  { term: "OC (original character)", meaning: "A character invented by the writer, independent of an existing character or idol." },
  { term: "Angst", meaning: "A genre that focuses on sadness, inner conflict or heartbreak." },
  { term: "Fluff", meaning: "A sweet, light story with little conflict." },
  { term: "Hurt/comfort", meaning: "One character feels hurt or upset and another comforts or cares for them." },
  { term: "Time skip", meaning: "A signal that the story jumps to a different time, such as “three days later.”" },
  { term: "Fake chat", meaning: "A fictional conversation a writer creates to look like a chat in a messaging app." },
];

const sources: { label: string; href: string }[] = [
  { label: "Fanlore: Socmed AU", href: "https://fanlore.org/wiki/Socmed_AU" },
  { label: "Bandung Bergerak: Habis Wattpad terbitlah Alternate Universe (AU)", href: "https://bandungbergerak.id/article/detail/15800/mahasiswa-bersuara-habis-wattpad-terbitlah-alternate-universe-au" },
  { label: "Kompasiana: Wattpad vs Alternate Universe (Twitter) di Indonesia", href: "https://www.kompasiana.com/gracepintaomas9946/62a02159bb4486617c4fa7b2/wattpad-vs-alternate-universe-twitter-di-indonesia" },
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
      mainEntityOfPage: "https://hubbit.city/en/what-is-an-au",
      citation: sources.map((s) => s.href),
    },
    {
      "@type": "DefinedTermSet",
      name: "Alternate universe glossary",
      hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.meaning })),
    },
  ],
};

export default function AuGlossaryPage() {
  return (
    <ArticlePage
      page="glossary"
      lang="en"
      title={TITLE}
      updated={UPDATED}
      jsonLd={jsonLd}
      answer={
        <p><b>AU stands for alternate universe.</b> Writers take familiar characters, often idols or fan favorites, and imagine them in a different world or situation. In Indonesia, writers often post AUs on X (Twitter) as threads combining prose with chat screenshots they create themselves.</p>
      }
    >
      <h2>From Wattpad to X</h2>
      <p>Alternate universes have a long history in fanfiction. According to Fanlore, the social media format, often called a socmed AU, grew in popularity on X after a BTS AU went viral in January 2018.</p>
      <p>In Indonesia, many writers moved from Wattpad to X. An AU might span hundreds of tweets, a short thread or a single post. Some popular stories later became print novels. On X, likes and reposts help stories spread, and readers can encounter any post on its own.</p>

      <h2>Common AU terms</h2>
      <dl className="mt-4 flex flex-col gap-4">
        {terms.map((t) => (
          <div key={t.term} className="rounded-2xl bg-surface p-4">
            <dt className="font-bold">{t.term}</dt>
            <dd className="mt-1 leading-relaxed text-muted-foreground">{t.meaning}</dd>
          </div>
        ))}
      </dl>

      <h2>How to start writing a chat AU</h2>
      <ol>
        <li>Choose your characters and setting. Who are they in this universe? Which apps do they use?</li>
        <li>Divide the story into chapters and scenes. Decide whose phone readers see in each scene.</li>
        <li>Write chats, posts and notifications, weaving narration between them.</li>
        <li>Download the images in order and publish them as a thread.</li>
      </ol>
      <p>AU Studio follows this workflow. Read the <Link href="/en/guide">step-by-step guide</Link> or <Link href="/en/au-writing-apps">compare tools for writing AUs</Link>.</p>

      <h2>Sources</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} rel="noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </ArticlePage>
  );
}
