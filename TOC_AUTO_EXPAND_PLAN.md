# Rencana TOC Auto Expand/Collapse — Mengikuti Perilaku Chirpy

| | |
|---|---|
| Status | **Rencana — belum dieksekusi.** Tidak ada perubahan kode pada pembuatan dokumen ini. |
| Tanggal audit | 14 Desember 2026 |
| Acuan | Tema Chirpy (https://chirpy.cotes.page/posts/getting-started/): TOC kanan desktop dengan sub-bab yang terlipat otomatis, hanya cabang yang sedang dibaca yang terbuka |
| Cakupan | TOC rail desktop saja. TOC mobile (dropdown “Pada halaman ini”) dan TOC inline tidak berubah. Popup mobile ala Chirpy di luar cakupan v1 (§7). |
| Server audit | Dev server permanen di `http://localhost:3000` (dibiarkan menyala) |

## 1. Perilaku acuan (Chirpy)

Dari dokumentasi dan perilaku situs acuan:

- TOC desktop (≥1200px) adalah panel kanan yang selalu terlihat, berisi pohon heading h2–h4.
- **Hanya cabang yang sedang dibaca yang terbuka:** sub-heading (h3/h4) di bawah heading aktif terlihat; semua cabang lain terlipat. Mekanismenya (tocbot): scrollspy menandai heading aktif, JS membuka nested list cabang aktif (`.is-collapsed` dihapus) dan melipat yang lain (`max-height: 0; overflow: hidden; transition: all .2s`), dikontrol opsi `collapseDepth`.
- Heading aktif disorot; panel dapat di-scroll vertikal bila panjang.
- Mobile: TOC adalah popup dari tombol melayang — perilaku berbeda, di luar cakupan rencana ini.

## 2. Keadaan TOC saat ini (Docusaurus)

Arsitektur bawaan yang terverifikasi dari kode tema terpasang:

- `@theme/TOC` (wrapper rail desktop) → `@theme/TOCItems` → pohon heading dari `useFilteredAndTreeifiedTOC` (sudah bersarang per level, h2→h3) → `TOCItemTree` me-render `<ul>` bersarang rekursif ([`Tree.js`](node_modules/@docusaurus/theme-classic/lib/theme/TOCItems/Tree.js)).
- Highlight aktif dikelola hook internal `useTOCHighlight` (`@docusaurus/theme-common/internal`): listener scroll/resize menghitung anchor aktif (dengan offset tinggi navbar) lalu **memanipulasi kelas DOM langsung** (`table-of-contents__link--active`) pada tautan yang sesuai — bukan state React.
- Semua heading selalu tampil terlipat-terbuka (flat visual): panel kanan menampilkan seluruh h2+h3 sekaligus di semua posisi scroll. Pada halaman panjang (mis. modul PWD) daftar ini panjang dan harus di-scroll sendiri.
- Pemisah konteks yang bersih: hanya TOC desktop yang meneruskan `linkActiveClassName` ke `TOCItems`. TOC mobile (`TOCCollapsible`) dan inline (`TOCInline`) tidak meneruskannya — penanda ini dapat dipakai untuk menerapkan perilaku auto-collapse **hanya** pada rail desktop.

Konfigurasi saat ini: `themeConfig.tableOfContents.minHeadingLevel: 2, maxHeadingLevel: 3` — dipertahankan.

## 3. Target perilaku

| Situasi | Perilaku target |
|---|---|
| Halaman baru dibuka (posisi atas) | Cabang heading pertama terbuka; cabang lain terlipat |
| Pengguna scroll memasuki seksi h2 lain | Cabang sebelumnya terlipat, cabang baru terbuka; heading aktif (h2, atau h3 di dalamnya) tersorot biru seperti sekarang |
| Pengguna klik tautan h3 di TOC | Halaman bergeser ke heading itu; cabangnya otomatis menjadi cabang terbuka |
| Deep-link `…#heading-h3` saat halaman dimuat | Cabang induk heading tersebut langsung terbuka (tanpa lompatan layout setelah paint pertama — lihat §5) |
| Cabang tanpa anak (h2 tanpa h3) | Tidak berubah — selalu terlihat |
| Tanpa JavaScript | Semua heading terlihat (render server terlipat-terbuka penuh) |
| Mobile | Dropdown “Pada halaman ini” tidak berubah sama sekali |

Animasi lipat: grid-rows 0fr↔1fr 250ms ease pada pembungkus anak (pengganti `max-height` ala tocbot yang butuh pengukuran JS); reduced-motion menonaktifkannya menjadi instan. Tidak ada animasi baru pada teks isi.

## 4. Rencana implementasi

### Fase 0 — Spike verifikasi (setengah hari kerja)

1. Eject sementara `TOCItems` ke `src/theme/TOCItems/` dan verifikasi perilaku identik (build + screenshot rail) sebelum modifikasi apa pun.
2. Verifikasi dua asumsi kunci:
   - Hook highlight bawaan memang satu-satunya sumber kelas aktif, dan kelas eksternal itu **tidak ter-reset** saat komponen me-render ulang selama string `linkClassName` konstan (invarian yang wajib dijaga di komponen kustom).
   - Titik integrasi `linkActiveClassName` memang hanya muncul pada rail desktop (sudah terbaca di kode: `TOC/index.js:13-14` vs `TOCCollapsible/index.js:34-38` dan `TOCInline/index.js:13-21`).

### Fase 1 — Komponen TOCItems kustom (baru: `src/theme/TOCItems/index.js`)

Ditulis sebagai JavaScript biasa (bukan TSX — repo ini tidak memasang paket `typescript`; menghindari dependensi baru), meniru struktur upstream:

- Tetap memakai hook resmi yang sama: `useFilteredAndTreeifiedTOC` untuk pohon dan `useTOCHighlight` untuk highlight — perilaku scrollspy tidak ditulis ulang.
- Render rekursif sendiri (meniru `Tree.js`): setiap item yang punya anak dibungkus `<div class="toc-children-wrap">` (grid 0fr/1fr) berisi `<ul>` anak. Cabang terbuka bila heading aktif adalah item itu sendiri atau salah satu keturunannya (rantai ancestor dari pohon).
- Pelacakan heading aktif: `MutationObserver` pada subtree TOC yang mengamati perubahan atribut `class` — saat kelas aktif berpindah (oleh hook bawaan), baca `href` tautan aktif → `activeId` state React. Observer hanya bekerja saat kelas berubah (tidak ada scroll listener baru). Alternatif yang ditolak: menulis ulang logika scrollspy sendiri (duplikasi `getActiveAnchor` berisiko menyimpang dari upstream).
- Penanda mode desktop: perilaku lipat hanya aktif bila prop `linkActiveClassName` diteruskan (rail desktop). Bila tidak ada (mobile/inline), render persis seperti semula via `TOCItemTree` asli dari tema — nol perubahan perilaku di sana.
- Progressive enhancement: render server & paint pertama selalu **semua terbuka** (`enhanced=false`); setelah mount, `useEffect` mengaktifkan mode lipat — lipatan pertama dibuat instan (tanpa animasi) dengan menunda penambahan kelas transisi satu frame, lipatan berikutnya beranimasi. Tanpa JS/deep-link, pohon lengkap tetap terbaca.

### Fase 2 — Gaya (baru: `src/theme/TOCItems/styles.module.css` + sentuhan di `custom.css`)

- Wrapper anak: `display:grid; grid-template-rows: 0fr; transition: grid-template-rows .25s ease, visibility .25s ease;` inner `overflow:hidden; min-height:0`. Keadaan terbuka `1fr`.
- Cabang terlipat: wrapper diberi `inert` + `aria-hidden` (pola yang sama dengan ExploreTabs yang sudah ada di repo) sehingga tautannya keluar dari urutan tab dan pohon aksesibilitas — tidak ada tautan tak terlihat yang bisa difokus.
- Indentasi anak mempertahankan pemetaan level yang sudah ada (padding bawaan Infima untuk ul bersarang) agar tampilan berubah hanya soal lipatan, bukan layout.
- Reduced-motion: transisi dimatikan lewat media query komponen (selain jaring pengaman global yang sudah ada).

### Fase 3 — Verifikasi perilaku

Matriks §6 dijalankan di halaman panjang (modul PWD Teori 1) dan halaman pendek (hanya h2), terang/gelap.

### Fase 4 — (Opsional) Toggle manual

Tombol chevron pada heading induk agar pembaca bisa membuka cabang lain tanpa berpindah scroll (Chirpy desktop tidak punya ini — perilakunya murni mengikuti scroll). Hanya bila diminta setelah v1 dipakai nyata; state manual direset setiap heading aktif berubah.

## 5. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| Komponen hasil eject menyimpang saat upgrade Docusaurus | Pin versi saat ini (3.10.2) tercatat di sini; saat upgrade, eject ulang dan porting perubahan (perubahannya terlokalisir dalam satu berkas + satu CSS module) |
| Re-render React menghapus kelas aktif eksternal dari hook bawaan | Invarian: string `linkClassName` konstan antar-render; diverifikasi Fase 0/3 (highlight tetap mengikuti scroll setelah lipatan bekerja) |
| Kedipan lipatan saat halaman dimuat | Render awal semua terbuka; pelipatan pertama instan tanpa animasi (Fase 1) |
| Tautan terlipat masih bisa difokus keyboard | `inert` + `visibility` pada wrapper terlipat; diuji di matriks |
| Deep-link ke h3 berada di cabang terlipat | Inisialisasi `activeId` dari `location.hash` sebelum pelipatan pertama |
| Bingkai TOC bergeser saat cabang berubah | Rail adalah kolom independen dengan scroll sendiri; tidak ada CLS pada artikel |

## 6. Matriks verifikasi (saat eksekusi)

| Skenario | Cara uji | Lulus bila |
|---|---|---|
| Build | `npm run build` | Hijau; tidak ada error TS/webpack; rute tidak berubah |
| Scroll panjang | Scroll modul panjang dari atas ke bawah | Hanya cabang aktif yang terbuka; highlight berpindah; transisi halus |
| Klik tautan TOC | Klik h3 di cabang lain yang terlipat (lewat “Lihat semua” tidak ada — klik h2 induknya) | Halaman melompat ke h2; cabangnya terbuka dan h3 terlihat |
| Deep-link | Muat ulang dengan `#heading-h3` | Cabang induk langsung terbuka dengan h3 aktif |
| Keyboard | Tab melalui TOC | Hanya tautan terlihat yang dapat difokus; beralih posisi scroll memperbarui keadaan |
| Tanpa JS | JS nonaktif & HTML server | Semua heading terlihat; semua tautan dapat diklik |
| Mobile | Buka dropdown “Pada halaman ini” di <997px | Persis seperti sebelumnya (semua heading, collapsible bawaan) |
| Reduced motion | Emulasi OS | Lipat/buka seketika tanpa transisi |
| Terang & gelap | Screenshot rail keduanya | Aktif biru konsisten; tidak ada warna baru |

## 7. Di luar cakupan & keputusan terbuka

- **Popup TOC mobile ala Chirpy** (tombol melayang + modal) — fitur terpisah yang lebih besar; dropdown bawaan Docusaurus dipertahankan untuk v1.
- **h4 dalam TOC** — Chirpy menyertakan h2–h4; situs ini dikonfigurasi h2–h3. Menambahkan h4 adalah perubahan config satu baris, tetapi mengubah kedalaman lipatan menjadi 3 tingkat; diputuskan setelah v1.
- **Toggle manual per cabang** — Fase 4 opsional di atas.
- **Animasi `max-height` ala tocbot persis** vs grid-rows yang diusulkan: grid dipilih karena tidak butuh pengukuran JS dan tidak melompat saat font selesai dimuat.

## 8. Peta berkas saat eksekusi

| Berkas | Perubahan |
|---|---|
| `src/theme/TOCItems/index.js` | Baru — komponen kustom (auto-collapse desktop, perilaku asli untuk mobile/inline) |
| `src/theme/TOCItems/styles.module.css` | Baru — wrapper lipat grid + keadaan |
| `src/css/custom.css` | Kecil — penyesuaian padding ul bersarang bila perlu agar sama dengan sebelumnya |
| `docusaurus.config.js` | Tidak berubah (level TOC tetap 2–3) |
| `AGENTS.md` | Catatan baru: `src/theme/TOCItems` adalah komponen eject — periksa ulang saat upgrade Docusaurus |
