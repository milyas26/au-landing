"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { visitorLanguage } from "@/lib/visitor-language";

/* Written in the language it offers. */
const words = {
  en: { key: "au-studio:english-hint", label: "Language", text: "This page is also in English.", read: "Read in English", close: "Close" },
  id: { key: "au-studio:indonesian-hint", label: "Bahasa", text: "Halaman ini juga ada dalam bahasa Indonesia.", read: "Buka", close: "Tutup" },
};

/*
 * For a visitor whose language isn't the page's (visitorLanguage): a link to the same page in
 * theirs, `to`. A suggestion, not a redirect, so the page stays reachable for everyone
 * and for search engines. Fixed at the bottom: nothing on the page moves when it shows.
 */
export function LanguageHint({ to, href }: { to: Lang; href: string }) {
  const w = words[to];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Came from another page of this site: the language was chosen already.
    if (document.referrer.startsWith(location.origin + "/")) return;
    try {
      if (localStorage.getItem(words[to].key)) return;
    } catch {
      // Private browsing: the hint still works, it just isn't remembered.
    }
    if (visitorLanguage(navigator.languages, Intl.DateTimeFormat().resolvedOptions().timeZone) !== to) return;
    const show = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(show);
  }, [to]);

  if (!open) return null;
  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(w.key, "closed");
    } catch {
      // Closed for this visit only.
    }
  };
  return (
    <aside
      lang={to}
      aria-label={w.label}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-border bg-surface p-2 pl-4 shadow-float"
    >
      <p className="mr-auto text-sm font-medium">{w.text}</p>
      <a href={href} className="flex min-h-11 items-center rounded-xl bg-brand px-4 text-sm font-bold whitespace-nowrap text-brand-foreground">
        {w.read}
      </a>
      <button type="button" onClick={close} aria-label={w.close} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl text-xl text-muted-foreground hover:text-foreground">
        <span aria-hidden>×</span>
      </button>
    </aside>
  );
}
