import type { Lang } from "@/lib/i18n";

export type TocItem = { id: string; title: string; children?: TocItem[] };

/* "Di halaman ini": the page's headings, linked by their anchors. Shown beside the content on wide screens. */
export function OnThisPage({ items, lang = "id" }: { items: TocItem[]; lang?: Lang }) {
  return (
    <nav aria-label={lang === "en" ? "On this page" : "Di halaman ini"} className="hidden xl:sticky xl:top-20 xl:block xl:max-h-[calc(100vh-6rem)] xl:self-start xl:overflow-y-auto">
      <p className="text-[13px] font-extrabold tracking-wide uppercase">{lang === "en" ? "On this page" : "Di halaman ini"}</p>
      <ol className="mt-2 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="-ml-px block border-l border-transparent py-1.5 pl-3 text-[13.5px] leading-snug text-foreground/70 hover:border-brand hover:text-brand">
              {item.title}
            </a>
            {item.children && (
              <ol>
                {item.children.map((child) => (
                  <li key={child.id}>
                    <a href={`#${child.id}`} className="-ml-px block border-l border-transparent py-1 pl-6 text-[13px] leading-snug text-muted-foreground hover:border-brand hover:text-brand">
                      {child.title}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* Content with its "Di halaman ini" column. */
export function WithToc({ items, children, lang = "id" }: { items: TocItem[]; children: React.ReactNode; lang?: Lang }) {
  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <div className="min-w-0">{children}</div>
      <OnThisPage items={items} lang={lang} />
    </div>
  );
}
