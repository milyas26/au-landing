import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { ScrollToTop } from "@/components/scroll-to-top";
import "./globals.css";

// Plus Jakarta Sans: drawn for Jakarta, friendly and round, fits an Indonesian writing community.
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
// Fraunces italic: the narrator's voice, for lines quoted from the story.
const serif = Fraunces({ subsets: ["latin"], style: ["italic"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hubbit.city"),
  title: "AU Studio by Hubbit: tulis cerita AU dengan simulator iPhone",
  description:
    "Susun tokoh, bab, dan adegan cerita AU, lalu lihat hasilnya sebagai chat, unggahan, dan layar iPhone yang bisa diunduh sebagai PNG.",
  openGraph: {
    title: "AU Studio by Hubbit",
    description: "Studio menulis cerita AU dengan editor di kiri dan simulator iPhone di kanan.",
    url: "https://hubbit.city",
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fbf7ef" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
