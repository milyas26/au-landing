import Link from "next/link";
import type { Metadata } from "next";
import { BASE, breadcrumbLd, JsonLd, tutorialMetadata } from "@/lib/tutorial-seo";
import { Bubble } from "@/components/bubble";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { lessons, tutorialLessons, lessonPath } from "@/content/tutorial";
import { tutorialHref } from "@/content/tutorial";
import type { Lang } from "@/lib/i18n";

const TITLE = "Cara bikin AU chat dari nol: seri dasar AU Studio";
const DESCRIPTION = `${lessons.length} materi cara membuat AU chat dari nol: workspace, karakter, bab dan scene, fake chat, narasi, sampai mengunduh satu bab. Versi laptop dan HP.`;

export const metadata: Metadata = tutorialMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/tutorial/dasar",
  type: "website",
  keywords: ["cara bikin au chat", "cara membuat au chat", "cara bikin au", "cara bikin fake chat untuk au", "tutorial au"],
});

export const englishMetadata: Metadata = tutorialMetadata({
  title: "How to make AU chats from scratch: AU Studio basics",
  description: "Learn to make AU chats in nine lessons, from workspaces, characters and scenes to fake chats, narration and chapter downloads. For laptop and phone.",
  path: "/tutorial/dasar",
  keywords: ["how to make AU chat", "AU tutorial", "how to make fake chat", "AU Studio"],
  type: "website",
  lang: "en",
});
export function BasicSeriesPage({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const lessons = tutorialLessons(lang);
  return (
    <TutorialFrame crumbs={[["/tutorial", "Tutorial"]]} path={"/tutorial/dasar"} lang={lang}>
      <JsonLd
        graph={[
          breadcrumbLd([
            ["/tutorial", "Tutorial"],
            ["/tutorial/dasar", en ? "Basic series" : "Seri dasar"],
          ], lang),
          {
            "@type": "Course",
            name: en ? "How to make AU chats from scratch: AU Studio basics" : TITLE,
            description: en ? englishMetadata.description : DESCRIPTION,
            url: BASE + tutorialHref("/tutorial/dasar", lang),
            inLanguage: en ? "en" : "id-ID",
            isAccessibleForFree: true,
            provider: { "@type": "Organization", name: "Hubbit", url: BASE },
            hasPart: lessons.map((lesson) => ({ "@type": "TechArticle", headline: lesson.heading, url: BASE + tutorialHref(lessonPath(lesson.slug), lang) })),
          },
          {
            "@type": "ItemList",
            itemListElement: lessons.map((lesson, i) => ({ "@type": "ListItem", position: i + 1, name: lesson.heading, url: BASE + tutorialHref(lessonPath(lesson.slug), lang) })),
          },
        ]}
      />
      <h1 className="max-w-4xl text-[2rem] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {en ? "Make AU chats " : "Cara bikin AU chat "}<Bubble>{en ? "from scratch." : "dari nol."}</Bubble>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
        {en ? `This basic series teaches you how to make AU chats in AU Studio in ${lessons.length} lessons, from opening the studio to preparing a chapter for an X (Twitter) thread, TikTok carousel or Instagram post. Follow the lessons in order. We use the story ` : `Seri dasar ini mengajarkan cara membuat AU chat di AU Studio dalam ${lessons.length} materi, dari membuka studio sampai satu bab fake chat siap diunggah sebagai thread X (Twitter), carousel TikTok, atau post Instagram. Ikuti dari atas ke bawah. Contohnya cerita `}
        <span className="font-serif text-foreground/80 italic">Unit Sebelah</span>{en ? " (The Unit Next Door). Kinan’s martabak is delivered to Bagas, a neighbor she has never met. Each lesson has laptop and phone versions, complete with videos and screenshots." : ": martabak Kinan nyasar ke unit Bagas, tetangga yang belum pernah ia temui. Tiap materi punya versi laptop dan HP, lengkap dengan video dan screenshot."}
      </p>

      <ol className="mt-12 divide-y divide-border border-y border-border">
        {lessons.map((lesson, i) => (
          <li key={lesson.slug}>
            <Link href={tutorialHref(lessonPath(lesson.slug), lang)} className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 py-6 sm:grid-cols-[3.5rem_1fr]">
              <span className="text-2xl font-extrabold text-coral tabular-nums sm:text-3xl">{i + 1}</span>
              <span>
                <span className="block text-xl font-extrabold tracking-tight group-hover:text-brand sm:text-2xl">{lesson.heading}</span>
                <span className="mt-1 block leading-relaxed text-muted-foreground">{lesson.description}</span>
                <span className="mt-2 block text-sm font-semibold text-foreground/60">{lesson.hp ? (en ? "Laptop · Phone" : "Laptop · HP") : "Laptop"}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </TutorialFrame>
  );
}
