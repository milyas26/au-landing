"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { AppIcon } from "@/components/app-icon/AppIcon";
import {
  appPath,
  appTutorials,
  lessonPath,
  lessons,
  readyApps,
} from "@/content/tutorial";

const KEY = "hubbit:tutorial-tree";
/* The sidebar is on the page twice (wide screens and the phone's "Daftar isi"), so branch ids get a prefix. */
const Prefix = createContext("");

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
          aria-label={open ? "Tutup bagian ini" : "Buka bagian ini"}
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
export function TutorialSidebar() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const prefix = useId().replace(/:/g, "");
  const [open, setOpen] = useState<Record<string, boolean>>({
    dasar: true,
    aplikasi: true,
    segera: false,
  });

  // The reader's last folding comes back on the next page; the current page's branch always opens.
  useEffect(() => {
    let saved: Record<string, boolean> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    } catch {}
    const here: Record<string, boolean> = path.startsWith("/tutorial/dasar")
      ? { dasar: true }
      : path.startsWith("/tutorial/aplikasi")
        ? { aplikasi: true }
        : {};
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restored after hydration so the static HTML is the same for everyone
    setOpen((o) => ({ ...o, ...saved, ...here }));
  }, [path]);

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
  const coming = appTutorials.filter((a) => !a.sections?.length);

  return (
    <Prefix.Provider value={prefix}>
      <nav aria-label="Daftar isi tutorial" className="text-sm">
        <Link
          href="/tutorial"
          aria-current={path === "/tutorial" ? "page" : undefined}
          className={item("/tutorial")}
        >
          Semua tutorial
        </Link>

        <ul className="mt-3 flex flex-col gap-2">
          <Branch
            id="dasar"
            label="Seri dasar"
            href="/tutorial/dasar"
            path={path}
            open={open.dasar}
            onToggle={toggle}
          >
            {lessons.map((lesson, i) => {
              const href = lessonPath(lesson.slug);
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
            label="Seri aplikasi"
            href="/tutorial/aplikasi"
            path={path}
            open={open.aplikasi}
            onToggle={toggle}
          >
            {readyApps.map((app) => {
              const href = appPath(app.slug);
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
            {coming.length > 0 && (
              <Branch
                id="segera"
                label={`Segera hadir (${coming.length})`}
                path={path}
                open={open.segera}
                onToggle={toggle}
                level={1}
              >
                {coming.map((app) => (
                  <li
                    key={app.slug}
                    className="flex min-h-8 items-center gap-2.5 px-2.5 text-[13.5px] text-muted-foreground"
                  >
                    <span className="opacity-60">
                      <AppIcon app={app.icons[0]} size={18} />
                    </span>
                    {app.name}
                  </li>
                ))}
              </Branch>
            )}
          </Branch>
        </ul>
      </nav>
    </Prefix.Provider>
  );
}
