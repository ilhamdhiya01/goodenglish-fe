# Status goodenglish-fe

**Terakhir diperbarui:** 2026-12-31 · branch `main`

## Ringkasan

Frontend Next.js 16 untuk goodenglish.my.id. Simulasi tes sudah masuk `main` (PR #42, 24 Des). Landing page versi kedua dan coba gratis juga sudah di `main` (PR #47, 26 Des). Di `7c2de9d` typecheck bersih, 1.907 unit test lulus, dan build berhasil. E2E seluruh aplikasi di commit yang sama: 764 lulus, 125 dilewati, 1 gagal (tema Gelap di HP, lihat "Masalah dan hambatan").

## Selesai (terbaru)

- **Tes level publik** (branch `feat/tes-level`, FE saja, tayang di produksi 31 Des): halaman `/tes-level` tanpa login, 100 soal buatan sendiri, 25 bersuara, 20 soal per tes, hasilnya rentang dua level. Tidak mengirim apa pun ke BE, jadi urutan rilisnya bebas. Di simulasi rentangnya memuat level asli 92 sampai 98%, dan 90% yang menebak asal tidak diberi level. Kurang: tingkat soal belum diuji ke orang (perlu 10 sampai 20 orang yang tahu skor IELTS, TOEFL, atau EF SET), dan dicoba di HP asli. Keputusan: `docs/tes-level/RENCANA.md`, aturan: `areas/tes-level.md`.
- **Akses halaman lewat proxy** (branch `fix/akses-lewat-proxy`, 27 Des): semua aturan halaman (role admin, menu, coba gratis, Main peran) sekarang satu, di `lib/akses.ts`. `proxy.ts` memakainya dari cookie `akses` buatan BE, dan `useJagaHalaman` dari sesi untuk yang berubah selagi aplikasi terbuka. Tanpa cookie itu (BE lama, atau masuk sebelum BE dirilis) `useJagaHalaman` yang mengalihkan, jadi urutan rilisnya bebas. Yang tidak bisa diketahui proxy tanpa bertanya ke BE: token berbayar yang tanggalnya habis, token dicabut, dan perangkat di-reset; ketiganya masih menampilkan kerangka halaman sebentar sebelum ke `/access`.
- **Gerakan HP dan skeleton**: lembar bawah yang ditarik turun (tanpa ✕), tarik untuk memuat ulang, dan bentuk halaman saat memuat di HP, tablet, dan desktop. Digabung ke `main` 27 Des. 1.936 unit test lulus. E2E seluruh aplikasi: 817 lulus, 157 dilewati, 8 gagal; satu karena tesnya tidak menunggu lembar Filter selesai menutup (sudah diperbaiki), tujuh karena komputer kelebihan beban. Kedelapannya lulus 3 kali berturut-turut saat diulang sendiri. **Belum diuji di iPhone atau Android asli**; yang paling perlu dicoba tarikannya di Safari iPhone. Aturan dan file: `areas/kerangka.md`.
- Coba gratis lewat Google, paket Basic dan Premium, dan landing page versi kedua. Sudah di `main` (PR #47, BE PR #28, 26 Des), dan pemilik sudah mencoba coba gratisnya di produksi (27 Des).
- Batas 30 kartu Ulang per hari, pertanyaan di atas 6 kata baru sehari, dan langkah Kata yang bisa dilewati saat antrean penuh. Sudah di `main` (26 Des).
- Tema Gelap baru (versi malam dari Terang) dan ikon tanpa bingkai di semua tema, sudah masuk `main` (PR #43, 25 Des).
- Pengingat belajar dan orbit yang bisa digeser (23 Des).
- Jawaban setara diterima di soal ketik (22 Des).
- Maskot Gegi, logo, dan ikon baru (21–22 Des).
- Kata "Dari bacaan" dan penjelasan AI untuk kata tersimpan (20 Des).
- Level Advanced/C1 dan penyesuaian materi ke CEFR (19–20 Des).
- Masuk dengan Google (18 Des) dan suara dari server (17 Des).

## Sedang dikerjakan

- **Tombol Lanjut di Ulang (HP)** (branch `fix/tombol-lanjut-ulang`, FE saja, belum digabung): saat jawaban dibuka, tombolnya sempat menumpuk di isi kartu sekitar 0,4 detik lalu melompat ke bawah, karena animasi balik kartu membuat `ActionBar` menempel ke kartu. Di HP sekarang isi kartunya yang dibalik (`.card-flip` di `globals.css`). Berlaku untuk kartu kata dan kartu Kesalahan. Dijaga `plan-review.spec.ts` yang memeriksa posisi tombol di tiap frame. 2.249 unit test dan E2E terkait (66) lulus; E2E seluruh aplikasi belum dijalankan. Kurang: dicoba di HP asli dengan papan ketik terbuka.
- **Ucapkan di Pelafalan** (branch `feat/ucapkan`, BE juga, tayang di produksi 31 Des): ucapkan satu kata, lalu gambar yang muncul mengikuti kata yang terdengar (ship atau sheep). Tiga bunyi, 23 kata, tanpa skor, tidak ada yang disimpan. **Hanya tampil untuk admin**: pengeceknya benar 121 dari 124 pada rekaman penutur asli, tetapi satu kata dari orang Indonesia belum pernah diuji. Yang perlu dicoba pemilik dan cara membukanya untuk pelajar: `docs/ucapkan/RENCANA.md`. Urutan rilis: BE dan image `stt` dulu, lalu FE. Hasil tes: 2.249 unit test lulus; E2E seluruh aplikasi 896 lulus, 163 dilewati, 2 gagal karena tesnya memeriksa kontras saat elemen masih memudar (sudah diperbaiki, lulus 10 kali berturut-turut).
- **Teks layar pertama landing page** (branch `feat/teks-layar-pertama`, FE saja, tayang di produksi 31 Des): judul, penjelasan, dan kalimat di bawah tombol diganti dengan teks dari pemilik, dan "Lihat harga" bergaris bawah. Dicek di 360 sampai 1440 px: kata "sebelum" tidak lagi sendirian di satu baris, dan tombolnya tidak turun.
- **Layar pertama landing page** (branch `feat/landing-layar-pertama`, BE juga, digabung ke `main` 30 Des): coba gratis dan harganya di layar pertama, jalan lewat WhatsApp untuk yang datang dari dalam Instagram atau TikTok, harga naik ke tengah dan digeser di HP, Main peran dan Ngobrol Live jadi satu bagian, rincian Level dan Simulasi dilipat di HP, dan hitungan pengunjung tanpa data pribadi di Admin, Ringkasan pelajar. [Mock](https://claude.ai/artifact/1AsMnYsP1omRed8ZUS3y6R). Urutan rilis: BE dulu, lalu FE. Hitungannya mulai dari nol; yang bisa dibandingkan dengan minggu sebelumnya hanya jumlah coba gratis yang dimulai. Kurang: dicoba di HP asli dan dari dalam aplikasi Instagram dan TikTok. Hasil tes: 2.103 unit test lulus; E2E seluruh aplikasi 880 lulus, 163 dilewati, 2 gagal (tema Gelap di HP yang memang belum stabil, dan Main peran di HP yang lulus 3 kali saat diulang).
- **Ngobrol di bar bawah HP** (branch `feat/ngobrol-di-bar-bawah`, FE saja, digabung ke `main` 30 Des): token yang punya Ngobrol Live mendapat Rencana, Ulang, Kosakata, Ngobrol, Lainnya; Bacaan jadi yang pertama di Lainnya. Token tanpa Ngobrol Live (Basic) tidak berubah, begitu juga sidebar dan rel ikon. Aturannya di `navItemsOf` (`useNavItems.ts`) dan `BOTTOM_NAV_PINNED`. Dijaga unit test dan E2E di layar 320 px.
- **Jatah Ngobrol Live 2 obrolan sehari** (branch `feat/ngobrol-dua-sehari`, BE juga, digabung ke `main` 30 Des): dulu 3 seminggu, menurut pemilik terlalu sedikit. Coba gratis tetap 1 obrolan. Urutan rilis: BE dulu, lalu FE. Lulus: 1.557 unit test di bagian yang berubah, dan 106 E2E (landing, Ngobrol Live, admin) di HP dan desktop.
- **Ngobrol Live dibuka untuk pelajar** (branch `feat/buka-ngobrol-live`, BE juga, digabung ke `main` 30 Des): masuk paket Premium (waktu itu 3 obrolan seminggu) dan coba gratis baru (1 obrolan), tombol hapus di Riwayat, bagian baru di landing page ([mock yang disetujui](https://claude.ai/artifact/C82vqJYpxsVn6VfwDTmnu6)), dan teks privasinya. Kurang: F7 nomor 5 (uji di iPhone dan Android asli). Urutan rilis: BE dulu, lalu FE. Setelah rilis: tekan "Aktifkan Premium" di token Premium yang sudah ada; coba gratis yang sedang berjalan tidak ikut mendapatnya. Batasnya: key Gemini gratis hanya cukup untuk sekitar 6 sambungan tulis bersamaan. Hasil tes: 2.096 unit test lulus; E2E seluruh aplikasi 868 lulus, 162 dilewati, 3 gagal (Kosakata di desktop, halamannya lambat dimuat saat komputer sibuk; diulang sendiri 5 kali, lulus semua).
- **Layar Ngobrol Live tergulung di desktop** (branch `fix/ngobrol-halaman-tergulung`, FE saja, digabung ke `main` 30 Des): dari tangkapan layar pemilik di production. Label tersembunyi "AI:"/"Kamu:" di tiap balon keluar dari kotak gulirnya, jadi halaman makin panjang selama obrolan (800 jadi 973 px setelah 12 balon) dan bisa tergulung sampai bawahnya kosong. Kotaknya sekarang `relative` (`LayarObrolan.tsx`). Di HP tidak terjadi. Dijaga tes E2E "obrolan panjang".
- **Jawaban "Malu kalau salah" dan privasi** (branch `fix/jawaban-privasi`, FE saja, digabung ke `main` 30 Des): landing page bilang tidak ada yang mendengar, padahal key Gemini di produksi gratis (kata pemilik), jadi Google boleh memakai dan membaca teksnya. Sekarang ditulis apa adanya di `Tanya.tsx` dan `IsiPrivasi.tsx`.
- **Izin Ngobrol Live per pelajar** (branch `fix/izin-ngobrol-saat-ganti-paket`, FE saja, digabung ke `main` 29 Des): izinnya memang sudah ada (centang "Ngobrol Live" dan batas per minggu di form token). Dicoba ke server lokal: tanpa izin 403, setelah dicentang bisa, setelah dicabut langsung 403, batas 0 ditolak. Yang diperbaiki: tombol Basic/Premium dulu menghapus centangnya diam-diam (`paket.helper.ts`). Tombol itu juga dulu tidak memberi tanda setelah ditekan, jadi terlihat seperti tidak berfungsi; sekarang menyala kalau isi formnya sesuai paket (`cocokPaket`). Pelajar yang sedang membuka aplikasi perlu memuat ulang untuk melihat menunya.
- **SEO teknis** (branch `feat/seo-teknis`, FE saja, digabung ke `main` 29 Des): `robots.txt` dan `sitemap.xml` terbuka tanpa login, `/access` `noindex`, www dialihkan permanen ke domain utama, JSON-LD di `/`, kebijakan privasi di `/privasi`, title, description, dan judul utama yang memuat "bahasa Inggris", dan lima gambar Gegi di bagian bawah baru dimuat saat didekati. Lighthouse HP di build lokal: Performance 84 jadi 85, SEO 92 jadi 100. Yang memakai aplikasi lewat www harus masuk sekali lagi (menambah satu perangkat di tokennya) dan memasang ulang aplikasinya. Dari pemilik: Google Search Console, dan alamat `/privasi` di layar izin login Google. Belum dibuat, menunggu keputusan: halaman publik simulasi TOEFL ITP. Aturan: `areas/landing.md`.
- **Koreksi dan giliran bicara Ngobrol Live** (branch `fix/ngobrol-koreksi-dan-giliran`, BE juga, digabung ke `main` 29 Des): dari riwayat obrolan pemilik di production. (1) AI memotong pelajar yang berhenti di tengah kalimat (8 dari 20 jawabannya di satu obrolan): sekarang AI menunggu 3 detik lebih lama kalau kalimatnya belum selesai (`mikir.ts`). Dicoba dengan kode aslinya ke Gemini Live, suara komputer, tunggu 1, 2, dan 3 detik: versi lama memotong "I think my favorite food is", versi baru tidak, dan kalimat yang utuh dijawab secepat sebelumnya. (2) Koreksi menampilkan bagian yang salah, bukan seluruh kalimat; perbaikan utamanya di BE. (3) Satu obrolan memakai satu sambungan teks langsung, bukan dua, jadi jatah gratis Google cukup untuk lebih banyak orang: tiga obrolan bersamaan dulu kehabisan jatah, sekarang tidak. Urutan rilis bebas. Lulus: 2.091 unit test, E2E Ngobrol Live 6 dari 6. Kurang: suara orang asli dan HP asli.
- **Koreksi Ngobrol Live yang lengkap** (branch `feat/koreksi-lengkap`, BE juga, digabung ke `main` 29 Des): semua kalimat yang salah tampil, tidak lagi paling banyak 5, urut dari yang paling penting. Kata yang salah, yang kurang, dan yang dibetulkan ditandai di kalimatnya. Level obrolan ditulis di layar catatan. Urutan rilis bebas: FE baru bisa membaca catatan dari BE lama, dan sebaliknya.
- **Ngobrol Live lewat speaker HP** (digabung ke `main` 29 Des, BE juga): dari percobaan pemilik di HP tanpa earphone (29 Des, versi `149ed73`). (1) Suara AI dari speaker masuk lagi ke mikrofon, jadi AI merasa disela dan status berubah-ubah. Ditiru di versi itu dengan gema 15%. Sekarang Google hanya menerima suara selagi pelajar bicara; gema dan orang di sekitar disaring (`gema.ts`, `telinga.ts`). (2) Jaringan yang mati diam-diam baru ketahuan setelah sekitar 20 detik; sekarang sekitar 6 detik lalu menyambung sendiri. (3) Setelah jeda AI mulai dari awal: sekarang ia tahu kalimatnya terpotong atau siapa yang terakhir bicara. Batasnya: kalau peredam gema HP tidak bekerja sama sekali, atau tempatnya sangat ramai, menyela harus dengan mengetuk bola. Kurang: dicoba di HP asli; penyebab jaringan putus di HP pemilik belum diketahui. Menunggu persetujuan: koreksi yang lebih lengkap (instruksi di `ngobrol.notes.ts`).
- **Teks Ngobrol Live di HP** (digabung ke `main` 29 Des, BE juga): dari percobaan pemilik di HP Android (4G, 29 Des). (1) Ucapan dari giliran sebelumnya tertulis lagi: sekarang tiap giliran memakai sambungan tulis sendiri (`langsung.ts`). (2) Awal ucapan yang menyela AI hilang, karena kabar dari Google terlambat: sekarang dicatat kapan pelajar mulai bicara selagi AI bicara, dan ucapan yang menyela selalu dirapikan dari rekamannya (`obrolan.ts`, `tulisan.ts`). (3) AI menjawab dalam bahasa Spanyol: diperbaiki di BE. Dicoba di aplikasi lokal dengan jawaban Google dilambatkan 1,5 detik: versi lama mengulang kedua masalah pertama, versi baru tidak. Yang masih bisa terjadi: satu kata hilang saat AI mulai menjawab tepat ketika pelajar melanjutkan bicara, dan nama makanan tertukar ("meatball soup" jadi "bakso" atau "martabak"). Kurang: dicoba lagi di HP asli.
- **Data yang ikut token, bukan perangkat** (sudah di `main` dan tayang, 29 Des): ujian Simulasi yang berjalan (`simulasi_ujian`), tanda sapaan Gegi yang ditutup (`sapaan` di dokumen `guide`), dan pengaturan (`pengaturan`: kecepatan suara, bahasa mikrofon, "Ketik saja", pengaturan dan cara ngobrol Ngobrol Live). Nilai lama di browser dipakai sampai token punya sendiri. Dicoba dengan dua browser ke server lokal: ujian muncul di browser kedua, dan jawaban dari keduanya tergabung. Sengaja tetap di perangkat: tema dan panel, antrean yang belum terkirim, tawaran pasang aplikasi dan pengingat, dan rekaman Speaking.
- **Pasang aplikasi tidak muncul di beberapa pelajar** (digabung ke `main` 29 Des): tawaran Chrome hanya datang sekali saat halaman dimuat, dan dulu terlewat kalau datang sebelum menunya siap atau di `/` dan `/access`. Sekarang disimpan skrip di `<head>` (`INSTALL_SCRIPT`), dan menunya selalu ada selama belum dipasang. Tanpa tawaran browser, menunya membuka langkah-langkahnya. Kurang: dicoba di HP Android asli.
- **Teks Ngobrol Live ngawur dan lambat** (digabung ke `main` 29 Des, BE juga): (1) Safari tidak menandai mikrofon Bluetooth, jadi yang dipakai mikrofon earphone; sekarang mikrofon laptop (`suara.ts`), belum dicoba di Safari asli. (2) Teks muncul kata demi kata selagi bicara, lewat sambungan kedua ke Google (`langsung.ts`). (3) Giliran yang terpotong jeda dirapikan dari rekaman utuhnya setelah selesai (`tulisan.ts`), 1 sampai 2 detik kemudian. Dicoba di aplikasi lokal dengan dua rekaman suara pemilik dan 5 kalimat suara komputer: teks akhirnya sesuai semua. Selagi bergumam, teks sementaranya masih bisa salah. Belum dicoba langsung oleh pemilik. Di HP masih memakai mikrofon earphone.
- **Ngobrol Live** (sudah di `main` dan tayang untuk admin sejak 29 Des, PR #50, BE PR #31; sisanya di bawah): obrolan suara langsung dengan AI. Jadi: server di BE, tampilan 34 layar (disetujui pemilik 28 Des, `/dev/ngobrol`), menu `/ngobrol` dengan jatah dari server, dan batas per minggu di form token. Menunya hanya untuk admin; pelajar belum mendapatnya kecuali dicentang. Sudah bisa ngobrol di laptop: suara dua arah, menyela, waktu, akhiri, jeda (juga otomatis setelah 30 detik diam), menyambung lagi saat putus, AI yang menutup sendiri menjelang waktu habis, Arti, Ulangi, Bantu aku (waktu berhenti, lalu AI mengulang pertanyaannya), awalan jawaban setelah 10 detik diam, dan teks ucapan pelajar (muncul 1,3–1,7 detik setelah berhenti bicara, diukur di Mac); dicoba di Chromium dengan server lokal dan Gemini asli, mikrofonnya dari file suara (28 Des). Setelah selesai ada catatan koreksi, riwayat, dan transkrip; koreksinya masuk Buku kesalahanku, dan lamanya terhitung di Progres. Kurang: mesin teks cepat di VPS, E2E obrolannya, uji di HP asli, dan halaman privasi (`IsiPrivasi.tsx`) yang menyebut teks obrolan ini sebelum dibuka ke pelajar. Terakhir diperiksa 28 Des: 2.019 unit test lulus, E2E yang terdampak 42 lulus. **BE dirilis lebih dulu.** File: `areas/ngobrol.md`.
- **Kokoro diganti Supertonic** (sudah di `main`, PR #48, dan tayang bersama suara server Supertonic sejak 27 Des). Jadi di FE: model di perangkat dibuang, simpanan audio per versi suara, dan suara browser sebagai cadangan. Ke-88 rekaman landing page juga sudah dibuat ulang; frasa dan kalimatnya dibuat sekali lagi (27 Des) karena terlalu cepat dan melewati titik koma (menunggu didengar pemilik). Ganti mesin Kokoro → Supertonic → Kokoro sudah dicoba di Chromium dengan `/tts` BE asli. Tulisan "Suara di aplikasi ini dibuat oleh AI." ada di Kecepatan suara, dan versi landing-nya di bagian bawah halaman (wajib menurut lisensi modelnya, jangan dihapus). Kurang: uji di HP asli. File: `lib/tts/`, `areas/kerangka.md`.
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

### Melanjutkan Ngobrol Live di perangkat lain

Tahap S1 sampai S7 dan F1 sampai F6 selesai. **F7 sedang berjalan: nomor 1 sampai 4 selesai, berikutnya nomor 5.**

1. Di kedua repo: `git fetch`, `git switch feat/ngobrol-live`, lalu `pnpm install`. Branch BE harus ikut di-push, karena FE ini tidak jalan dengan BE di `main`.
2. BE: `npx prisma migrate deploy` lalu `npx prisma generate`. Ada empat migrasi baru di branch ini, semuanya `ngobrol`.
3. BE: isi `STT_URL` dan `STT_FAST_URL=http://127.0.0.1:8102` di `.env`, lalu `docker compose up -d --build stt stt-fast`. Tanpa `STT_FAST_URL` teks ucapan tetap muncul, tapi lebih lambat.
4. Key Gemini diisi di Admin aplikasi lokal perangkat itu; database lokal tidak ikut berpindah.
5. Masuk sebagai admin, buka `/ngobrol`. Semua layar dengan isi contoh ada di `/dev/ngobrol`.
6. Minta ke Claude Code: "Baca STATUS.md dan `areas/ngobrol.md` di goodenglish-fe, lalu lanjut F7 Ngobrol Live". Catatan lengkap dan keputusannya di [halaman dokumen](https://claude.ai/artifact/TnTqNiUMXLu5xQyhtt2DAa) (hanya bisa dibuka pemilik), `docs/CATATAN.md`.

Isi F7, berurutan:

1. Selesai (29 Des): E2E obrolannya dengan WebSocket dan mikrofon tiruan, `e2e/ngobrol.spec.ts`: mulai, bicara, jeda, putus, akhiri, catatan, riwayat, Buku kesalahanku, dan halaman yang ditinggal. Lulus di HP dan desktop, 3 kali berturut-turut.
2. Selesai (29 Des): nginx dan aplikasi tidak mengirim `Permissions-Policy` maupun CSP, jadi mikrofon, sambungan ke Google, dan worklet tidak diblokir. Tidak ada yang perlu diubah. Kalau nanti CSP dipasang, izinkan `wss://generativelanguage.googleapis.com` dan worklet dari `blob:`.
3. Selesai (29 Des, di container sementara yang sudah dihapus; 13 rekaman suara komputer). Waktu menulis satu ucapan, nilai tengah: mesin cepat (`base`) 1,4 detik, mesin lama (`small`) 3,3 detik. Saat keduanya sibuk terus: 2,1 dan 5,9 detik. Memori mesin cepat paling tinggi 591 MB. Belum termasuk jeda 0,4 detik dan waktu kirim. Disetujui pemilik dan sudah ada di `docker-compose.yml` produksi (`stt-fast`).
4. Selesai (29 Des): rilis untuk admin saja. BE dan FE tayang dan sehat, kedua mesin teks menjawab dari server.
5. **Berikutnya.** Pemilik mencoba di iPhone dan Android asli (mikrofon HP butuh https). Belum pernah diuji: suara orang asli, HP, tanpa earphone, dan Wi-Fi yang benar-benar mati.
6. Selesai (30 Des): halaman privasi dan tombol hapus riwayat, di `feat/buka-ngobrol-live`.

### Melanjutkan Simulasi di perangkat lain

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
- **Data landing page** yang masih kosong, di file yang sama: lama balasan admin dan penanggung jawab privasi. Selama kosong tidak tampil. Isi dialog privasi (`/#privasi`) juga perlu dibaca dan disetujui, termasuk apakah ada cadangan database. Key Gemini di produksi gratis dan dibiarkan begitu (pemilik, 30 Des).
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

- Tidak ada yang menunggu; semua endpoint di `routes.ts` sudah tersedia di BE.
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
