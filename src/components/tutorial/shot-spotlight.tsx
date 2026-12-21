"use client";

import type { Lang } from "@/lib/i18n";
import { useLayoutEffect, useRef, useState } from "react";

/*
 * A tutorial screenshot that opens in a spotlight: a modal over a dark backdrop, the picture as large
 * as the screen allows. Clicking the picture there zooms to its full resolution (the webp is saved
 * at 2×) around the point clicked, and the reader scrolls or drags around it; clicking again fits it
 * back. Esc, the close button or a click on the backdrop closes it.
 */
export function ShotSpotlight({
  src,
  lang = "id",
  alt,
  width,
  height,
  maxWidth,
  className,
}: {
  src: string;
  lang?: Lang;
  alt: string;
  width: number;
  height: number;
  maxWidth: string;
  className: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);
  // The large copy is only rendered while open, so a closed spotlight loads nothing.
  const [shown, setShown] = useState(false);

  const open = () => {
    setZoomed(false);
    setShown(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  // Where the picture was clicked (0–1 of its width and height), to keep that point in view when zooming in.
  const point = useRef({ x: 0.5, y: 0.5 });
  const toggleZoom = (event: React.MouseEvent<HTMLImageElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    point.current = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    setZoomed((z) => !z);
  };
  useLayoutEffect(() => {
    const el = pane.current;
    if (!zoomed || !el) return;
    el.scrollLeft = point.current.x * width * 2 - el.clientWidth / 2;
    el.scrollTop = point.current.y * height * 2 - el.clientHeight / 2;
  }, [zoomed, width, height]);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`${lang === "en" ? "Enlarge image" : "Perbesar gambar"}: ${alt}`}
        className="mt-6 block w-full cursor-zoom-in text-left"
        style={{ maxWidth }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, screenshots are already sized webp */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={width}
          height={height}
          className={className}
        />
      </button>

      <dialog
        ref={dialog}
        aria-label={alt || (lang === "en" ? "Image" : "Gambar")}
        onClick={(event) => event.target === event.currentTarget && close()}
        onClose={() => {
          setZoomed(false);
          setShown(false);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div
          ref={pane}
          onClick={(event) => event.target === event.currentTarget && close()}
          className={`size-full overflow-auto overscroll-contain ${zoomed ? "" : "grid place-items-center p-4 sm:p-10"}`}
        >
          {shown && (
            // eslint-disable-next-line @next/next/no-img-element -- same file as the page shows, already loaded
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              onClick={toggleZoom}
              style={
                zoomed
                  ? { width: width * 2, maxWidth: "none", height: "auto" }
                  : undefined
              }
              className={
                zoomed
                  ? "block cursor-zoom-out"
                  : "max-h-full w-auto max-w-full cursor-zoom-in rounded-2xl object-contain shadow-2xl"
              }
            />
          )}
        </div>
        <button
          type="button"
          onClick={close}
          aria-label={lang === "en" ? "Close" : "Tutup"}
          className="fixed top-3 right-3 flex size-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:top-5 sm:right-5"
        >
          <svg
            aria-hidden
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <p className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white/90">
          {zoomed
            ? (lang === "en" ? "Click the image to zoom out" : "Klik gambar untuk kembali")
            : (lang === "en" ? "Click the image to zoom in" : "Klik gambar untuk memperbesar")}
        </p>
      </dialog>
    </>
  );
}
