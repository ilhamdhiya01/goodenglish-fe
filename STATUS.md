# Status goodenglish-fe

**Terakhir diperbarui:** 2026-12-24 · branch `feat/simulasi-tes` · commit `115d5de` dan sesudahnya

## Ringkasan

Frontend Next.js 16 untuk goodenglish.my.id. Semua commit `main` sudah ada di `origin/main`, dan produksi sudah memakai service worker yang mendukung pengingat. Typecheck bersih dan 885 unit test lulus (2026-12-23, lokal; 3 sempat timeout saat mesin penuh, lalu lulus saat diulang). E2E tidak dijalankan pada pemeriksaan ini.

## Selesai (terbaru)

- Pengingat belajar dan orbit yang bisa digeser (23 Des).
- Jawaban setara diterima di soal ketik (22 Des).
- Maskot Gegi, logo, dan ikon baru (21–22 Des).
- Kata "Dari bacaan" dan penjelasan AI untuk kata tersimpan (20 Des).
- Level Advanced/C1 dan penyesuaian materi ke CEFR (19–20 Des).
- Masuk dengan Google (18 Des) dan suara dari server (17 Des).

## Sedang dikerjakan

- **Pengingat belajar.** Jadi: pengaturan jam, tawaran di Rencana, terima notifikasi. Kurang: uji di HP Android/iPhone asli (perlu dikonfirmasi). File: `lib/pengingat/`, `public/sw.js`, `components/features/plan/`.
- **Overhaul per menu.** Rencana sudah baru untuk semua level, dan Menyimak sudah dirombak. Berikutnya **Ulang**. File: peta `areas/kosakata.md` dan `areas/kesalahan.md`.
- **Penyesuaian CEFR.** Kit kalibrasi ujian sudah ada, tetapi panel guru dan data pelajar belum. Label frasa Intermediate dan Upper belum dibuat. File: `docs/cefr-audit/`.
- **Simulasi tes** (TOEFL ITP → TOEIC → IELTS → TOEFL iBT, 3 set per tes). Jadi: rencana, dan [mock 170 layar](https://claude.ai/artifact/BVEsCn5hvHH9YLDUtfRMeQ) untuk HP dan desktop. Mock disetujui 2026-12-23; sudut kecil di HP hanya untuk Simulasi, dan kontak admin memakai tombol WhatsApp (nomornya belum ada). Enam agent (`.claude/agents/`) dan aturan kerja (RENCANA bagian 7) sudah siap. **Pemilik sudah memberi aba-aba: lanjut otomatis sampai Tahap 4b. TOEFL ITP (Tahap 1) selesai: 3 set, 420 soal, audio 18 MB; titik siap merge FE `30458ff`, BE `ab257e0`. TOEIC (Tahap 2) selesai: 3 set, 600 soal, 18 foto, audio 37 MB; titik siap merge FE `a16e82f`, BE tetap `ab257e0`. IELTS (Tahap 3) hampir selesai: 3 set, 360 soal Listening dan Reading ditambah Writing dan Speaking, audio 27 MB; BE `bfe7151`; titik siap merge FE **belum ditetapkan**, karena E2E set aslinya belum lulus (lihat "Melanjutkan di perangkat lain"). BE dideploy lebih dulu.** Berikutnya Tahap 4a, TOEFL iBT. Audio ketiga tes sekitar 83 MB; dengan iBT kemungkinan melewati batas 100 MB (RENCANA bagian 5). Set didaftarkan di `lib/simulasi/daftar-set.ts`. Branch `feat/simulasi-tes` di kedua repo. Buka sesi dari `goodenglish-fe` dengan `--add-dir ../goodenglish-be`. Penjaga keenam agent sudah dicoba dan bekerja. File: `docs/simulasi-tes/RENCANA.md`, `docs/simulasi-tes/mock/README.md` (cara mengubah mock).

### Melanjutkan di perangkat lain

1. Clone kedua repo berdampingan, `git switch feat/simulasi-tes` di keduanya, `pnpm install`, dan isi `.env` masing-masing (tidak ada di Git).
2. BE: database lokal dengan `prisma migrate deploy`. Container TTS (8200) dan STT (8100) dari repo BE hanya perlu untuk membuat dan mengecek audio.
3. Buka Claude Code dari `goodenglish-fe` dengan `--add-dir ../goodenglish-be`, lalu minta: "Baca CLAUDE.md, STATUS.md, dan RENCANA bagian 7, lanjutkan Simulasi tes."
4. Pasang script kerja menurut `docs/simulasi-tes/alat/README.md`.

Urutan kerjanya:

1. Jalankan `pnpm -s e2e e2e/simulasi-ielts.spec.ts -g "Set [123]:" --project=mobile --project=desktop --workers=2`. Dua putaran pertama gagal karena testnya, bukan aplikasinya; perbaikannya sudah masuk, hasilnya belum ada. E2E set contoh ketiga tes lulus 74/74.
2. Kalau lulus, tulis hash titik siap merge IELTS di atas.
3. Ambil `main` terbaru, lalu Tahap 4a dengan tugas `docs/simulasi-tes/alat/4a-logika.md`, sesudah itu 4b.

Permintaan pemilik: semua layar harus sesuai mock; branch di-push, tetapi tidak di-merge ke `main` dan tanpa PR.

## Berikutnya

1. Uji pengingat di HP Android dan iPhone asli.
2. Overhaul Ulang, dimulai dari konteks arti untuk kata tambahan admin dan kata pribadi.
3. Validasi sampel label CEFR sebelum memindahkan atau menghapus kartu.

## Perlu dari pemilik

Simulasi tes tetap jalan tanpa ini; pilihan amannya dipakai dulu.

- **Nomor WhatsApp admin.** Selama belum ada, tombolnya disembunyikan.
- **Uji di HP Android dan iPhone asli:** belum dilakukan. Yang paling penting audio Listening di iPhone, termasuk melanjutkan setelah aplikasi tertutup. Di IELTS juga rekaman Speaking, menyorot teks dengan jari, dan mengetik dengan papan ketik HP.
- **Key Gemini di Admin › Tanya AI versi lokal,** untuk mencoba penilaian IELTS ke Gemini sungguhan dan menjalankan uji konsistensinya. Uji ini memakai kuota Gemini berbayar. Sampai lulus, band Writing, Speaking, dan total tidak tampil.
- **Pengumuman resmi KAI** dengan syarat skor TOEFL ITP dan TOEIC, kalau pemilik punya. Angkanya hanya ada di berita, jadi target BUMN sekarang "isi sendiri". Angka LPDP sudah dicek ke buku panduan resminya.
- **Keputusan merilis IELTS:** situs resminya melarang memakai merek IELTS tanpa izin dan tidak membahas tes latihan pihak lain. Pengerjaannya tanpa logo dan tanpa soal resmi, dengan catatan tidak disetujui pemiliknya (RENCANA bagian 8).

## Masalah dan hambatan

- **Ulang:** konteks kata sudah ada di `lib/content/meaning-context.ts` (termasuk kata benda/kerja/sifat) dan jawaban setara di `lib/content/alternatives.ts`. Keduanya disusun untuk kartu bawaan; kata dari admin dan kata pribadi belum punya konteks.
- **Simulasi, Listening ITP Set 3:** model AI besar menebak 43/50 dari pilihannya saja (model kecil 18/50), sebagian karena tahu topiknya. Belum diuji ke pelajar sungguhan.
- **Simulasi, TOEIC:** ditebak dari pilihannya saja oleh model besar, Set 1/2/3: Part 3 26/28/21 dari 39, Part 7 31/28/37 dari 54 (model kecil mendekati asal pilih). Skornya memakai rentang buatan sendiri karena ETS tidak menerbitkan tabelnya.
- **Simulasi, IELTS:** ditebak tanpa bacaan atau rekamannya oleh model besar, yang tertinggi Academic Reading Set 2 Part 1: 9 dari 13 (model kecil 1), lalu 7 dari 13–14 di beberapa part lain. Penilaian AI belum pernah dicoba ke Gemini sungguhan. Sebelum rilis, nginx VPS perlu diatur untuk rekaman Speaking (rinciannya di `STATUS.md` BE).
- **Checkpoint Menyimak tipis:** hanya dari dikte satu kalimat (minimal 80%).
- **Editor Menyimak admin** belum bisa mengubah nama dan gender pembicara.

## Ketergantungan FE-BE

- Tidak ada endpoint yang ditunggu. Semua endpoint di `routes.ts` tersedia di BE.
- Pengingat hanya muncul jika BE mengirim `pushKey`, yaitu saat `VAPID_*` terisi di server.
- `grammarTopic` di peta minggu tidak lagi dipakai FE, tetapi masih ada di BE.
- Harus sama di kedua repo: `const/tujuan.constant.ts`, `const/mistake-categories.constant.ts`, `const/rencana.config.ts`, id level, dan daftar `REDUCED` di `lib/helpers/audio-flow.helper.ts`.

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
