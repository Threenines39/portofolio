Audit Portofolio: Threenines Laurenz Lubis (localhost:3000)
Skor akhirnya 59/100. Hero-nya punya ide yang benar-benar orisinal. Mulai section kedua, situs ini kembali ke pola template, dan bagian proyek terlalu tipis untuk portofolio UI/UX.

Yang saya periksa: tampilan langsung di desktop (1525 px) dan mobile (390 px), semua section dari hero sampai footer, satu detail proyek yang saya buka, dan seluruh kode sumbernya di E:\Semester 7\porto nya nines\portofolio. Tidak ada file yang saya ubah.

1. Executive Verdict
Kekuatan: bingkai seleksi ala Figma di sekitar nama (label "H1 · Name", handle sudut, kursor bertuliskan "Threenines") dan ID card lanyard "INES". Konsepnya relevan dengan peran UI/UX dan terasa personal. Fondasi teknisnya juga rapi: ada dukungan reduced-motion, skip link, focus ring, dan reveal dengan CSS scroll timeline.
Masalah utama: setelah hero, empat section (About, Skills, Projects, Experience) memakai kartu gelap bg-surface yang sama: sudut membulat, border tipis, ikon dalam kotak ungu. Ditambah ikon 3D glossy, partikel melayang, marquee logo, efek "decrypt", dan glow yang mengikuti kursor. Hasilnya terasa dirakit dari komponen siap pakai, bukan dirancang.
Masalah paling serius bukan visual: ini portofolio UI/UX tanpa case study. Tiga dari enam proyek tidak punya gambar sama sekali. Baris "KPI" berisi label, bukan hasil ("Web / Platform", "UI Design / Design"). Rekruter tidak bisa menilai cara berpikir desainnya.
2. Design Scorecard
Aspek	Bobot	Skor	Alasan
Visual Design & Aesthetics	20%	62	Hero kuat, palet plum konsisten dan tidak norak. Lepas dari hero, ritme visual monoton (kartu gelap selang-seling dengan kanvas lila), tipografi sopan tapi kurang karakter, gambar proyek kecil.
Scroll Experience & Motion	25%	63	Animasi masuk hero ditata rapi. Koridor 3D di Highlights ambisius, tapi kartunya kecil di panggung yang luas dan kameranya tertinggal dari scroll. Tiga marquee bergerak terus. Reveal yang sama dipakai di setiap section.
AI Slop Detection (tinggi = minim slop)	30%	48	Ada 14 temuan (lihat bagian 3). Metrik semu, ikon 3D clay, bento stats, dan kartu gelap berulang paling merusak.
UX & Accessibility	15%	72	Navigasi jelas, ARIA dan focus bagus, tidak ada scroll horizontal di 390 px. Minusnya: case study kosong, info yang sama diulang 3–4 kali, email tampil tanpa domain, halaman mobile sepanjang sekitar 13.400 px.
Performance	10%	60 (sementara)	Diukur di mode dev, jadi angkanya tidak representatif. Risiko yang terlihat: three.js + physics wasm (sekitar 1,5 MB) di hero, logo dari CDN luar, 32 partikel animasi, backdrop blur.
Nilai akhir (berbobot)		≈ 59 / 100	
Tidak bisa saya verifikasi: Core Web Vitals produksi (server berjalan di next dev) dan frame rate di HP kelas bawah (belum diprofil).

3. AI Slop Audit
Yang dinilai di sini pola desainnya, bukan klaim tentang siapa yang membuatnya.

#	Lokasi	Indikator	Tingkat	Dampak	Solusi
1	Baris KPI di setiap kartu proyek (ProjectCard.tsx:71, kpis di portfolio.ts)	Format "metrik" tanpa angka: Web / Platform, UI Design / Design, Testing / Quality	Critical	Terlihat seperti dashboard, tapi isinya kosong. Rekruter langsung sadar ini pengisi ruang.	Hapus. Ganti dengan baris fakta: Peran · Tim · Durasi · Tools, atau hasil nyata (jumlah skenario uji, bug yang ditemukan, layar yang didesain).
2	Kartu Milestones (milestone-illustrations.webp)	Ikon 3D glossy: toga, awan, buku, dengan kilau dan sparkle	High	Gaya ilustrasi stok paling generik saat ini. Bertabrakan dengan identitas "kanvas Figma" di hero.	Pakai thumbnail sertifikat asli, foto lomba, atau ikon garis yang meniru tool Figma (frame, pen, component).
3	About, Skills, Projects, Experience	Kartu gelap yang sama + ikon dalam kotak bg-violet/15	High	Empat section terlihat seperti satu komponen yang disalin. Hierarki hilang.	Sisakan kartu gelap hanya untuk proyek. About dan Skills jadi tipografi polos, Experience jadi baris timeline tanpa latar.
4	Bento stats di About	"UI/UX Design / Core Skill", "Figma / Main Tool"	High	Bukan statistik, hanya pengulangan isi hero dalam kotak.	Sisakan 3 fakta: IPK 3.15, 2 sertifikasi, 5 proyek UI/UX, sebagai teks besar tanpa kartu.
5	Highlights (Tour3DSection.tsx:37)	32 partikel melayang + dot grid + 4 lapis radial gradient + judul kapsul blur	Medium	Dekorasi tanpa fungsi, menambah beban render.	Hapus partikel dan kapsul blur. Pakai SectionHeader biasa.
6	Kartu kontak (ContactSection.tsx:36)	Efek teks "decrypt" acak ala hacker	Medium	Tidak nyambung dengan UI/UX, dan menghambat pembacaan username tepat saat orang mau menyalinnya.	Teks statis + tombol "Copy".
7	About dan Contact (SpotlightCard)	Glow radial yang mengikuti kursor	Medium	Efek template populer, tidak menambah makna.	Hapus. Cukup hover border/shadow.
8	Ticker hero + 2 baris logo Skills	Tiga marquee tak berujung. Isinya diulang lagi di skill groups (MySQL/PostgreSQL muncul 2×).	Medium	Gerak konstan bersaing dengan teks, dan konten berulang.	Pertahankan satu saja. Saran saya hapus ticker hero dan jadikan logo Skills grid statis.
9	Seluruh halaman	Status "available" muncul 4×: navbar, hero, About, Contact. Plus pill, tag, dan chip di setiap blok.	Medium	Halaman terasa "berisik" dan mendesak.	Status di navbar + Contact saja. Batasi tag maksimal 3 per item.
10	Copywriting	"The person behind the screens.", "Let's Connect.", "Made with ♥", titik di akhir setiap judul, "Hire Me" padahal mencari magang	Medium	Suara generik, tidak terdengar seperti Ines.	Tulis ulang dengan sudut pandang pribadi (contoh di bagian 7).
11	Experience, navbar	Ikon Sparkles di setiap kategori, ikon di setiap link nav	Low	Ikon tanpa informasi.	Hapus. Label teks sudah cukup.
12	Garis kiri kartu proyek	Gradient violet → magenta	Low	Masih tertahan, tapi menambah satu warna lagi.	Satu warna solid, atau hapus.
13	Footer	"Built With … React Bits"	Low	Mengumumkan bahwa komponen dari library template.	Hapus daftar teknologinya, atau cukup "Next.js".
14	Judul "Tech Skills" + titik magenta	Aksen warna tanpa sistem	Low	Magenta tidak dipakai konsisten di tempat lain.	Pilih satu warna aksen.
Bukan slop (sengaja dipertahankan): bingkai seleksi Figma di hero, palet plum yang tidak neon, underline judul yang tertahan, dan lanyard bertuliskan "INES". Ketiganya punya alasan desain.

4. Section-by-Section Review
Navbar: kapsul gelap dengan 6 ikon + "AVAILABLE" + "Hire Me". Rapi tapi standar. Di desktop saat halaman di posisi teratas, tali lanyard menabrak navbar (tali menembus kapsul). "Hire Me" kurang tepat untuk pencari magang.
Hero: bagian terbaik. Komposisi dua kolom seimbang, nama besar (800, tracking ketat) kuat. Pill peran dan dua CTA wajar. Intro bisa lebih tajam: kalimat "Diploma 3 … student" lebih cocok dipindah ke About. Di mobile tersusun baik.
Ticker: mengulang isi pill hero. Tidak menambah informasi.
About: judul klise. Bento kiri hanya mengulang hero. Teks kanan (Who/What/How/Where) justru bagus, jujur dan spesifik (Katalon, test scenario). Saat baru masuk layar, kartu terlihat pudar seperti disabled karena animasi mulai dari opacity 0.35.
Highlights (Milestones): ide "koridor 3D" menarik, tapi di desktop kartunya sekitar 277 px di panggung 1525 px, jadi sekitar 80% layar kosong berisi partikel. Kartu di belakang teksnya tidak terbaca. Judul kartu diulang di dock. Isinya (ijazah, 2 sertifikat, lomba) juga muncul lagi di About dan Experience.
Skills: marquee logo + 6 kartu gelap berisi chip. Terlalu banyak wadah untuk informasi yang sedikit. Kalimat "keep my designs buildable" bagus.
Projects: struktur ada (nomor, periode, filter yang mulus, accordion halus), tapi:
Preview hanya 36% lebar. Padahal screenshot TobaUlaon (ornamen Batak, gelap) lebih berkarakter daripada portofolionya sendiri. Pamerkan besar-besar.
Pardede Catering dan Rumah Kreatif Toba tanpa gambar.
Detail proyek hanya berisi overview satu kalimat + poin CV. Tidak ada masalah, proses, keputusan desain, atau hasil.
Proyek OOP Warehouse tidak relevan untuk posisi UI/UX dan sebaiknya diturunkan.
Di mobile, "View details" muncul sebelum gambar, jadi urutannya terasa terbalik.
Experience: judul sticky di kiri + timeline di kanan sudah bagus. Kartunya mengulang gaya yang sama. Ikon sparkles dan tag 4 buah per item berlebihan.
Contact: 4 kartu sama besar + tombol email tambahan = redundan. Email ditampilkan "threenineslaurenzlubis" tanpa @gmail.com, jadi membingungkan. Prioritas tidak jelas: untuk magang, email + LinkedIn yang utama, Instagram paling akhir.
Footer: rapi. "Made with ♥" dan daftar Built With bisa dihapus.
5. Scroll & Motion Audit
Elemen	Pengamatan	Penilaian
Animasi masuk hero	Stagger 0/120/175/230 ms, 560 ms ease-out-quart. Nama terbuka dengan clip 740 ms, kursor "memilih" dengan overshoot kecil.	✓ Pertahankan. Bertujuan dan bercerita.
Lanyard physics	Menyenangkan dan personal. Render berhenti saat tidak terlihat (bagus).	✓ Pertahankan, tapi perbaiki tabrakan dengan navbar dan beban wasm-nya.
Reveal per section	Judul clip + underline scaleX + kartu "settle" via scroll timeline. Halus, tapi identik di semua section.	Mulai repetitif. Opacity awal 0.35 membuat kartu tampak non-aktif.
Koridor Milestones	Sticky, sekitar 1,6 layar scroll untuk 4 kartu. Spring (stiffness 140, damping 28) membuat kamera tertinggal dari jari/roda. Kartu kecil, latar kosong.	Konsep oke, eksekusi kurang sinematik. Perlu kartu lebih besar dan respons lebih cepat, atau disederhanakan.
Partikel drift	32 titik bergerak terus.	✗ Dekoratif, hapus.
3 marquee	Linear 32–40 detik, bergerak terus selama terlihat.	✗ Terlalu banyak gerak pasif. Sisakan maksimal satu.
Filter proyek	Pill aktif berpindah dengan layoutId, 280 ms.	✓ Bagus.
Accordion proyek	Height 440 ms + kompensasi scroll saat ganti kartu.	✓ Detail yang matang.
Hover preview	Scale 1.035, 700 ms.	✓ Wajar.
DecryptedText	Diulang setiap hover.	✗ Gimmick.
Navbar hide/show	Sembunyi saat scroll turun, abaikan getaran kecil.	✓ Benar.
Kesinambungan antar-section	Latar berganti: gradient hero → kanvas → radial tour → kanvas, dengan blok gelap selang-seling.	Tidak ada benang visual yang menyambung. Terasa seperti blok terpisah.
6. What to Preserve
Bingkai seleksi Figma + kursor bernama di hero. Ini identitas utamanya, jadi justru perlu diperluas ke section lain.
Lanyard "INES": personal dan interaktif.
Palet plum/violet dan skala tipografi judul.
Teks bio Who / What / How / Where: jujur dan spesifik.
Filter + accordion proyek dengan transisi dan kompensasi scroll.
Timeline Experience dengan judul sticky.
Aksesibilitas: skip link, focus ring, aria-expanded/aria-pressed, reduced-motion global, fallback tanpa WebGL.
Screenshot TobaUlaon dan Readify: aset terbaik, cukup diperbesar.
7. Prioritized Improvement Plan
Critical

Ubah 3 proyek UI/UX utama menjadi mini case study (TobaUlaon, Readify, Pardede): Masalah → Peran & tim → Proses (flow → wireframe → UI → uji) → 1–2 keputusan desain dengan before/after → Hasil uji (berapa skenario, apa yang diperbaiki). Datanya harus dari Ines. Jangan dikarang.
Hapus baris KPI semu. Ganti dengan meta faktual: Peran · Tim · Durasi · Tools.
Setiap proyek UI/UX wajib punya visual. Tambahkan screenshot Figma untuk Pardede dan Rumah Kreatif Toba. Pindahkan Warehouse OOP ke daftar ringkas "Other academic work".
Perbesar preview: gambar proyek selebar kartu (atau minimal 60%), bukan thumbnail 36%.
High
5. Pecah monotoni kartu gelap: About stats dan Skills groups jadi tipografi polos, Experience jadi baris tanpa latar. Kartu gelap khusus untuk proyek.
6. Ganti ilustrasi 3D clay dengan aset asli (sertifikat, foto lomba) atau ikon garis bergaya Figma.
7. Milestones: perbesar kartu (--card-width: clamp(16rem, 52svh, 30rem)), hapus partikel, percepat spring (sekitar stiffness 260 / damping 34), pendekkan track (--count * 30svh), hapus judul ganda di dock. Alternatif yang lebih sederhana: ubah jadi timeline horizontal biasa.
8. Kurangi pengulangan: status tersedia hanya di navbar + Contact, hapus ticker hero, hapus duplikat MySQL/PostgreSQL. Info ijazah dan sertifikat cukup tampil di satu tempat.
9. Tulis ulang copy dengan suara pribadi. Contoh, tandai sebagai contoh:

About: "Saya mendesain dari requirement, lalu mengujinya sendiri."
Contact: "Sedang mencari magang UI/UX untuk 2027."
CTA navbar: "Contact" atau "Email me".
Medium
10. Kontak: tampilkan email lengkap + tombol Copy, hapus DecryptedText, jadikan email dan LinkedIn kartu utama dan Instagram link kecil.
11. Hapus SpotlightCard glow.
12. Animasi settle: mulai dari opacity sekitar 0.85 (bukan 0.35), dan variasikan reveal per section (misalnya proyek pakai clip gambar, Experience pakai garis timeline yang "tergambar").
13. Perbaiki tali lanyard yang menembus navbar di desktop (turunkan titik gantung, atau buat navbar transparan di posisi teratas).
14. Mobile: urutan kartu proyek jadi gambar → judul → detail.
15. Simpan logo skill secara lokal, jangan dari cdn.simpleicons.org (risiko gagal muat dan request ke pihak luar).
16. (Preferensi, bukan masalah objektif) Pertimbangkan font display berkarakter untuk H1/H2 dan biarkan Plus Jakarta untuk body. Kombinasi Jakarta 800 + JetBrains Mono sangat umum.

Low
17. Hapus ikon Sparkles dan ikon di link navbar.
18. Hapus "Built With … React Bits" dan "Made with ♥".
19. Judul Milestones pakai SectionHeader biasa, bukan kapsul blur.
20. Pilih satu aksen: titik di akhir judul atau underline, jangan keduanya plus magenta.
21. Ganti THREE.Clock yang deprecated (muncul di console).
22. Ukur performa di build produksi (next build && next start + Lighthouse mobile). Pertimbangkan gambar statis lanyard dulu, lalu muat 3D saat browser idle.

8. Developer Implementation Prompt
TEXT
Kamu bekerja di proyek Next.js 16 + Tailwind 4 + motion di folder ini (portofolio UI/UX Threenines Laurenz Lubis).
Baca AGENTS.md dan docs Next.js di node_modules/next/dist/docs/ sebelum mengubah kode.
TUJUAN: Kurangi pola desain generik dan perkuat identitas "kanvas Figma" dari hero, TANPA merusak bagian yang sudah bagus.
JANGAN DIUBAH:
- HeroSection: bingkai seleksi (label "H1 · Name", handle sudut, kursor bernama), animasi masuk hero, Lanyard3D dan fallback-nya.
- Palet warna di globals.css @theme, skala judul SectionHeader.
- Filter proyek (layoutId), accordion ProjectCard dan kompensasi scroll di ProjectsSection.
- Semua fitur aksesibilitas: skip link, focus-visible, aria-*, reduced-motion, fallback scripting:none.
- Teks bio di data/portfolio.ts (bio[]).
UBAH:
1. ProjectCard.tsx + data/portfolio.ts
   - Hapus render dan field `kpis`. Ganti dengan baris meta faktual: role, team, duration, tools (tambahkan field opsional; render hanya jika ada).
   - Tambahkan field opsional caseStudy: { problem, process: string[], decisions: {title, before?, after?, note}[], outcome }. Render di panel detail jika ada. JANGAN mengisi data palsu; biarkan kosong dengan TODO.
   - Perbesar preview: grid md:grid-cols-[minmax(0,1fr)_55%]. Di mobile, urutkan gambar sebelum judul.
   - Ganti garis kiri gradient dengan satu warna solid violet.
   - Pindahkan proyek tanpa kategori "UI/UX Design" ke daftar ringkas "Other academic work" di bawah daftar utama (judul, periode, 1 kalimat, tanpa kartu).
2. AboutSection.tsx
   - Hapus SpotlightCard dan grid bento. Ganti dengan 3 fakta tipografis tanpa kartu: IPK 3.15/4.00, 2 sertifikasi (AWS, Oracle), 5 proyek UI/UX. Angka besar ink, label eyebrow.
   - Hapus pill availability di section ini.
3. SkillsSection.tsx
   - Hapus kartu gelap skillGroups; tampilkan sebagai daftar teks 3 kolom (judul eyebrow + item dipisah titik tengah), tanpa ikon.
   - Ubah salah satu marquee jadi grid logo statis, atau hapus marquee kedua. Hapus duplikat MySQL/PostgreSQL.
   - Unduh ikon simpleicons yang dipakai ke /public/logos dan pakai path lokal.
4. HeroSection.tsx: hapus <Ticker />.
5. Tour3DSection.tsx + .module.css
   - Hapus partikel (array particles + .particles span).
   - Ganti header kapsul blur dengan SectionHeader (align center).
   - --card-width: clamp(16rem, 52svh, 30rem); tinggi track: calc(var(--stage-height) + var(--count) * 30svh).
   - useSpring: { stiffness: 260, damping: 34, mass: 0.5 }.
   - Dock: tampilkan hanya counter + progress, hapus judul milestone duplikat (tetap pertahankan aria-live dengan judul via sr-only).
   - Siapkan dukungan milestone.image untuk sertifikat asli; ilustrasi 3D tetap sebagai fallback sampai aset tersedia.
6. ExperienceSection.tsx: hapus ikon Sparkles; ubah kartu jadi baris timeline tanpa latar gelap (border-b tipis, teks ink/body di kanvas terang); tag maksimal 3.
7. ContactSection.tsx
   - Hapus DecryptedText dan SpotlightCard.
   - Email jadi kartu utama: tampilkan alamat lengkap profile.email + tombol "Copy" (navigator.clipboard, feedback aria-live "Copied").
   - Urutan: Email, LinkedIn, GitHub; Instagram jadi link teks kecil.
   - Hapus tombol "Email me directly" duplikat.
8. FloatingNavbar.tsx: hapus ikon di link desktop; CTA "Hire Me" -> "Contact".
9. Footer.tsx: hapus blok Built With dan "Made with ♥".
10. globals.css: @keyframes settle mulai dari opacity 0.85 (bukan 0.35).
11. Lanyard: pastikan tali tidak menembus navbar saat scrollY = 0 di desktop >= 48rem (sesuaikan anchor atau beri padding-top pada .art).
VERIFIKASI:
- `next build` sukses tanpa error TypeScript.
- Cek 1440, 768, 390, 320 px: tidak ada scroll horizontal, urutan konten benar.
- Cek prefers-reduced-motion: tidak ada animasi berjalan.
- Navigasi keyboard penuh: semua tombol dan link dapat difokus, accordion dan tombol Copy berfungsi.
- Laporkan file yang diubah dan bagian yang sengaja tidak disentuh.
Bagian performa belum terukur di build produksi. Perbaikan nomor 1 dan 3 butuh data dan screenshot dari pemilik portofolio, jadi tidak bisa diselesaikan developer sendiri.