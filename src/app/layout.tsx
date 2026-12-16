import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";
import { StudioLinkByDevice } from "@/components/studio-link-by-device";
import "./globals.css";

// Plus Jakarta Sans: drawn for Jakarta, friendly and round, fits an Indonesian writing community.
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
// Fraunces italic: the narrator's voice, for lines quoted from the story.
const serif = Fraunces({ subsets: ["latin"], style: ["italic"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hubbit.city"),
  // Keywords people actually type (Google id-ID autocomplete, Dec 2026): "aplikasi bikin au chat", "fake chat untuk au".
  title: "AU Studio: Aplikasi Bikin AU Chat & Fake Chat iPhone, Gratis",
  description:
    "Aplikasi bikin AU chat di browser: fake chat WhatsApp, iMessage, DM Instagram, tweet, dan layar kunci iPhone, siap diunduh untuk thread X atau TikTok. Gratis selama prelaunch.",
  applicationName: "AU Studio",
  openGraph: {
    siteName: "AU Studio by Hubbit",
    title: "AU Studio: aplikasi bikin AU chat dengan simulator iPhone",
    description: "Tulis AU lewat layar ponsel tokohnya: chat WhatsApp, iMessage, Instagram, X, dan puluhan aplikasi lain. Gratis selama prelaunch.",
    url: "/",
    locale: "id_ID",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#fbf7ef" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen">
        <ScrollToTop />
        <StudioLinkByDevice />
        {children}
      </body>
    </html>
  );
}
