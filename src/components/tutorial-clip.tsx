"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A silent screen clip that plays while it is on screen, so only the step being
 * read moves. It never starts by itself for people who prefer reduced motion,
 * and the pause button holds until it is pressed again.
 */
const words = {
  id: { failed: "Video gagal dimuat. Gambar di atas menunjukkan hasil akhirnya.", seconds: (n: number) => `${n} detik, tanpa suara`, pause: "Jeda", play: "Putar", full: "Layar penuh" },
  en: { failed: "The video didn’t load. The image above shows the result.", seconds: (n: number) => `${n} seconds, no sound`, pause: "Pause", play: "Play", full: "Full screen" },
};

export function TutorialClip({
  name,
  label,
  seconds,
  dir,
  lang = "id",
}: {
  name: string;
  label: string;
  seconds?: number;
  /** Folder in public/ holding <name>.mp4 and its <name>.webp poster. */
  dir: string;
  lang?: "id" | "en";
}) {
  const w = words[lang];
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([entry]) => {
        // play() rejects when the browser blocks it (e.g. low power mode): the button is still there.
        if (entry.isIntersecting) {
          if (!stopped.current) video.play().catch(() => {});
        } else video.pause();
      },
      { threshold: 0.5 },
    );
    seen.observe(video);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => setFailed(true));
    else video.pause();
  };

  const enlarge = () => {
    // iPhones only allow full screen through the video's own method.
    const video = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (video?.requestFullscreen) void video.requestFullscreen().catch(() => {});
    else video?.webkitEnterFullscreen?.();
  };

  const control = "flex min-h-11 items-center px-2 font-semibold text-foreground/75 hover:text-brand";
  return (
    <figure>
      <video
        ref={ref}
        src={`/${dir}/${name}.mp4`}
        poster={`/${dir}/${name}.webp`}
        width={1280}
        height={800}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        className="aspect-[16/10] w-full rounded-2xl border border-border bg-surface shadow-card"
      />
      <figcaption className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
        <span className="mr-auto tabular-nums" role="status">
          {failed ? w.failed : seconds ? w.seconds(seconds) : null}
        </span>
        {!failed && (
          <>
            <button type="button" onClick={toggle} className={control}>
              {playing ? w.pause : w.play}
            </button>
            <button type="button" onClick={enlarge} className={control}>
              {w.full}
            </button>
          </>
        )}
      </figcaption>
    </figure>
  );
}
