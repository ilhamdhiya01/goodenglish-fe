# Status goodenglish-fe

**Terakhir diperbarui:** 2026-12-26 · branch `feat/coba-gratis` (dari `feat/landing-baru`)

## Ringkasan

Frontend Next.js 16 untuk goodenglish.my.id. Simulasi tes sudah masuk `main` (PR #42, 24 Des). Landing page (PR #44) dan tema Gelap (PR #43) juga sudah di `main`. Di `7c2de9d` typecheck bersih, 1.907 unit test lulus, dan build berhasil. E2E seluruh aplikasi di commit yang sama: 764 lulus, 125 dilewati, 1 gagal (tema Gelap di HP, lihat "Masalah dan hambatan").

## Selesai (terbaru)

- Batas 30 kartu Ulang per hari, pertanyaan di atas 6 kata baru sehari, dan langkah Kata yang bisa dilewati saat antrean penuh. Sudah di-merge ke `main` lokal, belum di-push (26 Des).
- Tema Gelap baru (versi malam dari Terang) dan ikon tanpa bingkai di semua tema, sudah masuk `main` (PR #43, 25 Des).
- Pengingat belajar dan orbit yang bisa digeser (23 Des).
- Jawaban setara diterima di soal ketik (22 Des).
- Maskot Gegi, logo, dan ikon baru (21–22 Des).
- Kata "Dari bacaan" dan penjelasan AI untuk kata tersimpan (20 Des).
- Level Advanced/C1 dan penyesuaian materi ke CEFR (19–20 Des).
- Masuk dengan Google (18 Des) dan suara dari server (17 Des).

## Sedang dikerjakan

- **Coba gratis lewat Google dan paket Basic/Premium** di branch `feat/coba-gratis` (kedua repo), belum di-merge. Jadi: tombol di landing page dan layar masuk, sambutan, sisa hari di Rencana, layar pilih paket setelah masanya habis, tombol "Aktifkan Basic/Premium" di admin, dan Simulasi tanpa penilaian AI untuk Basic. Di `528819f`: typecheck bersih, 1.926 unit test lulus, build berhasil, dan E2E seluruh aplikasi 805 lulus, 149 dilewati, tanpa yang gagal. CI pertama gagal di batas tinggi landing page karena teks di Linux lebih lebar; sudah dirapikan dan tes landing dan coba gratis lulus di Linux (82/82). Belum diuji: masuk dengan akun Google asli, HP asli, dan Safari. BE dirilis lebih dulu, baru FE. File: `docs/coba-gratis/RENCANA.md`, `areas/kerangka.md`.
- **Landing page versi kedua** di branch lokal `feat/landing-baru`: kalimat yang lebih santai, harga Basic dan Premium, tampilan tablet, bar waktu simulasi, dan profil pembuat. Belum di-push dan belum di-merge. Versi pertamanya sudah di `main` (PR #44). **Jangan dirilis tanpa `feat/coba-gratis`**, karena halamannya menjanjikan paket dan coba gratis yang ada di branch itu. Sisa daftarnya di `docs/landing/RENCANA.md` bagian 6. Di `dc55da8`: typecheck bersih, 1.909 unit test lulus, build berhasil, dan E2E seluruh aplikasi 767 lulus, 149 dilewati, tanpa yang gagal. Belum diuji di Safari, iPhone, atau Android asli, dan pratinjau link belum dicoba di WhatsApp. File: `areas/landing.md`.
- **Pengingat belajar.** Jadi: pengaturan jam, tawaran di Rencana, terima notifikasi. Kurang: uji di HP Android/iPhone asli (perlu dikonfirmasi). File: `lib/pengingat/`, `public/sw.js`, `components/features/plan/`.
- **Overhaul per menu.** Rencana sudah baru untuk semua level, dan Menyimak sudah dirombak. Berikutnya **Ulang**. File: peta `areas/kosakata.md` dan `areas/kesalahan.md`.
- **Penyesuaian CEFR.** Kit kalibrasi ujian sudah ada, tetapi panel guru dan data pelajar belum. Label frasa Intermediate dan Upper belum dibuat. File: `docs/cefr-audit/`.
- **Simulasi tes** (TOEFL ITP, TOEIC, IELTS, TOEFL iBT; 3 set per tes). Semua tahap di RENCANA bagian 7 selesai, dan sudah masuk `main` (PR #42, 24 Des). Tinggal diuji pemilik di HP asli. Mock: [170 layar](https://claude.ai/artifact/BVEsCn5hvHH9YLDUtfRMeQ). File: `docs/simulasi-tes/RENCANA.md`, `areas/simulasi.md`, `docs/simulasi-tes/alat/README.md` (script untuk membuat set baru).

  | Tes       | Isi                               | Audio | Titik siap merge FE | BE        |
  | --------- | --------------------------------- | ----- | ------------------- | --------- |
  | TOEFL ITP | 420 soal                          | 18 MB | `30458ff`           | `ab257e0` |
  | TOEIC     | 600 soal, 18 foto                 | 37 MB | `a16e82f`           | `ab257e0` |
  | IELTS     | 360 soal, Writing, Speaking       | 27 MB | `7601fc7`           | `1692508` |
  | TOEFL iBT | 450 soal (120 dikerjakan per set) | 20 MB | `9add43c`           | `ee8cdf7` |

### Melanjutkan di perangkat lain

1. Clone kedua repo berdampingan, `git switch feat/simulasi-tes` di keduanya, `pnpm install`, dan isi `.env` masing-masing (tidak ada di Git).
2. BE: database lokal dengan `prisma migrate deploy`. Container TTS (8200) dan STT (8100) dari repo BE hanya perlu untuk membuat dan mengecek audio.
3. Buka Claude Code dari `goodenglish-be` dengan `--add-dir ../goodenglish-fe` (kebiasaan pemilik), lalu minta: "Baca STATUS.md dan RENCANA bagian 7 di goodenglish-fe", lalu sebutkan pekerjaannya. Dari BE, keenam agent tidak terbaca langsung; panggil lewat `alat/panggil.sh`, yang menjalankannya dari folder FE.
4. Pasang script kerja menurut `docs/simulasi-tes/alat/README.md`.

E2E Simulasi terakhir (2026-12-24, `55e225b`): TOEFL iBT 54/54, IELTS 34/34, TOEIC 26/26, ITP 26/26, alamat per tes 15/15, dan bar atas (`shell.spec.ts`) 31/31, di HP dan desktop. Set asli iBT belum pernah dikerjakan utuh 90 menit tanpa dipercepat.

Masukan pemilik setelah menguji, semuanya selesai (nomor 6 dan 7 sudah di-push):

1. Render berlebih di layar ujian (React Scan). Di Reading, Writing, dan banner halaman depan hanya angka waktunya yang digambar ulang, 1 kali per detik. Listening tetap 4 kali per detik, karena jamnya mengatur pergantian soal dan bebannya kecil (di bawah 4% CPU dengan CPU diperlambat 6 kali).
2. Tampilan: bilah waktu hanya menit, "Pilih set" dan halaman tujuan selebar halaman, "Ganti tujuan" ditulis jelas, tautan kembali di desktop, dan keterangan warna di HP.
3. Tiap tes punya alamat sendiri, misalnya `/simulasi/toeic`. Aturannya di `areas/simulasi.md`, "Menu dan perpindahan layar".
4. Halaman Hasil menampilkan jumlah benar (ITP dan TOEIC) serta label "terendah" dan "tertinggi" di skala skor. Rumus skornya tidak berubah. Dua tombolnya sekarang muat di HP 360 px.
5. Kotak cari di bar atas tidak lagi bergeser saat jejak halamannya memanjang; jejaknya yang disingkat.
6. Halaman tujuan: kolom skor langsung terfokus, dan pesan salahnya dibedakan (kosong, di luar batas, bukan kelipatan 5). E2E ITP, TOEIC, dan alamat 67/67 di `5b0a786`. Tujuan Simulasi sengaja tidak mengikuti tujuan belajar.
7. Halaman "Pilih set" menyebut sebelum mulai bahwa waktu tetap berjalan walaupun keluar atau aplikasinya tertutup, kecuali di Speaking. Tur Panduan untuk Simulasi sengaja tidak dibuat.

## Berikutnya

1. Uji pengingat di HP Android dan iPhone asli.
2. Overhaul Ulang, dimulai dari konteks arti untuk kata tambahan admin dan kata pribadi.
3. Validasi sampel label CEFR sebelum memindahkan atau menghapus kartu.

## Perlu dari pemilik

Simulasi tes tetap jalan tanpa ini; pilihan amannya dipakai dulu.

- **Google Cloud Console:** status aplikasi harus "In production". Kalau masih "Testing", hanya akun penguji yang bisa memulai coba gratis.
- **Angka paket dan coba gratis.** Masih usulan, tetapi sudah dipakai di halaman dan aplikasi: coba gratis 3 hari (5 pertanyaan dan 1 sesi sehari, 30 peserta baru sehari, progres disimpan paling sedikit 90 hari), harga peluncuran sampai 31 Maret 2027, dan naik paket Rp20 ribu. Nilainya di `const/kontak.constant.ts`; angka coba gratis juga di BE `src/common/coba.config.ts`. Harganya tidak berganti sendiri setelah tanggal itu.
- **Data landing page** yang masih kosong, di file yang sama: lama balasan admin dan penanggung jawab privasi. Selama kosong tidak tampil. Isi dialog privasi (`/#privasi`) juga perlu dibaca dan disetujui, termasuk apakah key Gemini di produksi berbayar dan apakah ada cadangan database.
- **Uji di HP Android dan iPhone asli:** belum dilakukan. Yang paling penting audio Listening di iPhone, termasuk melanjutkan setelah aplikasi tertutup. Di IELTS dan iBT juga rekaman Speaking dan mengetik dengan papan ketik HP; di IELTS menyorot teks dengan jari.
- **Model Gemini.** Di produksi sudah `gemini-3.5-flash-lite` menurut pemilik (2026-12-24). Admin lokal masih `gemini-3.6-flash`, yang kuota gratisnya hanya 20 panggilan per hari.
- **Band Writing dan Speaking (IELTS dan iBT).** Uji konsistensi dengan `gemini-3.5-flash-lite` belum lulus: Speaking di kedua tes dan IELTS Task 1 General bisa berselisih 1 poin untuk jawaban yang sama. Jadi yang tampil hanya catatan AI. Pilihan: biarkan begitu (dipakai sekarang), atau nilai tiap jawaban 3 kali dan ambil nilai tengahnya dengan kuota 3 kali lipat, lalu uji lagi.
- **Audio dan foto Simulasi sekitar 103 MB** ada di Git dan image Docker; saran sekarang dibiarkan di repo. Browser menyimpannya 7 hari (`next.config.ts`), jadi file pengganti harus diberi nama baru. Jangan disimpan di cache CDN, karena filenya hanya untuk yang sudah masuk.
- **Pengumuman resmi KAI** dengan syarat skor TOEFL ITP dan TOEIC, kalau pemilik punya. Angkanya hanya ada di berita, jadi target BUMN sekarang "isi sendiri". Angka LPDP sudah dicek ke buku panduan resminya.
- **IELTS ikut dirilis** (keputusan pemilik, 2026-12-24). Risikonya tetap ada: situs resminya melarang memakai merek IELTS tanpa izin. Pengerjaannya tanpa logo dan tanpa soal resmi, dengan catatan tidak disetujui pemiliknya (RENCANA bagian 8).

## Masalah dan hambatan

- **Build Docker mengunduh font dari Google.** Kalau satu unduhan putus, build berhenti dengan "Module not found" di `[next]/internal/font/google/…`; di `main` ini menggagalkan rilis landing page (25 Des). `Dockerfile` sekarang mencoba dua kali. Kalau masih gagal, jalankan ulang job-nya.
- **Ulang:** konteks kata sudah ada di `lib/content/meaning-context.ts` (termasuk kata benda/kerja/sifat) dan jawaban setara di `lib/content/alternatives.ts`. Keduanya disusun untuk kartu bawaan; kata dari admin dan kata pribadi belum punya konteks.
- **Simulasi, Listening ITP Set 3:** model AI besar menebak 43/50 dari pilihannya saja (model kecil 18/50), sebagian karena tahu topiknya. Belum diuji ke pelajar sungguhan.
- **Simulasi, TOEIC:** ditebak dari pilihannya saja oleh model besar, Set 1/2/3: Part 3 26/28/21 dari 39, Part 7 31/28/37 dari 54 (model kecil mendekati asal pilih). Skornya memakai rentang buatan sendiri karena ETS tidak menerbitkan tabelnya.
- **Simulasi, IELTS:** ditebak tanpa bacaan atau rekamannya oleh model besar, yang tertinggi Academic Reading Set 2 Part 1: 9 dari 13 (model kecil 1), lalu 7 dari 13–14 di beberapa part lain. Nginx VPS sudah diatur untuk rekaman Speaking IELTS dan iBT (rinciannya di `STATUS.md` BE).
- **Simulasi, TOEFL iBT:** ditebak dari pilihannya saja oleh model besar, yang tertinggi Listening modul 1: 25, 23, dan 12 dari 32 di Set 1, 2, dan 3 (model kecil 5, 5, dan 3; asal pilih 8). Batas jalur modul 2 dan tabel band-nya pilihan sendiri, karena ETS tidak menerbitkannya. Suara contoh di uji penilai AI buatan TTS, bukan pelajar sungguhan.
- **E2E tema Gelap versi HP gagal** (`e2e/dev-ui-phone.spec.ts`, "Gelap tetap bergaris tebal dengan tepi bawah"): tes meminta bayangan di tepi bawah tombol utama, tetapi tombolnya sekarang tanpa bayangan. Sudah gagal di `main` (`2e14f4b`) sebelum batas Ulang masuk. Perlu diputuskan: tesnya yang diperbarui, atau bayangannya dikembalikan. Di `dc55da8` tes ini lulus padahal kode tombolnya sama, jadi hasilnya tidak tetap; sebabnya belum dicari.
- **E2E Pelafalan versi HP kadang gagal** (`e2e/content.spec.ts`, 1 dari 10 ulangan): server tiruan menjawab 503 untuk suara, lalu notifikasi "Suara gagal dimuat" menutupi tombol bagian sampai waktu tesnya habis. CI mengulang tes yang gagal satu kali. Kode Pelafalan tidak berubah di branch Simulasi.
- **Checkpoint Menyimak tipis:** hanya dari dikte satu kalimat (minimal 80%).
- **Editor Menyimak admin** belum bisa mengubah nama dan gender pembicara.

## Ketergantungan FE-BE

- `feat/coba-gratis` menunggu branch BE dengan nama yang sama (`GET /auth/trial`, `google/start?coba=1`, `trial` dan `googleOnly` di sesi). Endpoint lain di `routes.ts` sudah tersedia di BE.
- Pengingat hanya muncul jika BE mengirim `pushKey`, yaitu saat `VAPID_*` terisi di server.
- `grammarTopic` di peta minggu tidak lagi dipakai FE, tetapi masih ada di BE.
- Harus sama di kedua repo: `const/tujuan.constant.ts`, `const/mistake-categories.constant.ts`, `const/rencana.config.ts`, id level, daftar `REDUCED` di `lib/helpers/audio-flow.helper.ts`, dan angka coba gratis (`COBA` = BE `src/common/coba.config.ts`).

## Keputusan penting

- **Progres hanya rekomendasi, tidak dikunci.** Materi selalu terbuka. Pengecualian: token "Wajib lulus ujian" membuka level satu per satu.
- **Ujian akhir level baru terbuka setelah 80% kata hafal** (50% di minggu terakhir), supaya hasilnya mengukur isi level, bukan tebakan.
- **Ulang jadi menu overhaul berikutnya**, karena jawaban yang benar masih bisa ditolak.
- **Branch lokal `pilot-pre-intermediate` tidak di-merge.** Uji coba Rencana 19 November ini sudah digantikan Rencana baru; disimpan sebagai arsip.
- **Satu komponen untuk semua ukuran layar**; HP hanya beda gaya.
- **Dua suara dan dua kecepatan saja**, supaya tiap teks paling banyak punya dua file di server.
- **Langkah Rencana dinilai hanya dari laporan aktivitas**, bukan dari centang manual.
- **Rumus Bertanya hanya untuk Pemula dan Pre** di latihan harian mulai 2026-12-28, supaya checkpoint minggu berjalan tidak berubah.
- **Kata "Dari bacaan" tidak dihitung** dalam total kartu, ujian, atau latihan level.
