import type { Metadata } from "next";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import { HOME } from "@/lib/i18n";
import "./globals.css";

/*
 * The 404 page for any URL that matches no page. The site has two root layouts (Indonesian and
 * English), so this one stands alone and speaks both languages.
 */
export const metadata: Metadata = {
  title: "Page not found · Halaman tidak ditemukan · AU Studio",
  metadataBase: new URL("https://hubbit.city"),
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-screen place-items-center px-5">
        <main className="max-w-md text-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the PNG is already sized */}
          <img src="/logomark-144.webp" alt="" width={48} height={48} className="mx-auto size-12" />
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight">Page not found</h1>
          <p className="mt-3 text-muted-foreground">The address may have a typo, or the page has moved.</p>
          <p lang="id" className="mt-6 font-bold">
            Halaman tidak ditemukan
          </p>
          <p lang="id" className="mt-1 text-muted-foreground">
            Alamatnya mungkin salah ketik, atau halamannya sudah pindah.
          </p>
          <p className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={HOME.en} className="flex min-h-11 items-center rounded-2xl bg-coral px-5 font-bold text-white">
              Back to home
            </Link>
            <Link href={HOME.id} lang="id" hrefLang="id" className="flex min-h-11 items-center rounded-2xl border-2 border-border bg-surface px-5 font-bold hover:border-brand hover:text-brand">
              Beranda Indonesia
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
