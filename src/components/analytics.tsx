import Script from "next/script";

/*
 * Visit statistics: Umami, self-hosted at analytics.bikin.site, no cookies. One website for
 * hubbit.city, the studio and Lite. data-domains keeps localhost (next dev) out.
 * Loads after the page is interactive, so it never holds up the first paint.
 */
export function Analytics() {
  return (
    <Script
      src="https://analytics.bikin.site/script.js"
      data-website-id="47d666b6-5d1f-4937-a464-3406b76f3aed"
      data-domains="hubbit.city"
      strategy="afterInteractive"
    />
  );
}
