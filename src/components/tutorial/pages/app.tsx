import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "@/lib/og";
import { AppIcon } from "@/components/app-icon/AppIcon";
import { StepList } from "@/components/tutorial/step-list";
import { WithToc } from "@/components/tutorial/on-this-page";
import { anchorFor } from "@/lib/slug";
import { articleLd, breadcrumbLd, howToLd, JsonLd, TUTORIAL_UPDATED, tutorialMetadata, videoLd } from "@/lib/tutorial-seo";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { YouTubeVideo } from "@/components/tutorial/youtube-video";
import { appPath, lessonPath, readyApps, tutorialApps, type AppTutorial } from "@/content/tutorial";
import { tutorialHref } from "@/content/tutorial";
import type { Lang } from "@/lib/i18n";

export const generateStaticParams = () => readyApps.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

/* Apps not yet given their SEO pass (heading, description…) fall back to these. */
const headingOf = (app: AppTutorial) => app.heading ?? `Cara bikin fake chat ${app.name}: semua fiturnya`;
const descriptionOf = (app: AppTutorial) => app.description ?? app.summary ?? headingOf(app);
const formatDate = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === "en" ? "en-US" : "id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function appMetadata({ params }: Props, lang: Lang): Promise<Metadata> {
  const { slug } = await params;
  const app = tutorialApps(lang).find((a) => a.slug === slug);
  if (!app) return {};
  const path = appPath(app.slug);
  if (app.heading) return tutorialMetadata({ title: headingOf(app), description: descriptionOf(app), path, keywords: app.keywords, lang });
  return {
    title: `${headingOf(app)} · Tutorial AU Studio`,
    description: descriptionOf(app),
    alternates: { canonical: path },
    openGraph: { title: headingOf(app), description: descriptionOf(app), url: path, images: [OG_IMAGE] },
  };
}

export const generateMetadata = (props: Props) => appMetadata(props, "id");
export function AppView({ slug, lang }: { slug: string; lang: Lang }) {
  const app = tutorialApps(lang).find((a) => a.slug === slug);
  if (!app?.sections) notFound();
  const sections = app.sections;
  const en = lang === "en";
  const original = readyApps.find((a) => a.slug === slug)!;
  const path = appPath(app.slug);
  const heading = headingOf(app);
  const description = descriptionOf(app);
  const others = tutorialApps(lang).filter((a) => a.slug !== app.slug);
  // Sections keep their block type as anchor (the editor links to #<block-type>); steps get their heading.
  const used = new Set(sections.map((section) => section.id));
  const stepIds = original.sections.map((section) => section.steps.map((step) => anchorFor(step.title, used, section.title)));
  const toc = [
    ...sections.map((section, i) => ({
      id: section.id,
      title: section.title,
      children: section.steps.map((step, j) => ({ id: stepIds[i][j], title: step.title })),
    })),
    ...(app.faq ? [{ id: "tanya-jawab", title: en ? "Frequently asked questions" : "Tanya jawab" }] : []),
  ];
  const crumbs: [string, string][] = [
    ["/tutorial", "Tutorial"],
    ["/tutorial/aplikasi", en ? "App series" : "Seri aplikasi"],
  ];
  const graph: object[] = [breadcrumbLd([...crumbs, [path, app.name]], lang)];
  if (app.heading) {
    graph.push(
      articleLd({ title: heading, description, path, keywords: app.keywords, lang }),
      howToLd({
        name: heading,
        description,
        path,
        lang,
        steps: sections.flatMap((section, i) => section.steps.map((step, j) => ({ id: stepIds[i][j], title: step.title, text: step.text }))),
      }),
    );
  }
  if (app.youtube) graph.push(videoLd(app.youtube, description));
  if (app.faq) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: app.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }

  return (
    <TutorialFrame crumbs={crumbs} path={path} lang={lang}>
      <JsonLd graph={graph} />
      <article>
        <p className="text-sm font-bold tracking-wide text-coral uppercase">{en ? "App series" : "Seri aplikasi"} · {app.name}</p>
        <div className="mt-3 flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
          <span className="shrink-0 sm:hidden">
            <AppIcon app={app.icons[0]} size={56} />
          </span>
          <span className="mt-1 hidden shrink-0 sm:block">
            <AppIcon app={app.icons[0]} size={72} />
          </span>
          <h1 className="max-w-3xl text-[1.75rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl">{heading}</h1>
        </div>
        {app.heading && (
          <p className="mt-3 text-sm font-medium text-muted-foreground">
            {en ? "Last updated" : "Terakhir diperbarui"} <time dateTime={TUTORIAL_UPDATED}>{formatDate(TUTORIAL_UPDATED, lang)}</time> · {en ? "Steps shown on laptop; the blocks are the same on phones" : "Langkah dari versi laptop, di HP bloknya sama"}
          </p>
        )}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {app.intro ?? `${app.summary} Langkahnya dari versi laptop. Di HP, bloknya sama.`} {en ? "New to adding blocks? Start with the" : "Belum pernah menambah blok? Lihat dulu"}{" "}
          <Link href={tutorialHref(lessonPath("cara-bikin-chat-pertama"), lang)} className="font-semibold text-brand underline underline-offset-2">
            {en ? "first chat lesson" : "materi chat pertama"}
          </Link>
          .
        </p>

        <div className="mt-12">
          <WithToc items={toc} lang={lang}>
            {app.youtube && (
              <div className="mb-14 max-w-3xl">
                <YouTubeVideo id={app.youtube} lang={lang} />
              </div>
            )}
            {sections.map((section, i) => (
              <section key={section.id} aria-labelledby={section.id} className={i ? "mt-14 sm:mt-20" : ""}>
                <h2 id={section.id} className="mb-6 sm:mb-8 scroll-mt-16 text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
                  {section.title}
                </h2>
                <StepList steps={section.steps} ids={stepIds[i]} lang={lang} />
              </section>
            ))}
            {app.faq && (
              <section aria-labelledby="tanya-jawab" className="mt-20">
                <h2 id="tanya-jawab" className="scroll-mt-16 text-2xl leading-tight font-extrabold tracking-tight text-balance sm:text-3xl lg:text-4xl">
                  {en ? "Frequently asked questions" : "Tanya jawab"}
                </h2>
                <dl className="mt-6 max-w-2xl divide-y divide-border border-y border-border">
                  {app.faq.map(({ q, a }) => (
                    <div key={q} className="py-5">
                      <dt className="text-base font-bold sm:text-lg">{q}</dt>
                      <dd className="mt-1.5 leading-relaxed text-muted-foreground">{a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </WithToc>
        </div>
      </article>

      <section aria-labelledby="aplikasi-lain" className="mt-20 border-t border-border pt-8">
        <h2 id="aplikasi-lain" className="text-xl font-extrabold">
          {en ? "Other apps" : "Aplikasi lain"}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {others.map((other) => (
            <li key={other.slug}>
              <Link href={tutorialHref(appPath(other.slug), lang)} className="flex min-h-11 items-center gap-2 rounded-full border border-border py-1.5 pr-4 pl-1.5 font-semibold hover:border-brand hover:text-brand">
                <AppIcon app={other.icons[0]} size={30} />
                {other.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href={tutorialHref("/tutorial/aplikasi", lang)} className="flex min-h-11 items-center rounded-full px-4 font-semibold text-brand hover:underline">
              {en ? "All apps" : "Semua aplikasi"} →
            </Link>
          </li>
        </ul>
      </section>
    </TutorialFrame>
  );
}
