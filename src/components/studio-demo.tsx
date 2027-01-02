"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { AppIconId } from "@/components/app-icon/app-icon-ids";
import { IPhone } from "@/components/phone/iphone";

/*
 * A small working copy of the studio: pick a block on the left, the phone on
 * the right plays it the way the studio's autoplay does. Each language has its own
 * story: components/demo/reply-all.tsx (English) and components/demo/unit-sebelah.tsx (Indonesian).
 */

export type DemoBlock = {
  id: string;
  icon: AppIconId;
  kind: string;
  label: string;
  time: string;
  /** What the phone shows, for screen readers. */
  screen: string;
  /** Pauses before each step of the block's playback, in ms (studio autoplay at 1x feels like this). */
  steps: number[];
  /** Cover shown in the Dynamic Island while a song plays. */
  music?: string;
  /** The phone screen after `step` steps; `playing` while more are to come. */
  render: (step: number, playing: boolean) => React.ReactNode;
};

export type DemoStory = {
  cover: string;
  words: { workspace: string; chapter: string; list: string; hint: string; replay: string };
  blocks: DemoBlock[];
  /** Id of the block open at first. */
  initial: string;
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, () => window.matchMedia(REDUCED_MOTION).matches, () => false);
}

/** How many steps of the block have played. Reduced motion shows the end state at once. */
function usePlayback({ id, steps }: DemoBlock, playKey: number) {
  const reduced = usePrefersReducedMotion();
  const [state, setState] = useState({ key: `${id}:${playKey}`, step: 0 });
  const key = `${id}:${playKey}`;
  const step = state.key === key ? state.step : 0;
  const total = steps.length;

  useEffect(() => {
    if (reduced || step >= total) return;
    const t = window.setTimeout(() => setState({ key, step: step + 1 }), steps[step]);
    return () => window.clearTimeout(t);
  }, [reduced, step, total, steps, key]);

  return { step: reduced ? total : step, total };
}

export function StudioDemo({ story }: { story: DemoStory }) {
  const { words: w, blocks } = story;
  const [active, setActive] = useState(story.initial);
  const [playKey, setPlayKey] = useState(0);
  const current = blocks.find((b) => b.id === active)!;
  const { step, total } = usePlayback(current, playKey);

  const select = (id: string) => {
    setActive(id);
    setPlayKey((k) => k + 1);
  };

  return (
    <div className="grid gap-6 rounded-[28px] border border-border bg-surface p-4 shadow-float sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
      {/* Editor side: the scene's blocks, in story order. */}
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, cover is pre-sized */}
          <img src={story.cover} alt="" width={44} height={44} className="size-11 rounded-xl object-cover" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{w.workspace}</p>
            <p className="font-bold">{w.chapter}</p>
          </div>
        </div>
        <ul className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-2 md:flex-col md:overflow-visible md:pb-0" aria-label={w.list}>
          {blocks.map((b) => {
            const selected = b.id === active;
            return (
              <li key={b.id} className="shrink-0 md:shrink">
                <button
                  type="button"
                  onClick={() => select(b.id)}
                  aria-pressed={selected}
                  aria-controls="demo-phone"
                  className={`flex min-h-12 w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-all ${
                    selected ? "border-brand bg-brand-soft" : "border-transparent bg-background hover:-translate-y-0.5 hover:border-border"
                  }`}
                >
                  <AppIcon app={b.icon} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                      {b.kind}
                      <span className="font-medium tabular-nums">{b.time}</span>
                    </span>
                    <span className="block truncate text-sm font-semibold">{b.label}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-auto hidden pt-6 text-sm leading-relaxed text-muted-foreground md:block">
          {w.hint}
        </p>
      </div>

      {/* Simulator side. */}
      <div className="flex flex-col items-center gap-3">
        <div id="demo-phone" aria-live="polite">
          <IPhone label={current.screen} music={current.music}>
            <Fragment key={`${active}:${playKey}`}>{current.render(step, step < total)}</Fragment>
          </IPhone>
        </div>
        <button
          type="button"
          onClick={() => setPlayKey((k) => k + 1)}
          className="min-h-11 rounded-full border border-border bg-surface px-4 text-sm font-semibold text-foreground hover:border-brand hover:text-brand"
        >
          {w.replay}
        </button>
      </div>
    </div>
  );
}
