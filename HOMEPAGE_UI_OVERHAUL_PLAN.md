# Rencana UI Overhaul Homepage — Audit + Rencana Desain & Motion Berikutnya

| | |
|---|---|
| Status | **Diimplementasikan.** Keputusan §9 yang diambil: Space Grotesk, cuplikan Python PBO, strip statistik ditampilkan, status bar mengikuti tema (gelap `#181818` / terang biru `#185ABC`), kredit Docusaurus tetap di copyright. |
| Tanggal audit | 13 Desember 2026 |
| Cakupan | Homepage (`src/pages/index.js`, `src/components/homepage/**`) + chrome yang selalu terlihat di homepage (navbar, footer) |
| Metode | Audit kode + screenshot browser (terang/gelap) + review terhadap **Web Interface Guidelines** (snapshot skill `web-design-guidelines`) dan prinsip **frontend-design** (hindari default templat AI, berakar pada subjek) |
| Fondasi yang sudah ada | `HOMEPAGE_UI_MOTION_PLAN.md` dan `COLOR_SYSTEM_PLAN.md` (keduanya sudah diimplementasikan: layout dua kolom teks, tab ARIA, token charcoal editor) |

## 1. Konsep terpilih: “Editor Workspace”

Situs ini adalah ruang dosen pemrograman. Identitas visual yang paling spesifik untuk subjek itu — dan hanya tersedia untuk situs ini — adalah **editor kode yang menjadi sumber paletnya sendiri** (warna gelap diambil dari tangkapan layar editor pada tugas sebelumnya). Overhaul kali ini membelanjakan keberanian desain pada **satu elemen berkesan**: panel editor nyata di hero, berisi cuplikan kode asli dari modul (mis. kelas `Hewan` pada `docs/bahan-ajar/pbo/6-polimorfisme.mdx:50-57`). Sisanya dibuat tenang dan disiplin.

Token konsep:

- **Warna:** tanpa hue baru. Token charcoal `#1E1E1E/#252526/#181818` + aksen sintaks (`#9CDCFe`, `#C586C0`, `#DCDCAA`, `#CE9178`, `#B5CEA8`) yang sudah lulus AA di `COLOR_SYSTEM_PLAN.md` dipakai ulang untuk panel editor dan status bar.
- **Tipografi:** display **Space Grotesk** (500/700, hanya heading) — geometris dan teknis, jelas berbeda dari body; body tetap Plus Jakarta Sans; Fira Mono hanya untuk kode dan data nyata (status bar, jumlah modul). Satu-satunya penambahan jaringan: subset latin Space Grotesk.
- **Layout:** hero dua kolom (teks 5fr, editor 6fr); seksi selebihnya satu kolom tenang dengan ritme hairline.
- **Prinsip:** (1) artefak subjek harus asli — kode, nama file, dan hitungan modul nyata, bukan dekorasi; (2) hapus ornamen templat (label ALL-CAPS di atas tiap heading, nomor urut untuk hal yang bukan urutan, panah di semua tautan); (3) satu momen motion orkestrasi di hero, mikro-interaksi selebihnya menjawab aksi pengguna; (4) semua loop dekoratif berhenti pada reduced-motion dan dapat dijeda hover/fokus.

### Alternatif yang dipertimbangkan dan ditolak

| Konsep | Penilaian |
|---|---|
| **A. Editor Workspace (dipilih)** | Berakar pada subjek (mengajar pemrograman), mengikat palet VS Code yang sudah disetujui, satu elemen berkesan. Risiko: panel editor bisa terasa gimmick — dimitigasi dengan kode asli yang dapat dipilih/di-scroll dan chrome non-interaktif yang jujur. |
| B. Editorial akademik (serif display + broadsheet) | Kuat untuk identitas dosen, tetapi bertabrakan dengan identitas editor-programmer yang baru dibangun; dua arah visual sekaligus akan mengaburkan situs. |
| C. Dashboard kartu + statistik besar | Persis pola yang sudah ditinggalkan pada redesign sebelumnya; paling templat. |

### Kritik diri terhadap rencana ini (cek default generik)

Rencana ini dinilai terhadap daftar “tanda templat AI” dan bagian yang masih generik sudah diubah sebelum ditulis:

- Eyebrow ALL-CAPS di atas setiap heading (`ExploreTabs`, `Philosophy`) → **dihapus**, heading langsung berbicara.
- Penomoran `01/02/03` untuk prinsip yang bukan urutan → **dihapus**.
- Daftar topik dipisah `·` → diganti strip status dengan pemisah `/` dan hitungan nyata.
- Panah `→` di semua CTA → hanya tombol primer yang mempertahankan panah sebagai satu-satunya affordance; tersier kehilangan panahnya.
- Fade-slide di setiap seksi → digantikan hairline yang “tumbuh” dan satu momen orkestrasi di hero.
- Yang **sengaja dipertahankan**: latar charcoal pekat (diminta eksplisit dari gambar acuan) dan label mono kecil hanya di status bar editor — di sana mono memang encodes informasi teknis nyata, bukan dekorasi.

## 2. Hasil audit

### 2.1 Komposisi & kesan visual

1. **Hero membuang ±55% lebar desktop.** Kolom teks maksimum 720px di dalam container 1200px; sebelah kanan hanya glow radial samar di atas bidang kosong (terlihat pada screenshot audit). Inilah keluhan “membosankan” yang paling konkret — bukan soal warna lagi, melainkan tidak adanya benda untuk dilihat.
2. **Ritme vertikal terlalu renggang.** Baris filosofi praktis hanya teks di dua kolom dengan gutter tengah kosong sangat lebar; antar-seksi terasa melayang tanpa jangkar visual.
3. **Panel tab masih berupa kotak-kotak seragam** (border + radius + latar identik) — versi lebih kecil dari pola kartu lama.
4. **Footer masih template Docusaurus mentah**, termasuk kolom “Docusaurus” berisi Stack Overflow/Discord/X yang tidak ada hubungannya dengan pemilik situs (`docusaurus.config.js:155-171`) — hal pertama yang merusak kredibilitas saat pengunjung scroll ke bawah.
5. **Tidak ada bukti sosial/konten nyata di permukaan.** Situs punya 49 modul bahan ajar dan 5 mata kuliah, tetapi homepage tidak menampilkan satu pun angka/bukti itu.

### 2.2 Tipografi & bahasa visual templat

1. Satu keluarga huruf untuk semua peran (Plus Jakarta Sans): judul, body, label, dan angka sama — kepribadian halaman hanya dari bobot.
2. Eyebrow ALL-CAPS (“JELAJAHI”, “FILOSOFI & PENDEKATAN”) di atas dua heading berurutan.
3. Nomor `01/02/03` pada tiga prinsip yang bukan rangkaian langkah/urut waktu (`Philosophy/index.js:34-39`) — dekorasi yang menyamar sebagai struktur.
4. Rangkaian topik dipisah titik tengah (`Hero/index.js:49-61`) dan panah `→` pada ketiga tautan hero — dua pola khas templat.
5. Judul tab browser terduplikasi: `Beranda | Catatan Aulia | Catatan Aulia` karena `title` Layout sudah menyertakan nama situs (`src/pages/index.js:12`).

### 2.3 Motion saat ini

Motion yang ada benar tetapi generik: fade-naik 14px berulang di hero, reveal per butir filosofi, fade panel tab, lift hover. Tidak ada momen yang terasa dirancang, glow ambient sepenuhnya statis, dan tidak ada gerak yang menjawab konteks editor (padahal subjeknya adalah kode yang “dijalankan” di layar). Scroll ke seksi bawah juga terasa datar karena hanya opacity yang berubah.

### 2.4 Temuan Web Interface Guidelines (per berkas)

```text
## src/css/custom.css
custom.css:10  - font dimuat via @import (render-blocking); tidak ada <link rel=preconnect> untuk fonts.googleapis.com/gstatic (tidak ada headTags di docusaurus.config.js)
custom.css:216 - transition: all (navbar item — terlihat di homepage)
custom.css:316 - transition: all (menu link sidebar)
custom.css:423 - transition: all (kbd)
custom.css:496 - transition: all (pagination)
custom.css:688,720,863,907 - transition: all (komponen CV/blog, di luar cakupan homepage — perbaiki sekaligus bila disentuh)
—            - tidak ada <meta name="theme-color"> di head hasil build (chrome browser tidak menyatu dengan latar)
—            - tidak ada touch-action: manipulation pada tombol/tab

## src/components/homepage/Hero/index.js
Hero/index.js:16-19 - pill status murni dekoratif; dot hijau menyiratkan status tanpa teks pendukung untuk AT
Hero/index.js:55     - pemisah " · " dekoratif (sudah aria-hidden ✓) — masalahnya estetika templat, bukan a11y

## src/components/homepage/ExploreTabs/index.js
ExploreTabs/index.js - state tab (useState) tidak tercermin di URL (?tab=) — panduan: URL merefleksikan state; prioritas rendah

## src/components/homepage/Philosophy/index.js
Philosophy/index.js:34 - <ol> untuk prinsip yang bukan urutan; nomor aria-hidden ✓ tetapi semantik urutan menyesatkan

## src/pages/index.js
index.js:12 - title Layout menyertakan nama situs → judul tab terduplikasi oleh Docusaurus

## docusaurus.config.js
config:155-171 - kolom footer Docusaurus (Stack Overflow/Discord/X) tidak relevan dengan pemilik
config navbar logo - tidak ada width/height eksplisit pada logo (risiko CLS kecil)
```

✓ Lulus (terverifikasi di implementasi sebelumnya): skip link Docusaurus, pola tab ARIA + keyboard, `:focus-visible` dengan token ring, reduced-motion (CSS + JS), target sentuh ≥44px, hanya `transform`/`opacity` di komponen homepage, urutan heading h1→h2→h3, `aria-hidden` pada ikon dekoratif, `color-scheme` terhitung dari framework.

## 3. Target desain per seksi

```
Desktop (≥997px)
┌──────────────────────────────────────────────────────────────┐
│ [teks hero 5fr]              ┌─ editor-panel ─────────────┐ │
│  Judul display besar         │ ● ●  pengantar-oop.py      │ │
│  tagline + deskripsi         │  1  class Hewan:           │ │
│  [Mulai Belajar] Teks link   │  2      def __init__...    │ │
│                              │  3          self.nama = …  │ │
│                              │  …                         │ │
│                              │ main · Python · Ln 3, Col 9│ │
│                              └────────────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│ strip status: pemrograman / jaringan / …   49 modul · 5 MK   │
├──────────────────────────────────────────────────────────────┤
│ Jelajahi sebagai file-explorer (folder MK + hitungan modul)  │
├──────────────────────────────────────────────────────────────┤
│ Filosofi: heading lengket kiri, prinsip kanan tanpa nomor    │
├──────────────────────────────────────────────────────────────┤
│ strip CTA status-bar (gelap solid kedua tema)                │
└──────────────────────────────────────────────────────────────┘
Mobile (<997px): editor menumpuk di bawah teks, dapat di-scroll
horizontal internal (tabindex=0 + aria-label), explorer satu kolom.
```

### 3.1 Hero + panel editor

- Grid: `5fr 6fr`, gap besar; kolom teks tidak lagi dibatasi 720px yatim di tengah bidang kosong.
- Panel editor adalah `<section aria-label="Cuplikan kode dari modul Polimorfisme">` berisi `<pre><code>` **teks asli yang dapat dipilih**, 7–9 baris teratas dari `6-polimorfisme.mdx:50-57` (kelas `Hewan`), diberi warna sintaks lewat token `--site-code-*` per peran (keyword ungu, string oranye, properti biru, tipe kuning — digelapkan untuk tema terang memakai pasangan dari `COLOR_SYSTEM_PLAN.md` §5).
- Chrome jendela (tiga dot, nama file) adalah `<span aria-hidden>` non-interaktif — tidak berpura-pura menjadi tombol/tab.
- Status bar bawah panel: `main` · `Python` · posisi kursor statis dari cuplikan nyata. Mono hanya di sini.
- Judul hero memakai Space Grotesk 700, lebih besar dari sekarang, `text-wrap: balance`; tagline turun satu tingkat hierarki (body size besar, bukan aksen warna terpisah sendiri).

### 3.2 Strip status & statistik nyata

- Baris fakta berbatasan atas/bawah menggantikan paragraf topik titik-tengah: fokus kajian (sentence case, pemisah `/`) di kiri; hitungan nyata di kanan dengan `tabular-nums`: **49 modul · 5 mata kuliah · 3 tutorial praktik** (dihitung dari `docs/` saat audit; Fase 0 wajib menghitung ulang dengan skrip dan mencatat sumbernya di komentar kode agar tidak basi secara diam-diam).
- Tidak ada animasi count-up (angka berubah tanpa makna); cukup teks statis.

### 3.3 ExploreTabs sebagai file explorer

- Baris berubah dari kotak menjadi baris pohon ala Explorer (seperti panel kiri pada gambar acuan): indentasi konsisten, chevron folder berotasi `transform` saat grup dibuka.
- Setiap mata kuliah menampilkan hitungan modul nyata di ujung kanan (PBO 7, PWD 20, Sistem 13, Cybersecurity 7, SOPK 2 — hitung ulang Fase 0).
- Tab aktif tetap pola ARIA yang sudah lulus; indikator aktif menjadi garis kiri yang tumbuh (`scaleY`, `transform-origin: top`) menggantikan pill.
- Baris muncul berjenjang ≤45ms/baris (maks. 5 baris = 225ms) setiap ganti tab; dibatalkan instan pada reduced-motion.

### 3.4 Filosofi tanpa nomor

- `<ol>` nomor diganti daftar biasa; nomor 01/02/03 dihapus. Heading seksi lengket (`position: sticky` di bawah navbar) pada desktop, prinsip di kolom kanan dibatasi hairline yang tumbuh (`scaleX` dari kiri) saat masuk viewport — satu-satunya motion seksi ini.
- Eyebrow ALL-CAPS dihapus; heading langsung menjadi judul seksi.

### 3.5 CTA & footer

- Strip CTA menjadi status bar solid: gelap di kedua tema (`#181818` pada mode gelap / biru tautan `#185ABC` pada mode terang, teks putih 6.51:1 di atas biru), teks mono kecil “Terbuka untuk kolaborasi & diskusi akademik”, tombol putih.
- Footer: kolom “Docusaurus” dihapus; diganti kolom “Mata Kuliah” (tautan kategori yang sudah terverifikasi ada) di samping kolom Tulisan dan Sosial yang ada; kredit Docusaurus tetap satu baris kecil di copyright.

## 4. Sistem motion baru (terukur, satu momen orkestrasi)

| Efek | Di mana | Spesifikasi | Fallback |
|---|---|---|---|
| Entrance panel editor | Hero, sekali saat dimuat | `transform: translateY(16px) scale(.985)` → normal, 700ms `ease-out`, `transform-origin: center`; baris kode fade berjenjang 60ms/baris, total ≤1.1s; berakhir statis | Reduced-motion: tampil langsung, kode tetap terbaca sebagai teks |
| Drift ambient | Glow hero | Lapisan glow bergerak `translate` perlahan 18s dua arah (transform saja); dijeda saat hover hero; mati total pada reduced-motion | Statis |
| Hairline tumbuh | Pemisah seksi & baris filosofi | `scaleX(0→1)`, 600ms, `transform-origin: left`, dipicu IntersectionObserver existing | Muncul penuh instan |
| Stagger baris tab | Panel ExploreTabs | 45ms/baris, maks 225ms, hanya `opacity`+`translateX(6px)`; terinterupsi oleh klik tab berikutnya | Instan |
| Indikator tab | Tab aktif | Garis `scaleY` 200ms `transform-origin: top` | Warna latar saja |

Dilarang (eksplisit): typing-effect berulang, caret berkedip, marquee, parallax/mouse-tilt, magnetic button, count-up angka, blur/backdrop animasi, scroll-listener (tetap IntersectionObserver), animasi properti layout. Semua animasi homepage tetap hanya `transform`/`opacity`, dapat disela input pengguna, dan loop drift saja yang berulang — dengan kontrol jeda hover + reduced-motion.

## 5. Tipografi & fondasi (termasuk perbaikan guideline)

1. Tambah **Space Grotesk 500/700** khusus heading display; body tetap Plus Jakarta Sans, mono tetap Fira Mono untuk kode/status/data.
2. Ganti `@import` Google Fonts (`custom.css:10`) menjadi `<link rel="preconnect">` + stylesheet melalui `headTags` di `docusaurus.config.js` (juga tempat `theme-color` media gelap/terang) — menghilangkan render-blocking CSS `@import`.
3. `text-wrap: balance` pada judul hero & judul seksi; `tabular-nums` pada hitungan statistik.
4. `touch-action: manipulation` pada `.button` global dan `.tab`.
5. Perbaiki `transition: all` yang terlihat di homepage (`custom.css:216` navbar item) menjadi daftar properti eksplisit; sisanya dicatat sebagai backlog di luar homepage.
6. Judul halaman: Layout `title="Beranda"` saja (Docusaurus menambahkan nama situs).
7. Logo navbar: set `width`/`height` di `themeConfig.navbar.logo`.

## 6. Fase implementasi

| Fase | Isi | Kriteria keluar |
|---|---|---|
| 0 — Baseline | Screenshot terang/gelap × desktop; hitung ulang modul per mata kuliah/tutorial dengan skrip; hitung kontras token editor terang & status bar | Angka dan pasangan warna final tercatat; build hijau |
| 1 — Fondasi guideline | §5 butir 2–7 (font loading, theme-color, touch-action, transition navbar, judul, logo) | Build hijau; head hasil build memuat preconnect + theme-color; tidak ada `transition: all` yang terlihat di homepage |
| 2 — Tipografi display | Space Grotesk untuk heading (§3.1, §3.4), hapus eyebrow ALL-CAPS & nomor filosofi, `text-wrap: balance` | Build hijau; screenshot: hierarki heading jelas berbeda dari body |
| 3 — Panel editor hero | Komponen `CodeSpotlight` (markup §3.1, token sintaks terang/gelap, scroll internal mobile, entrance §4) | Build hijau; kode dapat dipilih & ter-scroll keyboard; tanpa JS panel tetap terbaca |
| 4 — Seksi explorer & filosofi | Baris pohon explorer + hitungan, indikator garis tab, heading lengket & hairline filosofi | Build hijau; uji keyboard tab tetap lulus; hitungan sama dengan hasil Fase 0 |
| 5 — CTA status bar & footer | Strip CTA §3.5, footer tanpa kolom Docusaurus | Build hijau; kontras teks CTA ≥4.5:1 di kedua tema |
| 6 — Polish motion & verifikasi | Drift ambient, stagger, matriks §7, bandingkan ukuran artefak build (anggaran: JS homepage +<3KB gz selain font; CSS +<15KB gz) | Checklist §8 terpenuhi |

## 7. Matriks verifikasi

| Skenario | Cara uji | Lulus bila |
|---|---|---|
| Build & tautan | `npm run build` | Hijau; tautan kategori/statistik tidak broken |
| Keyboard | Tab ke CTA → tablist (panah/Home/End) → baris panel → panel editor (`tabindex=0`) | Fokus selalu terlihat; editor dapat di-scroll keyboard; urutan logis |
| Tanpa JS | JS nonaktif | Editor, semua panel tab, dan statistik tetap terbaca |
| Reduced motion | Emulasi OS/DevTools | Tidak ada drift/stagger/entrance; status akhir langsung tampil |
| Terang & gelap | Toggle Docusaurus, screenshot hero + editor + CTA | Panel editor terbedakan dari kanvas di kedua tema; aksen tidak berubah makna |
| Mobile 360px | Responsive mode | Editor scroll internal tanpa overflow halaman; tab penuh lebar; target ≥44px |
| Performa | Bandingkan `build/` sebelum–sesudah; Lighthouse homepage | ΔJS ≤ anggaran; CLS hero <0.1 (panel ber-height pasti); tidak ada request selain font Space Grotesk |

## 8. Risiko & checklist penerimaan

Risiko utama: panel editor terasa gimmick bila kodenya palsu/dekoratif — dimitigasi dengan cuplikan asli modul dan chrome non-interaktif; font baru menambah biaya muat — dimitigasi subset latin dan hanya 500/700; hitungan modul basi seiring konten bertambah — dimitigasi komentar sumber hitung + penghitungan ulang wajib tiap Fase 0 di overhaul berikutnya; status bar CTA terang memerlukan pasangan kontras baru — dihitung di Fase 0/5, tidak ditebak.

- [ ] `npm run build` hijau di setiap fase; nol error konsol di browser
- [ ] Hero desktop tidak lagi memiliki bidang kosong: panel editor mengisi kolom kanan
- [ ] Tidak ada eyebrow ALL-CAPS, nomor urut dekoratif, atau pemisah `·` di homepage
- [ ] Kode editor adalah teks asli modul, dapat dipilih, dapat di-scroll keyboard di mobile, dan terbaca tanpa JS
- [ ] Hitungan statistik cocok dengan isi `docs/` saat implementasi
- [ ] Uji keyboard tab + focus ring tetap lulus; reduced-motion mematikan drift & stagger
- [ ] Head memuat preconnect font + theme-color; tidak ada `transition: all` yang memengaruhi homepage
- [ ] Footer tanpa kolom template Docusaurus
- [ ] Screenshot akhir terang×gelap × desktop×mobile dibandingkan dengan baseline Fase 0

## 9. Keputusan terbuka pemilik

1. Tipografi display: **Space Grotesk** (rekomendasi, teknis-geometris) atau serif editorial (mis. Instrument Serif) untuk sisi “dosen”-nya?
2. Cuplikan editor: Python OOP dari modul PBO (rekomendasi — paling khas), atau PHP dari Pemrograman Web Dasar?
3. Strip statistik ditampilkan, atau cukup fokus kajian saja agar halaman tetap ringan?
4. CTA status bar: solid gelap di kedua tema, atau mengikuti tema (terang di mode terang)?
5. Kolom kredit “Built with Docusaurus” di footer tetap dipertahankan sebagai satu baris kecil, atau dihapus sekalian?
