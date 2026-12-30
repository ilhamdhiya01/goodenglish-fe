# Ngobrol Live

Obrolan suara langsung dengan AI: pilih topik, bicara bergantian paling lama
5 menit, lalu dapat catatan koreksi. Mock: [canvas](https://claude.ai/artifact/9b1Pk1nQhkmkzbBy2sQrs4).

**Sudah bisa ngobrol di laptop** lewat `/ngobrol`: suara dua arah, menyela, waktu,
jeda, menyambung lagi, akhiri, teks kedua pihak, Arti, Ulangi, Bantu aku, catatan, dan riwayat. Semua layarnya ada dengan isi contoh di
`/dev/ngobrol`.

## Lingkup

- `lib/ngobrol/`: mesin obrolannya (`obrolan.ts`: izin, giliran, waktu),
  sambungan ke Google (`google.ts`), mikrofon dan pengeras suara (`suara.ts`), kapan pelajar mulai
  dan selesai bicara (`telinga.ts`), gema suara AI (`gema.ts`), teks ucapan pelajar selagi bicara (`langsung.ts`) dan dari
  rekamannya (`tulisan.ts`), teks tiap keadaan (`tampilan.ts`), tipe data
- `const/ngobrol.constant.ts`: topik dan kalimat "Coba pakai"
- `app/(main)/ngobrol/`: menunya di aplikasi
- `services/ngobrol.service.ts`: panggilan ke BE
- `lib/hooks/ngobrol/`: jatah minggu ini, obrolan yang sedang berjalan, dan arti
  serta awalan jawaban (`useBantuanNgobrol.ts`), catatan (`useCatatanNgobrol.ts`),
  dan riwayat (`useRiwayatNgobrol.ts`)
- `stores/useNgobrolStore.ts`: pengaturan, ikut token (progres `pengaturan`)
- `components/features/ngobrol/`: akarnya `NgobrolPage.tsx`; `Depan.tsx` (pilih topik), `LembarAtur.tsx`,
  `Riwayat.tsx`, `JatahHabis.tsx`, `CaraNgobrol.tsx` (sebelum izin mikrofon),
  `Halangan.tsx` (mikrofon, browser, atau sambungan bermasalah),
  `LayarObrolan.tsx`, `BantuAku.tsx`, `CatatanObrolan.tsx`; bagian bersamanya
  di `Potongan.tsx`
- `app/dev/ngobrol/`: ke-34 layar dengan isi contoh, hanya di development.
  `/dev/ngobrol` menampilkan daftarnya, `?layar=<nama>` membuka satu layar
- `components/dev/NgobrolContoh.tsx`: layar contohnya
- `components/dev/ngobrol-contoh.ts`: isi contohnya
- `../goodenglish-be/src/modules/ngobrol/`: jatah, izin sekali pakai ke Gemini
  Live, dan hitungan waktu

## Aturan dan keputusan

- Yang memutuskan kapan AI menjawab atau berhenti disela adalah Google, tetapi ia
  hanya menerima suara selagi `telinga.ts` mendengar pelajar bicara (ditambah 0,5
  detik sebelumnya); selain itu sunyi. Tanpa ini suara AI dari speaker HP dan
  orang di sekitar dikira ucapan pelajar. Yang ditulis sama dengan yang dikirim.
- `gema.ts` belajar sekeras apa suara AI di mikrofon. Menyela harus dua kali
  lebih keras dari itu; kalau gemanya besar, menyela dengan mengetuk bola.
- Berhenti di tengah kalimat (`mikir.ts` melihat teksnya: belum ada titik, atau
  berakhir dengan "because", "let me think", dan sejenisnya): AI menunggu 3 detik
  lebih lama (`MIKIR_MS`). Selama itu Google tidak dikirimi apa-apa, karena ia
  menghitung diam dari suara yang diterimanya. Saat pelajar lanjut, hanya 0,12
  detik sebelumnya yang ikut dikirim (`AWAL_LANJUT_MS`); dengan 0,5 detik AI
  menyahut tepat saat pelajar lanjut kalau pilihan tunggunya 1 detik. Tanpa teks
  langsung (jatah Google habis), lamanya kembali seperti biasa.
- Ada ucapannya tetapi AI tidak menjawab 6 detik: sambungannya dianggap mati dan
  disambung lagi (`MACET_MS`).
- Teks ucapan pelajar datang dari sambungan kedua ke Google, ke model khusus
  menulis (`WORDS_MODEL` di BE), dan muncul selagi ia bicara. Hanya giliran
  pelajar yang dikirim, supaya suara AI tidak ikut tertulis. Tulisan dari model
  yang diajak ngobrol tidak dipakai: datangnya baru saat AI menjawab.
- Tiap giliran memakai sambungan tulis baru, dibuka selagi AI menjawab. Di
  sambungan yang sama, ucapan dari giliran sebelumnya bisa tertulis lagi. Yang
  lama ditutup dulu, karena jatah gratis Google sekitar 6 sambungan bersamaan
  untuk semua pengguna (diuji Des 2026).
- Tiap giliran didahului 1 detik sunyi. Tanpa itu kata pertamanya bisa hilang.
- Lanjut setelah jeda menunggu teks ucapan terakhir dulu (paling lama 3 detik), dan
  AI diberi tahu apakah kalimatnya terpotong atau pelajar belum dijawab. Di BE
  instruksinya tidak lagi menyuruh mulai dari topiknya.
- Kabar bahwa AI disela bisa terlambat di jaringan HP, jadi selagi AI bicara
  dicatat kapan pelajar mulai ikut bicara, dan ucapannya diambil dari situ
  (paling lama 4 detik ke belakang).
- Yang menentukan potongannya Google, bukan aplikasi: kalau satu giliran dipaksa
  jadi satu potongan, akhirnya hilang dan muncul di giliran berikutnya.
- Giliran yang terpotong jeda ditulis per potongan, jadi awalnya bisa salah.
  Itu dan yang menyela AI dirapikan dari rekaman utuhnya setelah selesai
  (`HEAR_MODEL` di BE). Hasil yang jauh lebih pendek tidak dipakai (kalimat yang
  pelan bisa hilang dari sana), begitu juga tulisan Whisper (`sure` di BE).
- Giliran yang diucapkan tanpa jeda tidak dirapikan: diuji, salahnya sama
  seringnya, sedangkan jatah model rekamannya terbatas.
  Tanpa teks langsung, rekamannya juga dikirim di tiap jeda 0,8 detik. Whisper
  hanya cadangan terakhir.
- Salah dengar di suara yang berisik belum bisa diperbaiki. Dicoba dengan 12
  kalimat dibuat berisik dan teredam (kata salah dari 141): model sekarang 16,
  diberi daftar kata 17, ditulis ulang model lain dengan pertanyaan AI sebagai
  petunjuk 24, dan yang ini mengarang kalimat yang masuk akal.
- Salah grammar tidak dibetulkan, dan kalimat Indonesia ditulis Indonesia.
- Dalam satu kalimat campuran, kata Indonesianya bisa salah tulis.
- Pelajar bicara bahasa Indonesia: AI membantu dalam bahasa Indonesia, lalu bertanya lagi dalam bahasa
  Inggris. Aturannya di BE (`ngobrol.prompt.ts`), jadi balasan AI di layar bisa berisi dua bahasa.
- Mikrofon earphone Bluetooth membuat AI salah dengar, jadi di laptop dipakai
  mikrofon bawaannya (`suara.ts`). Safari tidak menandai mikrofon Bluetooth,
  jadi di sana mikrofon laptop selalu didahulukan, juga dari mikrofon USB.
- Ucapan yang tidak jelas tidak ditulis sama sekali. Untuk Whisper batasnya
  `SURE_MIN` di BE `stt/core.py`: ia suka mengarang kalimat dari suara yang rusak.
- Dijeda atau putus menutup sambungannya. Lanjut membuka sesi baru dan mengirim
  isi obrolannya sebagai teks, lalu AI bicara lebih dulu. Ingatan bawaan Google
  tidak dipakai: ia menolak selama sambungan lama belum dianggap mati, dan itu
  yang terjadi saat jaringan hilang.
- Putus dicoba lagi selama 1 menit, lalu obrolannya selesai. Server mengembalikan
  waktu yang hilang, paling banyak 1 menit per obrolan (`LOST_MAX_SEC` di BE).
- Satu obrolan bisa disambung lagi 5 kali ditambah 1 tiap 15 detik obrolan
  (`resumesLeft` di BE), termasuk setelah Jeda, Bantu aku, dan batal mengakhiri.
  Jeda terakhir diberi tahu di layar.
- Bantu aku menjeda obrolan. Setelah lanjut, AI mengulang pertanyaan terakhirnya.
- Arti dan awalan jawaban dibuat model kecil di BE (`HELP_MODEL`), tidak memakai
  jatah Tanya AI. Dibuat hanya saat dibutuhkan, sekali per kalimat AI.
- Ulangi memutar rekaman suara AI yang tadi, tanpa bertanya lagi ke Google. Di
  Bantu aku, Ulangi dan Lebih pelan memakai suara aplikasi, jadi suaranya berbeda.
- Awalan jawaban muncul setelah 10 detik diam (`LAMA_MS`).
- Server menyimpan teks obrolannya, bukan suaranya. Browser mengirimnya saat jeda
  dan saat selesai, lalu server menyusun catatannya sendiri. Jadi catatannya
  tetap jadi walaupun halamannya ditutup.
- Sebelum dikirim, teks ucapan terakhir ditunggu paling lama 8 detik (`TUNTAS_MS`),
  supaya yang dikoreksi bukan teks sementara. Halaman yang ditutup tidak menunggu.
- Koreksi masuk Buku kesalahanku saat riwayat diambil (`useRiwayatNgobrol.ts`),
  satu kali per obrolan; server yang mencatat sudah atau belum. "Aku tidak
  bilang begitu" disimpan di server dan mengurangi catatannya di buku itu.
- Koreksi tidak dibatasi jumlahnya. AI menilai tiap kalimat pelajar, lalu server
  menampilkan yang salah, dari yang paling penting (`importance`). Yang tampil
  bagian yang salah saja, bukan seluruh kalimatnya; bagian yang pendek diberi
  kata di sekitarnya oleh server (`around`), supaya masih jelas di Ulang. Hanya
  bagian yang sama persis yang digabung ("Ini muncul 2 kali"). Tidak ditampilkan: gaya
  santai, kata yang terulang, dan yang mungkin salah dengar. Kutipan yang tidak
  ada di teks pelajar dibuang.
- Kata yang salah dan yang dibetulkan ditandai di aplikasi dengan membandingkan
  kedua kalimatnya (`lib/ngobrol/beda.ts`), jadi catatan lama juga bertanda.
- Catatan hanya ada untuk obrolan 30 detik atau lebih yang ada jawabannya.
- Waktu belajar dihitung selama ngobrol walaupun layarnya tidak disentuh
  (`berjalan` di `useNgobrolStore`, dibaca `ActivityTracker`).
- Dijeda sendiri setelah 30 detik diam, dan di HP saat pindah aplikasi atau layarnya
  dikunci. Akhiri juga menjeda dulu selama ditanya.
- Sisa 45 detik: AI diminta mengajukan satu pertanyaan terakhir lalu pamit. Waktu
  habis saat pelajar masih bicara tidak langsung memotong (paling lama 20 detik).
- Google membuang suara lama supaya hemat (`contextWindowCompression` di BE), jadi
  AI lupa awal obrolan setelah sekitar 3 menit. Tiap 45 detik teks obrolannya
  dikirim ulang sebagai pengingat.
- Semua isyarat untuk AI (pengingat, pertanyaan terakhir, pamit) hanya dikirim saat
  pelajar sedang bicara. Saat sunyi AI kadang langsung menjawabnya.
- Waktu di layar mulai saat AI menyapa; jatah dan lama obrolan memakai jam server.
- **Untuk siapa** (pemilik, 30 Des): Premium 3 obrolan seminggu (`JATAH.ngobrol`),
  coba gratis 1 obrolan untuk seluruh masa coba (`COBA.ngobrol`), Basic tidak ada
  (`MENU_AI`). Token yang sudah ada tidak ikut berubah: admin menekan "Aktifkan
  Premium" atau mencentang menunya.
- **Obrolan bisa dihapus dari Riwayat.** Di BE isinya dikosongkan dan detiknya
  tetap, jadi jatahnya tidak kembali. Koreksi yang sudah masuk Buku kesalahanku
  tetap ada.
- Selain `NgobrolPage`, komponennya hanya menerima data dan memanggil balik.
- Bola suara (`PlayPulse`) selalu di atas teks obrolan, juga di desktop.
- Sudut di HP kecil seperti Simulasi (`data-ngobrol` di `globals.css`).
- Jatah dihitung per obrolan, bukan per menit. Obrolan di bawah 30 detik tidak
  mengurangi jatah, dan batasnya ditulis di dua tempat: `DETIK_TERHITUNG` dan
  `QUOTA_SEC` di BE. Lama obrolan juga: `MENIT_NGOBROL` dan `MAX_SEC`.
- Id topik di `TOPIK` harus sama dengan `NGOBROL_TOPICS` di BE.
- AI bisa salah dengar, jadi setiap koreksi punya "Aku tidak bilang begitu".
- Layar pendek (tinggi sampai 680 px): bola mengecil, dan di desktop pindah ke
  samping statusnya.

## Tes

- `components/features/ngobrol/__tests__/`, `lib/ngobrol/__tests__/`
- E2E: `ngobrol.spec.ts` (satu obrolan dari mulai sampai Buku kesalahanku,
  sambungan putus, halaman ditinggal). Google dan mikrofonnya tiruan:
  `e2e/support/google-palsu.ts`
- E2E lain: `admin.spec.ts` (batas di form token), `akses.spec.ts`, dan layar
  `ngobrol` di `a11y.spec.ts` dan `visual.spec.ts`
