"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/*
 * Next keeps the scroll position when the new page is "visible" (next/link docs), so a link
 * clicked low on a long page opened the next page halfway down. A clicked link starts the new
 * page at the top; back and forward are left to the browser and Next, and #anchors still jump.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => (popped.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
