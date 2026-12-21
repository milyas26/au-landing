import Link from "next/link";
import type { Metadata } from "next";
import { BASE, breadcrumbLd, JsonLd, tutorialMetadata, videoLd } from "@/lib/tutorial-seo";
import { YouTubeVideo } from "@/components/tutorial/youtube-video";
import { INTRO_VIDEO } from "@/content/tutorial/videos";
import { Bubble } from "@/components/bubble";
import { AppIcon } from "@/components/app-icon/AppIcon";
import { TutorialFrame } from "@/components/tutorial/tutorial-frame";
import { appPath, lessons, lessonPath, readyApps } from "@/content/tutorial";
import { tutorialHref } from "@/content/tutorial";
import type { Lang } from "@/lib/i18n";

const TITLE = "Tutorial cara bikin AU chat dan fake chat untuk AU";
const DESCRIPTION =
  "Tutorial AU Studio, aplikasi untuk membuat AU chat: dari nol sampai siap diposting ke X, TikTok, atau Instagram, plus cara bikin fake chat tiap aplikasi.";

export const metadata: Metadata = tutorialMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/tutorial",
  type: "website",
  keywords: ["cara bikin au chat", "cara membuat au chat", "cara bikin fake chat untuk au", "aplikasi untuk membuat au chat", "tutorial au studio"],
});

const button =
  "flex min-h-12 w-fit items-center rounded-2xl bg-brand px-5 font-bold text-brand-foreground transition-colors hover:bg-[oklch(0.47_0.2_268)]";

/* The page itself; /en/tutorial renders it too, with the English header and footer. */
export function TutorialHubPage({ lang }: { lang: Lang }) {
  return (
    <TutorialFrame crumbs={[]} path={"/tutorial"} lang={lang}>
      <JsonLd
        graph={[
          breadcrumbLd([["/tutorial", "Tutorial"]]),
          videoLd(INTRO_VIDEO, DESCRIPTION),
          {
            "@type": "CollectionPage",
            name: TITLE,
            description: DESCRIPTION,
            url: `${BASE}/tutorial`,
            inLanguage: "id-ID",
            hasPart: [
              { "@type": "Course", name: "Seri dasar: cara bikin AU chat dari nol", url: `${BASE}/tutorial/dasar`, provider: { "@type": "Organization", name: "Hubbit" } },
              { "@type": "CollectionPage", name: "Seri aplikasi: cara bikin fake chat tiap aplikasi", url: `${BASE}/tutorial/aplikasi` },
            ],
          },
        ]}
      />
      <h1 className="max-w-4xl text-[2rem] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        Tutorial cara bikin <Bubble>AU chat.</Bubble>
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
        Belajar membuat AU chat dan fake chat untuk AU di AU Studio, dari laptop atau HP. Baru mulai? Ikuti seri dasar dari atas: dari workspace kosong
        sampai satu bab siap diposting ke X (Twitter), TikTok, atau Instagram. Sudah bisa dasarnya? Buka seri aplikasi untuk cara bikin fake chat
        WhatsApp, iMessage, LINE, Instagram, dan aplikasi lain.
      </p>

      <div className="mt-10 max-w-3xl">
        <YouTubeVideo id={INTRO_VIDEO} />
      </div>

      <div className="mt-12 grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="seri-dasar" className="flex flex-col rounded-[28px] border border-border bg-surface p-7 sm:p-9">
          <p className="text-sm font-bold tracking-wide text-coral uppercase">{lessons.length} materi · laptop dan HP</p>
          <h2 id="seri-dasar" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Seri dasar: AU chat dari nol
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Kenalan dengan tampilannya, lalu isi workspace barumu: karakter, bab dan scene, chat pertama, narasi, sampai mengunduh satu bab.
          </p>
          <div className="mt-auto pt-8">
            <Link href={tutorialHref(lessonPath(lessons[0].slug), lang)} className={button}>
              Mulai dari materi 1
            </Link>
          </div>
        </section>

        <section aria-labelledby="seri-aplikasi" className="flex flex-col rounded-[28px] border border-border bg-surface p-7 sm:p-9">
          <p className="text-sm font-bold tracking-wide text-coral uppercase">{readyApps.length} tutorial aplikasi</p>
          <h2 id="seri-aplikasi" className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Seri aplikasi: fake chat tiap aplikasi
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Semua fitur tiap aplikasi, dari jenis pesan sampai pengaturan Advanced: centang, reaksi, status, grup, profil, dan trik cerita.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Daftar tutorial aplikasi">
            {readyApps.map((app) => (
              <li key={app.slug}>
                <Link href={tutorialHref(appPath(app.slug), lang)} title={app.name}>
                  <AppIcon app={app.icons[0]} size={40} title={app.name} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            <Link href={tutorialHref("/tutorial/aplikasi", lang)} className={button}>
              Lihat semua aplikasi
            </Link>
          </div>
        </section>
      </div>
    </TutorialFrame>
  );
}
