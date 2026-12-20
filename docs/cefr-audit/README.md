# Audit materi GoodEnglish terhadap CEFR

Ini tahap 2 dari rencana level CEFR. Level dipetakan 1:1 dengan id yang tetap: `beginner` = A1, `pre` = A2, `inter` = B1, `upper` = B2. Audit ini mengecek apakah isi tiap level memang sesuai targetnya, supaya label CEFR (tahap 4) tidak mengklaim lebih dari isinya. Kode aplikasi tidak diubah.

Acuan yang dipakai:

- Grammar: British Council/EAQUALS **Core Inventory for General English** ([PDF 2011](https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf)).
- Menyimak dan main peran: **CEFR Companion Volume 2020** ([PDF](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4)), skala _Overall oral comprehension_ (hlm. 48) dan _Overall oral interaction_ (hlm. 72).
- Ringkasan semua sumber ada di laporan riset BE: `goodenglish-be/reports/Standar level CEFR GoodEnglish.md` (lokal, tidak di-commit).

## Status

| Bagian                                    | Status                                                   |
| ----------------------------------------- | -------------------------------------------------------- |
| 1. Ekspor data kosakata                   | Selesai: `data/*.csv`                                    |
| 2. Label CEFR kosakata                    | Kata tunggal selesai (Oxford 3000/5000). Frasa **belum** |
| 3. Validasi manusia (100 kartu per level) | Untuk frasa, setelah frasa dilabeli                      |
| 4. Grammar                                | Selesai, lihat di bawah                                  |
| 5. Menyimak dan main peran                | Selesai, lihat di bawah                                  |

## 1. Data kosakata

`node docs/cefr-audit/export-levels.mjs` (read-only) menulis satu CSV per level dari `levelData()`.

- Kolom: `level, target_cefr, minggu, paket, tipe, en, arti, contoh`.
- `paket` berisi `inti` atau nama paket tujuan (`harian`, `kerja`, `luar-negeri`).
- Kartu "X vs Y" tidak ikut karena bukan satu kata.

| Level    | Target | Minggu | Kartu inti | Paket tujuan | Total baris |
| -------- | ------ | ------ | ---------- | ------------ | ----------- |
| beginner | A1     | 8      | 1.418      | 283          | 1.701       |
| pre      | A2     | 12     | 2.554      | 890          | 3.444       |
| inter    | B1     | 8      | 929        | 597          | 1.526       |
| upper    | B2     | 8      | 857        | 596          | 1.453       |

Jumlah kartu inti sama dengan inventaris aplikasi. Kartu belum punya kolom level CEFR. Satu ejaan bisa muncul dengan arti berbeda, jadi pelabelan nanti dilakukan per baris (per arti), bukan per kata.

## 2–3. Label CEFR kosakata

### Cara

- Kartu kata tunggal (tipe `w` dan `cj`) dicocokkan dengan level CEFR di **Oxford 3000/5000 by CEFR level** (PDF resmi OUP). Daftar ini mencakup A1–C1, sekitar 4.940 kata.
- Normalisasi sebelum dicocokkan: bentuk jamak ke tunggal, ejaan Amerika ke Inggris (color → colour), dan angka serta ordinal dianggap A1 (di Core Inventory, angka termasuk fungsi A1). Kalau satu kata punya beberapa level, yang dipakai level terendah, jadi hasilnya cenderung lunak.
- Keterbatasan: level Oxford berlaku per kata, bukan per arti. OUP sendiri menyebut level per kata hanya panduan.
- Frasa, kolokasi, ungkapan, dan phrasal verb (tipe `col`, `ex`, `pv`, `st`) **belum** dilabeli, karena tidak ada di daftar kata Oxford. Ini perlu cara lain, misalnya Oxford Phrase List atau model ditambah validasi manusia.
- Daftar Oxford tidak disimpan di repo, karena lisensinya belum terverifikasi. Skrip pencocokan dan daftarnya ada di luar repo.

### Hasil per level

Persentase dihitung dari kata yang ditemukan di Oxford.

| Level    | Target | Kata tunggal ditemukan | Sesuai atau di bawah target | Satu tingkat di atas | Lebih dari satu tingkat di atas | Di luar Oxford 5000 | Frasa (belum) |
| -------- | ------ | ---------------------- | --------------------------- | -------------------- | ------------------------------- | ------------------- | ------------- |
| beginner | A1     | 823                    | 550 (67%)                   | 140 (17%)            | **133 (16%)**                   | 436                 | 442           |
| pre      | A2     | 1.322                  | 719 (54%)                   | 212 (16%)            | **391 (30%)**                   | 551                 | 1.571         |
| inter    | B1     | 396                    | 183 (46%)                   | 144 (36%)            | **69 (17%)**                    | 428                 | 702           |
| upper    | B2     | 219                    | 164 (75%)                   | 55 (25%)             | 0 (Oxford berhenti di C1)       | 305                 | 929           |

Rincian per kartu yang ditandai (lebih dari satu tingkat di atas, atau di luar Oxford 5000) ada di `data/<level>-flags.csv`, dengan kolom `temuan`.

### Temuan

1. **Kosakata tiap level lebih sulit dari targetnya, terutama `pre`.** 30% kata tunggal `pre` yang ditemukan sudah B2 atau C1. Contohnya deadline, feedback, submit, agenda, postpone, entrepreneur, dan awkward.
   - Kata-kata ini tersebar di semua minggu. 208 dari kartu inti, sisanya dari paket tujuan (`kerja` 70, `luar-negeri` 70, `harian` 43).
   - Di `beginner`, 133 kata sudah B1 ke atas, misalnya sibling, ceiling, curriculum, scholarship, dan bagian tubuh seperti elbow dan wrist.
   - Ini **tidak** membuat label mengklaim terlalu tinggi, karena isinya justru di atas label. Masalahnya pedagogis: beban kata untuk pelajar di level itu terlalu berat.
2. **Kata di luar Oxford 5000 kebanyakan kosakata topik atau khusus.** Contohnya warna (turquoise, cobalt), cuaca (blizzard, monsoon), dapur (spatula, colander), kerja dan teknologi (onboarding, debug, phishing), dan bahasa santai (gonna, bestie). Sebagian kecil bentuk lampau (wrote, tried). Ini perlu review: kata topik wajar ada, tapi kata khusus seperti hovercraft atau woodworking di `beginner` terlalu jauh dari A1.
3. **Cakupan inti A1/A2 belum lengkap.** 114 kata A1 dan 298 kata A2 Oxford tidak punya kartu di `beginner` maupun `pre`, termasuk kata di dalam kartu frasa. Contohnya man, woman, boy, girl, animal, dangerous, difficult, famous, dan nama bulan.
   - Sebagian sudah diajarkan lewat grammar, misalnya kata ganti he, him, they.
   - Jadi angka ini mengukur cakupan kartu, bukan seluruh pengajaran.
   - Daftar lengkapnya tidak disimpan di repo, karena isinya potongan daftar Oxford.

### Artinya untuk label CEFR

- Tidak ada level yang kosakatanya di bawah target. Pemetaan 1:1 tidak mengklaim terlalu tinggi.
- Yang perlu diputuskan sebelum atau sesudah label tampil:
  - kata yang terlalu tinggi dipindah ke level atas atau ditandai sebagai pengayaan;
  - kata khusus di `beginner` dikurangi;
  - kata inti A1/A2 yang belum ada ditambahkan.

## 4. Grammar

### Kesimpulan per level

| Level    | Target | Isi menurut Core Inventory                                                                                                                                                                                                                              | Penilaian                            |
| -------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| beginner | A1     | be (termasuk was/were), there is/are, have, present simple vs continuous, can/could, imperatives, past simple, going to, preposisi waktu/tempat, kata ganti, a/an. Semua A1. Hanya `will` (minggu 8) yang A2.                                           | **Sesuai A1**                        |
| pre      | A2     | Present perfect, past continuous, will vs going to, must/have to, should, comparatives, countable/uncountable, to + V1, first conditional. Semua A2. Ada juga passive sederhana (`pasif1–2`), might/may, dan had + V3, yang di Core Inventory masuk B1. | **Sesuai A2**, sebagian sudah A2+/B1 |
| inter    | B1     | Present perfect continuous, past perfect, second conditional, reported speech, used to, deduksi must be/can't be, although/despite. Semua B1. Relative clauses dan passive semua tense (`pasif4`) masuk B2.                                             | **Sesuai B1**, sebagian sudah B2     |
| upper    | B2     | Mixed conditionals, wish, narrative tenses, modal perfect lanjutan. Semua B2. Inversion, cleft sentences, emphasis/rhetoric, dan wish/if only untuk penyesalan masuk C1.                                                                                | **Sesuai B2**, sebagian sudah C1     |

Tidak ada level yang isinya di bawah target. Pemetaan 1:1 aman.

### Temuan yang perlu dibereskan (tahap 3)

1. **Set latihan bertanda level yang lebih tinggi dari rencana mingguan dan Core Inventory.** `SET_LEVEL` menentukan soal grammar di tes penempatan dan ujian akhir, jadi pelajar `inter` tidak pernah diuji materi yang mereka pelajari di rencana.
   | Set      | Isi                     | `SET_LEVEL` sekarang | Rencana mingguan  | Core Inventory | Usulan                                 |
   | -------- | ----------------------- | -------------------- | ----------------- | -------------- | -------------------------------------- |
   | `whb6`   | past perfect (had + V3) | upper                | inter minggu 2    | B1             | inter                                  |
   | `modal5` | should/could/must have  | upper                | inter minggu 6    | B1             | inter                                  |
   | `cond3`  | third conditional       | upper                | tidak ada         | B1             | inter, lalu tambahkan ke rencana inter |
   | `tense2` | past simple vs present  | pre                  | beginner minggu 7 | A1             | beginner                               |
   | `tense3` | will vs going to        | pre                  | beginner minggu 8 | A1/A2          | tetap pre (`will` = A2)                |
2. **Materi rencana yang belum punya set latihan**, sehingga tidak ikut diuji: reported speech (inter, B1), relative clauses (inter, B2), used to/would (inter; baru disinggung di `ving3`), inversion, cleft sentences, ellipsis/question tags (upper).
3. **Materi B2 di Core Inventory yang belum ada di `upper`:** future perfect/continuous, past perfect continuous, can't have/needn't have, dan mixed conditionals sebagai set tersendiri (sekarang hanya ada `cond4`, wish dan campuran).
4. **Deskripsi level di `const/levels.constant.ts`:** `pre` menyebut "12 tense", padahal aplikasi punya 8 tense (`const/tenses.constant.ts`). Ini dibereskan sekalian di tahap 4.

## 5. Menyimak dan main peran

### Menyimak

Menurut CEFR, kesulitan menyimak naik terutama lewat kecepatan dan kejelasan:

- A1: "very slow and carefully articulated, with long pauses"
- A2: "articulate clearly and slowly"
- B1: "clear standard language… on familiar matters"
- B2: "extended discourse and complex lines of argument" (CV hlm. 48)

Kondisi aplikasi sekarang:

- **Panjang teks sama untuk semua level**: 40–120 kata, target 60–100 (`goodenglish-be/src/modules/listening/listening.prompts.ts`). Satu-satunya pembeda level adalah baris level di prompt. Sejak tahap 1, baris itu menyebut satu level CEFR.
- **Kecepatan audio dipilih pelajar, bukan ditentukan level**: Normal 0.95 atau Pelan 0.6, defaultnya 0.95 untuk semua level. Pelajar A1 mendengar kecepatan normal kecuali memilih Pelan sendiri, padahal deskriptor A1 meminta ucapan sangat lambat dengan jeda panjang.
- **Topik bergantung pada tujuan belajar, bukan level.** Ini tidak bertentangan dengan CEFR, karena yang membedakan level adalah keakraban topik dan kompleksitasnya.

Usulan untuk diputuskan di tahap 3 (bukan fakta CEFR, angkanya perlu ditetapkan):

- Kecepatan default per level, misalnya A1/A2 mulai dari Pelan.
- Panjang teks per level, lebih pendek untuk A1 dan lebih panjang untuk B2.

### Main peran

- **Topik skenario sesuai level:**
  - beginner: kenalan, pesan makanan, arah, hari pertama, izin sakit (fungsi A1).
  - pre: rapat harian, basa-basi, hotel, dokter, retur barang, tenggat (rutinitas A2).
  - inter: wawancara, beda pendapat, presentasi, sewa kamar, tetangga, restoran (opini dan setuju/tidak setuju B1).
  - upper: feedback, negosiasi, cerita, budaya, menolak, klien, deposit (argumen dan negosiasi B2).
- **Panjang kalimat dialog naik per level:** rata-rata 6,4 → 8,1 → 10,0 → 10,6 kata per baris. Ini sesuai arah CEFR.
- **Cara AI membantu sama untuk semua level.** Aturannya maksimal 2 kalimat per balasan dan saran jawaban maksimal 12 kata, untuk semua level. Hanya kosakatanya yang disesuaikan level (`goodenglish-be/src/modules/roleplay/roleplay.prompts.ts`). Padahal CEFR membedakan ketergantungan pada lawan bicara:
  - A1 "totally dependent on repetition at a slower rate, rephrasing and repair"
  - B1 "enter unprepared into conversation on familiar topics"
  - B2 "without imposing strain on either party" (CV hlm. 72)

  Usulan tahap 3: untuk A1/A2, AI aktif mengulang dan menyederhanakan. Untuk B2, AI berhenti "menolong".

- Satu skenario `inter` (restoran) topiknya lebih umum di A1/A2. Masih wajar kalau misinya menuntut keluhan atau negosiasi, tapi perlu dicek isinya.

### Lama belajar per level

- Jumlah minggu sekarang: A1 8, A2 12, B1 8, B2 8.
- Menurut Cambridge, jam belajar terbimbing per langkah kira-kira A1 ~100, A2 +~100, B1 +~150–200, B2 +~150–200. CEFR sendiri menyebut naik dari A2 ke B1 bisa makan waktu "more than twice as long".
- Jadi `inter` dan `upper` justru lebih pendek dari `pre`, padahal langkah B1 dan B2 lebih berat. Ini tidak membuat label salah, tapi pelajar yang menyelesaikan 8 minggu `inter` belum tentu sudah B1 secara utuh. Perlu diputuskan di tahap 3: tambah minggu, atau ujian akhir yang menentukan kelulusan.

## 6. Perbaikan kosakata (diterapkan 2026-12-19)

Aturan yang dipakai (diputuskan 2026-12-19):

1. **Kosakata bidang yang sesuai topik minggunya tetap dipakai**, walaupun menurut Oxford di atas level. Contohnya deadline dan agenda di minggu kerja `pre`, deploy dan database di minggu tech, visa di minggu travel. CEFR menganjurkan kosakata sesuai kebutuhan bidang pelajar, sedangkan level Oxford mengukur frekuensi umum. Paket tujuan (`harian`, `kerja`, `luar-negeri`) juga tidak diubah.
2. **Kata umum yang jarang atau kata khusus di `beginner` dihapus.** Kata yang tetap berguna untuk A1 dipertahankan walau label Oxford-nya tinggi, misalnya noon, elbow, receipt, dan mosque.
3. **Kata inti A1/A2 Oxford yang belum ada ditambahkan, hanya yang penting.** Yang tidak dimasukkan: ejaan khusus Inggris (lorry, petrol, pub), kata yang sudah diajarkan lewat grammar (he, they, cannot, yours), benda usang (cd, dvd), dan kata kekerasan yang tidak cocok dengan tema minggu mana pun (gun, war, prison). Ejaan mengikuti kartu yang ada, yaitu Amerika (kilometer, mom, traveler).

| Usulan                           | Jumlah   | File                                              |
| -------------------------------- | -------- | ------------------------------------------------- |
| Hapus dari kartu inti `beginner` | 171 kata | `usulan-hapus-beginner.csv` (alasan per kelompok) |
| Tambah ke `beginner` (A1)        | 84 kata  | `usulan-tambah.csv`                               |
| Tambah ke `pre` (A2)             | 191 kata | `usulan-tambah.csv`                               |

Yang dihapus kebanyakan berasal dari `lib/content/raw/ttt.js`: warna turunan (turquoise, cobalt), bentuk geometri lanjutan (hexagon, sphere), cuaca langka (blizzard, monsoon), istilah keluarga jarang (widow, godfather), hobi khusus (pottery), sayuran jarang (artichoke), dan istilah transportasi khusus (hovercraft, propeller).

Yang ditambah, dimasukkan ke minggu yang temanya cocok:

- `beginner`: nama bulan yang belum ada (February, April, July, September, October, November), man/woman/boy/girl, dangerous, difficult, famous, very, dan lainnya.
- `pre`: couple, guest, receive, leader, foreign, nature, achieve, especially, pollution, appear, dan lainnya.

Biaya:

- Status hafal pelajar untuk 171 kartu yang dihapus hilang.
- Kartu baru perlu pelafalan, arti, contoh kalimat, dan terjemahan contoh (`ex-id.js`). Penjelasan kata (notes) untuk kartu baru ditambahkan belakangan (lihat di bawah).

### Yang diterapkan

- **Hapus 169 kata** dari `ttt.js`, sesuai `usulan-hapus-beginner.csv`.
  - sometime dan somehow batal dihapus. Keduanya bagian dari rangkaian "some-" di `extras3.js` (something, someone, somewhere, someday), jadi kalau dihapus rangkaiannya bolong.
  - Entri `alternatives.ts` (4) dan `meaning-context.ts` (28) untuk kartu yang hilang ikut dihapus.
- **Tambah 275 kartu** di `lib/content/raw/extras5.js` (84 di `beginner`, 191 di `pre`), lengkap dengan terjemahan contoh. Pelafalan mengikuti data yang ada: "j" (bukan "dj"), "th" tak bersuara jadi "f", "th" bersuara jadi "d".

Hasil pencocokan Oxford sesudahnya (kata tunggal):

| Level    | Sesuai atau di bawah target | Lebih dari satu tingkat di atas        | Di luar Oxford 5000 |
| -------- | --------------------------- | -------------------------------------- | ------------------- |
| beginner | 67% → **72%**               | 133 → **104**                          | 436 → **297**       |
| pre      | 54% → **60%**               | 391 → 391 (kata bidang, dipertahankan) | 551 → 552           |

Kata inti Oxford yang belum ada kartunya turun dari 114 A1 dan 298 A2 menjadi **31 A1 dan 108 A2**. Sisanya kata yang sengaja tidak dimasukkan (aturan 3).

### Penjelasan kata kartu baru

- 236 penjelasan baru ditambahkan di `notes-v2-extra.js`, dengan indeks kata ke id di `extras5.js`. Isinya: inti arti, pola, 3 contoh pemakaian, jebakan umum pelajar Indonesia, dan kata terkait.
- Terjemahan 708 kalimat contoh penjelasan juga ditambahkan.
- 39 kata lain sudah punya penjelasan dari level lain (penjelasan berlaku per ejaan), jadi penjelasan lama dipakai. Contohnya very, level, pollution, dan exciting (penjelasan gabungan excited/exciting).

## 7. Kalibrasi ujian akhir level (kit disiapkan, belum dilaksanakan)

Panduan, form penilaian, dan penghitung ada di [`kalibrasi/`](kalibrasi/README.md). Isinya:

- form ujian tetap per level (40 soal, seed 2026), dengan setiap soal dipetakan ke skala dan deskriptor CEFR;
- prosedur Angoff untuk panel guru, beserta penghitung batas lulus;
- rencana validasi silang dengan EF SET.

Pelaksanaannya (panel guru dan data pelajar) belum ada. Sampai selesai, klaim yang dipakai tetap "dirancang mengacu pada CEFR".

## 8. Label CEFR frasa `beginner` dan `pre` (label model, belum divalidasi)

### Cara

- Level frasa **tidak bisa dihitung dari katanya**, dan kesalahannya bisa ke dua arah. Kalau dinilai dari kata tersulitnya, "Excuse me." terbaca B2 (excuse = B2), "living room" B1, dan "log in" C1. Sebaliknya, idiom seperti "hit the ground running" terbaca A1 karena katanya mudah semua. Daftar kata Oxford juga tidak memuat entri frasa.
- Karena itu 2.013 kartu frasa (`col`, `ex`, `pv`, `st`, dan kata berspasi) di `beginner` dan `pre` dinilai **per frasa oleh model**. Acuannya deskriptor vocabulary range CEFR dan level yang biasa dipakai English Vocabulary Profile atau kamus Oxford. Hasilnya ada di `data/<level>-frasa-label.csv` (kolom `cefr_model`, `yakin`, `alasan`).
- Frasa `inter` dan `upper` belum dinilai.

### Hasil

| Level         | Frasa | Sesuai atau di bawah target | Satu tingkat di atas | Lebih dari satu tingkat di atas |
| ------------- | ----- | --------------------------- | -------------------- | ------------------------------- |
| beginner (A1) | 442   | 188 (42%)                   | 153                  | 101 (inti 54, paket 47)         |
| pre (A2)      | 1.571 | 569 (36%)                   | 606                  | 396 (inti 259, paket 137)       |

- Pola umumnya sama dengan kosakata tunggal: isi frasa lebih berat daripada label level, bukan lebih ringan. Jadi label tidak mengklaim terlalu tinggi.
- Di `pre`, banyak frasa C1/B2 berupa idiom kerja dan teknologi (under the hood, bottom line, bring to the table) dan phrasal verb dengan arti kiasan. Menurut aturan 1 di bagian 6, kosakata bidang yang sesuai topik minggunya tetap dipakai.
- Di `beginner`, yang B2 berupa istilah khusus (nuclear family, marital status, annual leave, call in sick).

### Keterbatasan dan validasi

- Ini label model. Sampel memperlihatkan model **cenderung ketat**: "water the plants" dan "feed the pets" diberi B1, padahal lebih dekat ke A2.
- Sebelum label frasa dipakai untuk memindahkan atau menghapus kartu, cek sampelnya dulu:
  - `sampel-validasi-frasa-beginner.csv` dan `sampel-validasi-frasa-pre.csv` berisi 100 frasa acak per level.
  - Isi kolom `cefr_manusia`.
  - Kalau kecocokan (sama atau beda satu tingkat) di bawah 80%, label model jangan dipakai untuk keputusan per kartu. Angka 80% ini usulan, sama seperti di bagian 2–3.

## 9. Level C1 (`adv`, ditambahkan 2026-12-19)

Level baru `adv` = C1 · Advanced. Upper tidak diubah: materi C1 yang sudah ada di upper tetap di sana. Klaimnya tetap "dirancang mengacu pada CEFR C1".

### Isi

| Bagian       | Jumlah                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------- |
| Kartu inti   | 713 dalam 8 minggu (`lib/content/raw/adv.js`), semuanya punya penjelasan (`notes-v2-adv.js`) |
| Grammar      | 6 set, 180 soal: `pasif5`, `pasif6`, `cond6`, `emph3`, `modal7`, `tense7`                    |
| Skenario     | 7 skenario main peran, setiap tujuan belajar tercakup 4 kali                                 |
| Paket tujuan | Belum ada, menyusul. Level jalan dengan kartu inti saja                                      |

### Label CEFR kosakata

- Kata tunggal dicocokkan ke Oxford 3000/5000 dengan cara yang sama seperti bagian 2–3: **394 dari 394 kata yang ada di daftar berlabel C1**. 7 kata di luar Oxford 5000.
- 312 frasa dinilai per frasa oleh model, dengan cara yang sama seperti bagian 8. Hasilnya di `data/adv-frasa-label.csv`.

  | Label model | Frasa     |
  | ----------- | --------- |
  | C2          | 59 (19%)  |
  | C1          | 147 (47%) |
  | B2          | 97 (31%)  |
  | B1          | 9 (3%)    |
  | A1–A2       | 0         |

- 9 frasa B1 diganti dengan frasa C1 bertema minggu yang sama, misalnya "no comment" menjadi "decline to comment" dan "No offense, but …" menjadi "I mean this in the nicest possible way, but …". Di file label, kartu pengganti ditandai "pengganti frasa B1". Penilaian C1 untuk kartu pengganti juga dari model.
- Frasa B2 dipertahankan karena hanya satu tingkat di bawah target, sama seperti aturan untuk level lain. Jumlahnya 31%, sedikit di atas batas tinjau 30% yang disepakati.
- Ini label model. Sampel 100 frasa acak ada di `sampel-validasi-frasa-adv.csv` (3 frasa yang terganti sudah diganti dengan frasa acak lain). Kolom `cefr_manusia` untuk diisi, dengan aturan 80% yang sama seperti bagian 8.
- Ekspor: `data/adv.csv`. Form ujian tetap: `kalibrasi/form-adv.csv`.

## 10. Grammar C1 (audit 2026-12-20)

Acuan: Core Inventory for General English, inventori C1 hlm. 68–71 (PDF dibaca langsung), dengan English Grammar Profile sebagai pembanding sekunder. Yang dicek: 6 set C1 (180 soal) dan langkah panduan lanjutan.

### Item C1 Core Inventory

| Item C1                                              | Status                                                                                   |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 66 Narrative tenses termasuk pasif                   | Tercakup C1 (`tense7`, sebagian `pasif5`)                                                |
| 67–69 Past simple, past continuous, used to (narasi) | Tercakup di level lebih rendah (`tense2`, `tense5`, `ving3–4`)                           |
| 70 Would untuk kebiasaan lampau                      | **Belum ada**                                                                            |
| 71–72 Past perfect dan past perfect continuous       | Tercakup C1 (`tense7`) dan B1–B2 (`whb6`, `whb8`)                                        |
| 76 Future continuous dan future perfect              | Tercakup B2 (`tense6`), tanpa panduan                                                    |
| 76 Future perfect continuous                         | **Belum ada** (hanya jawaban alternatif satu soal)                                       |
| 92 Mixed conditionals masa lalu, kini, dan depan     | Tercakup C1 (`cond6`) dan B2 (`cond5`)                                                   |
| 93 Wish / if only                                    | Tercakup C1 (`cond6`) dan B2 (`cond4`); if only tidak dijelaskan di panduan              |
| 96 Phrasal verb yang bisa dipisah                    | **Belum ada** di grammar, hanya disinggung di penjelasan kata                            |
| 99 Semua bentuk pasif                                | Tercakup C1 (`pasif5–6`) dan B1 (`pasif4`); will be being dan going to be + V3 belum ada |
| 118 Modal masa lampau                                | Tercakup C1 (`modal7`) dan B1–B2 (`modal5–6`)                                            |
| 159 Inversi setelah kata negatif                     | Tercakup C1 (`emph3`); `emph2` yang ditandai B2 sebenarnya isi C1                        |
| 54 Kata penghubung wacana                            | Hanya di daftar kata sambung (`CONJ_L`), tanpa set latihan                               |

Hitungan: 7 tercakup di C1, 3 hanya di level lebih rendah, 1 hanya di panduan, 3 belum ada.

### Temuan lain

- **Panduan tertinggal dari soal.** Panduan lanjutan baru mengajarkan bentuk intinya saja (no sooner, under no circumstances, but for, should you, needn't have, is said to). Sementara itu banyak bentuk yang diuji belum diajarkan di panduan mana pun:
  - scarcely, not until, only by, so … that (`emph3`);
  - may as well have, could hardly have, should have been + -ing, was to have + V3 (`modal7`);
  - without, had it not been for, were … to, if only (`cond6`);
  - will have been, modal + have been, having been, to have been, there is said to be (`pasif5–6`);
  - was being + V3, had been + V3, would sebagai masa depan dari masa lampau, was about to (`tense7`). Panduan tense belum punya satu pun bentuk ini.
  - **Sudah dibereskan (2026-12-20):** langkah lanjutan untuk bentuk-bentuk di atas sudah ditambahkan ke panduan emphasis, modals, conditionals, dan passive. Panduan tense sekarang punya bagian Lanjutan tentang pasif dalam narasi, masa depan dilihat dari masa lalu, would vs used to, dan future continuous/perfect/perfect continuous. Yang masih belum diajarkan hanya "has been being built" (`pasif5`), yang memang jarang dipakai.
- **Soal yang levelnya di bawah C1.** Sekitar 14 dari 180 soal menguji bentuk B1–B2:
  - didn't need to (`modal7`), wajar sebagai pembanding needn't have;
  - would dalam kalimat laporan (`tense7`);
  - pasif gerund/infinitif dan present continuous passive (`pasif5`);
  - satu soal present simple passive (`pasif6`).

  Selain itu, 6 soal have/get something done (`pasif5`) tidak tercantum di C1 Core Inventory. Soal-soal ini dibiarkan karena hanya sebagian kecil set.

- **Kunci yang bisa diperdebatkan:** `pasif5` "has been being built" gramatikal, tapi jarang dipakai.

### Cek kunci jawaban (sampel 60 soal, 10 per set)

Agen terpisah mengerjakan sampel tanpa melihat kunci. Hasilnya, semua 60 soal punya tepat satu jawaban benar. Yang diperbaiki:

- dua pengecoh "would have + V3 … next year" yang masih diterima penutur asli diganti;
- satu soal ditambah penanda lampau ("last year");
- satu arti Indonesia diperbaiki;
- ejaan British di semua soal C1 diganti ke ejaan Amerika (burglarized, rumored, canceled, realize, apologized, gotten, honored).

### Rotasi latihan harian

Mulai 2026-12-28, rumus Bertanya hanya masuk rotasi latihan harian beginner dan pre (`BERTANYA_TERBATAS_MULAI` di `lib/rencana/latihan-harian.ts`). Hari-hari sebelumnya tetap memakai rotasi lama supaya checkpoint minggu berjalan tidak bergeser. Rotasi C1 sekarang berisi 6 set.
