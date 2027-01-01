# Changelog

Perubahan frontend GoodEnglish (`goodenglish-fe`) yang terasa oleh pengguna atau developer.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Repo ini belum punya tag versi, jadi perubahan dikelompokkan per tanggal commit. Push ke `main` menjalankan deploy otomatis ke VPS.

Tanda `[butuh BE]` berarti perubahan itu memakai endpoint atau data baru dari `goodenglish-be`.

## [Unreleased]

### Ditambahkan

- Admin: **Kirim pesan** ke semua pelajar atau satu orang, sebagai notif HP (untuk yang mengizinkan) dan balon Gegi di Rencana, dengan contoh tampilan sebelum dikirim, riwayat, dan jumlah yang sudah melihat. Balonnya bisa dihapus. `[butuh BE]`
- **Google Analytics** di halaman depan, tes level, dan sambutan coba gratis: asal pengunjung, jenis perangkat, dan tombol yang ditekan. Halaman belajar tidak ikut, fitur iklannya mati, dan kebijakan privasi menjelaskannya.
- **Tes level** di `/tes-level`: 20 soal bahasa Inggris yang mengikuti jawaban, gratis dan tanpa login. Hasilnya perkiraan dalam rentang dua level, dengan pembahasan tiap soal. Bisa dilanjutkan kalau ditinggal. Tautannya ada di landing page.
- Layar pembuka aplikasi memilihkan level dari hasil tes level di browser yang sama, dan tetap bisa diganti.
- Pelafalan: bagian **Ucapkan**, untuk sementara hanya untuk admin. Ucapkan satu kata, dan gambarnya mengikuti kata yang terdengar, lengkap dengan cara mulut kalau ketukar. `[butuh BE]`
- Landing page: hitungan harian pengunjung (dibuka, demo dicoba, sampai ke harga, tombol coba dan beli ditekan), tanpa data pribadi. Hasilnya di Admin, Ringkasan pelajar, bersama jumlah coba gratis yang dimulai. `[butuh BE]`
- Landing page: tautan ke Instagram dan TikTok GoodEnglish di bagian bawah.
- **Ngobrol Live untuk pelajar**: Premium mendapat 2 obrolan sehari, dan coba gratis yang baru mendapat 1 obrolan. Token Premium yang sudah ada mendapatnya setelah admin mengaktifkan Premium lagi. `[butuh BE]`
- Ngobrol Live: obrolan di Riwayat bisa dihapus. `[butuh BE]`
- Landing page: bagian Ngobrol Live dengan contoh obrolan yang bisa didengar, dan tanya jawab tentang bedanya dengan Main peran. Kebijakan privasi ikut menjelaskan ke mana suaranya dikirim.
- Menu **Ngobrol Live** (obrolan suara langsung dengan AI, paling lama 5 menit, dengan catatan koreksi, riwayat, dan transkrip setelahnya; koreksinya masuk Buku kesalahanku) dan batas obrolan per hari di form token. `[butuh BE]`
- Tarik halaman ke bawah untuk memuat ulang di HP (Rencana, Kosakata, Bacaan, Menyimak, Progres). Paket yang baru diaktifkan admin langsung terlihat tanpa menutup aplikasi.
- Landing page di `/` untuk yang belum masuk: demo pesan kopi yang salahnya muncul lagi besok pagi, situasi per tujuan, contoh satu hari belajar di HP dan komputer, contoh latihan, level, simulasi tes, cara beli, tanya jawab, dan kebijakan privasi (`/#privasi`). Yang sudah masuk tetap langsung ke Rencana.
- Harga di landing page: Basic Rp35 ribu tanpa AI dan Premium Rp55 ribu dengan AI, sekali bayar. Tombol beli membuka chat admin dengan pesan yang sudah terisi.
- **Coba gratis 3 hari dengan akun Google**, langsung dari landing page atau layar masuk, tanpa menunggu admin. Isinya seperti Premium dengan 5 pertanyaan AI dan 1 sesi Main peran sehari. Rencana menampilkan sisa harinya. Yang tidak punya akun Google bisa meminta lewat WhatsApp. `[butuh BE]`
- Layar pilih paket di `/coba`. Setelah masa coba habis, layar ini menampilkan yang sudah dipelajari dan pilihan Basic atau Premium; progresnya tetap ada setelah membeli. `[butuh BE]`
- Admin: kotak cari token (nama atau email Google), tanda "Coba gratis", dan tombol "Aktifkan Basic" atau "Aktifkan Premium" di token yang sama. `[butuh BE]`
- Contoh satu hari belajar di landing page juga bisa dilihat di tablet, dan keempat temanya memudar halus saat diganti.
- Tombol "Hubungi admin" di Simulasi tes sekarang tampil, karena nomor WhatsApp admin sudah diisi.
- `/app` sebagai pintu ke aplikasi; mengarah ke `/plan`. Alamat menu lain tidak berubah.
- Pratinjau (judul, deskripsi, gambar) saat link goodenglish.my.id dibagikan.
- Menu **Simulasi tes** dengan TOEFL ITP: soal, urutan, dan waktu seperti tes asli, bisa penuh (115 menit) atau per bagian. Ada perkiraan skor, target menurut tujuan, dan pembahasan tiap soal. Jawaban Structure yang salah masuk Buku kesalahanku. Hasilnya ikut tersinkron dan ikut diekspor (format v10). `[butuh BE]`
- TOEIC di menu **Simulasi tes**: 3 set berisi 200 soal, 120 menit, dengan foto, grafik, tanda soal, dan halaman Review. Jawaban Part 5 yang salah masuk Buku kesalahanku.
- IELTS di menu **Simulasi tes**: 3 set untuk Academic dan General Training, sekitar 2 jam 45 menit, dengan rekaman jawaban Speaking. Listening dan Reading mendapat perkiraan band; Writing dan Speaking mendapat catatan AI, belum ada band-nya. Tiap ujian memakai 3 jatah Tanya AI. `[butuh BE]`
- TOEFL iBT format Januari 2026 di menu **Simulasi tes**: 3 set, sekitar 90 menit. Modul 2 Reading dan Listening menjadi lebih mudah atau lebih sulit menurut hasil modul 1. Ada Build a Sentence, menulis email, diskusi kelas, dan 11 rekaman Speaking. Reading dan Listening mendapat perkiraan band; Writing dan Speaking mendapat catatan AI, belum ada band-nya. Ujian penuh memakai 3 jatah Tanya AI. `[butuh BE]`
- Tiap tes di **Simulasi tes** punya alamat sendiri (`/simulasi/toefl-itp`, `/simulasi/toeic`, `/simulasi/ielts`, `/simulasi/toefl-ibt`), jadi bisa dibagikan atau disimpan. Memuat ulang halaman set, hasil, atau pembahasan tetap di halaman itu.
- Dokumentasi `CHANGELOG.md` dan `STATUS.md`, beserta aturan pembaruannya di `CLAUDE.md`. Keduanya dikecualikan dari aturan `*.md` di `.gitignore`.
- `robots.txt`, `sitemap.xml`, dan data terstruktur (JSON-LD) di landing page untuk mesin pencari. Layar masuk (`/access`) tidak lagi muncul di Google.
- Kebijakan privasi punya alamat sendiri, `/privasi`, yang terbuka tanpa masuk. Di landing page tetap tampil sebagai dialog.

### Diubah

- Admin lebih ringkas, terutama di HP: menu yang aktif selalu terlihat, daftar menu token dibuka saat diketuk, angka pelajar dua kolom, dan level satu baris. Bacaan dibagi jadi tab Teks, Kata bersama, Arti kata, dan Penjelasan dengan satu pilihan level. "Sembunyikan" dan "Hapus" di Bacaan dan Menyimak pindah ke menu ⋯.
- Landing page: judul, penjelasan, dan syarat coba gratis di layar pertama ditulis ulang supaya lebih mudah dibaca, dan "Lihat harga" di sana bergaris bawah.
- Landing page: tombol coba gratis dan harganya ada di layar pertama, dan harga lengkapnya naik ke tengah halaman. Main peran dan Ngobrol Live jadi satu bagian. Di HP, paket Premium dan Basic digeser, dan rincian Level dan Simulasi dilipat, jadi halamannya lebih pendek.
- Landing page yang dibuka dari dalam Instagram atau TikTok: tombol coba gratis langsung menawarkan WhatsApp dan cara membuka di browser, karena Google tidak bisa dipakai di sana.
- HP: **Ngobrol** (Ngobrol Live) sekarang ada di bar bawah untuk yang punya menunya, menggantikan Bacaan. Bacaan pindah ke urutan pertama di Lainnya. Tanpa Ngobrol Live, bar bawahnya tetap.
- Admin, catatan Ngobrol Live: semua kalimat yang salah sekarang tampil (dulu paling banyak 5), dari yang paling penting. Kata yang salah, yang kurang, dan yang dibetulkan ditandai di kalimatnya, dan level obrolannya ditulis. `[butuh BE]`
- Aplikasi tidak lagi mengunduh model suara (90–325 MB) dan kartu "Mengunduh suara AI" hilang. Model yang sudah terunduh dihapus dari browser saat suara pertama kali diputar. Suara dibuat server; saat offline atau server sibuk, yang membaca adalah suara browser, dengan suara berbeda untuk dua pembicara di dialog.
- Balasan AI di Main peran dibacakan per kalimat, jadi suaranya keluar lebih cepat.
- Suara di landing page memakai suara baru yang sama dengan aplikasi (Supertonic).
- Kecepatan suara dan bagian bawah landing page kini menyebut bahwa suaranya dibuat oleh AI.
- Simpanan audio di browser mengikuti versi suara dari server, jadi suara lama tidak terputar lagi setelah mesin suaranya diganti. `[butuh BE]`
- Lembar bawah di HP tidak lagi memakai tombol ✕: cukup ditarik ke bawah, atau ketuk bagian gelapnya. Kalau ada ketikan yang belum disimpan, ditanya dulu.
- Saat aplikasi, daftar Bacaan dan Menyimak, atau satu teks dan audio sedang dimuat, yang tampil adalah bentuk halamannya, bukan layar kosong dengan tulisan "Memuat…". Menunya langsung bisa dipakai.
- Tanpa menu Tanya AI, jawaban Writing dan Speaking di **Simulasi tes** tidak lagi dinilai AI. Ini berlaku untuk paket Basic dan untuk token lama yang menu AI-nya dimatikan. `[butuh BE]`
- Kalimat landing page lebih santai, urutan bagiannya diganti, dan waktu tiap simulasi tes tampil sebagai bar.
- Ulang dibatasi 30 kartu per hari, kata dan kesalahan digabung. Kata yang baru saja lupa muncul dulu, lalu yang paling lama terlambat; sisanya di hari berikutnya, dan "Ulang 30 lagi" menambah untuk hari itu. Angka di menu dan di Progres ikut batas ini. Langkah Ulang di Rencana tetap selesai di 20 kartu.
- Menandai lebih dari 6 kata sehari (Kosakata dan Bacaan digabung) ditanya dulu, sekali sehari, dan tetap boleh lanjut. Kata yang masih dibutuhkan misi hari itu tidak ditanya.
- Langkah Kata di Rencana bisa dilewati pada hari dengan lebih dari 30 kartu Ulang, tanpa memutus streak.
- Tema **Gelap** jadi versi malam dari Terang: latar hangat dan satu aksen terakota. Hijau dan merah sekarang hanya berarti benar dan salah. Di komputer, huruf dan garisnya sama dengan Terang.
- Tombol yang hanya berisi ikon tampil tanpa bingkai di semua tema, termasuk Retro dan Buku tulis.
- `docs/CONTEXT-CLAUDE.md` hanya berisi kebiasaan kerja, keputusan desain, dan jebakan teknis; progres pindah ke `STATUS.md`.
- Ujian **Simulasi tes** yang sedang berjalan mengikuti akun: bisa dilihat dan dilanjutkan di HP atau komputer lain, dengan jawaban dan sisa waktu yang sama. Rekaman Speaking tetap hanya di perangkat yang merekamnya. `[butuh BE]`
- Sapaan Gegi di Rencana yang sudah ditutup tidak muncul lagi hari itu di semua perangkat, bukan hanya di perangkat yang menutupnya.
- Kecepatan suara, bahasa mikrofon Main peran, pilihan "Ketik saja", dan pengaturan Ngobrol Live mengikuti akun di semua perangkat. Tema dan panel yang dibuka tetap per perangkat. `[butuh BE]`
- `www.goodenglish.my.id` dialihkan ke `goodenglish.my.id`. Yang memakai aplikasi lewat www perlu masuk sekali lagi.

### Diperbaiki

- HP: menu bawah tidak lagi bergeser sesaat setiap kali Rencana dibuka.
- Bertanya: semua soalnya diganti dengan kalimat yang ditulis tangan, jadi tidak ada lagi kalimat aneh atau arti yang tidak cocok. Kalau salah, keterangannya menyebut kata yang keliru atau kurang.
- Latihan grammar, tahap ketik: kata dasarnya sekarang tampil, misalnya "___ (know)", jadi tidak perlu menebak kata kerjanya. Hampir 1.000 jawaban lain yang juga benar sekarang diterima, dan 73 soal dibetulkan (arti, pilihan, atau penjelasannya).
- Ulang: kartu dari Bertanya sekarang menyebut bagian mana yang ditanyakan. Kartu Bertanya lama yang soalnya sudah diganti tidak muncul lagi di Ulang, tetapi tetap ada di Buku kesalahanku.
- Ulang di HP: tombol Lanjut (juga Lupa, Ragu, Ingat) tidak lagi muncul menumpuk di isi kartu lalu melompat ke bawah saat jawaban dibuka.
- Tanya jawab "Malu kalau salah" dan kebijakan privasi di landing page sekarang menyebut bahwa teks yang diproses AI bisa dipakai dan dibaca Google.
- Admin, Ngobrol Live di desktop: layarnya tidak lagi tergulung ke atas dan menyisakan ruang kosong di bawah saat obrolannya panjang.
- Admin, Ngobrol Live: AI menunggu 3 detik lebih lama kalau kamu berhenti di tengah kalimat, jadi tidak lagi memotong saat kamu mencari kata.
- Admin, catatan Ngobrol Live: koreksi berisi bagian kalimat yang salah saja, dan lebih jarang menyalahkan kalimat yang sudah benar. `[butuh BE]`
- Admin: tombol Basic dan Premium di form token sekarang menyala saat isi formnya sesuai paket itu, dan keterangannya menyebut bahwa perubahannya baru berlaku setelah disimpan. Dulu tidak ada tanda apa pun setelah ditekan.
- Admin, Ngobrol Live: lancar tanpa earphone. Suara AI dari speaker dan orang di sekitar tidak lagi dikira ucapan pelajar, jaringan yang mati lebih cepat disambung lagi, dan setelah jeda AI melanjutkan yang terakhir dibahas. `[butuh BE]`
- Admin, Ngobrol Live: ucapan dari giliran sebelumnya tidak tertulis lagi, dan awal kalimat yang menyela AI tidak hilang di jaringan yang lambat. `[butuh BE]`
- Ngobrol Live di Safari pada laptop tidak lagi merekam lewat earphone Bluetooth, yang membuat AI dan teksnya salah dengar. Sekarang memakai mikrofon laptop, sama seperti di Chrome.
- Teks ucapan di Ngobrol Live muncul kata demi kata selagi kamu bicara, dan jauh lebih sesuai dengan yang diucapkan. Kalimat yang dilanjutkan setelah jeda tidak lagi hilang bagian akhirnya. `[butuh BE]`
- **Pasang aplikasi** sekarang selalu ada di menu akun selama aplikasinya belum dipasang. Dulu menunya hilang kalau Chrome menawarkannya sebelum aplikasi selesai dimuat, dan di browser yang tidak bisa memasang sendiri. Di sana sekarang tampil langkah-langkahnya, untuk Android dan komputer juga.
- Halaman yang tidak boleh dibuka tidak lagi berkedip sebelum pindah: setelah masa coba habis semua halaman langsung ke `/coba`, menu di luar paket atau `/admin` langsung ke halaman pertama yang boleh, dan Main peran tanpa menunya ke Skenario. Diperiksa di `proxy.ts`, sebelum halamannya dikirim, dengan satu aturan di `lib/akses.ts`. `[butuh BE]`
- Escape dan Tab hanya berlaku untuk kotak paling atas. Dulu, pertanyaan yang muncul di atas lembar ikut menutup lembarnya.
- Langkah Kata hari Jumat (kuis) tidak lagi menampilkan "lewati" yang tidak berfungsi.
- Di tema Gelap, layar di belakang dialog menggelap, tidak lagi memutih.

### Dihapus

- Langkah sementara "Debug SSH secrets" di workflow deploy, yang menulis kunci SSH ke file sementara di runner.

## 2026-12-23

### Ditambahkan

- Pengingat belajar di Pengaturan: pelajar memilih jam dan menerima notifikasi di perangkat itu. Gegi menawarkannya di Rencana sejak kunjungan pertama. Di iPhone hanya bisa setelah aplikasi dipasang. `[butuh BE]`
- Orbit langkah bisa digeser dengan jari atau mouse.

### Diperbaiki

- Teks di Rencana tidak lagi menyebut satu langkah cukup untuk menjaga streak.

## 2026-12-22

### Diubah

- Wajah Gegi muncul lebih halus setelah gambarnya termuat, dan Gegi di orbit lebih besar.

### Diperbaiki

- Lebih banyak jawaban ketik yang benar diterima: ejaan UK/US, can/could, thanks/thank you, sinonim umum, kata lain dengan arti yang sama, dan susunan kalimat lain yang setara.

## 2026-12-21

### Ditambahkan

- Gegi menyapa di Rencana sesuai kondisi streak, dan menemani alur pembuka serta tur panduan.
- Kartu Ulang bisa dibalik dengan animasi.

### Diubah

- Maskot Jalak diganti Gegi, dengan logo dan ikon aplikasi baru.
- Di HP, tur panduan dibuka dari tombol "?".

## 2026-12-20

### Ditambahkan

- Kata yang dibagikan admin dari Bacaan tampil di Kosakata sebagai "Dari bacaan", bisa dicari, dan bisa masuk Ulang tanpa mengubah total kartu level. Admin mengelolanya di dashboard. `[butuh BE]`
- Kata yang disimpan dari Bacaan membawa bentuk kata kerja dan penjelasan AI. Admin bisa mengoreksi keduanya. `[butuh BE]`
- Tanya AI menerima contoh kalimat dan jenis kata dari kartu yang sedang dibuka. `[butuh BE]`
- Panduan grammar kini mengajarkan semua bentuk C1 yang diuji di latihan.

### Diperbaiki

- Beberapa kunci jawaban latihan C1 yang salah.
- Tampilan halaman Bertanya di HP.

## 2026-12-19

### Ditambahkan

- Level Advanced (C1): 713 kartu inti dengan penjelasan, rencana 8 minggu, 7 skenario, dan 6 set latihan grammar. Hanya tampil jika token memuat level `adv`. `[butuh BE]`
- Panduan dan 270 soal untuk kalimat tidak langsung, klausa relatif, penekanan, dan question tag.
- 275 kartu kata dasar A1/A2 yang sebelumnya belum ada.
- Label CEFR di setiap level dan set latihan, serta foto profil Google.

### Diubah

- Set latihan grammar dipindah ke level CEFR yang sesuai.
- Pemula mulai dengan suara pelan sampai memilih kecepatan sendiri.

### Dihapus

- 169 kata yang terlalu jarang atau khusus dari kosakata Pemula.

## 2026-12-18

### Ditambahkan

- Masuk dengan Google, serta menautkan dan melepas akun dari menu akun. `[butuh BE]`
- Blok profil dengan nama dan streak di sidebar dan layar Lainnya.

### Diperbaiki

- Kartu mingguan Menyimak menghitung hari yang sudah punya satu audio selesai, bukan semua audio.

## 2026-12-17

### Diubah

- Suara diambil dari server lebih dulu, lalu memakai model di perangkat jika server gagal. `[butuh BE]`
- Suara dibatasi menjadi satu wanita dan satu pria, dengan kecepatan Normal atau Pelan. Pilihan lama dipetakan otomatis.

### Dihapus

- Pemilih suara.

## 2026-12-16

### Ditambahkan

- Pengiriman data kecepatan halaman tanpa identitas pelajar. `[butuh BE]`

### Diubah

- Bacaan dan Menyimak hanya menampilkan materi harian minggu berjalan. Beranda Menyimak dirancang ulang.
- Muatan awal lebih ringan: penjelasan kata dan terjemahan contoh dimuat terpisah. HP lemah tidak mengunduh model suara otomatis.

### Dihapus

- Tombol admin untuk membuat materi Bacaan dan Menyimak, mengikuti endpoint BE yang dihapus.

## 2026-12-15

### Ditambahkan

- Tab tujuan belajar di Kosakata; kartu tujuan tampil paling atas.

### Diubah

- Menyimak menjadi satu audio dengan lima langkah: isi, detail, tangkap kata, dikte, hasil. Ini menggantikan tiga tab lama. `[butuh BE]`

## 2026-12-14

### Ditambahkan

- Tujuan belajar: Sehari-hari, Untuk kerja, atau Kerja di luar negeri. Kosakata, skenario, Bacaan, dan Menyimak mengikutinya. `[butuh BE]`
- Paket kata per tujuan untuk Pemula, Pre-intermediate, Intermediate, dan Upper-intermediate, serta 12 skenario baru.

## 2026-12-09

### Ditambahkan

- Kartu kesalahan di Ulang mengulang soal dalam bentuk aslinya (pilihan ganda, susun kata, atau isian).
- Peta file per bagian aplikasi di `areas/`, dengan skrip pemeriksa `areas/belum-terpeta.sh`.

## 2026-12-08

### Ditambahkan

- Latihan grammar harian di Rencana, sama untuk semua pelajar di satu level.

### Diperbaiki

- Memulihkan percakapan Tanya AI tidak lagi menghapus konteks kata yang baru dipilih.

## 2026-12-06

### Ditambahkan

- Layout desktop tiga kolom: sidebar yang bisa diciutkan, tab riwayat halaman, dan panel kanan "Hari ini / Tanya AI".
- Rencana dengan sapaan, orbit langkah, dan tab Hari ini / Minggu ini / Progres.

### Diubah

- Tema Terang menjadi krem hangat dengan aksen terakota.

## 2026-12-03 sampai 2026-12-05

### Ditambahkan

- Ajakan memasang aplikasi, termasuk petunjuk untuk iPhone dan iPad.

### Diubah

- Tampilan HP dirancang ulang untuk semua menu, ujian, dan Tanya AI. Di layar sentuh, Enter membuat baris baru.
- Tombol putar suara menunjukkan status putar dan jeda.

## 2026-12-01 sampai 2026-12-02

### Ditambahkan

- 504 keterangan arti, supaya soal Ulang menunjuk ke satu kata saja.
- Topik grammar baru: kata ganti, artikel, modal, perbandingan, pasif, dan pengandaian.

### Diubah

- 11 kartu memakai ejaan Amerika. Progres lama dipindah otomatis.

### Dihapus

- Pengelolaan kata bersama versi lama, mengikuti endpoint BE yang dihapus.

## 2026-11-29 sampai 2026-11-30

### Ditambahkan

- Pilihan tema: Terang, Gelap, Retro, Buku tulis, atau ikut sistem.
- Tur panduan untuk pelajar baru. `[butuh BE]`

### Diubah

- Menu dikelompokkan ulang. Percakapan Tanya AI dibuka dari 50 pesan terakhir, dan pesan lama dimuat saat diminta. `[butuh BE]`
- Kartu fokus tense ditulis ulang untuk semua minggu dan level.

## 2026-11-20 sampai 2026-11-27

### Ditambahkan

- Bacaan harian. `[butuh BE]`
- Tanda "Hampir" di Ulang untuk jawaban yang nyaris benar, dengan huruf yang salah ditandai.
- Kartu kesalahan menunjuk aturan Cheat sheet yang dilanggar, dan bisa dihapus dari Buku kesalahanku.
- Kata ditandai hafal lewat pembuktian ucapan atau ketikan.

### Diperbaiki

- Laporan aktivitas tidak dikirim berulang saat sesi habis; laporan disimpan sampai pelajar masuk lagi.

### Keamanan

- Setelah memasukkan token, pelajar hanya bisa diarahkan ke halaman aplikasi ini, bukan ke situs lain.

## 2026-11-19

### Ditambahkan

- Rencana baru untuk semua level: langkah harian, checkpoint mingguan, dan streak dihitung dari laporan aktivitas. Admin mengatur peta minggu. `[butuh BE]`
- Main peran versi pendek (6 giliran). `[butuh BE]`

### Diperbaiki

- Progres dari dua perangkat digabung, tidak lagi saling menimpa. `[butuh BE]`

## 2026-11-18

### Ditambahkan

- Tes penempatan dan ujian akhir level. `[butuh BE]`
- Buku kesalahanku, dengan kartu kesalahan di Ulang. `[butuh BE]`
- Halaman Progres dan ringkasan pelajar untuk admin. `[butuh BE]`

## 2026-11-17

### Ditambahkan

- Menu Bacaan dan Menyimak, serta Main peran dengan suara di Skenario. `[butuh BE]`
- Pasangan bunyi mirip di Pelafalan.
- Dev server bisa meneruskan `/api/v1` ke backend dan dibuka dari HP. Env: `DEV_API_PROXY`, `DEV_ALLOWED_ORIGINS`.

## 2026-11-15 sampai 2026-11-16

### Ditambahkan

- Maskot Jalak, logo, dan ikon aplikasi (diganti Gegi pada 2026-12-21).
- Pilihan kecepatan suara, dan dialog konfirmasi sebelum tindakan menghapus.
- Tes E2E Playwright dan pemeriksaan aksesibilitas (axe) di CI.

### Diubah

- Desain ulang seluruh aplikasi, termasuk navigasi, layar token, dan dashboard admin.

### Diperbaiki

- Lompat dari pencarian kini berhenti tepat di kata yang dipilih.

## 2026-11-11 sampai 2026-11-14

### Ditambahkan

- Tanya AI dengan riwayat percakapan. `[butuh BE]`
- Aplikasi bisa dipasang di perangkat (PWA).

## 2026-11-05

### Ditambahkan

- Menu Cheat sheet. `[butuh BE]`

## 2026-10-25 sampai 2026-10-26

### Ditambahkan

- Masuk dengan token, progres tersimpan di server, impor progres lama, dan dashboard admin. `[butuh BE]`

### Diubah

- Aplikasi dipindah dari Vite + React ke Next.js 16. Alamat halaman memakai path biasa, dan link lama dengan `#` tetap dialihkan.
