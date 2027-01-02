import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/analytics";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StudioLinkByDevice } from "@/components/studio-link-by-device";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

/* Root layout of the English pages ("/" and /en/...): the same shell as the Indonesian one, with <html lang="en">. */
export const metadata: Metadata = {
  metadataBase: new URL("https://hubbit.city"),
  applicationName: "AU Studio",
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbf7ef" };

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVariables}>
      <body className="min-h-screen">
        <ScrollToTop />
        <StudioLinkByDevice />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
