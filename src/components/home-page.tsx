import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { Bubble } from "@/components/bubble";
import { Pricing } from "@/components/pricing";
import { CONTACT, SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TutorialClip } from "@/components/tutorial-clip";
import { homeCopy, type HomeCopy } from "@/content/home";
import { allApps, APP_COUNT, appGroups } from "@/lib/app-catalog";
import { APP_URL, studioUrl, catalogName, HOME, pageAlternates, type Lang } from "@/lib/i18n";
import { OG_IMAGE } from "@/lib/og";
import { SMAU_MAKER } from "@/lib/smau";

/* Each language shows its own sample story: "Reply All" in English, "Unit Sebelah" in Indonesian. */
type Floating = { app: AppIconId; avatar?: string; className: string; delay: number };
type Story = {
  title: string;
  genre: string;
  /** Path without size: -640.webp and -900.webp exist. */
  cover: string;
  characters: { photo: string; name: string; handle: string }[];
  /** AU Studio on a phone (Lite), from scripts/lite-screens.mjs. Each also comes 360 and 540 px wide. */
  liteScreens: string[];
  /** Recording in public/sorotan. */
  clip: string;
  /** The apps most stories lean on, shown large; the rest show as a wall of small icons. */
  featured: AppIconId[];
  /** Decorative notifications around the hero demo, lines from the story (text in the copy). */
  floating: Floating[];
};

const commonApps: AppIconId[] = ["whatsapp", "instagram", "x", "messages", "tiktok", "phone", "lock"];
const stories: Record<Lang, Story> = {
  en: {
    title: "Reply All",
    genre: "Office drama · Slow burn",
    cover: "/demo/office",
    characters: [
      { photo: "/demo/nora.jpg", name: "Nora Hayes", handle: "@norahayes" },
      { photo: "/demo/daniel.jpg", name: "Daniel Reed", handle: "@danielreed" },
    ],
    liteScreens: ["/hp/beranda", "/hp/tulis", "/hp/pratinjau"],
    clip: "demo-blok",
    featured: [...commonApps, "discord"],
    floating: [
      { app: "instagram", avatar: "/demo/daniel.jpg", className: "-left-60 top-20 -rotate-3", delay: 300 },
      { app: "mail", className: "-left-64 bottom-36 rotate-2", delay: 700 },
      { app: "phone", avatar: "/demo/grant.jpg", className: "-right-60 top-12 rotate-3", delay: 500 },
      { app: "threads", avatar: "/demo/priya.jpg", className: "-right-64 bottom-44 -rotate-2", delay: 900 },
    ],
  },
  id: {
    title: "Unit Sebelah",
    genre: "Romcom · Office AU · Neighbours",
    cover: "/demo/cover",
    characters: [
      { photo: "/demo/avKinan.jpg", name: "Kinanti Prameswari", handle: "@kinanprameswari" },
      { photo: "/demo/avBagas.jpg", name: "Bagas Mahendra", handle: "@bagasmahendra" },
    ],
    liteScreens: ["/hp/id/beranda", "/hp/id/tulis", "/hp/id/pratinjau"],
    clip: "demo-blok-id",
    featured: [...commonApps, "bca"],
    floating: [
      { app: "instagram", avatar: "/demo/avBagas.jpg", className: "-left-60 top-20 -rotate-3", delay: 300 },
      { app: "calendar", className: "-left-64 bottom-36 rotate-2", delay: 700 },
      { app: "dating", avatar: "/demo/avBagas.jpg", className: "-right-60 top-12 rotate-3", delay: 500 },
      { app: "threads", avatar: "/demo/avRere.jpg", className: "-right-64 bottom-44 -rotate-2", delay: 900 },
    ],
  },
};

const featuredName = (id: AppIconId) => allApps.find((a) => a.id === id)?.name ?? id;

/* A heading whose key phrase sits in a chat bubble. */
function Title({ parts, tone }: { parts: HomeCopy["hero"]["heading"]; tone?: "coral" }) {
  const [before, bubble, after] = parts;
  return (
    <>
      {before}
      <Bubble tone={tone}>{bubble}</Bubble>
      {after}
    </>
  );
}

/* A story timestamp with a line from the demo story, as the studio's timeline shows it. */
function StoryTime({ time, children }: { time: string; children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface py-1 pr-4 pl-1 text-sm shadow-card">
      <span className="rounded-full bg-coral-soft px-2.5 py-0.5 font-bold tabular-nums text-[oklch(0.48_0.17_28)]">{time}</span>
      <span className="font-serif text-foreground/80 italic">{children}</span>
    </p>
  );
}

/** Metadata for one language's home page, with hreflang links to the other. */
export function homeMetadata(lang: Lang): Metadata {
  const m = homeCopy[lang].meta;
  return {
    title: m.title,
    description: m.description,
    alternates: pageAlternates("home", lang),
    openGraph: { siteName: "AU Studio by Hubbit", title: m.ogTitle, description: m.ogDescription, url: HOME[lang], locale: m.locale, type: "website", images: [OG_IMAGE] },
  };
}

/* Structured data: what AU Studio is, who makes it, and the FAQ below. No ratings: there are none to show. */
function structuredData(t: HomeCopy) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://hubbit.city/#hubbit",
        name: "Hubbit",
        url: "https://hubbit.city",
        logo: "https://hubbit.city/icon.png",
        email: CONTACT.email,
        telephone: CONTACT.phone,
        address: { "@type": "PostalAddress", addressLocality: "Karet, Setiabudi", addressRegion: "Jakarta Selatan", addressCountry: "ID" },
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: CONTACT.phone, email: CONTACT.email, availableLanguage: ["id", "en"] },
      },
      {
        "@type": "WebSite",
        "@id": "https://hubbit.city/#website",
        name: "AU Studio by Hubbit",
        url: "https://hubbit.city",
        inLanguage: ["id-ID", "en"],
        publisher: { "@id": "https://hubbit.city/#hubbit" },
      },
      {
        "@type": "SoftwareApplication",
        name: "AU Studio",
        url: APP_URL,
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        inLanguage: t.jsonLd.inLanguage,
        description: t.jsonLd.appDescription,
        offers: { "@type": "Offer", price: "0", priceCurrency: "IDR", description: t.jsonLd.offer },
        publisher: { "@id": "https://hubbit.city/#hubbit" },
      },
      {
        "@type": "FAQPage",
        inLanguage: t.jsonLd.inLanguage,
        mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

/** `demo` comes from the page, so each language only loads its own story. */
export function HomePage({ lang, demo }: { lang: Lang; demo: React.ReactNode }) {
  const t = homeCopy[lang];
  const story = stories[lang];
  const otherApps = allApps.filter((a) => !story.featured.includes(a.id));
  const coverSizes = `${story.cover}-640.webp 640w, ${story.cover}-900.webp 900w`;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(t)).replace(/</g, "\\u003c") }} />
      <a
        href="#isi"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2"
      >
        {t.skip}
      </a>

      <SiteHeader home="top" lang={lang} links={t.nav} />

      <main id="isi">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-5 pt-14 text-center md:pt-20">
          <StoryTime time={t.hero.time}>{t.hero.line}</StoryTime>
          <h1 className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.1] font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl">
            <Title parts={t.hero.heading} />
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {t.hero.lead}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={studioUrl(lang, "start")}
              className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white shadow-[0_8px_24px_oklch(0.6_0.19_28/0.35)] transition-transform hover:-translate-y-0.5"
            >
              {t.hero.start}
            </a>
            <a
              href="#demo"
              className="flex min-h-13 items-center rounded-2xl border-2 border-border bg-surface px-6 text-lg font-bold hover:border-brand hover:text-brand"
            >
              {t.hero.demo}
            </a>
          </div>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            <b className="text-foreground">{t.hero.freeNote[0]}</b> · {t.hero.freeNote[1]}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            {t.hero.guestNote}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{t.studioNote}</p>

          <div role="group" className="mt-8 flex flex-wrap justify-center gap-2.5" aria-label={t.hero.iconsLabel}>
            {(["whatsapp", "instagram", "x", "tiktok", "messages", "line", "threads", "telegram", "facetime", "dating"] as AppIconId[]).map(
              (id, i) => (
                <span key={id} className="pop-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <AppIcon app={id} size={40} />
                </span>
              ),
            )}
          </div>
        </section>

        {/* Demo, framed by a colour band and notifications from the story. */}
        <section id="demo" className="relative mt-14 px-3 sm:px-5">
          <div
            aria-hidden
            className="absolute inset-x-0 top-24 bottom-0 -z-10 bg-brand-soft [clip-path:polygon(0_6%,100%_0,100%_100%,0_100%)]"
          />
          <div className="relative mx-auto max-w-4xl pb-20">
            <div aria-hidden className="hidden min-[1400px]:block">
              {story.floating.map((n, i) => (
                <div
                  key={n.app}
                  className={`pop-in absolute z-10 flex w-56 items-center gap-3 rounded-2xl border border-border bg-surface/95 p-3 text-left shadow-float ${n.className}`}
                  style={{ animationDelay: `${n.delay}ms` }}
                >
                  {n.avatar ? (
                    <span className="relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
                      <img src={n.avatar} alt="" className="size-9 rounded-full object-cover" />
                      <span className="absolute -right-1 -bottom-1">
                        <AppIcon app={n.app} size={16} />
                      </span>
                    </span>
                  ) : (
                    <AppIcon app={n.app} size={36} />
                  )}
                  <span className="min-w-0">
                    <span className="block text-xs font-bold">{t.floating[i].title}</span>
                    <span className="block text-[13px] leading-snug text-muted-foreground">{t.floating[i].body}</span>
                  </span>
                </div>
              ))}
            </div>
            {demo}
            <p className="mt-4 text-center text-sm font-medium text-muted-foreground">
              {t.demoCaption[0]}
              <b className="text-foreground">{t.demoCaption[1]}</b>
              {t.demoCaption[2]}
            </p>
          </div>
        </section>

        {/* The phone editor (AU Studio Lite; studio links open it on a phone). Real screens from scripts/lite-screens.mjs, not mockups. */}
        <section id="hp" className="mx-auto max-w-6xl px-5 pt-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div>
              <StoryTime time={t.phone.time}>{t.phone.line}</StoryTime>
              <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                <Title parts={t.phone.heading} tone="coral" />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {t.phone.lead}
              </p>
              <ul className="mt-7 flex flex-col gap-3">
                {t.phone.points.map(([title, body]) => (
                  <li key={title} className="flex gap-3">
                    <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-coral" />
                    <span>
                      <span className="block font-bold">{title}</span>
                      <span className="block leading-snug text-muted-foreground">{body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div aria-hidden className="absolute inset-x-6 top-10 bottom-0 -z-10 rounded-[36px] bg-brand-soft" />
              <ul className="flex items-end justify-center gap-3 px-2 pb-8 sm:gap-5">
                {story.liteScreens.map((src, i) => (
                  <li key={src} className={i === 1 ? "w-[38%] max-w-60 shrink-0" : "w-[31%] max-w-50 shrink-0 max-sm:translate-y-0 sm:-translate-y-6"}>
                    <figure>
                      {/* Bezel and corners in container units: the same shape as an iPhone at any width (about 14% corner, 3% bezel). */}
                      <div className="@container">
                      <div className="overflow-hidden rounded-[14cqw] border-[length:3.2cqw] border-[oklch(0.23_0.035_275)] bg-surface shadow-float">
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export, screenshot is pre-sized */}
                        <img src={`${src}.webp`} srcSet={`${src}-360.webp 360w, ${src}-540.webp 540w, ${src}.webp 780w`} sizes={i === 1 ? "(min-width: 640px) 240px, 38vw" : "(min-width: 640px) 200px, 31vw"} alt={t.phone.screens[i].alt} width={780} height={1688} loading="lazy" className="block aspect-[390/844] w-full object-cover" />
                      </div>
                      </div>
                      <figcaption className="mt-3 text-center text-xs leading-tight font-bold text-balance sm:text-sm sm:whitespace-nowrap">{t.phone.screens[i].label}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Real screen recordings of the studio (scripts/tutorial/highlights.mjs), not mockups. */}
        <section id="rekaman" className="mx-auto max-w-6xl px-5 pt-24">
          <div className="max-w-3xl">
            <h2 className="text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              <Title parts={t.recording.heading} />
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {t.recording.lead}
            </p>
          </div>
          <article className="mt-10 overflow-hidden rounded-[28px] border border-border bg-surface p-3 shadow-card">
            <div className="overflow-hidden rounded-[20px] border border-border">
              <TutorialClip dir="sorotan" name={story.clip} lang={lang} label={t.recording.clipLabel} />
            </div>
            <div className="grid gap-5 px-3 pt-4 pb-2 md:grid-cols-[1fr_1.4fr] md:items-start">
              <div>
                <h3 className="text-lg font-extrabold">{t.recording.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {t.recording.body}
                </p>
              </div>
              <ol className="grid gap-2 text-sm sm:grid-cols-2">
                {t.recording.steps.map(([title, body], i) => (
                  <li key={title} className="flex gap-2.5 rounded-2xl bg-background px-3 py-2.5">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white tabular-nums">{i + 1}</span>
                    <span className="min-w-0">
                      <span className="block font-bold">{title}</span>
                      <span className="block leading-snug text-muted-foreground">{body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </section>

        {/* Apps as home-screen folders. */}
        <section id="aplikasi" className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-3xl">
            <StoryTime time={t.apps.time}>{t.apps.line}</StoryTime>
            <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              <Title parts={t.apps.heading} tone="coral" />
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {t.apps.lead}
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {story.featured.map((id) => (
              <li key={id} className="group flex flex-col gap-3 rounded-3xl border border-border bg-surface p-4 shadow-card sm:p-5">
                <span className="transition-transform group-hover:-translate-y-1">
                  <AppIcon app={id} size={52} />
                </span>
                <span>
                  <span className="block font-extrabold">{t.apps.featured[id]?.name ?? featuredName(id)}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{t.apps.featured[id]?.use}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-8 rounded-[28px] bg-brand-soft p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
            <div>
              <p className="text-5xl font-extrabold tracking-tight tabular-nums sm:text-6xl">
                +{otherApps.length} <span className="text-2xl sm:text-3xl">{t.apps.more(otherApps.length)}</span>
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {t.apps.total(APP_COUNT)}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
                {appGroups.map((g) => (
                  <li key={g.title} className="rounded-full bg-surface px-3 py-1.5">
                    {catalogName(g.title, lang)} <span className="text-muted-foreground tabular-nums">{g.apps.length}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul aria-label={t.apps.othersLabel} className="grid grid-cols-6 place-items-center gap-2 md:grid-cols-11 md:gap-2.5">
              {otherApps.map((a) => (
                <li key={a.id} className="transition-transform hover:-translate-y-1">
                  <AppIcon app={a.id} size={40} title={catalogName(a.name, lang)} />
                </li>
              ))}
            </ul>
          </div>

          {/* The SMAU pages exist in English only. */}
          {lang === "en" && (
            <p className="mt-8 text-lg leading-relaxed">
              Writing a social media AU?{" "}
              <Link href={SMAU_MAKER} className="font-semibold text-brand underline underline-offset-4">
                See how AU Studio works as a SMAU maker
              </Link>
              .
            </p>
          )}
        </section>

        {/* How a story is organised, each part shown with the sample story's own content. */}
        <section className="bg-surface py-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-3xl">
              <StoryTime time={t.structure.time}>{t.structure.line}</StoryTime>
              <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
                <Title parts={t.structure.heading} />
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {t.structure.lead}
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-6">
              {/* Project */}
              <article className="flex flex-col rounded-[28px] border border-border bg-background p-7 md:col-span-2 md:row-span-2">
                <h3 className="text-sm font-bold text-brand">{t.structure.workspace.title}</h3>
                <p className="mt-2 text-lg leading-snug font-semibold">{t.structure.workspace.body}</p>
                <div className="mt-6 overflow-hidden rounded-2xl bg-surface shadow-card md:mt-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
                  <img src={`${story.cover}-900.webp`} srcSet={coverSizes} sizes="(min-width: 768px) 520px, 85vw" alt={t.structure.workspace.coverAlt} width={900} height={600} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  <div className="p-4">
                    <p className="font-serif text-2xl italic">{story.title}</p>
                    <p className="text-xs text-muted-foreground">{story.genre}</p>
                    <p className="mt-3 flex flex-wrap gap-1.5 text-xs font-bold">
                      {t.structure.workspace.stats.map((stat) => (
                        <span key={stat} className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">
                          {stat}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </article>

              {/* Chapters & scenes */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-4">
                <h3 className="text-sm font-bold text-brand">{t.structure.chapters.title}</h3>
                <p className="mt-2 text-lg leading-snug font-semibold">{t.structure.chapters.body}</p>
                <ol className="mt-5 grid gap-2 sm:grid-cols-3">
                  {t.structure.chapters.list.map(([n, title, scenes]) => (
                    <li key={n} className="rounded-2xl bg-surface p-4 shadow-card">
                      <p className="text-xs font-bold text-muted-foreground">{n}</p>
                      <p className="font-bold">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{scenes}</p>
                    </li>
                  ))}
                </ol>
              </article>

              {/* Characters */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-2">
                <h3 className="text-sm font-bold text-brand">{t.structure.characters.title}</h3>
                <p className="mt-2 font-semibold leading-snug">{t.structure.characters.body}</p>
                <ul className="mt-5 flex flex-col gap-2">
                  {story.characters.map((c) => (
                    <li key={c.handle} className="flex items-center gap-3 rounded-2xl bg-surface p-2.5 shadow-card">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, photo is pre-sized */}
                      <img src={c.photo} alt="" className="size-9 rounded-full object-cover" />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold">{c.name}</span>
                        <span className="block text-xs text-muted-foreground">{c.handle}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Blocks */}
              <article className="rounded-[28px] border border-border bg-background p-7 md:col-span-2">
                <h3 className="text-sm font-bold text-brand">{t.structure.blocks.title}</h3>
                <p className="mt-2 font-semibold leading-snug">{t.structure.blocks.body}</p>
                <div className="mt-5 flex -space-x-2">
                  {(["whatsapp", "instagram", "phone", "facetime", "notification", "lock", "narration"] as AppIconId[]).map((id) => (
                    <span key={id} className="rounded-[12px] ring-3 ring-background">
                      <AppIcon app={id} size={40} />
                    </span>
                  ))}
                </div>
              </article>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.structure.extras.map(([emoji, title, text]) => (
                <li key={title} className="flex gap-3 rounded-2xl bg-background p-4">
                  <span aria-hidden className="text-2xl">
                    {emoji}
                  </span>
                  <span>
                    <span className="block font-bold">{title}</span>
                    <span className="block text-sm text-muted-foreground">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="harga" className="mx-auto max-w-6xl px-5 py-24">
          <div className="max-w-3xl">
            <StoryTime time={t.pricing.time}>{t.pricing.line}</StoryTime>
            <h2 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl">
              <Title parts={t.pricing.heading} tone="coral" />
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {t.pricing.lead}
            </p>
          </div>
          <Pricing lang={lang} />
        </section>

        {/* FAQ as a chat: the question is the reader's bubble, the answer replies. */}
        <section id="tanya" className="mx-auto max-w-3xl px-5 py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
            <Title parts={t.faqTitle} tone="coral" />
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground">{t.faqLead}</p>
          <div className="mt-12 flex flex-col gap-4">
            {t.faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="ml-auto flex min-h-12 w-fit max-w-[85%] cursor-pointer list-none items-center gap-3 rounded-3xl rounded-br-md bg-brand px-5 py-3 font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="text-lg leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-2 flex max-w-[90%] items-end gap-2">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-surface shadow-card">
                    <Image unoptimized src="/logomark-144.webp" alt="" width={20} height={20} className="size-5" />
                  </span>
                  <p className="rounded-3xl rounded-bl-md bg-surface px-5 py-3 leading-relaxed shadow-card">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Closing */}
        <section className="px-3 pb-6 sm:px-5">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[36px] bg-[oklch(0.23_0.035_275)] text-white md:grid-cols-[1.1fr_1fr]">
            <div className="px-7 py-14 sm:px-14 sm:py-20">
              <p className="max-w-xl font-serif text-3xl leading-snug text-balance italic sm:text-4xl">
                {t.closing.quote}
              </p>
              <a
                href={studioUrl(lang, "start")}
                className="mt-9 inline-flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5"
              >
                {t.closing.cta}
              </a>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
            <img src={`${story.cover}-900.webp`} srcSet={coverSizes} sizes="(min-width: 768px) 670px, 100vw" alt="" width={900} height={600} loading="lazy" className="h-64 w-full object-cover md:h-full" />
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
