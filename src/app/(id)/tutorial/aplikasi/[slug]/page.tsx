import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "@/lib/og";
import { AppIcon } from "@/components/app-icon/AppIcon";
import { StepList } from "@/components/tutorial/step-list";
import { WithToc } from "@/components/tutorial/on-this-page";
import { anchorFor } from "@/lib/slug";
import { JsonLd, videoLd } from "@/lib/tutorial-seo";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { YouTubeVideo } from "@/components/tutorial/youtube-video";
import { appPath, lessonPath, readyApps } from "@/content/tutorial";

export const dynamicParams = false;
export const generateStaticParams = () => readyApps.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

const titleOf = (name: string) => `Cara bikin fake chat ${name}: semua fiturnya`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = readyApps.find((a) => a.slug === slug);
  if (!app) return {};
  const path = appPath(app.slug);
  return {
    title: `${titleOf(app.name)} · Tutorial AU Studio`,
    description: app.summary,
    alternates: { canonical: path },
    openGraph: { title: titleOf(app.name), description: app.summary, url: path, images: [OG_IMAGE] },
  };
}

export default async function AppPage({ params }: Props) {
  const { slug } = await params;
  const app = readyApps.find((a) => a.slug === slug);
  if (!app?.sections) notFound();
  const sections = app.sections;
  const others = readyApps.filter((a) => a.slug !== app.slug);
  // Sections keep their block type as anchor (the editor links to #<block-type>); steps get their heading.
  const used = new Set(sections.map((section) => section.id));
  const stepIds = sections.map((section) => section.steps.map((step) => anchorFor(step.title, used, section.title)));
  const toc = sections.map((section, i) => ({
    id: section.id,
    title: section.title,
    children: section.steps.map((step, j) => ({ id: stepIds[i][j], title: step.title })),
  }));

  return (
    <TutorialFrame
      crumbs={[
        ["/tutorial", "Tutorial"],
        ["/tutorial/aplikasi", "Seri aplikasi"],
      ]}
    >
      <div className="flex items-center gap-5">
        <AppIcon app={app.icons[0]} size={72} />
        <h1 className="max-w-3xl text-4xl leading-[1.15] font-extrabold tracking-tight text-balance sm:text-5xl">{titleOf(app.name)}</h1>
      </div>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {app.summary} Langkahnya dari versi laptop. Di HP, bloknya sama. Belum pernah menambah blok? Lihat dulu{" "}
        <Link href={lessonPath("cara-bikin-chat-pertama")} className="font-semibold text-brand underline underline-offset-2">
          materi chat pertama
        </Link>
        .
      </p>

      <div className="mt-12">
        <WithToc items={toc}>
          {app.youtube && (
            <div className="mb-14 max-w-3xl">
              <YouTubeVideo id={app.youtube} />
              <JsonLd graph={[videoLd(app.youtube, app.summary ?? titleOf(app.name))]} />
            </div>
          )}
          {sections.map((section, i) => (
            <section key={section.id} aria-labelledby={section.id} className={i ? "mt-20" : ""}>
              <h2 id={section.id} className="mb-8 scroll-mt-16 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {section.title}
              </h2>
              <StepList steps={section.steps} ids={stepIds[i]} />
            </section>
          ))}
        </WithToc>
      </div>

      <section aria-labelledby="aplikasi-lain" className="mt-20 border-t border-border pt-8">
        <h2 id="aplikasi-lain" className="text-xl font-extrabold">
          Aplikasi lain
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link href={appPath(other.slug)} className="flex min-h-11 items-center gap-2 rounded-full border border-border py-1.5 pr-4 pl-1.5 font-semibold hover:border-brand hover:text-brand">
                <AppIcon app={other.icons[0]} size={30} />
                {other.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/tutorial/aplikasi" className="flex min-h-11 items-center rounded-full px-4 font-semibold text-brand hover:underline">
              Semua aplikasi →
            </Link>
          </li>
        </ul>
      </section>
    </TutorialFrame>
  );
}
