import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/analytics";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StudioLinkByDevice } from "@/components/studio-link-by-device";
import { homeCopy } from "@/content/home";
import { fontVariables } from "@/lib/fonts";
import { HOME } from "@/lib/i18n";
import "../globals.css";

/*
 * Root layout of the Indonesian site (/id, /tutorial and the legal pages). The English pages have
 * their own root layout, (en), so their <html lang> is "en". Moving between the two is a full page load, which is fine for a language switch.
 */
const m = homeCopy.id.meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://hubbit.city"),
  title: m.title,
  description: m.description,
  applicationName: "AU Studio",
  openGraph: { siteName: "AU Studio by Hubbit", title: m.ogTitle, description: m.ogDescription, url: HOME.id, locale: m.locale, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbf7ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={fontVariables}>
      <body className="min-h-screen">
        <ScrollToTop />
        <StudioLinkByDevice />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
