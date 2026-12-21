"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { AppIcon } from "@/components/app-icon/AppIcon";
import type { Lang } from "@/lib/i18n";
import {
  appPath,
  lessonPath,
  tutorialLessons,
  tutorialApps,
  tutorialHref,
} from "@/content/tutorial";

const KEY = "hubbit:tutorial-tree";
/* The sidebar is on the page twice (wide screens and the phone's "Daftar isi"), so branch ids get a prefix. */
const Prefix = createContext("");
const Language = createContext<Lang>("id");

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      className={`shrink-0 transition-transform ${open ? "rotate-90" : ""}`}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/*
 * One branch of the tree: a heading that links to its page, a chevron that folds the branch,
 * and the children indented under a guide line.
 */
function Branch({
  id,
  label,
  href,
  path,
  open,
  onToggle,
  level = 0,
  children,
}: {
  id: string;
  label: React.ReactNode;
  href?: string;
  path: string;
  open: boolean;
  onToggle: (id: string) => void;
  level?: number;
  children: React.ReactNode;
}) {
  const controls = `${useContext(Prefix)}cabang-${id}`;
  const en = useContext(Language) === "en";
  const current = href && path === href;
  const text =
    level === 0
      ? "text-[13px] font-extrabold tracking-wide uppercase"
      : "text-[14px] font-semibold";
  return (
    <li>
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => onToggle(id)}
          aria-expanded={open}
          aria-controls={controls}
          aria-label={en ? (open ? "Collapse section" : "Expand section") : (open ? "Tutup bagian ini" : "Buka bagian ini")}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-black/[0.04] hover:text-foreground"
        >
          <Chevron open={open} />
        </button>
        {href ? (
          <Link
            href={href}
            aria-current={current ? "page" : undefined}
            className={`flex min-h-9 flex-1 items-center rounded-lg px-1.5 ${text} ${current ? "text-brand" : "text-foreground/90 hover:text-brand"}`}
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => onToggle(id)}
            className={`flex min-h-9 flex-1 items-center px-1.5 text-left ${text} text-foreground/70`}
          >
            {label}
          </button>
        )}
      </div>
      <ul
        id={controls}
        hidden={!open}
        className="ml-[1.1rem] border-l border-border pl-2"
      >
        {children}
      </ul>
    </li>
  );
}

/* The tutorial's table of contents as a tree: every lesson and every app, the current page marked. */
export function TutorialSidebar({ lang }: { lang: Lang }) {
  const lessons = tutorialLessons(lang);
  const readyApps = tutorialApps(lang);
  const en = lang === "en";
  const path = usePathname().replace(/\/$/, "") || "/";
  const hub = tutorialHref("/tutorial", lang);
  const basics = tutorialHref("/tutorial/dasar", lang);
  const apps = tutorialHref("/tutorial/aplikasi", lang);
  const prefix = useId().replace(/:/g, "");
  const [open, setOpen] = useState<Record<string, boolean>>({
    dasar: true,
    aplikasi: true,
  });

  // The reader's last folding comes back on the next page; the current page's branch always opens.
  useEffect(() => {
    let saved: Record<string, boolean> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    } catch {}
    const here: Record<string, boolean> = path.startsWith(basics)
      ? { dasar: true }
      : path.startsWith(apps)
        ? { aplikasi: true }
        : {};
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restored after hydration so the static HTML is the same for everyone
    setOpen((o) => ({ ...o, ...saved, ...here }));
  }, [path, basics, apps]);

  const toggle = (id: string) =>
    setOpen((o) => {
      const next = { ...o, [id]: !o[id] };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });

  const item = (href: string) =>
    `flex min-h-9 items-center gap-2.5 rounded-lg px-2.5 py-1 text-[14px] leading-snug transition-colors ${
      path === href
        ? "bg-brand-soft font-bold text-brand"
        : "text-foreground/75 hover:bg-black/[0.04] hover:text-foreground"
    }`;

  return (
    <Language.Provider value={lang}>
    <Prefix.Provider value={prefix}>
      <nav aria-label={en ? "Tutorial contents" : "Daftar isi tutorial"} className="text-sm">
        <Link
          href={hub}
          aria-current={path === hub ? "page" : undefined}
          className={item(hub)}
        >
          {en ? "All tutorials" : "Semua tutorial"}
        </Link>

        <ul className="mt-3 flex flex-col gap-2">
          <Branch
            id="dasar"
            label={en ? "Basic series" : "Seri dasar"}
            href={basics}
            path={path}
            open={open.dasar}
            onToggle={toggle}
          >
            {lessons.map((lesson, i) => {
              const href = tutorialHref(lessonPath(lesson.slug), lang);
              return (
                <li key={lesson.slug}>
                  <Link
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    className={item(href)}
                  >
                    <span className="w-4 shrink-0 text-xs font-bold text-muted-foreground tabular-nums">
                      {i + 1}
                    </span>
                    {lesson.title}
                  </Link>
                </li>
              );
            })}
          </Branch>

          <Branch
            id="aplikasi"
            label={en ? "App series" : "Seri aplikasi"}
            href={apps}
            path={path}
            open={open.aplikasi}
            onToggle={toggle}
          >
            {readyApps.map((app) => {
              const href = tutorialHref(appPath(app.slug), lang);
              return (
                <li key={app.slug}>
                  <Link
                    href={href}
                    aria-current={path === href ? "page" : undefined}
                    className={item(href)}
                  >
                    <AppIcon app={app.icons[0]} size={20} />
                    {app.name}
                  </Link>
                </li>
              );
            })}

          </Branch>
        </ul>
      </nav>
    </Prefix.Provider>
    </Language.Provider>
  );
}
