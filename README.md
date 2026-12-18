# Portfolio Web

Next.js 16 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · React Three Fiber + Rapier.
Desain mengacu pada `docs/referensi/analisis.md`.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi
```

## Mengganti data placeholder

Semua konten ada di **`src/data/portfolio.ts`** — komponen tidak perlu diubah.

| Yang diganti | Di mana |
| --- | --- |
| Nama, email, kampus, lokasi, link sosmed | `profile` |
| Foto Intro / foto ID card 3D | `profile.photo`, `profile.cardPhoto` (taruh file di `public/images/`) |
| CV | ganti `public/cv-placeholder.pdf` atau ubah `profile.cvUrl` |
| Statistik bento & bio | `bentoStats`, `bio` |
| Kartu 3D Tour | `milestones` (isi `image`) |
| Tools | `skillsRowA`, `skillsRowB` (`slug` = nama ikon di simpleicons.org) |
| Project | `projects` |
| Pengalaman + dokumentasi | `experiences` → `media: [{ type: "image" \| "video", src: "/docs/x.jpg", caption }]` |
| Kontak | `contacts` |

Gambar/video yang `src`-nya kosong otomatis tampil sebagai placeholder bergradasi.
