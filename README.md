# Portfolio — Threenines Laurenz Lubis

Website portfolio **UI/UX Designer**, mahasiswa D3 Teknologi Informasi, Institut Teknologi Del.

Next.js 16 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · React Three Fiber + Rapier.

## Isi halaman

| Section | Isi |
| --- | --- |
| Hero | ID card 3D lanyard, nama (H1), ringkasan, tombol View Work & Download CV |
| About | IPK, sertifikasi, jumlah proyek UI/UX, dan bio |
| Highlights | Tur 3D milestone (pendidikan, sertifikasi, kompetisi) yang bergerak mengikuti scroll |
| Skills | Kelompok keahlian dan grid logo lokal |
| Projects | Proyek UI/UX dengan filter, pratinjau, dan detail. Proyek lain diringkas di bawahnya |
| Experience | Timeline organisasi & kompetisi |
| Contact | Alamat email dengan tombol salin, LinkedIn, GitHub, dan Instagram |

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
| IPK, sertifikasi & bio | `gpa`, `milestones`, `bio` |
| Kartu Highlights | `milestones` (`icon` = posisi ilustrasi, atau isi `image` dengan foto) |
| Logo tools & bahasa | `tools` dengan `slug` sesuai nama file `public/logos/<slug>.svg` dari [Simple Icons](https://simpleicons.org) atau `abbr` untuk singkatan |
| Kelompok skill | `skillGroups` |
| Proyek & kategori filter | `projects`, `projectCategories` |
| Pengalaman | `experiences` |
| Kontak | `profile.email`, `contacts` |

### Detail proyek

- Kategori `UI/UX Design` menentukan proyek yang tampil sebagai kartu. Filter juga berlaku untuk daftar **Other academic work**.
- Isi `role`, `team`, `duration`, dan `tools` hanya jika informasinya tersedia. Periode selalu berasal dari `period`.
- Isi `caseStudy` setelah Ines mengonfirmasi datanya. Tipe `CaseStudy` memuat `problem`, `process` (urutan langkah), `decisions` (judul, catatan, dan teks sebelum/sesudah jika tersedia), serta `outcome` (hasil pengujian). Tanpa data ini, ringkasan dan kontribusi tetap tampil.

### Gambar

| Gambar | Lokasi file | Diisi di |
| --- | --- | --- |
| Screenshot proyek | `public/projects/` (disarankan `.webp`) | `projects[].preview` — `src`, `caption`, `width`, `height` |
| Foto ID card | `public/images/` | `profile.cardPhoto` |
| Foto milestone | `public/images/` | `milestones[].image` |
| Dokumentasi pengalaman | `public/images/` | `experiences[].media` → `[{ type: "image" \| "video", src: "/images/x.jpg", caption }]` |

- Untuk Pardede Catering dan Rumah Kreatif Toba, tambahkan `preview` untuk mengganti diagram `stages` dengan screenshot asli.
- Tombol **View Documentation** di Experience baru muncul jika `media` berisi file.
- Tombol **View on GitHub** di kartu proyek baru muncul jika `github` diisi.
- Gambar pratinjau link (Open Graph) dibuat otomatis dari `profile` oleh `src/app/opengraph-image.tsx`.

## Catatan

Folder `docs/` (CV sumber, screenshot mentah, referensi desain) hanya disimpan lokal dan tidak ikut repo — lihat `.gitignore`.
