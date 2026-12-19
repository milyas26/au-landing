"use client";

import { useEffect } from "react";
import { APP_URL } from "@/lib/i18n";

const LITE_URL = "https://go.hubbit.city";

/** A phone, not a tablet: the same test as the studio's and Lite's index.html. */
function isPhone() {
  const d = (navigator as Navigator & { userAgentData?: { mobile: boolean } }).userAgentData;
  return d ? d.mobile : /iPhone|iPod|Android.+Mobile|Mobi/i.test(navigator.userAgent);
}

/*
 * Every link to the studio (app.hubbit.city) goes to AU Studio Lite (go.hubbit.city) on a phone.
 * The links stay app.hubbit.city in the HTML (crawlers, laptops); on a phone they are rewritten
 * when clicked, so links rendered after this mounts are covered too. "?mulai" is the studio's.
 */
export function StudioLinkByDevice() {
  useEffect(() => {
    if (!isPhone()) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement)) return;
      const url = new URL(a.href);
      if (url.origin !== APP_URL) return;
      // Lite has the scene pages and the plans too, at the same path.
      const path = url.pathname.startsWith("/w/") || url.pathname === "/harga" ? url.pathname : "/";
      const lang = url.searchParams.get("lang");
      a.href = LITE_URL + path + (lang === "en" || lang === "id" ? `?lang=${lang}` : "");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
