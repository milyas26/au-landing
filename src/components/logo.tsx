/* The user's logo (brand/logo-sheet.webp): logomark image plus live wordmark text. */
export function Logo() {
  return (
    <span className="flex items-center gap-2">
      {/* Plain <img>: static export has no image optimiser, and the PNG is already sized. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logomark-144.webp" alt="" width={32} height={32} className="size-8" />
      <span className="leading-none">
        <span className="block text-[17px] font-extrabold tracking-tight">
          <span className="text-brand">AU</span> <span className="text-foreground">Studio</span>
        </span>
        <span className="block text-[11px] font-semibold text-muted-foreground">by Hubbit</span>
      </span>
    </span>
  );
}
