# Rencana Palet Warna Terpadu — Konsistensi Warna di Seluruh Situs

| | |
|---|---|
| Status | **Diimplementasikan.** Keputusan §8 yang diambil: status aktif = biru tautan; hue latar tint dipertahankan (terang indigo/gelap ungu) kecuali inline code yang dipasangkan biru; Prism terang = `nightOwlLight` (satu ekosistem dengan `vsDark`, dievaluasi via screenshot); social card diganti screenshot hero gelap aktual (`static/img/social-card.jpg`). |
| Tanggal audit | 13 Desember 2026 |
| Cakupan | Seluruh warna situs: token Infima & `--site-*` di `src/css/custom.css`, Prism (`docusaurus.config.js`), admonition, docs/blog/CV, footer/navbar, aset gambar (`static/img/`) |
| Fondasi yang sudah ada | `COLOR_SYSTEM_PLAN.md` (charcoal editor + aksen sintaks, sudah diimplementasikan), penyatuan sistem tombol (sesi terakhir). Dokumen ini menutup **sisa-sisa yang belum selaras**, bukan mengganti fondasi. |
| Metode | Audit token di `custom.css` + CSS hasil build; semua rasio kontras di bawah dihitung ulang dari hex usulan (WCAG luminance relatif). |

## 1. Ringkasan keputusan

1. **Satu sumber kebenaran:** setiap warna komponen harus berasal dari token (`--ifm-*` semantik Infima atau `--site-*` milik situs). Tidak ada hex/rgba di luar blok definisi token — inventaris pengecualian saat ini ada di §3.
2. **Empat keluarga hue saja:** netral (charcoal gelap / hangat terang), brand indigo (khusus tombol primer + aksen judul), biru editor (semua tautan & status aktif), aksen sintaks (ungu/kuning/oranye/hijau untuk makna semantik dan label). Distribusi 70–20–10 dipertahankan.
3. **Warna semantik Infima (success/warning/danger/info) di-override** ke palet editor yang sudah ada — saat ini nilainya masih bawaan Infima (`#00a400`, `#ffba00`, `#fa383e`, `#54c7ec`) dan terlihat di admonition konten nyata.
4. **Semua status “aktif” satu warna:** teks aktif (menu docs, daftar isi, tab) memakai biru tautan editor; indigo dicadangkan untuk brand. Ini sekaligus memperbaiki menu aktif gelap yang hanya 4.46:1.
5. **Perbaikan kritis yang ditemukan audit:** tautan footer pada mode terang hanya **2.94:1** — menjadi prioritas pertama saat eksekusi (Fase 1).

## 2. Arsitektur token target (3 tingkat)

| Tingkat | Isi | Aturan |
|---|---|---|
| 1 — Hue dasar | Ramp netral, skala indigo, aksen sintaks editor | Hanya didefinisikan sebagai `--site-*` / skala `--ifm-color-primary*`; tidak dipakai langsung oleh komponen selain lewat tingkat 2–3 |
| 2 — Token semantik | `--ifm-color-success/warning/danger/info` (+ `-contrast-background/-foreground`), `--ifm-link-color`, `--ifm-background*`, `--ifm-color-content-secondary`, dst. | Inilah yang dipakai komponen & Infima. Setiap token semantik wajib terdefinisi **di kedua tema** dengan peran sama |
| 3 — Token komponen | `--site-accent-*`, `--site-focus-ring`, `--site-selection-bg`, `--site-code-bg`, `--site-statusbar-bg` | Boleh spesifik komponen, tetap lewat token |

Tidak ada tingkat 4 (“hex langsung di komponen”). Temuan §3 adalah pelanggaran tingkat ini yang tersisa.

## 3. Inventaris audit — kondisi saat ini

### P1 — Bug kontras nyata

| # | Temuan | Bukti | Hitung |
|---|---|---|---|
| P1-1 | Tautan footer mode terang tak terbaca: latar footer dipaksa `#181818` di kedua tema, tetapi `.footer__link-item` memakai `--ifm-color-content-secondary` yang di terang bernilai `#5F6368` | `custom.css:535` (force bg), `custom.css:585-588` (link color) | `#5F6368` di atas `#181818` = **2.94:1** (gagal AA) |
| P1-2 | Admonition memakai warna semantik bawaan Infima yang belum pernah di-override: success `#00a400`, warning `#ffba00`, danger `#fa383e`, info `#54c7ec`, termasuk latar kontrasnya yang terang (mis. `#e6f6e6`) — di mode gelap latar mint terang akan menyilaukan | Built CSS `@layer docusaurus.infima :root`; tidak ada override di `custom.css`. Admonition nyata: `:::warning` di `docs/tutorial/Networking/…:255`, `:::tip`/`:::warning` di `docs/bahan-ajar/cybersecurity/praktikum-4.mdx:151,320` | Hue tidak berkeluarga dengan palet editor sama sekali |

### P2 — Warna “aktif/interaktif” terbelah dua

| # | Temuan | Bukti |
|---|---|---|
| P2-1 | Tautan = biru editor (`--ifm-link-color`), tetapi teks menu aktif & TOC aktif = indigo brand (`--ifm-color-primary`) — dua warna untuk konsep yang sama (“sedang aktif/diklik”) | `custom.css:352-355, 381-384` vs token tautan baris 41/116 |
| P2-2 | Menu aktif gelap hanya 4.46:1 (indigo `#818CF8` di atas tint ungu komposit) — di bawah AA untuk teks 0.8rem | Hitung ulang §8 |
| P2-3 | `--ifm-color-primary-contrast-background` beda hue antar tema: terang tint **indigo** `#EEF2FF`, gelap tint **ungu** `rgba(197,134,192,.14)` — permukaan tint di seluruh situs berubah “keluarga” saat berganti tema | `custom.css:30` vs `:105` (token gelap) |
| P2-4 | Hover tautan footer memakai `--ifm-color-primary-lightest` (indigo sangat muda), bukan biru editor | `custom.css:590-592` |

### P3 — Blok kode terang belum selaras

| # | Temuan | Bukti |
|---|---|---|
| P3-1 | Prism terang `github` berlatar dingin `#F6F8FA` dan berpalet sintaks GitHub (merah `#D73A49` dsb.), tidak berkorespondensi peran-dengan-peran terhadap `vsDark` di gelap; token `--site-code-bg` terang saat ini `#F6F8FA` ikut dingin melawan kanvas hangat `#F7F6F3` | `docusaurus.config.js:189-190`; `custom.css:70` |
| P3-2 | Inline code memakai latar `--ifm-color-primary-contrast-background` (mengikuti P2-3) dengan teks biru — lulus kontras (5.82:1 terang / 8.16:1 gelap) tetapi latarnya tidak berpasangan hue dengan teksnya di kedua tema | `custom.css` rule `code` (accent-link di atas contrast-bg) |

### P4 — Hex hardcoded tersisa di luar blok token

| Lokasi | Nilai sekarang | Usulan token |
|---|---|---|
| `custom.css:280,286` teks tombol primer `#ffffff` | putus dari sistem | `--site-on-primary: #ffffff` (kedua tema) |
| `custom.css:439-441` `kbd` terang (gradien/border slate) | abu dingin | `--site-kbd-bg-*`, `--site-kbd-border-*` (hangat) |
| `custom.css:462-463` `kbd` gelap (teks `#F1F5F9`, gradien charcoal) | teks tidak memakai token heading | `--site-kbd-bg-*` + teks `var(--ifm-heading-color)` |
| `custom.css:535` `--ifm-footer-background-color: #181818` di rule `.footer--dark` | duplikasi nilai token gelap | `--site-footer-bg` dipakai rule footer; token gelap menunjuknya |
| `custom.css:648` stop gradien CV `#818cf8` literal | sama dengan primary-lighter gelap, tetapi di terang token itu `#A5B4FC` — literal saat ini selalu `#818CF8` | `var(--ifm-color-primary-lighter)` |
| `custom.css:551-559` scrollbar terang `rgba(148,163,184,…)` (slate biru) | abu biru dingin | `--site-scrollbar-thumb: rgba(60,64,67,.35)` terang / putih transparan gelap (sudah netral) |

### P5 — Aset & permukaan lain

| # | Temuan |
|---|---|
| P5-1 | Social card masih bawaan template Docusaurus (`themeConfig.image: img/docusaurus-social-card.jpg`) — dibagikan ke mana pun, gambarnya bukan identitas situs |
| P5-2 | Logo `as-logo.png` dipakai sama untuk kedua tema (`themedComponent` light/dark menunjuk file sama); perlu audit zoom bahwa ia terbaca di charcoal maupun hangat |
| P5-3 | Tag blog (`blog/tags.yml`) tidak mendefinisikan warna — warna pill tag mengikuti sistem, tidak ada tindakan kecuali verifikasi visual (saat ini isinya masih tag contoh template) |

## 4. Palet terpadu yang diusulkan

### 4.1 Token inti — tidak berubah

Netral, indigo brand, dan aksen sintaks yang sudah lulus di `COLOR_SYSTEM_PLAN.md` dipertahankan apa adanya (charcoal `#1E1E1E/#252526/#181818`, hangat `#F7F6F3`, biru tautan, ungu keyword, kuning type, oranye string, hijau number, focus ring). Rencana ini hanya menambah tingkat semantik dan menyelaraskan pemakaian.

### 4.2 Token semantik Infima yang di-override (inti rencana)

Setiap semantik memakai aksen editor yang sudah ada; foreground kontras = warna heading tema (bukan aksen) agar teks isi admonition selalu netral dan lulus besar; background kontras = tint aksen 10–12% di atas kanvas.

| Semantik | Gelap (di atas `#1E1E1E`) | Terang (di atas `#F7F6F3`/putih) | Kontras teks aksen pada tint-nya |
|---|---|---|---|
| success | `#B5CEA8` (9.81:1) | `#4C7A3F` (4.67:1 pada kanvas) | gelap 7.53:1 · terang 4.14:1* |
| warning | `#DCDCAA` (11.80:1) | `#6D5F18` (5.89:1) | gelap 8.73:1 · terang 5.13:1 |
| danger | `#F48771` (6.79:1) | `#B3261E` (6.05:1) — **baru, menggantikan kandidat `#B25B36` yang gagal untuk oranye** | gelap 5.54:1 · terang 5.15:1 |
| info | `#9CDCFe` (11.18:1) | `#185ABC` (6.02:1) | = biru tautan; tint biru 10% |

\* Satu-satunya pasangan di bawah 4.5:1 adalah teks hijau-terang-di-atas-tint-nya sendiri. Karena foreground admonition memakai heading (terang 15.04:1 di atas tint bahaya sebagai sampel), pasangan ini tidak dipakai untuk teks — aksen hanya muncul sebagai border/ikon/judul singkat, dan untuk judul dipakai foreground heading juga. Bila implementasi memutuskan judul admonition memakai warna aksen, hijau terang wajib digelapkan satu tingkat dan dihitung ulang (Fase 2).

Token yang wajib didefinisikan per semantik (audit token terpakai dilakukan di Fase 0 terhadap built CSS — Infima memakai lebih dari base+contrast, mis. `-light/-dark` untuk varian alert): minimal `--ifm-color-{s}` , `--ifm-color-{s}-contrast-background`, `--ifm-color-{s}-contrast-foreground`, ditambah varian `-light/-dark/-darker` **hanya bila** built CSS terbukti memakainya. Jangan menebak daftarnya.

### 4.3 Satu warna untuk “aktif”

| Elemen | Sekarang | Usulan |
|---|---|---|
| Menu sidebar aktif & hover | teks indigo (gelap hanya 4.46:1) | teks `var(--site-accent-link)` — gelap 8.92:1, terang 5.82:1 di atas tint |
| TOC aktif | indigo | biru tautan |
| Tab homepage aktif | sudah biru tautan ✓ | tetap |
| Navbar link aktif (Infima) | mengikuti `--ifm-link-color` | tetap (sudah biru) |
| Hover tautan footer | primary-lightest indigo | `#9CDCFe` (11.91:1 di atas `#181818`) |

Latar aktif tetap `--ifm-color-primary-contrast-background`; keputusan hue latar itu di §9.

### 4.4 Footer selalu-gelap sebagai satu token set

Footer berstyle dark di kedua tema, jadi warnanya **tidak mengikuti tema halaman** — didefinisikan sebagai token tersendiri, bukan token tema:

| Token baru | Nilai | Kontras di atas `#181818` |
|---|---|---|
| `--site-footer-bg` | `#181818` | — |
| `--site-footer-text` | `#A8A8A8` | 7.47:1 |
| `--site-footer-title` | `#FFFFFF` | 17.76:1 |
| `--site-footer-hover` | `#9CDCFe` | 11.91:1 |

### 4.5 Inline code berpasangan hue

Tambah `--site-inline-code-bg`: terang `rgba(24,90,188,.08)` di atas putih, gelap `rgba(156,220,254,.10)` di atas `#252526`; teks tetap `--site-accent-link` (5.79:1 terang / 8.08:1 gelap). Menggantikan pemakaian contrast-background yang hue-nya berubah antar tema (P2-3) khusus untuk inline code.

### 4.6 Blok kode terang (keputusan dengan kriteria, bukan tebakan)

- Gelap: `vsDark` dipertahankan (sudah selaras dengan kanvas).
- Terang: evaluasi `github` (sekarang) vs `nightOwlLight` (terverifikasi tersedia di `prism-react-renderer` terpasang) dengan screenshot berdampingan dan pemetaan peran: keyword/string/type/function harus berpasangan hue dengan padanan gelapnya (ungu/oranye/kuning/biru). Kriteria menang: pasangan peran sama + latar blok hangat.
- Apa pun hasilnya, latar blok terang disetel lewat token `--site-code-bg` menjadi `#F4F3EF` (hangat) dengan override `pre` terang seperti yang sudah ada untuk gelap; token yang sama dipakai panel editor hero sehingga kode di dalam dan luar homepage identik.

## 5. Fase implementasi (untuk nanti — belum dijalankan)

| Fase | Isi | Kriteria keluar |
|---|---|---|
| 0 — Inventaris & baseline | Skrip grep semua hex/rgba di `src/`; daftar token `--ifm-color-{semantic}-*` yang benar-benar terpakai di built CSS; screenshot matrix (homepage/docs/admonition/blog/CV × terang/gelap) | Daftar token final & baseline tersimpan |
| 1 — Perbaikan kritis | Footer selalu-gelap §4.4 (memperbaiki 2.94:1); token semantik §4.2 | Build hijau; footer terang terkontras ≥4.5:1; admonition warning/tip di konten nyata tampil berpalet editor di kedua tema |
| 2 — Status aktif & inline code | §4.3 + §4.5 | Kontras ulang semua pasangan berubah ≥4.5:1 (termasuk hijau-terang bila dipakai sebagai teks judul) |
| 3 — Blok kode terang | Evaluasi §4.6, terapkan pilihan; `--site-code-bg` hangat | Screenshot kode terang/gelap berdampingan: peran warna sintaks berpasangan |
| 4 — Sapu hardcoded | Tabel P4: semua hex di luar blok token pindah ke token | `grep` hex di `src/` hanya menyisakan blok definisi token |
| 5 — Aset | Social card baru 1200×630 berpalet situs; audit logo zoom kedua tema (§9 keputusan favicon) | Kartu sosial diperbarui di `themeConfig.image`; logo terbaca di kedua tema |

## 6. Matriks verifikasi (saat eksekusi)

| Skenario | Cara uji | Lulus bila |
|---|---|---|
| Kontras token | Skrip hitung ulang semua pasangan §4 di kedua tema | Semua teks ≥4.5:1, indikator grafis ≥3:1 |
| Admonition nyata | Buka halaman dengan `:::warning`/`:::tip` (`praktikum-4`, tutorial ZeroTier) terang+gelap | Border/ikon/tint berpalet editor; teks isi tetap heading/base |
| Footer | Screenshot footer mode terang | Tautan terbaca jelas di atas charcoal (bukan abu redup) |
| Status aktif | Sidebar docs + TOC + tab homepage | Satu hue aktif (biru) di semua tempat |
| Blok kode | Halaman PHP terang/gelap | Latar blok hangat/gelap selaras kanvas; peran sintaks berpasangan |
| Nol hardcoded | grep hex/rgba di `src/` | Hanya di blok token |
| Build | `npm run build` per fase | Hijau tiap fase |

## 7. Risiko

| Risiko | Mitigasi |
|---|---|
| Infima memakai lebih banyak token turunan semantik daripada yang ditebak (base saja tidak cukup) | Fase 0 mengaudit token terpakai dari built CSS; jangan override sebagian |
| Mengganti hue latar aktif (P2-3) mengubah banyak permukaan sekaligus | Rencana ini hanya menyelaraskan *teks* aktif + inline code; perubahan latar indigo→ungu menyatu hanya bila disetujui di §9 |
| Hijau terang sebagai teks kecil di atas tint-nya 4.14:1 | Foreground admonition = heading; aksen hanya border/ikon (lihat catatan §4.2) |
| Social card baru dibuat di luar sistem token (manual) | Spesifikasi hex diambil persis dari tabel §4.1; simpan sumber desain di repo bila dibuat dari kode |

## 8. Keputusan terbuka pemilik

1. **Status aktif = biru tautan di semua tempat** (rekomendasi rencana ini; menu aktif gelap naik 4.46→8.92:1) — atau pertahankan indigo sebagai warna “aktif” brand dan biru hanya untuk tautan biasa?
2. **Hue latar tint (`--ifm-color-primary-contrast-background`)**: samakan menjadi ungu di kedua tema, atau biarkan terang indigo/gelap ungu seperti sekarang?
3. **Prism terang**: pertahankan `github`, atau beralih `nightOwlLight` bila screenshot Fase 3 menunjukkan pasangan peran lebih selaras?
4. **Social card**: dibuatkan baru pada Fase 5 (perlu keputusan konten: cukup judul situs + tagline + palet?), atau ditunda?
5. **Logo**: pertahankan satu file untuk kedua tema setelah diaudit zoom, atau perlu varian terang/gelap terpisah?

## Lampiran — checklist penerimaan (untuk fase eksekusi)

- [ ] Tidak ada token `--ifm-color-{success,warning,danger,info}` bawaan Infima yang tampil di situs
- [ ] Footer mode terang: semua teks ≥4.5:1 di atas `#181818`
- [ ] Teks aktif menu/TOC/tab satu hue (biru tautan) dengan kontras terhitung ulang ≥4.5:1
- [ ] Inline code berpasangan hue latar–teks di kedua tema
- [ ] Blok kode terang dan gelap berpasangan peran sintaks; latar blok hangat
- [ ] `grep` hex/rgba di `src/` bersih di luar blok definisi token (termasuk `kbd`, scrollbar, tombol, gradien CV)
- [ ] Social card berpalet situs; logo terbaca di kedua tema
- [ ] `npm run build` hijau di setiap fase; screenshot matrix terang×gelap tersimpan
