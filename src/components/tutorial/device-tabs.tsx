"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { Device } from "@/content/tutorial";
import { OnThisPage, type TocItem } from "./on-this-page";

const KEY = "hubbit:tutorial-device";
const labels: Record<Device, string> = { laptop: "Laptop", hp: "HP" };

export type DevicePanel = { content: React.ReactNode; toc: TocItem[] };

/*
 * Laptop / HP switch of a lesson, with the "Di halaman ini" list of the version shown. Both versions
 * are in the HTML (search engines read both, and an #hp-… link opens the HP tab); the choice is
 * remembered so the next lesson opens on the same device.
 */
export function DeviceTabs({ panels, lang = "id" }: { panels: Partial<Record<Device, DevicePanel>>; lang?: Lang }) {
  const devices = (Object.keys(labels) as Device[]).filter((d) => panels[d]);
  const [active, setActive] = useState<Device>(devices[0]);

  useEffect(() => {
    const target = decodeURIComponent(location.hash.slice(1));
    const fromHash = devices.find((d) => panels[d]?.toc.some((item) => item.id === target));
    const saved = localStorage.getItem(KEY) as Device | null;
    const restore = fromHash ?? (saved && panels[saved] ? saved : null);
    // Restored after hydration so the static HTML stays the same for everyone.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (restore) setActive(restore);
    if (fromHash) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    // Only on arrival: the panels never change on a page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (device: Device) => {
    setActive(device);
    localStorage.setItem(KEY, device);
  };

  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <div className="min-w-0">
        {devices.length > 1 && (
          <div role="tablist" aria-label={lang === "en" ? "Device" : "Perangkat"} className="mb-10 inline-flex rounded-2xl border border-border bg-surface p-1">
            {devices.map((device) => (
              <button
                key={device}
                id={`tab-${device}`}
                type="button"
                role="tab"
                aria-selected={active === device}
                aria-controls={`panel-${device}`}
                onClick={() => choose(device)}
                className={`min-h-11 rounded-xl px-5 text-[15px] font-bold transition-colors ${
                  active === device ? "bg-brand text-brand-foreground" : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {lang === "en" && device === "hp" ? "Phone" : labels[device]}
              </button>
            ))}
          </div>
        )}
        {devices.map((device) => (
          <div
            key={device}
            id={`panel-${device}`}
            role={devices.length > 1 ? "tabpanel" : undefined}
            aria-labelledby={devices.length > 1 ? `tab-${device}` : undefined}
            hidden={active !== device}
          >
            {panels[device]!.content}
          </div>
        ))}
      </div>
      <OnThisPage items={panels[active]!.toc} lang={lang} />
    </div>
  );
}
