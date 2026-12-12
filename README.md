# AU Studio: landing page

Halaman depan untuk hubbit.city. Next.js (App Router) + Tailwind 4, diekspor statis.

```bash
npm install
npm run dev      # http://localhost:3000 (dari root proyek: preview "landing" di port 3100)
npm run build    # hasil statis di out/
npm run lint
```

- `src/app/page.tsx`: isi halaman (hero, struktur cerita, daftar aplikasi, tanya jawab).
- `src/components/studio-demo.tsx`: demo editor + iPhone interaktif, isinya dari proyek contoh "Unit Sebelah" di `app/src/lib/demo/demo-project.ts`.
- Warna dan font mengikuti token di `app/src/styles/globals.css`; mode gelap mengikuti pengaturan sistem.
- Tombol "Buka studio" mengarah ke https://app.hubbit.city.

Kalau daftar aplikasi atau aturan paket gratis berubah di app, perbarui `appGroups` dan jawaban FAQ di `page.tsx`.
