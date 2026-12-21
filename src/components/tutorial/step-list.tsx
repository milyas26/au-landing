import type { Lang } from "@/lib/i18n";
import type { Device, TutorialStep } from "@/content/tutorial";
import shots from "@/content/tutorial/shots.json";
import { ShotSpotlight } from "./shot-spotlight";

/* Css size of each screenshot (scripts/tutorial/screenshots.cjs saves them at 2×). */
const sizes: Record<string, { w: number; h: number }> = shots;

/*
 * Numbered steps, each with its own anchor (from its title, see lib/slug.ts) and, when there is one,
 * its screenshot under the text. A screenshot is shown at its own size (a crop of a menu stays at the
 * size it has in the app) up to the column's width; a phone screen at most 300px wide. Clicking it
 * opens the spotlight (shot-spotlight.tsx) to see it larger.
 */
export function StepList({ steps, ids, device = "laptop", lang = "id" }: { steps: TutorialStep[]; ids: string[]; device?: Device; lang?: Lang }) {
  return (
    <ol className="flex flex-col gap-12 md:gap-14">
      {steps.map((step, i) => {
        const size = step.shot ? sizes[step.shot] : undefined;
        const phone = device === "hp" && size?.w === 393;
        return (
          <li key={ids[i]} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2.5 sm:grid-cols-[2.75rem_minmax(0,1fr)]">
            <span aria-hidden className="text-2xl leading-none font-extrabold text-coral tabular-nums sm:text-3xl">
              {i + 1}
            </span>
            <div>
              <h3 id={ids[i]} className="group scroll-mt-16 text-lg leading-snug font-extrabold tracking-tight text-balance sm:text-xl lg:text-2xl">
                {step.title}
                <a href={`#${ids[i]}`} aria-label={`${lang === "en" ? "Link to" : "Tautan ke"} ${step.title}`} className="ml-2 text-brand opacity-0 group-hover:opacity-100 focus-visible:opacity-100">
                  #
                </a>
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed sm:mt-2.5 sm:text-base">{step.text}</p>
              {step.tip && <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{step.tip}</p>}
              {step.shot && size && (
                <ShotSpotlight
                  lang={lang}
                  src={`/tutorial/${step.shot}.webp`}
                  alt={step.alt ?? ""}
                  width={size.w}
                  height={size.h}
                  maxWidth={`min(100%, ${phone ? 300 : Math.min(size.w, 768)}px)`}
                  className={`h-auto w-full border border-border bg-surface shadow-card ${phone ? "rounded-[28px]" : "rounded-2xl"}`}
                />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
