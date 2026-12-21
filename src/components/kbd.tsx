/* A keyboard key in running text, e.g. <Kbd>⌘ K</Kbd>. */
export const Kbd = ({ children }: { children: React.ReactNode }) => (
  <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-sans text-[0.85em] font-semibold whitespace-nowrap">{children}</kbd>
);
