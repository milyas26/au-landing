# AU Studio: landing page

Halaman depan untuk hubbit.city. Next.js (App Router) + Tailwind 4, diekspor statis.

```bash
npm install
npm run dev      # http://localhost:3000 (dari root proyek: preview "landing" di port 3100)
npm run build    # hasil statis di out/
npm run lint
```

- Bahasa: `/` Inggris (default), beranda Indonesia di `/id`. Halaman Indonesia lain tanpa awalan (`/tutorial`, `/syarat`, ...), halaman Inggris lain di `/en/...`. `/en` dialihkan ke `/` lewat `public/_redirects`. Alamatnya diatur di `routes` (`src/lib/i18n.ts`).
- `src/components/home-page.tsx`: isi beranda (hero, struktur cerita, daftar aplikasi, tanya jawab); teksnya di `src/content/home.ts`.
- `src/components/studio-demo.tsx`: kerangka demo editor + iPhone interaktif. Isinya beda per bahasa: `src/components/demo/reply-all.tsx` (Inggris, drama kantor) dan `src/components/demo/unit-sebelah.tsx` (Indonesia, cerita contoh di studio).
- Gambar dan video beranda juga beda per bahasa (`stories` di `src/components/home-page.tsx`): Inggris di `public/hp/` dan `sorotan/demo-blok`, Indonesia di `public/hp/id/` dan `sorotan/demo-blok-id`.
- `scripts/reply-all/`: cerita "Reply All" lengkap dan fotonya. Dipakai `scripts/smau-screens.mjs`, `scripts/lite-screens.mjs`, dan `npm run highlights` untuk mengambil gambar dan video dari studio/Lite lokal. Kalau ceritanya berubah, ubah juga `src/components/demo/reply-all-screens.tsx`.
- Warna dan font mengikuti token di `app/src/styles/globals.css`; mode gelap mengikuti pengaturan sistem.
- Tombol "Buka studio" mengarah ke https://app.hubbit.city.

Kalau daftar aplikasi atau aturan paket gratis berubah di app, perbarui `appGroups` dan jawaban FAQ di `page.tsx`.
