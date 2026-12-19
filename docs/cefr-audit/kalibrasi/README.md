# Kit kalibrasi ujian akhir level terhadap CEFR

Kit ini menyiapkan ujian akhir level GoodEnglish supaya batas lulusnya bisa dipertanggungjawabkan terhadap CEFR. Sumber metodenya ada di laporan riset BE (`goodenglish-be/reports/Standar level CEFR GoodEnglish.md`): Manual Council of Europe 2009, Reference Supplement, dan contoh standard setting ETS.

## Kenapa perlu

- **Batas lulus sekarang belum berasal dari standard setting.** Aturannya 75% total dan minimal 60% per bagian (`EXAM_PASS_TOTAL`, `EXAM_PASS_SECTION` di `lib/helpers/test-engine.helper.ts`). Council of Europe menyatakan bahwa menghubungkan ujian ke CEFR "always requires standard setting", misalnya dengan metode Angoff atau Bookmark ([Reference Supplement](https://rm.coe.int/1680667a2a), [Snippet]).
- **Klaim yang boleh dipakai sekarang** hanya "dirancang mengacu pada CEFR". Klaim "selaras dengan CEFR" baru boleh dipakai setelah langkah 2–5 di bawah selesai dan terdokumentasi. Klaim "sertifikat CEFR" tidak boleh dipakai kapan pun, karena tidak ada lembaga yang menerbitkannya ([CV hlm. 29](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4)).
- **Cakupan klaim terbatas.** Ujian mengukur kosakata, grammar, dan menyimak (dikte serta soal dengar). Ujian tidak mengukur berbicara dan menulis. Jadi klaim nanti harus menyebut cakupannya, misalnya "ujian kosakata, grammar, dan menyimak yang selaras dengan B1". Companion Volume juga menganjurkan profil per keterampilan, bukan satu label saja ([CV hlm. 38](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4)).

## Yang diukur ujian sekarang

| Bagian   | Soal | Tipe                                                                             | Skala CEFR acuan (CV 2020)           |
| -------- | ---- | -------------------------------------------------------------------------------- | ------------------------------------ |
| Kosakata | 15   | 5 pilih arti, 5 pilih kata, 5 ketik kata                                         | Vocabulary range (hlm. 131)          |
| Grammar  | 15   | 5 pilih, 5 susun, 5 ketik, dari set `SET_LEVEL` level itu                        | Grammatical accuracy (hlm. 132)      |
| Menyimak | 10   | 6 dikte ditambah 4 soal "Dengar & jawab" harian (kalau tidak ada, diganti dikte) | Overall oral comprehension (hlm. 48) |

Penting: **soal ujian diacak di setiap percobaan** (seed berbeda). Angoff menilai soal yang konkret, jadi kit ini membuat satu form tetap per level dengan mesin ujian yang sama (seed `2026`).

## Langkah (mengikuti tahap Manual 2009)

Tahap Manual: familiarisasi, spesifikasi, standardisasi, standard setting, validasi ([Manual](https://rm.coe.int/1680667a2d), [Snippet]).

### 1. Familiarisasi

Panel membaca deskriptor CEFR level yang dinilai, dari Companion Volume, untuk tiga skala di tabel atas. Tujuannya supaya semua panelis punya gambaran yang sama tentang **pelajar ambang**, yaitu pelajar yang baru saja mencapai level itu (bukan pelajar rata-rata, bukan yang sudah mahir). Untuk menguji pemahaman, panelis bisa diminta mengurutkan beberapa deskriptor campuran ke level yang benar.

### 2. Spesifikasi (sudah disiapkan kit ini)

`node docs/cefr-audit/kalibrasi/export-forms.mjs` (read-only) menulis `form-<level>.csv`. Setiap baris berisi satu soal dari form tetap:

- nomor, bagian, tipe, soal, pilihan, kunci, dan set grammar;
- skala CEFR dan deskriptor level targetnya;
- kolom `P1`–`P10` kosong untuk penilaian panel.

Catatan form:

- Form diekspor tanpa server. Bagian menyimak berisi 10 dikte. Di aplikasi, sampai 4 di antaranya diganti soal "Dengar & jawab" harian. Soal harian itu dinilai terpisah saat sesi panel, atau ganti form setelah server menyediakan item tetap.
- Kalau isi level berubah (kartu, set grammar), jalankan ekspor ulang dan ulangi kalibrasi.

### 3. Standardisasi

Sebelum menilai, panel menilai bersama beberapa soal contoh, lalu membahas angka yang berbeda jauh. Tujuannya menyamakan cara membaca "pelajar ambang", bukan menyamakan angka.

### 4. Standard setting dengan Angoff (dimodifikasi)

1. **Ronde 1.** Setiap panelis mengisi kolomnya sendiri. Untuk setiap soal, tulis peluang (0–100) bahwa **pelajar ambang** level itu menjawab benar. Panelis tidak saling melihat.
2. **Diskusi.** Tunjukkan rata-rata per soal dan soal dengan sebaran besar. Panelis menjelaskan alasannya. Kalau ada data jawaban pelajar sungguhan untuk soal itu, tunjukkan juga.
3. **Ronde 2.** Panelis boleh mengubah angkanya.
4. **Hitung:** `node docs/cefr-audit/kalibrasi/hitung-angoff.mjs docs/cefr-audit/kalibrasi/form-<level>.csv`. Hasilnya batas lulus panel (rata-rata semua panelis) untuk total dan per bagian, dengan sebaran dan perbandingan dengan aturan sekarang.

Contoh dari lembaga besar: ETS memakai panel 18 ahli dengan varian Angoff untuk menetapkan skor minimum per level CEFR ([ETS RM-14-05](https://www.ets.org/Media/Research/pdf/RM-14-05.pdf)).

Usulan kita (bukan angka dari sumber resmi):

- Panel **minimal 5 guru**, idealnya 10 atau lebih. Pilih guru bahasa Inggris yang sudah memakai CEFR, dan sebaiknya bukan penulis soal.
- Satu sesi per level, sekitar 2–3 jam.

### 5. Keputusan batas lulus

- Ganti `EXAM_PASS_TOTAL` dengan batas panel total (dibulatkan), dan `EXAM_PASS_SECTION` dengan batas panel per bagian yang terendah, atau pakai batas per bagian kalau berbeda jauh. Simpan hasil perhitungan dan daftar panel (nama, kualifikasi, tanggal) sebagai dokumentasi.
- Karena soal di aplikasi diacak, batas dari form tetap berlaku sebagai **perkiraan** untuk form acak. Ada dua pilihan, dan ini perlu diputuskan:
  1. kunci ujian ke satu atau beberapa form yang sudah dikalibrasi; atau
  2. tetap acak, tapi pantau tingkat lulus per level dan bandingkan dengan validasi di langkah 6.

### 6. Validasi silang dengan EF SET

Tes luar yang dipakai adalah **EF SET**: gratis, hasilnya dipetakan ke CEFR (A1 1–30, A2 31–40, B1 41–50, B2 51–60, C1 61–70, C2 71–100) ([EF SET](https://www.efset.org/cefr/)). Kekurangannya, EF SET hanya mengukur membaca dan menyimak.

Cara usulan kita:

1. Ambil sekelompok pelajar per level, **minimal 30 orang** (angka usulan, makin banyak makin kuat).
2. Mereka mengerjakan ujian akhir level GoodEnglish dan EF SET dalam rentang satu minggu, dengan urutan acak.
3. Catat skor ujian, lulus atau tidak, dan skor EF SET dengan level CEFR-nya.
4. Hitung:
   - dari yang **lulus** ujian level X, berapa persen yang EF SET-nya di level target atau lebih;
   - dari yang **tidak lulus**, berapa persen yang EF SET-nya di bawah level target;
   - korelasi skor ujian dengan skor EF SET.
5. Kalau kecocokan rendah, batas lulus atau isi ujiannya ditinjau ulang. Batas usulan kita: setidaknya 70% dari yang lulus memang di level target menurut EF SET.

Peringatan dari penerbit tes: semua pemetaan skor ke CEFR adalah panduan, bukan padanan persis. EF SET juga tes adaptif dengan cakupan berbeda, jadi ketidakcocokan kecil itu wajar.

### 7. Setelah selesai

- Klaim "ujian kosakata, grammar, dan menyimak yang selaras dengan CEFR <level>" boleh dipakai, dengan dokumentasi langkah 1–6 tersedia.
- Teks sertifikat (`components/features/tests/certificate.ts`) tetap tanpa klaim "sertifikat CEFR".
- Ulangi kalibrasi kalau isi level atau bentuk ujian berubah besar.

## File di folder ini

| File                                                                    | Isi                                                                            |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `export-forms.mjs`                                                      | Membuat form tetap per level (seed 2026) dari mesin ujian aplikasi. Read-only. |
| `form-beginner.csv`, `form-pre.csv`, `form-inter.csv`, `form-upper.csv` | Lembar penilaian Angoff, 40 soal per level, siap diisi panel.                  |
| `hitung-angoff.mjs`                                                     | Menghitung batas lulus dari lembar yang sudah diisi.                           |
