"use client";

import { useEffect, useState } from "react";
import { visitorLanguage } from "@/lib/visitor-language";

const KEY = "au-studio:english-hint";

/*
 * On an Indonesian page, for a visitor who neither reads Indonesian nor is in Indonesia: a link to
 * the same page in English. A suggestion, not a redirect, so the page stays reachable for everyone
 * and for search engines. Fixed at the bottom: nothing on the page moves when it shows.
 */
export function EnglishHint({ href }: { href: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Came from another page of this site: the language was chosen already.
    if (document.referrer.startsWith(location.origin + "/")) return;
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      // Private browsing: the hint still works, it just isn't remembered.
    }
    if (visitorLanguage(navigator.languages, Intl.DateTimeFormat().resolvedOptions().timeZone) === "id") return;
    const show = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(show);
  }, []);

  if (!open) return null;
  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "closed");
    } catch {
      // Closed for this visit only.
    }
  };
  return (
    <aside
      lang="en"
      aria-label="Language"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-border bg-surface p-2 pl-4 shadow-float"
    >
      <p className="mr-auto text-sm font-medium">This page is also in English.</p>
      <a href={href} className="flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold whitespace-nowrap text-brand-foreground">
        Read in English
      </a>
      <button type="button" onClick={close} aria-label="Close" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-xl text-muted-foreground hover:text-foreground">
        <span aria-hidden>×</span>
      </button>
    </aside>
  );
}
