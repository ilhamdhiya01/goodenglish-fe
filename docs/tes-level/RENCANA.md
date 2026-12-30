# Tes level

Halaman publik `/tes-level`: 20 soal yang mengikuti jawaban, tanpa login, dan
hasilnya rentang dua level. Diputuskan 30 Desember 2026.

Mock: https://claude.ai/artifact/6ReMPob3PbK7isewKVRSmG

Sumber ditandai **F** (penelitian yang dibaca langsung), **A** (hanya
abstraknya), dan **P** (halaman produk atau lembaga resmi yang dibuka). Yang
tanpa tanda adalah pertimbangan sendiri.

## Keputusan

| Hal              | Keputusan                                                                |
| ---------------- | ------------------------------------------------------------------------ |
| Isi              | 20 soal: 8 bahasa, 7 membaca, 5 mendengar, urutannya diselang-seling     |
| Bank             | 100 soal buatan sendiri, 25 di antaranya bersuara                        |
| Bentuk           | Semua pilihan ganda, empat pilihan, urutan pilihannya diacak             |
| Tidak tahu       | Satu tombol: "Belum tahu, lewati", berubah jadi "Lanjut" setelah memilih |
| Suara            | Rekaman siap pakai, paling banyak diputar dua kali. Bisa diganti bacaan  |
| Benar atau salah | Baru terlihat di akhir, lengkap dengan pembahasan                        |
| Hasil            | Dua level berurutan yang paling mungkin, misalnya A2–B1                  |
| Tidak jelas      | 7 benar atau kurang: levelnya tidak disebut                              |
| Ditinggal        | Jawabannya disimpan di browser, bisa dilanjutkan                         |
| Ulang            | Soal yang pernah tampil tidak dipakai lagi selama masih ada yang lain    |
| Setelahnya       | Mulai belajar dari level bawah rentang                                   |

Yang berubah dari mock pertama:

- Jenis soal di mock ada tujuh, sekarang tiga bagian dengan satu cara menjawab.
  Orang tidak perlu belajar cara baru di tiap soal, dan tombolnya selalu sama.
- Kartu bergambar untuk dibagikan diganti menu berbagi HP. Pesannya singkat dan
  tautannya punya gambar pratinjau. Tidak ada gambar yang mirip sertifikat.
- Tombol lewati dan lanjut jadi satu, supaya di HP tidak ada dua tombol di bawah.

## Kenapa rentang, bukan satu level

- Dengan 20 soal, satu level pasti hanya tepat sekitar 75% di simulasi yang
  tingkat soalnya sempurna. Rentang dua level memuat level aslinya 98%.
- Standar pengujian pendidikan menganjurkan hasil ditampilkan dengan bahasa
  sederhana bersama ketepatannya, misalnya sebagai rentang (**F**, Standards for
  Educational and Psychological Testing 2014, standar 6.10).
- Tes adaptif bahasa Inggris buatan guru dengan 112 sampai 144 soal tepat sama
  dengan penilaian gurunya sekitar 40%, dan 48% lagi meleset satu level (**F**,
  [Burston dan Neophytou 2014](https://files.eric.ed.gov/fulltext/EJ1055210.pdf)).
- EF SET menyebut tes singkatnya "rough estimate", dan Cambridge menyebut
  miliknya "only a guide and not proof" (**P**,
  [efset.org/faq](https://efset.org/faq/),
  [Cambridge](https://www.cambridgeenglish.org/test-your-english/)).

## Memilih soal

- Skala dan batas level memakai angka yang dipakai Global Scale of English:
  A1 −4,29, A2 −3,23, B1 −1,23, B2 0,72, C1 2,80 sampai 3,90 (**F**,
  [de Jong dkk. 2016](https://www.pearson.com/content/dam/one-dot-com/one-dot-com/english/TeacherResources/GSE/GSE-WhitePaper-Developing-LOs.pdf)).
  Angka itu dari penilaian guru atas daftar kemampuan, bukan dari soal ini, jadi
  hanya titik awal.
- Pembukanya setingkat A2. Sesudahnya dipilih soal yang tingkatnya paling dekat
  dengan perkiraan sementara, sedikit di bawahnya supaya tidak melelahkan.
- Perhitungannya memasukkan peluang menebak 25%, dan dibuat lebih landai (0,86)
  karena tingkat soal hanya perkiraan (**F**,
  [Fink dkk. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11947018/)).
- Dilewati dihitung sama dengan keliru. Rata-rata hasilnya hampir sama dengan
  orang yang menebak.

## Simulasi

`node --experimental-strip-types docs/tes-level/simulasi.mjs`, 1.500 orang
buatan tiap keadaan dan 3.000 untuk yang menebak:

| Keadaan                                | Rentang memuat level aslinya | Belum kelihatan |
| -------------------------------------- | ---------------------------- | --------------- |
| Tingkat soal tepat                     | 97,8%                        | 0,9%            |
| Tingkat soal meleset acak 0,8          | 97,6%                        | 0,7%            |
| Tingkat soal meleset acak 1,2          | 96,7%                        | 0,6%            |
| Semua soal lebih susah 0,7             | 94,0%                        | 3,2%            |
| Semua soal lebih gampang 0,7           | 92,3%                        | 0,1%            |
| Bacaan dan suara gampang ditebak (45%) | 91,7%                        | 0,3%            |
| Semua yang tidak tahu dilewati         | 96,9%                        | 3,9%            |
| Tes ketiga di browser yang sama        | 96,7%                        | 1,1%            |

Meleset dua level atau lebih paling banyak 0,3%. Orang yang menebak asal: 90,4%
"belum kelihatan", 6,4% A1, 3,1% A1–A2, 0,1% A2–B1.

Ini menguji hitungannya, bukan soalnya. Jangan dipakai sebagai klaim ketepatan.

## Soal

|           | A1  | A2  | B1  | B2  | C1  | Jumlah |
| --------- | --- | --- | --- | --- | --- | ------ |
| Bahasa    | 7   | 9   | 9   | 9   | 6   | 40     |
| Membaca   | 6   | 8   | 8   | 7   | 6   | 35     |
| Mendengar | 4   | 6   | 6   | 5   | 4   | 25     |
| Jumlah    | 17  | 23  | 23  | 21  | 16  | 100    |

- Pertanyaan membaca dan mendengar memakai bahasa Indonesia, supaya yang diuji
  bacaannya dan bukan pertanyaannya.
- Pemeriksa pertama menjawab 100 soal tanpa kunci: 100 sama dengan kunci, 10
  soal diperbaiki karena kalimatnya kurang jelas. Pemeriksa kedua dari model
  lain: 100 sama, 3 kalimat dirapikan. Keduanya AI, bukan orang.
- Jawaban benar jadi pilihan terpanjang di 19 soal dan terpendek di 11 soal.
  Kalau acak, masing-masing sekitar 25.
- Pemeriksa juga menebak soal membaca dan mendengar tanpa bacaannya. Versi
  pertama tertebak 54 dari 60, jadi pengecohnya ditulis ulang. Sekarang 27 dari
  60 untuk model besar dan 13 dari 60 untuk model kecil (acak = 15).
- 25 rekaman dibuat dengan Supertonic, model suara aplikasi, lalu didengarkan
  oleh pengenal suara. Bedanya hanya cara menulis angka dan ejaan (colour).
  "cough" diganti "sore throat" karena diucapkan seperti "cuff".

## Hubungan dengan tes penempatan

Tes penempatan di dalam aplikasi tidak berubah: 10 soal per level dari materi
aplikasi, dan hasilnya langsung menentukan level dan minggu. Tes level hanya
perkiraan sebelum masuk.

Kalau pelajar baru membuka aplikasi di browser yang sama, layar pembukanya
memilihkan level bawah dari rentangnya dan menyebut alasannya. Bisa diganti, dan
tes penempatan tetap ditawarkan. Level yang tidak dibuka tokennya tidak
dipilihkan.

## Data

Jawaban dan hasil hanya ada di browser (`ge-tes-level`). Tidak ada yang dikirim
ke backend, dan tidak ada hitungan baru. Halaman privasi menyebutnya.

## Belum teruji

- Tingkat kesulitan soal pada orang sungguhan. Paling berguna: 10 sampai 20
  orang yang tahu skornya (IELTS, TOEFL, atau EF SET) mengerjakan, lalu dilihat
  apakah hasilnya selalu ketinggian atau kerendahan.
- C2 dan di bawah A1 tidak dibedakan. "B2–C1" bisa berarti lebih tinggi.
- Hasil tes kedua yang naik belum tentu berarti kemampuannya naik.

## Tugas

1. Bank soal dan perhitungannya, dengan tes.
2. Rekaman soal dengar dan skripnya.
3. Halaman tes, dari pembuka sampai hasil.
4. Halaman publik: rute, sitemap, privasi, dan pratinjau tautan.
5. Tautan di landing. "Coba gratis" tetap ajakan utamanya.
6. Saran level di layar pembuka aplikasi.
7. E2E dan catatan proyek.
