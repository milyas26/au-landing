import Link from "next/link";
import type { Metadata } from "next";
import { BASE, breadcrumbLd, JsonLd, tutorialMetadata } from "@/lib/tutorial-seo";
import { Bubble } from "@/components/bubble";
import { AppIcon } from "@/components/app-icon/AppIcon";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { tutorialGroups, appPath, tutorialApps, type AppTutorial } from "@/content/tutorial";
import { tutorialHref } from "@/content/tutorial";
import type { Lang } from "@/lib/i18n";

const TITLE = "Seri aplikasi: semua fitur fake chat tiap aplikasi";
const DESCRIPTION = "Cara bikin fake chat, post media sosial, notifikasi, telepon, dan pesanan online untuk AU di AU Studio. Satu tutorial bergambar untuk tiap aplikasi.";
export const metadata: Metadata = tutorialMetadata({ title: TITLE, description: DESCRIPTION, path: "/tutorial/aplikasi", keywords: ["tutorial fake chat", "aplikasi untuk membuat AU", "fake chat iphone", "simulasi AU Studio"], type: "website" });

function Icons({ app }: { app: AppTutorial }) {
  return (
    <span className="flex -space-x-2">
      {app.icons.map((icon) => (
        <AppIcon key={icon} app={icon} size={44} className="rounded-[22%] ring-2 ring-background" />
      ))}
    </span>
  );
}

export const englishMetadata: Metadata = tutorialMetadata({
  title: "App series: fake chat tutorials for every app",
  description: "Learn how to make fake chats, social media posts, notifications, orders, calls and more in AU Studio. Illustrated guides for each app.",
  path: "/tutorial/aplikasi",
  keywords: ["fake chat tutorial", "AU writing app", "fake iPhone chat", "AU Studio simulation"],
  type: "website",
  lang: "en",
});
export function AppSeriesPage({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const appTutorials = tutorialApps(lang);
  const appGroupsOrder = tutorialGroups(lang);
  return (
    <TutorialFrame crumbs={[["/tutorial", "Tutorial"]]} path={"/tutorial/aplikasi"} lang={lang}>
      <JsonLd graph={[breadcrumbLd([["/tutorial", "Tutorial"], ["/tutorial/aplikasi", en ? "App series" : "Seri aplikasi"]], lang), { "@type": "CollectionPage", name: en ? "App series: fake chat tutorials for every app" : TITLE, description: en ? englishMetadata.description : DESCRIPTION, url: BASE + tutorialHref("/tutorial/aplikasi", lang), inLanguage: en ? "en" : "id-ID", mainEntity: { "@type": "ItemList", itemListElement: appTutorials.map((app, i) => ({ "@type": "ListItem", position: i + 1, name: app.name, url: BASE + tutorialHref(appPath(app.slug), lang) })) } }]} />
      <h1 className="max-w-4xl text-[2rem] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {en ? "App series, " : "Seri aplikasi, "}<Bubble>{en ? "every feature." : "semua fiturnya."}</Bubble>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
        {en ? "One tutorial for each app, covering message types, Advanced settings and character settings. The steps are shown on a laptop, and the blocks work the same way on phones. New to AU Studio? Start with the " : "Pilih aplikasi yang mau kamu pakai di ceritamu. Tiap tutorial membahas jenis pesan, pengaturan Advanced, dan pengaturan di menu Karakter. Gambarnya diambil dari versi laptop, tapi bloknya sama di HP. Kalau belum pernah memakai AU Studio, mulai dari "}<Link href={tutorialHref("/tutorial/dasar", lang)} className="font-semibold text-brand underline underline-offset-2">{en ? "basic series" : "seri dasar"}</Link>.
      </p>

      {appGroupsOrder.map((group) => (
        <section key={group} aria-labelledby={`grup-${group}`} className="mt-14">
          <h2 id={`grup-${group}`} className="text-xl font-extrabold tracking-tight sm:text-3xl">
            {group}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {appTutorials
              .filter((app) => app.group === group)
              .map((app) => (
                <li key={app.slug}>
                  <Link href={tutorialHref(appPath(app.slug), lang)} className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-4 hover:border-brand">
                    <Icons app={app} />
                    <span>
                      <span className="block text-lg font-extrabold group-hover:text-brand">{app.name}</span>
                      <span className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted-foreground">{app.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </TutorialFrame>
  );
}
