import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleLd, breadcrumbLd, howToLd, JsonLd, TUTORIAL_UPDATED, tutorialMetadata, videoLd } from "@/lib/tutorial-seo";
import { DeviceTabs, type DevicePanel } from "@/components/tutorial/device-tabs";
import { anchorFor } from "@/lib/slug";
import { StepList } from "@/components/tutorial/step-list";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { YouTubeVideo } from "@/components/tutorial/youtube-video";
import { lessons, tutorialLessons, lessonPath, type Device, type DeviceGuide } from "@/content/tutorial";
import { tutorialHref } from "@/content/tutorial";
import type { Lang } from "@/lib/i18n";
import { PLAYLISTS } from "@/content/tutorial/videos";


const formatDate = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const generateStaticParams = () => lessons.map((l) => ({ slug: l.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function lessonMetadata({ params }: Props, lang: Lang): Promise<Metadata> {
  const { slug } = await params;
  const lesson = tutorialLessons(lang).find((l) => l.slug === slug);
  if (!lesson) return {};
  return tutorialMetadata({ title: lesson.heading, description: lesson.description, path: lessonPath(lesson.slug), keywords: lesson.keywords, lang });
}

export const generateMetadata = (props: Props) => lessonMetadata(props, "id");

/* One device's version: its video (once uploaded), its steps, and its headings for "Di halaman ini". */
function devicePanel(guide: DeviceGuide, device: Device, source: DeviceGuide, used: Set<string>, lang: Lang): DevicePanel {
  // HP anchors start with "hp-", so the laptop ones keep the plain heading ("#karakter-baru").
  const ids = source.steps.map((step) => anchorFor(device === "hp" ? `HP ${step.title}` : step.title, used));
  return {
    toc: guide.steps.map((step, i) => ({ id: ids[i], title: step.title })),
    content: (
      <>
        {guide.youtube && (
          <div className="mb-10 max-w-3xl">
            <YouTubeVideo id={guide.youtube} lang={lang} />
            <a href={PLAYLISTS[device]} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:underline" rel="noopener">
              {lang === "en" ? `Watch all ${device === "hp" ? "phone" : "laptop"} episodes on YouTube →` : `Tonton semua episode versi ${device === "hp" ? "HP" : "laptop"} di YouTube →`}
            </a>
          </div>
        )}
        <StepList steps={guide.steps} ids={ids} device={device} lang={lang} />
      </>
    ),
  };
}

/* Shared layout for the Indonesian and English tutorial pages. */
export function LessonView({ slug, lang }: { slug: string; lang: Lang }) {
  const index = lessons.findIndex((l) => l.slug === slug);
  if (index < 0) notFound();
  const localized = tutorialLessons(lang);
  const lesson = localized[index];
  const prev = localized[index - 1];
  const next = localized[index + 1];
  const en = lang === "en";
  const path = lessonPath(lesson.slug);
  const used = new Set<string>();
  const panels = {
    laptop: devicePanel(lesson.laptop, "laptop", lessons[index].laptop, used, lang),
    hp: lesson.hp && devicePanel(lesson.hp, "hp", lessons[index].hp!, used, lang),
  };
  const crumbs: [string, string][] = [
    ["/tutorial", "Tutorial"],
    ["/tutorial/dasar", en ? "Basic series" : "Seri dasar"],
  ];
  const howTo = (guide: DeviceGuide, panel: DevicePanel, device: string) =>
    howToLd({
      name: `${lesson.heading} (${device})`,
      description: lesson.description,
      path,
      lang,
      steps: guide.steps.map((step, i) => ({ id: panel.toc[i].id, title: step.title, text: step.text })),
    });

  return (
    <TutorialFrame crumbs={crumbs} path={path} lang={lang}>
      <JsonLd
        graph={[
          breadcrumbLd([...crumbs, [path, lesson.title]], lang),
          articleLd({ title: lesson.heading, description: lesson.description, path, keywords: lesson.keywords, lang }),
          howTo(lesson.laptop, panels.laptop, "laptop"),
          ...(lesson.hp && panels.hp ? [howTo(lesson.hp, panels.hp, en ? "phone" : "HP")] : []),
          ...[lesson.laptop.youtube, lesson.hp?.youtube].filter((id): id is string => !!id).map((id) => videoLd(id, lesson.description)),
        ]}
      />
      <article>
        <p className="text-sm font-bold tracking-wide text-coral uppercase">
          {en ? `Basic series · Lesson ${index + 1} of ${lessons.length}` : `Seri dasar · Materi ${index + 1} dari ${lessons.length}`}
        </p>
        <h1 className="mt-2 max-w-3xl text-[1.75rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">{lesson.heading}</h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          {en ? "Last updated" : "Terakhir diperbarui"} <time dateTime={TUTORIAL_UPDATED}>{formatDate(TUTORIAL_UPDATED, lang)}</time> · {en ? (lesson.hp ? "Laptop and phone versions" : "Laptop version") : (lesson.hp ? "Versi laptop dan HP" : "Versi laptop")}
        </p>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{lesson.intro}</p>

        <div className="mt-10">
          <DeviceTabs panels={panels} lang={lang} />
        </div>
      </article>

      <nav aria-label={en ? "Other lessons" : "Materi lain"} className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={tutorialHref(lessonPath(prev.slug), lang)} className="group rounded-2xl border border-border p-5 hover:border-brand">
            <span className="text-sm font-semibold text-muted-foreground">← {en ? "Lesson" : "Materi"} {index}</span>
            <span className="mt-1 block text-lg font-extrabold group-hover:text-brand">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={tutorialHref(lessonPath(next.slug), lang)} className="group rounded-2xl border border-border p-5 text-right hover:border-brand">
            <span className="text-sm font-semibold text-muted-foreground">{en ? "Lesson" : "Materi"} {index + 2} →</span>
            <span className="mt-1 block text-lg font-extrabold group-hover:text-brand">{next.title}</span>
          </Link>
        ) : (
          <Link href={tutorialHref("/tutorial/aplikasi", lang)} className="group rounded-2xl border border-border p-5 text-right hover:border-brand">
            <span className="text-sm font-semibold text-muted-foreground">{en ? "Next" : "Lanjut"} →</span>
            <span className="mt-1 block text-lg font-extrabold group-hover:text-brand">{en ? "App series" : "Seri aplikasi"}</span>
          </Link>
        )}
      </nav>
    </TutorialFrame>
  );
}
