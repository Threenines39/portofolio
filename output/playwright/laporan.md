# Penyempurnaan portofolio Threenines

[Galeri 18 perbandingan](./index.html) · [Tampilan awal](./before/) · [Hasil akhir](./after/)

## Temuan dan perubahan

| Area | Temuan awal | Perubahan |
| --- | --- | --- |
| Hero | Kartu ID kecil dan siluet terlihat pucat. Bingkai nama jauh lebih lebar daripada teks. | Ukuran kartu menyesuaikan layar. Inisial INES dan motif ikon situs mengisi area foto selama `cardPhoto` kosong. Nama tetap dua baris dalam bingkai seleksi dengan animasi pembuka singkat. |
| Navigasi | Navbar mudah hilang saat menggulir perlahan. Tombol di layar kecil sempit. | Ambang gulir lebih stabil, penanda bagian aktif, fokus keyboard terlihat, pintasan ke isi dan penutupan menu dengan Escape. |
| About dan Skills | Beberapa label melewati batas kartu. Saat gerakan dikurangi, sebagian logo berhenti di luar layar. | Tipografi dan grid menyesuaikan lebar layar. Dalam mode minim gerak, semua logo disusun dalam baris statis. |
| Highlights | Kontrol dan judul berdesakan pada layar pendek. | Progres empat pencapaian, kartu mendatar saat ruang vertikal sempit, serta perpindahan langsung dalam mode minim gerak. |
| Projects | Pratinjau desktop kecil dan menghilang pada ponsel. | Tiga screenshot asli tampil sesuai proporsi. Tiga proyek lain memakai tata letak teks. Enam proyek mempertahankan filter dan detail. Posisi judul dijaga saat panel sebelumnya menutup. |
| Experience | Ruang di kanan linimasa kosong pada layar lebar. | Judul tetap terlihat di kiri saat pengunjung membaca linimasa di kanan. Ponsel memakai satu kolom. |
| Contact dan footer | Efek acak menyulitkan pembacaan kontak. Perataan footer tidak konsisten di ponsel. | Efek dibatasi ke beberapa karakter dan dinonaktifkan dalam mode minim gerak. Kontak, tombol email, dan tautan kembali ke atas lebih jelas. |

Palet lavender dan plum, Plus Jakarta Sans, JetBrains Mono, tujuh bagian, data profil, enam proyek, tautan dan aset publik tetap dipertahankan. Animasi memakai CSS, Motion dan Three.js yang sudah ada. Tidak ada dependensi baru.

Dari 20 referensi, 19 halaman dapat dibaca. Peninjauan referensi terbatas pada struktur dan konten yang dapat diakses. Contohnya, [Dennis Snellenberg](https://dennissnellenberg.com/) menempatkan karya terbaru dekat pengantar, [Lucas Aufrère](https://www.lucas-aufrere.com/) memakai penomoran bagian, dan [Brittany Chiang](https://brittanychiang.com/) menyediakan pintasan ke konten. Acustable tidak dapat diakses.

## Verifikasi

- Build produksi sebelum dan sesudah perubahan berhasil. Pemeriksaan `tsc --noEmit` dan `git diff --check` lolos. Proyek tidak menyediakan skrip lint atau tes otomatis.
- Playwright di Chrome menguji lebar 1920, 1440, 1366, 1280, 1024, 768, 430, 390, 375 dan 320 px. Tidak ditemukan luapan horizontal halaman atau teks pada elemen yang diukur. Tur juga diuji pada 844 × 390 dan 568 × 320 px.
- Keenam tautan navbar, View Work, Hire Me, Back to top, seret dan lepas kartu ID, kontrol tur, panah keyboard, menu sentuh, Escape, dan interaksi hover bekerja. Filter menghasilkan 6, 5, 3 dan 2 proyek untuk All, UI/UX Design, System Analysis dan Software Testing. Semua detail proyek dapat dibuka dan ditutup lewat keyboard. Tiga gambar dimuat dan pratinjau Readify terbuka di tab baru.
- Mode minim gerak, fokus keyboard, serta keterlihatan konten awal tanpa JavaScript diperiksa. Simulasi sentuh menggunakan Chrome, tanpa pengujian pada perangkat fisik, Safari, atau Firefox.
- CV merespons HTTP 200 sebagai PDF. [GitHub](https://github.com/Threenines39) dan [Instagram](https://www.instagram.com/threenines39) merespons HTTP 200. [LinkedIn](https://www.linkedin.com/in/threenines-lubis-83297036a/) merespons 999 saat diuji otomatis. Alamat email diperiksa tanpa mengirim pesan.
- Konsol produksi tanpa error selama pengujian. Peringatan lama terkait Three.js dan inisialisasi Rapier tetap muncul, begitu pula peringatan build tentang `metadataBase`. Data pengalaman belum memiliki media sehingga galeri dokumentasi tidak bisa diuji.
- Semua 18 pasangan gambar galeri berhasil dibuka dalam Chrome, masing-masing dengan ukuran sebelum dan sesudah yang sama.

## Performa lokal

Tiga kali pemuatan untuk setiap versi di Chrome pada 1440 × 900 px. Angka berikut menunjukkan median sampel lokal.

| Pengukuran | Sebelum | Sesudah |
| --- | ---: | ---: |
| Permintaan resource dalam 3,9 detik setelah font siap | 37 | 21 |
| Panggilan WebGL `clear()` selama dua detik di Experience | 288 | 0 |
| First Contentful Paint | 108 ms | 168 ms |
| Largest Contentful Paint | 108 ms | 168 ms |
| Cumulative Layout Shift pada tampilan awal | 0 | 0 |

Gambar proyek dan logo dimuat secara bertahap. Render WebGL dan teks berjalan berhenti saat berada di luar layar. Median waktu tampilan awal bertambah 60 ms dalam sampel ini. Angka tersebut tidak mewakili pengukuran di jaringan publik.

## Berkas sumber

| Lokasi | Berkas |
| --- | --- |
| `src/app` | `globals.css`, `page.tsx` |
| `src/components/layout` | `FloatingNavbar.tsx`, `Footer.tsx` |
| `src/components/sections` | `HeroSection.tsx`, `HeroSection.module.css` (baru), `AboutSection.tsx`, `Tour3DSection.tsx`, `Tour3DSection.module.css`, `SkillsSection.tsx`, `ProjectsSection.tsx`, `ExperienceSection.tsx`, `ContactSection.tsx` |
| `src/components/ui` | `DecryptedText.tsx`, `Lanyard3D.tsx`, `MarqueeRow.tsx`, `ProjectCard.tsx`, `SectionHeader.tsx` |

Seluruh hasil pemeriksaan visual berada di `output/playwright`. Tidak ada commit, push, atau deployment.
