import { studioUrl, HOME, type Lang } from "@/lib/i18n";
import { Bubble } from "@/components/bubble";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TutorialClip } from "@/components/tutorial-clip";

export const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-sans text-[0.85em] font-semibold whitespace-nowrap">{children}</kbd>
);

interface Step {
  /** File in public/panduan, recorded by scripts/tutorial/record.mjs. */
  clip: string;
  seconds: number;
  title: string;
  text: React.ReactNode;
  tip?: React.ReactNode;
  /** What the clip shows, for screen readers. */
  shows: string;
}

export type Stages = { id: string; title: string; steps: Step[] }[];

export function GuidePage({ lang, stages, problems, intro }: {
  lang: Lang;
  stages: Stages;
  problems: { q: string; a: React.ReactNode }[];
  intro: React.ReactNode;
}) {
  const en = lang === "en";
  const troubleshooting = en ? "Troubleshooting" : "Kalau macet";
  const all = stages.flatMap((s) => s.steps);
  const numberOf = (step: Step) => all.indexOf(step) + 1;

  return (
    <>
      <SiteHeader
        page="guide"
        lang={lang}
        home="page"
        links={[
          [HOME[lang], en ? "Home" : "Beranda"],
          ["#macet", troubleshooting],
        ]}
      />

      <main id="isi" className="mx-auto max-w-6xl px-5 pt-14 pb-20 md:pt-20">
        <h1 className="max-w-4xl text-[2.6rem] leading-[1.2] font-extrabold tracking-tight text-balance sm:text-6xl">
          {en ? "Write your first AU in " : "Bikin AU pertamamu dalam "}<Bubble>{en ? "12 steps." : "12 langkah."}</Bubble>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {intro}
        </p>

        <nav aria-label={en ? "Steps" : "Daftar langkah"} className="mt-10 grid gap-x-8 gap-y-6 border-y border-border py-7 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <div key={stage.id}>
              <p className="font-extrabold">{stage.title}</p>
              <ol className="mt-1">
                {stage.steps.map((step) => (
                  <li key={step.clip}>
                    <a href={`#langkah-${numberOf(step)}`} className="flex min-h-11 items-center gap-2.5 text-[15px] text-foreground/80 hover:text-brand lg:min-h-9">
                      <span className="w-5 shrink-0 font-bold text-muted-foreground tabular-nums">{numberOf(step)}</span>
                      {step.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </nav>

        {stages.map((stage) => (
          <section key={stage.id} aria-labelledby={stage.id} className="mt-20">
            <h2 id={stage.id} className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {stage.title}
            </h2>
            <ol start={numberOf(stage.steps[0])} className="mt-8 flex flex-col gap-14 md:gap-20">
              {stage.steps.map((step) => (
                <li
                  key={step.clip}
                  id={`langkah-${numberOf(step)}`}
                  className="grid scroll-mt-4 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-10"
                >
                  <div>
                    <p aria-hidden className="text-4xl leading-none font-extrabold text-coral tabular-nums">
                      {numberOf(step)}
                    </p>
                    <h3 className="mt-3 text-2xl leading-snug font-extrabold tracking-tight text-balance">{step.title}</h3>
                    <p className="mt-3 leading-relaxed">{step.text}</p>
                    {step.tip && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{step.tip}</p>}
                  </div>
                  <TutorialClip lang={lang} name={step.clip} label={step.shows} seconds={step.seconds} />
                </li>
              ))}
            </ol>
          </section>
        ))}

        <section id="macet" aria-labelledby="macet-judul" className="mt-24 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-10">
          <h2 id="macet-judul" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {troubleshooting}
          </h2>
          <dl className="divide-y divide-border border-y border-border">
            {problems.map((p) => (
              <div key={p.q} className="py-5">
                <dt className="text-lg font-bold">{p.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-muted-foreground">{p.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-brand-soft px-7 py-8 sm:px-10">
          <p className="max-w-xl font-serif text-2xl leading-snug text-balance italic sm:text-3xl">{en ? "The martabak has arrived. Now it’s your turn to write." : "Martabaknya sudah sampai. Sekarang giliran ceritamu."}</p>
          <a href={studioUrl(lang)} className="flex min-h-13 items-center rounded-2xl bg-coral px-6 text-lg font-bold text-white transition-transform hover:-translate-y-0.5">
            {en ? "Create your first workspace" : "Buat workspace pertama"}
          </a>
        </div>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
