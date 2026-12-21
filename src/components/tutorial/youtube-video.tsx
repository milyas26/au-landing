"use client";

import type { Lang } from "@/lib/i18n";
import { useState } from "react";
import { videos } from "@/content/tutorial/videos";

/*
 * A YouTube video that loads only when it is clicked: until then it is a thumbnail and a play
 * button, so a lesson page stays light and YouTube sets no cookies (youtube-nocookie.com).
 */
export function YouTubeVideo({ id, title, lang = "id" }: { id: string; title?: string; lang?: Lang }) {
  const [playing, setPlaying] = useState(false);
  title ??= lang === "en" ? "AU Studio tutorial video (Indonesian)" : (videos[id]?.title ?? "Video tutorial AU Studio");

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="aspect-video w-full rounded-2xl border border-border bg-black shadow-card"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${lang === "en" ? "Play video" : "Putar video"}: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-border bg-black shadow-card"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail */}
      <img
        src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
        alt=""
        loading="lazy"
        // Not every video has a 1280px thumbnail; the 480px one always exists.
        onError={(e) => {
          const img = e.currentTarget;
          if (!img.src.endsWith("/hqdefault.jpg")) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        }}
        className="size-full object-cover"
      />
      <span className="absolute inset-0 m-auto flex size-18 items-center justify-center rounded-full bg-coral text-white shadow-lg transition-transform group-hover:scale-105">
        <svg aria-hidden width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
    </button>
  );
}
