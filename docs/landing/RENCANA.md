# Rencana landing page

Halaman `/` untuk yang belum masuk. Bagian 1–5 adalah versi pertama, dengan mock
https://claude.ai/artifact/NQHJUXKyUCApN29vzxTK2X (privat, akun pemilik). Riset:
https://claude.ai/artifact/FZQ9mLZUnNTv1uLmuhniQf. **Yang berlaku sekarang versi kedua,
di bagian 6**; kalau berbeda, bagian 6 yang dipakai.

## 1. Kesimpulan analisa (final, 2026-12-25)

**Strukturnya cukup, tidak perlu bagian baru. Isinya kurang di lima tempat, ditambah
satu hal di luar halaman.** Halaman dibaca sebagai tiga pengunjung: pemula yang malu
berbicara, karyawan yang butuh Inggris untuk kerja, dan pengejar skor tes.

| Temuan                                                                      | Keputusan   | Bukti dan hasilnya                                                                                                                                                                                  |
| --------------------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FAQ "Malu kalau salah" tidak menjawab privasi                               | Perbaiki    | Rekaman diubah jadi teks lalu dihapus (modul `stt` BE); teks Main peran disimpan (paling banyak 50 sesi) dan riwayat Tanya AI tersimpan. Jawabannya sekarang menyebut itu.                          |
| Tidak ada kebijakan privasi                                                 | Tambah      | Aplikasi memakai login Google, rekaman suara, dan Gemini. Google dan UU PDP mewajibkannya. Dibuat sebagai dialog di `/#privasi`, bukan alamat baru, supaya yang terbuka tanpa sesi tetap hanya `/`. |
| "Token" muncul sebelum dijelaskan                                           | Perbaiki    | Tombolnya jadi "Sudah punya akses? Masuk"; token dijelaskan di langkah 2.                                                                                                                           |
| Syarat pemakaian tidak ada                                                  | Perbaiki    | Satu FAQ: browser, perlu internet (`public/sw.js` tanpa mode offline), biasanya 2 perangkat (bawaan token di BE).                                                                                   |
| Besarnya jatah AI tidak disebut                                             | Perbaiki    | Bawaan BE: 3 Main peran dan 30 Tanya AI sehari. Ditulis "biasanya", karena admin bisa mengubahnya per token.                                                                                        |
| "Kalau bingung menjawab?"                                                   | Tambah      | Satu kalimat di bagian Situasi; fiturnya ada (tombol Bantuan di Main peran).                                                                                                                        |
| Pratinjau link di WhatsApp                                                  | Tambah      | Judul, deskripsi 74 karakter, dan gambar 1200×630 di bawah 300 KB.                                                                                                                                  |
| IELTS dan iBT tidak menyebut versinya                                       | Perbaiki    | Academic dan General; format Januari 2026 (`lib/simulasi/`).                                                                                                                                        |
| Angka dan klaim lain                                                        | Tetap       | 31 situasi, 6.500-an kosakata, 21 topik grammar, 44 minggu, lulus 75%/60%, 12 simulasi. Dijaga `__tests__/fakta.test.ts`.                                                                           |
| Syarat layanan, bagian "untuk siapa", pembanding kursus, testimoni, sitemap | Tidak perlu | Belum ada pembayaran di halaman; tujuan sudah dipilih di Situasi; testimoni belum ada dan tidak boleh dikarang; sitemap tidak berguna untuk satu halaman.                                           |

Yang tersisa hanya data pemilik (bagian 5).

## 2. Keputusan

- Kode di `components/features/landing/`, gambar di `public/landing/`.
- `/` untuk yang belum masuk; yang punya sesi langsung ke `/plan`. `/app` mengarah ke
  `/plan`. Alamat lain tidak berubah.
- Data pemilik di satu file: `const/kontak.constant.ts` (sudah dipakai Simulasi untuk
  nomor WhatsApp yang sama). Yang kosong tidak ditampilkan.
- **Simulasi sudah ada di `main` sejak 2026-12-25 (PR #42)**, jadi `SIMULASI_DI_LANDING`
  mulai dari `true`. Kalau `false`, semua yang menyebutnya hilang, dan dua fakta di atas
  diganti "2.450-an soal grammar" dan "44 minggu" supaya barisnya tetap empat.
- Satu root layout, tidak dipecah jadi route group. Memecahnya memindah semua folder
  aplikasi hanya demi satu halaman.
- CSS landing ditulis di dalam `.landing { … }` dengan warna tetap, jadi tidak bocor ke
  aplikasi dan tidak ikut tema tersimpan. Biayanya: gayanya tidak memakai token Tailwind.
- Font: Nunito, Plus Jakarta, dan font tema dipakai ulang dari `app/layout.tsx`. Hanya
  Gabarito (judul) yang baru, dipasang di `app/page.tsx`.
- Bola suara `PlayPulse`, `Gegi`, dan `Logo` dipakai apa adanya; ukurannya diatur dari
  CSS landing. Suaranya rekaman dari model aplikasi, bukan endpoint `/tts`, karena
  endpoint itu butuh login. Suara browser hanya cadangan.
- `/dev/landing` (pola `/dev/ui`) menampilkan halaman dengan simulasi mati atau data
  pemilik contoh, untuk e2e dan pembandingan.

## 3. Tugas

Cek tiap tugas: `npx tsc --noEmit`, `npx eslint <file>`, unit test terkait, lalu commit.

1. **Rencana.** File ini dan pengecualiannya di `.gitignore`. Cek: file terbaca Git.
2. **Data dan penilai demo.** `const/kontak.constant.ts`,
   `components/features/landing/{data,periksa}.ts`, dan unit test-nya. Cek: jawaban benar,
   salah, hampir, dan tidak dikenali; fakta dicocokkan dengan isi aplikasi.
3. **Kerangka.** `Landing.tsx`, `landing.css`, kepala, penutup, tombol dan dialog
   WhatsApp, dialog privasi, `app/dev/landing/`. Cek: nomor kosong dan terisi.
4. **Kedai dan malam.** Demo pesan kopi yang kesalahannya terbawa ke "besok pagi". Cek:
   jawaban benar, salah, dan asing; gerakan minimal.
5. **Pembanding dan situasi.** Cek: tab dengan panah, isi per tujuan, suara.
6. **Sehari.** HP yang bisa dipakai, komputer yang ikut tercentang, tema, dan lama
   belajar. File: `sehari/`, `sehari.css`. Cek: 8 langkah, 3 lama belajar, 4 tema.
7. **Latihan dan level.** Cek: 6 ubin dan tangga level.
8. **Simulasi, cara mulai, tanya jawab, tombol bawah HP.** Cek: satu jawaban terbuka,
   simulasi menyala dan mati, data kosong tidak tampil.
9. **Alamat.** `app/page.tsx`, `app/app/page.tsx`, `proxy.ts`, `routes.ts`, pratinjau
   link. Cek: tabel alamat di bagian 4.
10. **E2E.** `e2e/landing.spec.ts`. Cek: bagian 4.
11. **Cocokkan dengan mock** di 1280 dan 390 px, lalu perbaiki selisihnya.
12. **Dokumen.** `areas/landing.md`, `areas/README.md`, `STATUS.md`, `CHANGELOG.md`.

## 4. Yang harus lulus

- `/` tanpa sesi menampilkan landing; dengan sesi ke `/plan`. `/app` ke `/plan`, atau ke
  `/access` tanpa sesi. Halaman lain tanpa sesi tetap ke `/access`.
- Semua demo, dialog WhatsApp, dialog privasi, dan tanya jawab.
- Axe tanpa pelanggaran, mode gerakan minimal, dan tidak ada geseran ke samping di 360,
  390, dan 1280 px.
- Tinggi halaman paling banyak 9.507 px (1280×800) dan 10.214 px (390×844).
- Font dan CSS landing tidak dimuat di `/access` dan `/plan`; warnanya sama di keempat
  tema tersimpan.

## 5. Butuh data dari pemilik

Diisi di `const/kontak.constant.ts`:

- Nomor WhatsApp admin (**wajib sebelum rilis**; tanpa ini pesannya hanya bisa disalin).
- Biaya dan masa berlaku token. Selama kosong, FAQ "Berapa biayanya?" tidak tampil.
- Lama balasan, serta nama, cerita, dan foto pembuat.
- Penanggung jawab dan kontak privasi.

Perlu dipastikan sebelum rilis:

- Isi dialog privasi dibaca dan disetujui pemilik.
- Key Gemini di produksi gratis atau berbayar. Di paket gratis, Google boleh memakai
  isinya untuk memperbaiki produknya, dan dialog privasi perlu menyebut itu.
- Ada atau tidaknya cadangan database. Kalau ada, dialog privasi perlu menyebut berapa
  lama data yang dihapus masih ada di cadangan.
- Pemakaian nama TOEFL, TOEIC, dan IELTS di halaman publik. Risikonya lebih besar
  daripada di dalam aplikasi (lihat `docs/simulasi-tes/RENCANA.md` bagian 8).

## 6. Versi kedua (2026-12-26)

Mock yang disetujui pemilik: https://claude.ai/artifact/S83v5G7eNDsyQRbmBMFmgK.

Yang berubah:

- Kalimatnya santai dan sopan, dan bagian "Beda" pindah ke dekat harga.
- **Harga:** Basic Rp35 ribu tanpa AI, Premium Rp55 ribu dengan AI (25 pertanyaan dan
  2 sesi Main peran sehari). Sekali bayar. Harga normal Rp75 ribu dan Rp120 ribu.
- Beli lewat chat admin; admin mengecek pembayaran dan membuat token. Coba gratis lewat
  akun Google (`docs/coba-gratis/RENCANA.md`), atau lewat chat bagi yang tidak punya.
  Dialog "salin pesan" dihapus, karena nomornya sudah ada.
- Sehari bisa dilihat di komputer atau tablet. Simulasi memakai bar waktu. Ada foto dan
  cerita pembuatnya.
- Batas tinggi halaman jadi 10.800 px (1280×800) dan 12.450 px (390×844).

Masih usulan, sudah tampil di halaman dan menunggu jawaban pemilik: coba gratis 3 hari
dengan 5 pertanyaan dan 1 sesi sehari, progres disimpan 90 hari, harga peluncuran sampai
31 Maret 2027, dan naik paket Rp20 ribu.

Harus siap sebelum rilis, karena halaman ini sudah menjanjikannya:

- [x] Fitur AI tertutup untuk token Basic, di aplikasi dan BE.
- [x] Jatah Premium 25 dan 2 diisi tombol "Aktifkan Premium" di admin; coba gratis 5 dan
      1 selama 3 hari diisi BE.
- [x] Setelah coba gratis habis, pelajar melihat layar pilih paket (`/coba`).
- [x] Saat membeli, admin mengubah token yang sama, supaya progresnya tetap ada.
- [ ] Dialog privasi dibaca pemilik (lihat bagian 5).

Yang dicentang ada di branch `feat/coba-gratis` di kedua repo. BE dirilis lebih dulu.
