# Portfolio — Threenines Laurenz Lubis

Website portfolio **UI/UX Designer**, mahasiswa D3 Teknologi Informasi, Institut Teknologi Del.

Next.js 16 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · React Three Fiber + Rapier.

## Isi halaman

| Section | Isi |
| --- | --- |
| Hero | ID card 3D lanyard, nama (H1), ringkasan, tombol View Work & Download CV |
| About | Kartu statistik dan bio |
| Highlights | Tur 3D milestone (pendidikan, sertifikasi, kompetisi) yang bergerak mengikuti scroll |
| Skills | Logo tools & bahasa, plus kelompok skill sesuai CV |
| Projects | Proyek akademik dengan filter kategori, screenshot desain, dan kontribusi |
| Experience | Timeline organisasi & kompetisi |
| Contact | LinkedIn, GitHub, Instagram, Email |

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek build produksi
```

## Mengubah konten

Semua konten ada di **`src/data/portfolio.ts`** — komponen tidak perlu diubah.

| Yang diubah | Di mana |
| --- | --- |
| Nama, peran, email, kampus, lokasi, link sosmed | `profile` |
| Teks ID card & tombol navbar | `profile.cardLabel`, `profile.initials`, `profile.navCta` |
| Foto di ID card 3D | `profile.cardPhoto` (taruh file di `public/images/`) |
| CV yang diunduh | `public/Threenines-Laurenz-Lubis-CV.pdf` (atau ubah `profile.cvUrl`) |
| Topik di ticker bawah hero | `marqueeTopics` |
| Kartu statistik & bio | `bentoStats`, `bio` |
| Kartu Highlights | `milestones` (`icon` = posisi ilustrasi, atau isi `image` dengan foto) |
| Logo tools & bahasa | `skillsRowA`, `skillsRowB` (`slug` = nama ikon di [simpleicons.org](https://simpleicons.org); kosongkan untuk ikon teks `abbr`) |
| Kelompok skill | `skillGroups` |
| Proyek & kategori filter | `projects`, `projectCategories` |
| Pengalaman | `experiences` |
| Kontak | `contacts` |

### Gambar

| Gambar | Lokasi file | Diisi di |
| --- | --- | --- |
| Screenshot proyek | `public/projects/` (disarankan `.webp`) | `projects[].preview` — `src`, `caption`, `width`, `height` |
| Foto ID card | `public/images/` | `profile.cardPhoto` |
| Foto milestone | `public/images/` | `milestones[].image` |
| Dokumentasi pengalaman | `public/images/` | `experiences[].media` → `[{ type: "image" \| "video", src: "/images/x.jpg", caption }]` |

- Proyek tanpa `preview` tampil dengan thumbnail placeholder.
- Tombol **View Documentation** di Experience baru muncul jika `media` berisi file.
- Tombol **View on GitHub** di kartu proyek baru muncul jika `github` diisi.
- Gambar pratinjau link (Open Graph) dibuat otomatis dari `profile` oleh `src/app/opengraph-image.tsx`.

## Catatan

Folder `docs/` (CV sumber, screenshot mentah, referensi desain) hanya disimpan lokal dan tidak ikut repo — lihat `.gitignore`.
