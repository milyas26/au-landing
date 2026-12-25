"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/lib/i18n";

/** Each language in its own words, so it can be found from the other one. */
const LANGUAGES: { id: Lang; name: string }[] = [
  { id: "id", name: "Indonesia" },
  { id: "en", name: "English" },
];

/** Drawn, not emoji: Windows shows flag emoji as two letters. */
function Flag({ lang }: { lang: Lang }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-[21px] shrink-0 rounded-[3px] ring-1 ring-black/15">
      {lang === "id" ? (
        <>
          <path fill="#fff" d="M0 0h24v16H0z" />
          <path fill="#e70011" d="M0 0h24v8H0z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h24v16H0z" />
          <path stroke="#fff" strokeWidth="3.2" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#c8102e" strokeWidth="1.3" d="m0 0 24 16M24 0 0 16" />
          <path stroke="#fff" strokeWidth="5.4" d="M12 0v16M0 8h24" />
          <path stroke="#c8102e" strokeWidth="3.2" d="M12 0v16M0 8h24" />
        </>
      )}
    </svg>
  );
}

/** A <details> with plain links, so it also opens without JavaScript. */
export function LanguageMenu({ lang, hrefs }: { lang: Lang; hrefs: Record<Lang, string> }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const outside = (e: Event) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !el.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  const current = LANGUAGES.find((l) => l.id === lang)!;
  return (
    <details ref={menu} className="group/lang relative shrink-0">
      <summary
        aria-label={`${lang === "id" ? "Bahasa" : "Language"}: ${current.name}`}
        className="flex h-11 cursor-pointer list-none items-center gap-1.5 px-1 text-[13px] font-semibold text-muted-foreground transition-colors group-open/lang:text-brand hover:text-brand [&::-webkit-details-marker]:hidden"
      >
        <Flag lang={lang} />
        {lang.toUpperCase()}
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-open/lang:rotate-180">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className="absolute top-full right-0 z-50 min-w-44 rounded-xl border border-border bg-surface p-1 text-sm font-medium text-foreground shadow-lg">
        {LANGUAGES.map((l) => (
          <li key={l.id}>
            <a
              href={hrefs[l.id]}
              hrefLang={l.id}
              lang={l.id}
              aria-current={l.id === lang ? "true" : undefined}
              onClick={(e) => {
                if (l.id !== lang) return;
                e.preventDefault();
                if (menu.current) menu.current.open = false;
              }}
              className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 hover:bg-black/[0.05]"
            >
              <Flag lang={l.id} />
              {l.name}
              {l.id === lang && (
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="ml-auto text-brand">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
