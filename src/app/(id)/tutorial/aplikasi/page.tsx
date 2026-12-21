import Link from "next/link";
import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/og";
import { Bubble } from "@/components/bubble";
import { AppIcon } from "@/components/app-icon/AppIcon";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { appGroupsOrder, appPath, appTutorials, type AppTutorial } from "@/content/tutorial";

export const metadata: Metadata = {
  title: "Seri aplikasi: semua fitur fake chat tiap aplikasi · Tutorial AU Studio",
  description:
    "Cara bikin fake chat WhatsApp, iMessage, LINE, KakaoTalk, Instagram, X, dan aplikasi lain di AU Studio: semua jenis pesan, pengaturan Advanced, dan trik cerita.",
  alternates: { canonical: "/tutorial/aplikasi" },
  openGraph: { title: "Seri aplikasi AU Studio", url: "/tutorial/aplikasi", images: [OG_IMAGE] },
};

function Icons({ app }: { app: AppTutorial }) {
  return (
    <span className="flex -space-x-2">
      {app.icons.map((icon) => (
        <AppIcon key={icon} app={icon} size={44} className="rounded-[22%] ring-2 ring-background" />
      ))}
    </span>
  );
}

export default function AppSeries() {
  return (
    <TutorialFrame crumbs={[["/tutorial", "Tutorial"]]}>
      <h1 className="max-w-4xl text-[2.6rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-6xl">
        Seri aplikasi, <Bubble>semua fiturnya.</Bubble>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Satu tutorial untuk tiap aplikasi: jenis pesan, pengaturan Advanced, sampai pengaturan di menu Karakter. Langkahnya dari versi laptop, dan
        di HP bloknya sama. Belum bisa dasarnya? Mulai dari <Link href="/tutorial/dasar" className="font-semibold text-brand underline underline-offset-2">seri dasar</Link>.
      </p>

      {appGroupsOrder.map((group) => (
        <section key={group} aria-labelledby={`grup-${group}`} className="mt-14">
          <h2 id={`grup-${group}`} className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {group}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {appTutorials
              .filter((app) => app.group === group)
              .map((app) =>
                app.sections?.length ? (
                  <li key={app.slug}>
                    <Link href={appPath(app.slug)} className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-surface p-4 hover:border-brand">
                      <Icons app={app} />
                      <span>
                        <span className="block text-lg font-extrabold group-hover:text-brand">{app.name}</span>
                        <span className="mt-0.5 line-clamp-2 text-sm leading-snug text-muted-foreground">{app.summary}</span>
                      </span>
                    </Link>
                  </li>
                ) : (
                  <li key={app.slug} className="flex items-center gap-4 rounded-2xl border border-dashed border-border p-4">
                    <span className="opacity-55 grayscale-[35%]">
                      <Icons app={app} />
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold text-foreground/70">{app.name}</span>
                      <span className="mt-0.5 block text-sm font-semibold text-muted-foreground">Segera hadir</span>
                    </span>
                  </li>
                ),
              )}
          </ul>
        </section>
      ))}
    </TutorialFrame>
  );
}
