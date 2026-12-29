# Simulasi tes: TOEFL ITP, TOEIC, IELTS, TOEFL iBT

Status: riset final 2026-12-23. Mock HP dan desktop untuk keempat tes disetujui pemilik 2026-12-23 (bagian 9). Agent dan aturan kerja sudah siap (bagian 7). Pemilik memberi aba-aba mulai 2026-12-23; pengerjaan lanjut otomatis sampai Tahap 4b.

## 1. Ringkasan

- **Urutan:** TOEFL ITP → TOEIC L&R → IELTS → TOEFL iBT.
- **Isi:** tiap tes punya **3 set** soal sejak pertama rilis (keputusan pemilik). Satu set = satu tes utuh yang jumlah soal, urutan bagian, jenis soal, dan waktunya sama dengan tes asli. Soalnya ditulis sendiri, tidak menyalin soal resmi.
- **Tujuan:** tiap tes punya daftar tujuan sendiri. Tujuan menentukan target skor, dan di IELTS juga versinya (Academic atau General Training).
- **Skor:** selalu berlabel "perkiraan".
- **Tanpa peninjau manusia** (keputusan pemilik). Gantinya pemeriksaan otomatis (bagian 6).

### Kenapa urutannya begini

| #   | Tes       | Alasan                                                                                                                | Yang baru dibangun                                                     |
| --- | --------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | TOEFL ITP | Dipakai kampus dan beasiswa dalam negeri. Semua pilihan ganda. Satu-satunya yang punya tabel skor resmi.              | Mesin ujian: timer, audio sekali putar, bacaan, hasil                  |
| 2   | TOEIC L&R | Dipakai rekrutmen kerja. Semua pilihan ganda, jadi memakai mesin yang sama.                                           | Foto, grafik, tandai soal, layar tinjau                                |
| 3   | IELTS     | Paling luas dipakai untuk studi dan pindah ke luar negeri, tetapi jenis soalnya paling banyak dan butuh penilaian AI. | Jawaban ketik, mencocokkan, denah; lalu penilaian Writing dan Speaking |
| 4   | TOEFL iBT | Peminatnya beririsan dengan IELTS. Penilaian AI dari IELTS dipakai ulang.                                             | Modul bertingkat, enam jenis tugas baru                                |

iBT secara teknis tidak lebih berat daripada IELTS. Ia di urutan terakhir karena alasan peminat; urutan 3 dan 4 bisa ditukar tanpa mengubah Tahap 1–2.

## 2. Spesifikasi tiap tes

"Asli" berarti dari sumber resmi. Pilihan kita sendiri ditandai **[pilihan kita]**.

### 2.1 TOEFL ITP Level 1: 140 soal, 115 menit

| Bagian                            | Waktu    | Isi satu set                                                                                                                                                                     |
| --------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Listening Comprehension        | 35 menit | Part A: 30 percakapan pendek, 1 soal tiap percakapan (no. 1–30). Part B: 2 percakapan panjang, 4 + 3 soal (no. 31–37). Part C: 3 kuliah/pembicaraan, 4 + 5 + 4 soal (no. 38–50). |
| 2. Structure & Written Expression | 25 menit | Structure: 15 kalimat rumpang (no. 1–15). Written Expression: 25 kalimat dengan 4 bagian bergaris bawah, pilih yang salah (no. 16–40).                                           |
| 3. Reading Comprehension          | 55 menit | 5 bacaan akademik, sekitar 320–390 kata, 8–11 soal tiap bacaan, total 50.                                                                                                        |

Aturan yang ditiru:

- Audio diputar sekali. **Pertanyaan hanya terdengar; yang tampil hanya 4 pilihan.** Di Part B dan C, pilihan untuk semua soal dari audio itu tampil sejak audio mulai, seperti di buku soal. Tidak ada catatan di Listening.
- Desktop menampilkan nomor baris bacaan. Di HP baris berubah mengikuti lebar layar, jadi soal yang menyebut "line 10" **ditulis dua versi:** nomor baris untuk desktop dan nomor paragraf untuk HP.
- Bagian berjalan satu arah. Kalau selesai lebih cepat, hanya bagian itu yang boleh diperiksa lagi.
- Salah tidak mengurangi nilai, dan ini ditulis di petunjuk.
- Jeda antar soal Listening tidak tertulis resmi. Dari panjang naskah tes resmi, sisa waktunya sekitar 18–22 detik per soal, termasuk petunjuk. **[pilihan kita]** jeda dihitung supaya bagian ini selesai tepat 35 menit.

Skor dari tabel resmi buku latihan ETS hlm. 141:

| Benar | Listening | Structure               | Reading |
| ----- | --------- | ----------------------- | ------- |
| 48–50 | 64–68     | –                       | 65–67   |
| 45–47 | 59–62     | –                       | 62–64   |
| 42–44 | 56–58     | –                       | 59–61   |
| 39–41 | 54–56     | (39–40 tidak tercantum) | 57–58   |
| 36–38 | 52–54     | 63–68                   | 55–56   |
| 33–35 | 51–52     | 59–61                   | 53–54   |
| 30–32 | 49–50     | 56–58                   | 51–52   |
| 27–29 | 48–49     | 53–55                   | 49–50   |
| 24–26 | 46–47     | 50–52                   | 47–48   |
| 21–23 | 45–46     | 48–49                   | 44–46   |
| 18–20 | 43–44     | 45–47                   | 41–43   |
| 15–17 | 40–42     | 42–44                   | 37–40   |
| 12–14 | 36–39     | 38–40                   | 31–35   |
| 9–11  | 32–33     | 32–36                   | 31      |
| 0–8   | 31        | 31                      | 31      |

- Total = jumlah tiga bagian × 10 ÷ 3, ditampilkan sebagai rentang. Contoh resmi untuk unit test: benar 28 / 30 / 39 → 48–49, 56–58, 57–58 → **537–550**.
- **[pilihan kita]** Structure 39–40 benar → 68, nilai tertinggi bagian itu.
- Tabel ini milik satu versi tes, jadi untuk soal kita tetap perkiraan.
- CEFR: 343 A2, 433 B1, 543 B2, 620 C1.

### 2.2 TOEIC Listening & Reading: 200 soal, 120 menit

| Bagian              | Waktu     | Isi satu set                                                                                                                                                                               |
| ------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Listening, 100 soal | ±45 menit | Part 1: 6 foto, 4 pernyataan yang hanya terdengar. Part 2: 25 tanya–respons, **3 pilihan**, semuanya hanya terdengar. Part 3: 13 percakapan × 3 soal. Part 4: 10 pembicaraan × 3 soal.     |
| Reading, 100 soal   | 75 menit  | Part 5: 30 kalimat rumpang. Part 6: 4 teks × 4 soal, termasuk memilih satu kalimat utuh. Part 7: 54 soal, terdiri dari 10 teks tunggal (29 soal) dan 5 kelompok teks ganda/tiga (25 soal). |

Aturan yang ditiru:

- Jeda resmi dari naskah contoh ETS: **5 detik** di Part 1–2, **8 detik** di Part 3–4, **12 detik** untuk soal bergrafik. Pertanyaan Part 3–4 tampil dan dibacakan.
- Sebagian Part 3 memakai tiga pembicara, grafik, atau pertanyaan maksud ucapan ("Why does the woman say …").
- Listening dijawab berurutan. Reading versi komputer (buku panduan 2026 hlm. 31–32): timer kanan atas yang bisa disembunyikan, "Mark item for review" di kiri bawah, Review/Back/Next di kanan bawah, dan layar tinjau berisi terjawab/belum/ditandai.
- Aksen asli: Amerika, Inggris, Kanada, Australia. Suara kita hanya Amerika dan Inggris.

Skor asli 5–495 per bagian, total 10–990. **ETS tidak menerbitkan tabel konversi.** Yang ditampilkan: jumlah benar, lalu rentang kasar buatan sendiri.

| Benar dari 100 | Rentang kasar per bagian **[pilihan kita]** |
| -------------- | ------------------------------------------- |
| 90–100         | 440–495                                     |
| 80–89          | 375–455                                     |
| 70–79          | 315–390                                     |
| 60–69          | 260–335                                     |
| 50–59          | 205–275                                     |
| 40–49          | 150–220                                     |
| 30–39          | 95–165                                      |
| 20–29          | 45–110                                      |
| 0–19           | 5–60                                        |

### 2.3 IELTS: sekitar 2 jam 45 menit

| Bagian                            | Waktu                       | Isi satu set                                                                                                                                           |
| --------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Listening, 40 soal                | ±30 menit + 2 menit periksa | 4 part × 10 soal: percakapan sehari-hari, monolog sehari-hari, diskusi pendidikan, kuliah.                                                             |
| Reading Academic, 40 soal         | 60 menit                    | 3 teks panjang, total 2.150–2.750 kata.                                                                                                                |
| Reading General Training, 40 soal | 60 menit                    | Teks pendek sehari-hari, 2 teks dunia kerja, 1 teks panjang; total 2.150–2.375 kata.                                                                   |
| Writing                           | 60 menit                    | Task 1 minimal 150 kata: Academic menjelaskan grafik/diagram, GT menulis surat dengan 3 poin. Task 2 minimal 250 kata: esai, bobotnya dua kali Task 1. |
| Speaking                          | 11–14 menit                 | Part 1 wawancara 4–5 menit. Part 2: 1 menit persiapan + bicara sampai 2 menit. Part 3 diskusi 4–5 menit.                                               |

Listening dan Speaking dipakai bersama oleh kedua versi; Reading dan Writing dibuat dua.

Aturan yang ditiru:

- Jenis soal: pilihan ganda, mencocokkan, denah/diagram, melengkapi formulir/catatan/tabel/bagan/kalimat, True/False/Not Given, Yes/No/Not Given, mencocokkan judul, jawaban singkat.
- Batas kata ("NO MORE THAN TWO WORDS AND/OR A NUMBER") dinilai. Salah eja berarti salah.
- Reading: bebas pindah soal, sorot teks, catatan, timer di layar. Writing: penghitung kata, tugas boleh dikerjakan dalam urutan apa pun.
- Layar desktop mengikuti tes latihan resmi IDP: kotak petunjuk per Part di atas, nomor soal per Part di bawah, panah sebelum/sesudah, dan halaman Review sebelum selesai (`IeltsTinjau`). Istilah di layar "Part", bukan "Passage", "Section", atau "Task".
- Setelah audio terakhir, Listening membuka halaman yang sama selama 2 menit (`IeltsPeriksa`).
- Timer di tengah atas menurut penjelasan IDP; tes latihannya tidak memakai waktu, jadi letaknya tidak bisa dilihat langsung. Timer berubah warna di 10 menit terakhir Reading dan Writing.
- Sorot teks: pilih teks, lalu menu kecil "Highlight" dan "Add note".
- Speaking Part 1 dan 3: rekaman mulai sendiri setelah pertanyaan. **[pilihan kita]** paling lama 30 detik di Part 1 dan 60 detik di Part 3, dan boleh lanjut lebih cepat.
- Lama waktu membaca soal sebelum audio tidak ditemukan angka resminya. **[pilihan kita]** 30 detik, dan 45 detik di Part 4.

Skor:

- Patokan resmi rata-rata: Listening 16→5, 23→6, 30→7, 35→8. Academic Reading 15→5, 23→6, 30→7, 35→8. GT Reading 15→4, 23→5, 30→6, 35→7. Nilai di antaranya ditampilkan sebagai rentang.
- Writing dan Speaking: 4 kriteria berbobot sama dari band descriptors resmi, dinilai AI.
- Band total = rata-rata empat bagian, dibulatkan ke setengah terdekat (.25 dan .75 naik).

### 2.4 TOEFL iBT (format sejak 21 Januari 2026): sekitar 90 menit

| Bagian             | Waktu                                      | Isi yang dikerjakan                                                                                      |
| ------------------ | ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Reading, 50 soal   | 21 + 9 menit                               | Modul 1 lalu modul 2 mudah atau sulit                                                                    |
| Listening, 47 soal | 18 + 7 menit (mudah) atau 11 menit (sulit) | Modul 1 lalu modul 2 mudah atau sulit                                                                    |
| Writing, 12 soal   | 23 menit                                   | Build a Sentence 10; Write an Email 7 menit; Academic Discussion 10 menit, minimal 100 kata              |
| Speaking, 11 soal  | ±8 menit                                   | Listen and Repeat 7 kalimat, 8–12 detik tiap jawaban; Interview 4 pertanyaan × 45 detik, tanpa persiapan |

Soal **berskor** per modul (manual teknis ETS, Tabel 1):

| Tugas                        | Modul 1 | Modul 2 mudah | Modul 2 sulit |
| ---------------------------- | ------- | ------------- | ------------- |
| Complete the Words           | 10      | 10            | 10            |
| Read in Daily Life           | 5       | 5             | 0             |
| Read an Academic Passage     | 5       | 0             | 5             |
| **Reading**                  | **20**  | **15**        | **15**        |
| Listen and Choose a Response | 8       | 7             | 3             |
| Conversation                 | 4       | 4             | 4             |
| Announcement                 | 4       | 4             | 0             |
| Academic Talk                | 4       | 0             | 8             |
| **Listening**                | **20**  | **15**        | **15**        |

Tes asli juga menyisipkan soal tanpa skor: sampai 15 di Reading dan 12 di Listening. Kita ikut menyisipkannya di modul 1 supaya jumlah dan waktunya sama:

- Reading modul 1 jadi 35 soal: Complete the Words 20, Daily Life 5, Academic 5, dan satu kelompok 5 soal lagi.
- Listening modul 1 jadi 32 soal: 12 respons, 6 percakapan, 6 pengumuman, 8 kuliah.
- Pembagian soal tanpa skor ini hasil hitungan kita, tetapi totalnya pas dengan rentang resmi tiap jenis tugas.
- Karena ada dua modul 2, satu set perlu ditulis sekitar 150 soal walaupun yang dikerjakan 120.

Aturan yang ditiru:

- Complete the Words: paragraf 70–100 kata, kalimat pertama utuh, lalu paruh akhir setiap kata kedua dihapus, 10 kata per paragraf.
- Audio sekali putar, catatan boleh. Tidak bisa kembali ke modul sebelumnya.
- Reading: satu jam per modul, boleh Back di dalam modul. Listening: **jamnya per soal** dan tidak ada Back; jam baru berjalan setelah audio selesai. Lamanya tidak tertulis resmi. **[pilihan kita]** 20 detik, supaya modul 1 (32 soal dan audionya) selesai sekitar 18 menit.
- Teks perintah mengikuti contoh resmi: "Choose the best response", "Make an appropriate sentence", daftar perintah di Email dan Academic Discussion.
- Batas masuk modul sulit tidak dipublikasikan. **[pilihan kita]** minimal 12 dari 20 soal berskor benar.

Skor asli: band 1–6 per bagian, kelipatan 0,5; total = rata-rata. Writing (email, diskusi) dan semua Speaking dinilai 0–5 dengan rubrik resmi. Tabel jumlah benar → band tidak dipublikasikan, jadi untuk Reading/Listening dipakai rentang kasar **[pilihan kita]**:

| Jalur sulit, benar dari 35 | Band  | Jalur mudah, benar dari 35 | Band  |
| -------------------------- | ----- | -------------------------- | ----- |
| 33–35                      | 5,5–6 | 30–35                      | 3,5–4 |
| 29–32                      | 5–5,5 | 23–29                      | 3–3,5 |
| 24–28                      | 4,5–5 | 15–22                      | 2–3   |
| 18–23                      | 4–4,5 | 8–14                       | 1,5–2 |
| 12–17                      | 3,5–4 | 0–7                        | 1–1,5 |

Padanan resmi band total ke skala lama 0–120: 6 = 114+, 5,5 = 107+, 5 = 95+, 4,5 = 86+, 4 = 72+, 3,5 = 58+, 3 = 44+.

Diputuskan saat pengerjaan (2026-12-24), karena sumber resminya tidak menyebut. Semuanya **[pilihan kita]**:

- Jam modul 2 baru berjalan setelah pelajar menekan "Mulai modul 2", di Reading dan Listening.
- Jalur mudah berarti paling banyak 11 benar di modul 1, jadi benarnya paling banyak 26. Baris 30–35 di tabel jalur mudah tidak akan tercapai.
- Kelompok 5 soal Reading tanpa skor boleh berupa Daily Life atau Academic Passage.
- Writing memakai tiga jam terpisah: Build a Sentence 6 menit, Email 7, Academic Discussion 10. Jam tugas berikutnya langsung berjalan begitu tugas sebelumnya ditutup.
- Speaking: waktu mengulang kalimat 8, 10, atau 12 detik menurut panjang kalimatnya; wawancara 45 detik.
- Poin Writing: Build a Sentence 10, Email 5, Discussion 5 (total 20). Speaking: 11 soal × 5 (total 55). Persentasenya jadi band: 95 → 5,5–6; 87 → 5–5,5; 78 → 4,5–5; 66 → 4–4,5; 54 → 3,5–4; 42 → 3–3,5; 30 → 2,5–3; 18 → 2–2,5; 7 → 1,5–2; di bawahnya 1–1,5.
- Tidak ada perintah lisan sebelum soal. Cek suara memakai contoh suara sendiri (`contoh.mp3`).
- Uji konsistensi iBT: nilai per tugas berupa bilangan bulat 0–5, jadi selisih tiap nilai paling banyak 1 dan selisih rata-rata Speaking paling banyak 0,5.
- Hasilnya (2026-12-24, `gemini-3.5-flash-lite`, tiap jawaban 5 kali): Email dan Discussion selalu sama (4, 4, dan 2 untuk jawaban lemah). Speaking **tidak lulus**: rata-rata wawancara berselisih 1,0 dan satu kalimat Listen and Repeat berselisih 2. `BAND_AI_IBT_TERUJI` tetap `false`. Hasil uji hanya berlaku untuk model yang diuji; ganti model berarti diuji ulang.

## 3. Tujuan per tes

Tafsiran: setelah memilih tes, pelajar memilih tujuannya. Tujuan mengubah **target skor, versi tes (IELTS), dan isi halaman hasil** (jarak ke target, bagian yang paling perlu dinaikkan). Tujuan **tidak** mengubah soal, karena tes aslinya juga sama untuk semua peserta: semua tujuan memakai 3 set yang sama. Khusus IELTS, tiap versi punya 3 set; Listening dan Speaking-nya sama, yang berbeda Reading dan Writing Task 1. Terpisah dari tujuan belajar (`const/tujuan.constant.ts`).

| Tes   | Tujuan                                                | Target                        | Keyakinan                                                                |
| ----- | ----------------------------------------------------- | ----------------------------- | ------------------------------------------------------------------------ |
| ITP   | Beasiswa S2 dalam negeri (LPDP 2026)                  | 500                           | Buku panduan resmi LPDP (28 Juli 2026), kriteria umum                    |
| ITP   | Beasiswa S3 dalam negeri (LPDP 2026)                  | 530                           | Buku panduan resmi LPDP (28 Juli 2026), kriteria umum                    |
| ITP   | Rekrutmen BUMN (KAI 2025, S1/D4)                      | isi sendiri                   | Angka KAI 2025–2026 hanya ada di berita (500 untuk S1/D4)                |
| ITP   | Syarat kampus                                         | isi sendiri                   | Beda tiap kampus                                                         |
| TOEIC | Rekrutmen S1/D4 · D3 · SMA (KAI 2025)                 | 500 · 345 · 260               | Berita, angka tahun lalu                                                 |
| TOEIC | Lamaran kerja atau kenaikan jabatan                   | isi sendiri                   | Beda tiap perusahaan                                                     |
| IELTS | S2 dalam negeri (LPDP) → Academic                     | 6,0                           | Buku panduan resmi LPDP (28 Juli 2026), kriteria umum                    |
| IELTS | S2 luar negeri (LPDP) → Academic                      | 6,5                           | Buku panduan resmi LPDP (28 Juli 2026), kriteria umum                    |
| IELTS | S3 luar negeri (LPDP) → Academic                      | 7,0                           | Buku panduan resmi LPDP (28 Juli 2026), kriteria umum                    |
| IELTS | Visa kerja Australia ("Competent") → Academic atau GT | 6 di **tiap** bagian          | Halaman resmi terbaca                                                    |
| IELTS | Pindah ke Kanada (Express Entry, CLB 7) → GT          | 6,0 di **tiap** bagian        | Halaman resmi terbaca (2026-12-24)                                       |
| iBT   | S2 dalam negeri (61) · S3 dalam negeri (70)           | 4                             | Skor lama dari buku panduan resmi LPDP; skala baru belum disebut di sana |
| iBT   | S2 luar negeri (80)                                   | 4,5                           | sama                                                                     |
| iBT   | S3 luar negeri (94)                                   | 5                             | Sumber berbeda-beda                                                      |
| Semua | Latihan saja / lainnya                                | tanpa target atau isi sendiri | –                                                                        |

- Band iBT dipilih satu tingkat aman di atas skor lama, karena satu band mencakup rentang lebar. Cara LPDP membaca skala baru belum ditemukan.
- Setiap angka tampil dengan sumber dan tahunnya, plus kalimat "cek syarat terbaru di situs resminya".
- Biaya: angka ini harus dicek ulang tiap tahun. Semuanya ada di satu file supaya mudah diganti.
- **Hasil cek 2026-12-24:** angka LPDP dibaca langsung dari [buku panduan LPDP](https://lpdp-belakang.kemenkeu.go.id/storage/programs/files/ytmhHBysrFB3ZatIElBjrUH6UrY4H7611K9dJCvV.pdf) edisi revisi 28 Juli 2026. Kriteria lain (CPNS/PNS/TNI/POLRI, afirmasi) punya angka yang lebih rendah untuk sebagian program. Situs resmi KAI tidak bisa dibuka, jadi tujuan BUMN memakai "isi sendiri"; TOEIC KAI di Tahap 2 mengikuti aturan yang sama.
- Semua angka LPDP dan KAI **wajib dicek ke dokumen resmi sebelum rilis**. Yang gagal dicek diganti "isi sendiri".

Contoh yang berguna di halaman tujuan: target ITP 500 kira-kira 30 benar di Listening, 24 di Structure, 30 di Reading.

## 4. Konsep pengerjaan

1. Pilih tes → pilih tujuan (hanya pertama kali, sesudahnya lewat "Ganti tujuan") → halaman set: pilih Set 1, 2, atau 3, lalu lihat isi, durasi, dan aturannya. Set pertama yang belum dikerjakan sudah terpilih.
2. Dua mode: **Ujian penuh** (semua bagian berurutan) dan **Per bagian** (satu bagian dengan waktu asli).
3. Cek suara sebelum Listening, cek mikrofon sebelum Speaking. Tiap part dibuka petunjuk singkat yang juga dibacakan di Listening (layar `Petunjuk`).
4. Selama ujian tidak ada jawaban benar, terjemahan, pelan-pelan, atau putar ulang.
5. Waktu habis → bagian ditutup dan jawaban terakhir disimpan. Selesai lebih cepat → Next di soal terakhir membuka konfirmasi berisi jumlah soal kosong dan sisa waktu (layar `SelesaiBagian`, `ToeicSelesai`, `IeltsSelesai`, `IbtSelesai`; di Writing berisi jumlah kata), karena bagian yang ditutup tidak bisa dibuka lagi. Listening ITP tidak memakainya, karena soalnya berganti sendiri.
6. Hasil: perkiraan skor, jarak ke target, benar per jenis soal, lalu pembahasan bahasa Indonesia per soal dengan transkrip. Untuk target per bagian (visa Australia, Kanada), yang dibandingkan tiap bagian, bukan totalnya. Mode Per bagian hanya menampilkan skor bagian itu (layar `ItpHasilBagian`, `ToeicSatuBagian`, `IeltsSatuBagian`, `IbtSatuBagian`). Patokannya: ITP = target ÷ 10 (500 → 50), TOEIC = target ÷ 2 (500 → 250), IELTS dan iBT = target itu sendiri. Writing dan Speaking punya tautan "Lihat catatan AI": IELTS memberi band per kriteria, iBT satu nilai 0–5 per tugas seperti rubrik ETS. Status set tetap "Belum" sampai ujian penuhnya selesai.
7. Set yang sudah selesai bisa dibuka lagi: pilih setnya, lalu "Lihat hasil" untuk hasil dan pembahasannya.

Yang sengaja berbeda dari tes asli:

- Boleh istirahat **di antara** bagian. Dua jam tanpa henti di HP tidak realistis; di dalam bagian waktu tetap berjalan.
- Kalau aplikasi tertutup di tengah bagian, waktu dan audio terus berjalan. Saat kembali, pelajar masuk di soal yang sedang diputar; soal yang lewat dihitung tidak dijawab. Biayanya: telepon masuk saat Listening bisa membuat beberapa soal terlewat.
- Penguji IELTS Speaking memakai pertanyaan tetap, tanpa pertanyaan susulan.

Jumlah set: **3 per tes sejak pertama rilis** (keputusan pemilik).

- Set yang diulang diberi tanda "ulangan", karena skornya bisa naik hanya karena hafal. Ini juga berlaku untuk ujian penuh yang salah satu bagiannya sudah pernah dikerjakan lewat mode Per bagian.
- Setelah ketiga set selesai, muncul "Mau set baru? Hubungi admin."
- Set baru tidak bisa dibuat langsung dari panel admin. Soalnya harus ditulis, lulus pemeriksaan bagian 6, dibuatkan audio, lalu dirilis bersama pembaruan aplikasi. Set itu lalu terbuka untuk semua pelajar, bukan hanya yang meminta.
- "Hubungi admin" di Simulasi berupa tombol WhatsApp (keputusan pemilik). Selama nomornya belum ada, tombolnya disembunyikan. Teks "Hubungi admin" di layar lain tetap tulisan.

## 5. Rancangan teknis

- **Soal:** satu file per set di `lib/simulasi/set/`, dimuat saat dibuka. Tidak lewat database, admin, atau pembuatan harian. Kunci jawaban bisa dilihat lewat alat pengembang browser; diterima karena ini latihan.
- **Audio:** MP3 jadi di `public/simulasi/<set>/`, dibuat di komputer lokal dengan sidecar `tts/`. Produksi tidak terbebani dan ujian tidak gagal karena TTS. Jeda diatur pemutar, bukan di dalam file. Perkiraan 5–9 MB per set, jadi 12 set sekitar 60–110 MB. Diunduh penuh sebelum Listening dimulai.
  - Batas: kalau total melewati ±100 MB, catat ukurannya di `STATUS.md` dan jangan menyentuh VPS; pemindahannya diputuskan pemilik. Dengan 3 set per tes, batas ini kemungkinan tercapai di Tahap 4.
- **Mesin baru di `components/features/simulasi/`.** Mesin `components/features/tests/` tidak dipakai ulang: tidak punya timer, bacaan, maupun lanjut setelah reload, dan mengubahnya berisiko merusak ujian level.
- **Timer:** menyimpan waktu selesai, bukan sisa detik, jadi tetap benar setelah reload atau layar mati. Layar dijaga menyala dengan Wake Lock bila didukung.
- **Ujian yang sedang berjalan** ikut token sejak 29 Des 2026 (progress key `simulasi_ujian`, permintaan pemilik), jadi bisa dilanjutkan di perangkat lain. Biaya: rekaman Speaking tetap di perangkat yang merekamnya.
- **Data baru:** progress key `simulasi` (hasil dan tujuan per tes) dan menu `simulasi`. Tidak menumpang di `exam`, karena versi lama aplikasi akan membuang data yang tidak dikenalnya.
- **Salah grammar** (ITP Structure, TOEIC Part 5) masuk Buku kesalahanku dengan sumber "Simulasi". Soal Listening/Reading tidak, karena tidak bisa diulang tanpa teksnya.
- **Penilaian AI (mulai Tahap 3b):** satu endpoint BE, pola sama dengan `check-sentences.service.ts`: cek menu → kuota → Gemini → validasi → kuota kembali bila gagal. Hanya Gemini. Suara dikirim langsung ke Gemini, bukan lewat `stt`, supaya VPS tidak terbebani dan kelancaran bisa dinilai.

## 6. Pemeriksaan soal otomatis (pengganti peninjau)

Set hanya boleh rilis bila semuanya lulus.

1. **Tes struktur** (unit test, juga membandingkan antar set): jumlah soal per bagian, jumlah pilihan (3 di TOEIC Part 2, 4 di tempat lain), satu kunci, sebaran kunci A–D 15–35%, tidak ada soal atau pilihan kembar, panjang bacaan, batas kata, aturan Complete the Words, semua file audio ada.
2. **Dijawab tanpa kunci:** AI lain mengerjakan semua soal tanpa melihat kunci. Jawaban berbeda → soal ditulis ulang.
3. **Dijawab tanpa bacaan/audio:** soal Reading/Listening yang tetap bisa dijawab benar secara konsisten ditulis ulang.
4. **Keaslian:** frasa panjang dicocokkan dengan contoh resmi yang dipakai saat riset; tidak boleh ada yang sama.
5. **Audio:** ditranskrip ulang dan dibandingkan dengan naskah.
6. **Foto TOEIC:** model lain memilih pernyataan yang benar dari gambarnya; harus sama dengan kunci.

Batasnya: ini menangkap kunci salah dan soal ambigu, tetapi **tidak menjamin tingkat kesulitannya sama** dengan tes asli.

## 7. Rencana kerja

### Aturan kerja

Ditulis pemilik 2026-12-23. "Gw" = pemilik; koordinator = sesi utama. Agent ada di `.claude/agents/`.

**Alur soal**

- penulis-soal → script cek struktur → penjawab-buta → editor-soal → audio.
- Soal yang ditulis ulang wajib melewati semua cek lagi. Setelah 3 putaran
  masih gagal, buang dan ganti dengan soal baru bertopik lain.
- Selesaikan Set 1 sampai lulus sebelum menulis Set 2 dan 3.

**Lanjut otomatis**

- Kerjakan Tahap 1a sampai 4b berurutan. Setelah satu tahap selesai dan lulus
  semua cek, langsung lanjut ke tahap berikutnya tanpa konfirmasi.
- Tahap dianggap lulus hanya kalau test benar-benar dijalankan dan berhasil.
  Jangan melonggarkan, melewati, atau menghapus test supaya lulus.
- Mesin, alur soal, dan agent dari TOEFL ITP dipakai lagi untuk tes
  berikutnya; tambahkan hanya bagian yang belum ada.
- Tiap tahap selesai: centang di RENCANA.md dan perbarui STATUS.md, supaya
  sesi baru bisa melanjutkan dari titik terakhir.
- Kalau butuh sesuatu dari gw, catat di STATUS.md bagian "Perlu dari pemilik",
  pakai pilihan aman di bawah, lalu lanjut:
  - Nomor WhatsApp belum ada: sembunyikan tombolnya.
  - Angka tujuan gagal dicek ke sumber resmi: ganti "isi sendiri".
  - Uji di HP asli: catat sebagai belum dilakukan, jangan ditulis lulus.
  - Foto TOEIC: pakai foto berlisensi bebas dan catat sumber serta
    lisensinya. Jangan memakai layanan berbayar.
  - Audio melewati 100 MB: catat ukurannya, jangan menyentuh VPS.
- Berhenti hanya kalau sebuah masalah menghalangi tahap berikutnya dan tetap
  gagal setelah 3 cara berbeda. Laporkan penyebab dan yang sudah dicoba.

**Branch**

- Satu branch per repo, namanya feat/simulasi-tes, dipakai sampai keempat tes
  selesai. Jangan membuat branch baru per tahap atau per tes.
- Jangan push, membuat PR, merge ke main, atau menyentuh produksi kecuali gw
  minta. Migrasi hanya dijalankan di database lokal.
- Setiap satu tes selesai, catat hash commit terakhirnya di STATUS.md sebagai
  titik siap merge, lalu langsung lanjut. Tes yang belum selesai tidak boleh
  tampil di aplikasi.
- Sebelum mulai tes berikutnya, gabungkan main terbaru ke branch ini.

**Commit**

- Commit bertahap: satu commit untuk tiap bagian kecil yang selesai dan lulus
  cek (typecheck, lint, dan test terkait).
- Hanya koordinator yang commit, bukan subagent. Masukkan hanya file milik
  tugas itu. Perubahan FE dan BE di-commit di repo masing-masing.
- Commit atas nama gw memakai identitas git yang sudah ada; jangan mengubah
  git config. Jangan menambahkan Co-Authored-By atau menyebut Claude/AI
  sebagai pembuat di pesan commit maupun PR.
- Format conventional commit dengan subjek huruf kecil. Jangan melewati hook
  dengan --no-verify.

**Rincian pelaksanaan**

- Izin push dari pemilik (2026-12-23): setelah BE dan FE selesai semua dan tinggal diuji pemilik, push `feat/simulasi-tes` di kedua repo ke GitHub. Jangan merge ke `main`, dan jangan membuat PR kecuali diminta. Sebelum itu belum boleh push.
- Buka sesi dari `goodenglish-fe` dengan `goodenglish-be` sebagai folder tambahan (`--add-dir ../goodenglish-be`), karena agent hanya dibaca dari folder tempat sesi dibuka.
- Batas tiap agent dijaga `.claude/hooks/jaga.mjs`. Penjaga ini mencegah kekeliruan, bukan pengaman mutlak: koordinator tetap memeriksa `git log` dan `git status` di kedua repo setelah tiap agent. Keenam penjaga sudah dicoba sungguhan 2026-12-23 dan bekerja. Kalau sesi terbuka di folder lain, agent bisa dipanggil dari folder FE dengan `claude -p --agent <nama> --add-dir ../goodenglish-be`.
- Koordinator menjalankan cek struktur, membuat file tanpa kunci, menyimpan laporan agent, dan membuat audio dengan sidecar `tts/`. File kerjanya di `docs/simulasi-tes/cek/` (tidak masuk Git).
- penjawab-buta hanya bisa membaca `docs/simulasi-tes/cek/buta/`. Isi folder itu hanya file untuk putaran yang sedang berjalan, dan tiap putaran memakai panggilan agent baru, supaya putaran tanpa bacaan tidak melihat bacaannya.
- Soal yang benar dijawab tanpa bacaan ditulis ulang hanya kalau alasannya memang bisa ditemukan tanpa bacaan. Tebakan acak saja sudah benar 25%.

### Tahap 0: UI/UX

- [x] Mock layar HP dan desktop (bagian 9).
- Selesai: disetujui pemilik 2026-12-23.

### Tahap 1: TOEFL ITP

- [x] **1a. Bentuk data dan skor.** Tipe set, pemeriksa struktur, tabel skor, daftar tujuan. → Unit test: contoh resmi menghasilkan 537–550; set rusak ditolak.
- [x] **1b. Mesin ujian dengan set contoh kecil.** Timer, bagian satu arah, pemutar audio, lanjut setelah reload, hasil. → Unit test timer; e2e: mulai, reload, waktu habis, hasil.
- [x] **1c. Data dan akses.** BE: dua enum dan migrasi, termasuk membuka menu untuk token lama dalam migrasi terpisah. FE: key dan menu baru di semua daftar terkait, gabung data dua perangkat. → `pnpm test` di kedua repo; migrasi dicoba di database lokal dengan `prisma migrate deploy`.
- [x] **1d. ITP Set 1, 2, 3.** 3 × 140 = 420 soal, pembahasan, audio. Set 1 diselesaikan sampai lulus pemeriksaan dulu, baru Set 2 dan 3 ditulis, supaya kesalahan cara menulis tidak terulang tiga kali. → Semua pemeriksaan bagian 6 lulus di tiap set, dan tidak ada soal yang sama antar set.
- [x] **1e. Siap rilis.** Cek ulang angka tujuan ke sumber resmi, catatan merek, peta `areas/simulasi.md`, STATUS dan CHANGELOG. → Uji satu set penuh (115 menit) di HP Android dan iPhone asli dicatat "belum dilakukan" di `STATUS.md` sampai pemilik mengerjakannya; tidak menahan tahap berikutnya.
- BE dirilis lebih dulu daripada FE, karena FE baru mengirim key yang harus dikenal BE.

### Tahap 2: TOEIC L&R

- [x] **2a.** Foto, grafik (HTML/SVG, bukan gambar), tandai soal, layar tinjau. → Unit test dan e2e.
- [x] **2b.** TOEIC Set 1, 2, 3: 3 × 200 = 600 soal, 18 foto, audio dengan jeda 5/8/12 detik. → Pemeriksaan bagian 6; Listening tiap set selesai dalam 43–47 menit.
- [x] **2c.** Siap rilis seperti 1e.

### Tahap 3: IELTS

- [x] Mock dicocokkan dengan tes latihan resmi IDP (2026-12-23).
- [x] **3a. Listening dan Reading** (Academic dan GT): jawaban ketik dengan batas kata, mencocokkan, denah SVG, sorot dan catatan. → Unit test penilai jawaban ketik; ketiga set lulus pemeriksaan.
- [x] **3b. Writing dan Speaking,** 3 set: endpoint penilaian, kuota, rekaman 2 menit (sekarang maksimal 60 detik). → Uji konsistensi: jawaban contoh yang sama dinilai 5 kali, selisih band paling banyak 0,5. Bila gagal, yang ditampilkan hanya komentar per kriteria tanpa angka.
- [x] **Uji konsistensi 3b dijalankan** (2026-12-24, `gemini-3.5-flash-lite`, tiap jawaban 5 kali) dan **tidak lulus**: Task 1 Academic dan Task 2 paling banyak berselisih 0,5, tetapi kosakata di Task 1 General serta kosakata dan grammar di Speaking berselisih 1,0. Rata-rata bandnya tidak pernah lebih dari 0,5. `BAND_AI_TERUJI` di `lib/simulasi/skor-ielts.ts` tetap `false`, jadi band Writing, Speaking, dan total tidak tampil.

### Tahap 4: TOEFL iBT

- [x] **4a.** Reading dan Listening dengan dua modul, 3 set. → Unit test pemilihan modul di 11 dan 12 benar.
- [x] **4b.** Writing dan Speaking 3 set dengan rubrik 0–5, memakai pola endpoint 3b. → Uji konsistensinya dijalankan dan belum lulus di Speaking (hasilnya di bagian 2.4), jadi hanya catatan AI yang tampil.
- [x] Format dicek ulang di situs ETS (2026-12-24): jumlah soal (50/47/12/11), waktu (30/29/23/8 menit), dan skala skornya sama. Rincian per tugas dan modul tetap dari dokumen spesifikasi PDF, karena halaman webnya tidak memuatnya. Letak Next dan timer tetap tidak disebut.

### Setelah rilis: set baru atas permintaan

- [ ] Pelajar menghubungi admin, lalu set baru dikerjakan dengan langkah yang sama seperti 1d. Dahulukan tes yang paling banyak diminta.

Tidak dikerjakan: PTE, Duolingo, Cambridge, versi TOEIC adaptif, pengawasan anti-curang, sertifikat.

## 8. Risiko dan hal yang belum pasti

- **Beban terbesar adalah menulis soal,** bukan kode: dengan 3 set per tes jumlahnya 420 (ITP), 600 (TOEIC), sekitar 375 (IELTS), dan sekitar 450 (iBT), total sekitar 1.845 soal. Akibatnya setiap tes rilis lebih lama daripada kalau mulai dengan 1 set.
- **Skor bisa meleset.** Hanya ITP yang punya tabel resmi. TOEIC dan iBT memakai rentang buatan sendiri yang belum divalidasi.
- **Penilaian AI untuk esai** di penelitian hanya cocok sedang dengan penilai manusia, jadi selalu berlabel perkiraan.
- **Aksen** Australia, Kanada, dan Selandia Baru tidak tersedia.
- **Merek:** ETS melarang logo dan soal aslinya, dan meminta catatan "This product is not endorsed or approved by ETS." IELTS (dicek 2026-12-24): [pernyataan resminya](https://ielts.org/legal/ielts-copyright-and-trade-mark-statement) melarang memakai merek dan logo IELTS tanpa izin serta menyalin materinya, dan tidak membahas tes latihan pihak ketiga. Halaman hukum Cambridge dan IDP tidak bisa dibaca. Jadi: tanpa logo, tanpa soal resmi, nama "IELTS" hanya untuk menyebut tes yang dilatih, dan ada catatan bahwa simulasi ini tidak dibuat atau disetujui pemilik IELTS. Risikonya tidak hilang; keputusan merilis ada di pemilik.
- **Visa Australia di iBT: dihapus (keputusan pemilik).** Visa memakai tes terpisah, "TOEFL iBT Australia" (sekitar 2 jam), bukan iBT biasa. Sejak 21 Januari 2026 pesertanya harus memilih "Taking TOEFL for Australia" saat mendaftar. Penggantinya satu kalimat di layar tujuan: "Untuk visa Australia, tesnya TOEFL iBT Australia, bukan yang ini. Kamu bisa berlatih lewat IELTS." Yang belum terbaca di sumber resmi: apakah skala baru 1–6 benar-benar ditolak. Padanan skor per bagian ternyata ada di [ETS](https://www.ets.org/toefl/institutions/ibt/compare-scores.html), jadi bisa dipakai untuk tujuan lain.
- **Belum terverifikasi:** dokumen resmi KAI, syarat IELTS untuk visa Inggris, jeda resmi Listening ITP dan IELTS, cara instansi Indonesia membaca skala baru iBT.

## 9. Keputusan UI/UX

Mock: <https://claude.ai/artifact/BVEsCn5hvHH9YLDUtfRMeQ> (HP dan desktop, keempat tes). Salinan dan cara mengubahnya: [mock/README.md](mock/README.md). Disetujui pemilik 2026-12-23.

1. **Letak:** menu sendiri di grup Latihan; di HP lewat Lainnya.
2. **Halaman depan:** empat tes sejajar. Saat rilis pertama hanya tes yang sudah jadi yang tampil, tanpa daftar "segera hadir" (layar `BerandaItp`).
3. **Saat ujian:** warna dan komponen GoodEnglish, sedangkan isi, aturan, dan urutan layar mengikuti tes asli. Desktop TOEIC dan IELTS dicocokkan dengan sumber resmi. iBT dicocokkan isi, perintah, dan susunan kiri-kanannya; letak persis Next dan timer tidak ada di dokumen ETS. ITP tes kertas, jadi susunannya sendiri. iBT memakai bola suara, bukan foto pembicara, gambar tempat, dan video pewawancara seperti aslinya: gambarnya tidak dibutuhkan untuk menjawab, dan membuatnya menambah puluhan foto dan video. Layar HP susunan sendiri. Ke pelajar cukup ditulis "jumlah soal, urutan, dan waktunya mengikuti tes asli", jangan bilang tampilannya sama. Semua teks di layar soal berbahasa Inggris; cek suara, jeda, dan hasil berbahasa Indonesia.
4. **Bacaan di HP:** teks di atas, soal di panel bawah yang dibuka dan ditutup dengan satu tombol (tidak ditarik).
5. **Menulis di HP:** tab Task dan Your answer, supaya kotak jawaban tetap terlihat saat keyboard terbuka.
6. **Listening di HP:** pilihan jawaban tepat di bawah audio di semua tes. TOEIC Part 3–4: tiga soal memakai tab, dan bisa dibaca dulu selama audio berjalan. ITP Part B dan C: semua soal ditumpuk; soal yang sedang ditanyakan diberi bingkai dan layar pindah sendiri ke sana (layar `ItpKuliahTanya`).
7. **Kartu set** memakai gaya `Pilihan` (Ganti tujuan belajar): gambar di atas, judul, status, tanda pilih. Gambarnya menunjukkan keadaan set: lembar kosong dengan pensil kalau belum, lembar terisi dengan bintang kalau sudah selesai. Tiga kartu tetap sejajar di HP. Daftar bagian di bawahnya memakai ikon berwarna per keterampilan; bilah waktu hanya ada di halaman depan dan layar jeda.
8. **Komponen yang dipakai ulang:** `Pilihan`, `PlayPulse`, `AnswerOption`, `WordTile`, `Tabs`, `Select`, `Sheet`, `ProgressBar`, `ConfirmDialog`, dan tombol rekam Main peran. Yang baru hanya timer, daftar nomor soal, dan panel soal di HP.
9. **Sudut kotak dan tombol di HP sama dengan desktop** (6 px, kartu 10 px; keputusan pemilik). Layar HP lain di aplikasi masih memakai 14 px dan 18 px (`app/globals.css`), dan tetap begitu: sudut kecil hanya untuk Simulasi (keputusan pemilik).
10. **Tombol bawah di HP sama di ITP, TOEIC, dan iBT:** daftar nomor atau Review di kiri kalau ada, lalu panah kembali dan Next di kanan. Panah kembali hanya muncul kalau tesnya membolehkan. IELTS berbeda karena pelajar perlu lompat antar bacaan.
11. **Belum digambar:** tema Gelap, Retro, dan Buku tulis. Dicek saat Tahap 1b.

## 10. Sumber

- TOEFL ITP: [handbook](https://www.br.ets.org/content/dam/ets-org/pdfs/toefl-itp-test-taker-handbook.pdf), [buku latihan resmi dengan dua tes dan tabel skor](https://www.ets.org/s/toefl-itp/l1v3_ebook/itp-practice-test-level-1-volume-3-ebook.pdf)
- TOEIC: [format](https://www.iibc-global.org/english/toeic/test/lr/about/format.html), [handbook 2026](https://www.prf.jcu.cz/images/PRF/fakulta/katedry/ojz/public-test-centre/mezinarodni-zkousky/toeic/toeic-lr_examineehandbook_2026.pdf), [contoh tes ETS dengan naskah dan jeda](https://www.mx.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-sample-test.pdf)
- IELTS: [format](https://ielts.org/take-a-test/test-types/), [cara skor](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail), [perubahan ke komputer](https://ielts.org/news-and-insights/updates-to-ielts-test-delivery), [tes latihan komputer IDP](https://ielts.idp.com/mauritius/prepare/ielts-computer-based-practice-test), [cara kerja layar tes](https://ielts.idp.com/prepare/article-how-computer-delivered-ielts-works)
- TOEFL iBT: [isi tes](https://www.ets.org/toefl/test-takers/ibt/about/content.html), [ikhtisar dan rubrik](https://www.eu.ets.org/pdfs/toefl/toefl-ibt-test-overview.pdf), [tes latihan 1](https://www.ets.org/content/dam/ets-india/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf), [spesifikasi 2026](https://www.in.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-test-specifications-2026.pdf), [manual teknis RR-25-12](https://rr.ets.org/index.php/etsrr/article/view/28)
- Tujuan: [LPDP di IDP](https://www.idp.com/indonesia/blog/minimum-toefl-pte-ielts-requirement-lpdp-scholarship/?lang=en), [LPDP di Itera](https://blog.itera.ac.id/syarat-beasiswa-lpdp-2026-tahap-2-skor-toefl-format-esai-dan-tips-lolos-seleksi/), [KAI di Tirto](https://tirto.id/apakah-rekrutmen-kai-2025-boleh-pakai-toefl-preparation-hgJu), [Australia](https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/competent-english), [Kanada](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html)
- Merek: [ETS](https://www.ets.org/legal/trademarks.html)
