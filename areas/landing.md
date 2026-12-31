# Landing page

Halaman `/` untuk yang belum masuk: menjelaskan aplikasi dan harganya, lalu
mengarahkan ke admin lewat WhatsApp (beli) atau ke Google (coba gratis). Yang punya
sesi langsung ke `/plan`. Analisa isi dan keputusannya di `docs/landing/RENCANA.md`. Mock acuannya privat di akun
pemilik: https://claude.ai/artifact/S83v5G7eNDsyQRbmBMFmgK, dan untuk layar pertama serta
urutan sekarang: https://claude.ai/artifact/1AsMnYsP1omRed8ZUS3y6R.

## Lingkup

- `components/features/landing/`
- `const/kontak.constant.ts`
- `app/page.tsx`, `app/privasi/page.tsx`
- `app/app/page.tsx`
- `app/robots.ts`, `app/sitemap.ts`, `const/situs.constant.ts`
- `app/dev/landing/`
- `e2e/landing.spec.ts`

Bersama: `proxy.ts` dan `routes.ts` (alamat), `components/brand/` (Gegi, Logo),
`components/ui/play-pulse/` (bola suara). Gambar dan suaranya di `public/landing/`.

## Isi folder

- `Landing.tsx`: urutan bagian. Dari atas: `Kepala`, `Kedai`, `Malam`, `Ngobrol`, `Beda`,
  `Harga`, `Mulai`, `sehari/`, `latihan/`, `Level`, `Simulasi`, `Tanya`, `Penutup`, lalu
  `BawahHp` (tombol yang menempel di HP) dan dialog privasi.
- `Ngobrol.tsx`: dua tab, Main peran (`Situasi`) dan Ngobrol Live (`NgobrolLive`).
- `TesLevel.tsx`: ajakan ke `/tes-level` di bawah tangga `Level`. Tautannya juga ada di
  bawah daftar fakta di `Kedai` dan di `Penutup`. "Coba gratis" tetap ajakan utamanya.
  Halamannya sendiri: [tes-level](tes-level.md), yang memakai `gaya/dasar.css` juga.
- `DuaPaket.tsx`: kartu Premium dan Basic. Di HP digeser, dengan kedua harga di tombol
  atasnya.
- `KeCoba.tsx`: tombol "Coba gratis" di seluruh halaman, langsung ke
  `API_AUTH_GOOGLE_TRIAL`. `AjakCoba.tsx` memasangkannya dengan syarat dan harga di layar
  pertama. `TombolCoba.tsx`: kotak `#coba`, dengan jalan WhatsApp untuk yang tidak punya
  akun Google.
- `hitung.ts` dan `Penghitung.tsx`: hitungan pengunjung (lihat di bawah).
- `KartuPaket.tsx`, `font.ts`, dan `gaya/harga.css` dipakai juga oleh `/coba`
  ([kerangka](kerangka.md)); ubah di sini, cek di dua tempat.
- `TombolWa.tsx`: tautan ke chat admin dan pesannya (Basic, Premium, coba gratis,
  tanya). `keWa()` membuat alamatnya. Tombol lain di halaman ini menuju `#harga` atau
  `#coba`.
- `dataTerstruktur.ts`: JSON-LD untuk mesin pencari, dipasang di `app/page.tsx`.
- `data.ts`: semua isi contoh dan `SIMULASI_DI_LANDING`. `periksa.ts`: penilai
  kalimat di demo.
- `useLandingStore.ts`: kalimat pengunjung yang salah dan jawabannya, karena dipakai
  `Kedai` dan `Malam`. Tidak disimpan di browser.
- `sehari/gerak.ts`: gerakan yang tidak bisa dibuat dengan CSS: layar HP yang saling
  mendorong, bola yang bergeser saat lama belajar diganti, dan tema yang memudar.
- `gaya/`: satu file CSS per bagian, digabung di `landing.css`.

## Aturan dan keputusan

- **Demo memakai naskah tetap.** Tidak ada panggilan ke AI. Yang dikirim ke backend hanya
  hitungan pengunjung.
- **Hitungan pengunjung** (`POST /landing/events`): nama peristiwa dan apakah dibuka dari
  browser dalam aplikasi, paling banyak sekali per halaman dibuka. Tanpa cookie, alamat IP,
  atau tanda pengenal, dan begitu yang tertulis di `IsiPrivasi.tsx`; jangan ditambah tanpa
  mengubah teks itu. Tombol dihitung lewat atribut `data-hitung`. Hasilnya di Admin,
  Ringkasan pelajar.
- **Google Analytics** (`components/shared/analitik/`, ID-nya `GA_ID` di
  `const/situs.constant.ts`; kosong = mati): hanya di `/`, `/tes-level`, dan `/coba/mulai`,
  bukan di halaman belajar, dan hanya di alamat aslinya, jadi tes dan komputer developer
  tidak terhitung. Peristiwanya sama dengan hitungan di atas, ditambah `sign_up` saat coba
  gratis dimulai. Fitur iklannya mati, dan di Eropa berjalan tanpa cookie. Kalau yang
  dikirim atau halamannya bertambah, ubah juga `IsiPrivasi.tsx`.
- **Browser dalam Instagram, TikTok, dan sejenisnya:** Google menolak masuk di sana. Skrip di
  `gerak.ts` memberi kelas `dalam-app` sebelum halaman tampil; unsur `.biasa` hilang dan
  `.dalam` muncul. Tombol coba lalu menuju `#coba`, dan di sana WhatsApp didahulukan.
- **Suaranya rekaman** dari model yang sama dengan aplikasi (Supertonic), karena `/tts`
  butuh sesi. Daftarnya di `rekaman.ts`, filenya di `public/landing/suara/`, dan baru
  dimuat saat tombolnya ditekan. Suara browser hanya cadangan: untuk kalimat yang
  diketik sendiri dan rekaman yang gagal dimuat. Setelah mengubah kalimat di
  `data.ts` atau `periksa.ts`, buat filenya dengan
  `node --experimental-strip-types docs/landing/buat-suara.mjs` (butuh container TTS
  di port 8201; hasilnya berbeda tiap kali dibuat, jadi dengarkan lagi). `__tests__/rekaman.test.ts` gagal kalau ada yang kurang atau lebih.
- **Contoh Ngobrol Live** (`NgobrolLive.tsx`, naskahnya `isiNgobrol.ts`) maju sendiri
  mengikuti suaranya. Teks statusnya ditulis ulang dari `lib/ngobrol/tampilan.ts`;
  kalau yang di aplikasi berubah, samakan.
- **Angka dan klaim harus cocok dengan isi aplikasi.** `__tests__/fakta.test.ts`
  gagal kalau situasi, kosakata, topik grammar, minggu, langkah, atau waktu tesnya
  berubah. Ubah kalimat di halaman, bukan tesnya.
- **Harga, jatah AI, coba gratis, nomor admin, akun Instagram dan TikTok, dan data pembuat** hanya di
  `const/kontak.constant.ts`. Nomor yang sama dipakai tombol "Hubungi admin" di
  Simulasi. `HARGA_SAMPAI` tidak mengganti harga sendiri: setelah tanggalnya lewat,
  ubah `PAKET` dan kalimat yang menyebut harga peluncuran (`Harga.tsx`, `Tanya.tsx`).
- **Yang belum diputuskan pemilik** (`DATA_PEMILIK`: lama balasan admin dan
  penanggung jawab privasi) tidak tampil selama kosong.
- **Harga di layar pertama harga Premium**, karena janji di sana tentang ngobrol dengan AI,
  yang tidak ada di Basic. Jangan diganti "mulai Rp35 ribu".
- **Jangan menulis** jaminan uang kembali, testimoni, jumlah pengguna, janji hasil,
  atau hitung mundur. Gayanya santai dan sopan, memakai "kamu".
- **Simulasi dimatikan** lewat `SIMULASI_DI_LANDING`. Foto komputer di `sehari/`
  tetap memuat menu "Simulasi tes", jadi perlu difoto ulang kalau dimatikan.
- **Klaim:** "dirancang mengacu pada CEFR", bukan "sertifikat CEFR". Skor simulasi
  selalu disebut perkiraan, tanpa logo tes. `JATAH` dipakai tombol "Aktifkan" di admin;
  `COBA` harus sama dengan BE `src/common/coba.config.ts`. Token yang dibuat tanpa
  tombol paket masih memakai bawaan BE, 30 dan 3.
- **`/privasi` dan dialog privasi memakai `IsiPrivasi.tsx` yang sama.** Tautan di landing
  page menuju `/privasi`, tapi klik biasa membuka dialognya. Alamat itu dipasang di layar
  izin login Google, jadi harus terbuka untuk siapa saja, termasuk yang masa cobanya habis.
- **Isi dialog privasi mengikuti kode BE** (rekaman dihapus setelah jadi teks, 50
  sesi Main peran, teks Ngobrol Live, riwayat Tanya AI, data dari akun Google). Kalau aturan
  simpannya berubah, ubah `IsiPrivasi.tsx` juga. Kalimat "petugasnya bisa
  membacanya" ditulis karena key Gemini di produksi gratis (pemilik, 30 Des);
  ubah kalau key-nya jadi berbayar.
- **CSS ditulis di dalam `.landing { … }`** dengan warna tetap, jadi tidak masuk ke
  aplikasi dan tidak ikut tema tersimpan. Token yang dipakai Logo, Gegi, dan bola
  suara dikembalikan ke Terang di `gaya/dasar.css`.
- **Gerak hanya kalau kelas `gerak` ada**, dipasang skrip di `Landing.tsx` sebelum
  halaman tampil. Tanpa JavaScript atau dengan gerakan minimal, semuanya diam dan
  tetap terbaca.
- `/` diberi `Cache-Control: private, no-cache` (`next.config.ts`), karena isinya
  bergantung pada sesi.
- **Mesin pencari:** hanya `/`, `/tes-level`, dan `/privasi` yang boleh diindeks dan ada di sitemap. Halaman tertutup
  dan alamat yang tidak ada berakhir di `/access`, yang `noindex`. Jangan blokir
  `/access` di `robots.txt`, karena Google harus bisa membaca `noindex`-nya. Halaman
  publik baru perlu didaftarkan di `publicRoutes` dan `app/sitemap.ts`.
- **www dialihkan permanen (308)** ke domain utama lewat `next.config.ts`. `/_next` dan
  `/api/v1` tidak ikut dialihkan, jadi halaman www yang sedang terbuka tetap jalan.
- **JSON-LD hanya memuat yang terlihat di halaman**, dijaga e2e. Harganya dari `PAKET`
  dalam bentuk "Rp35 ribu"; bentuk lain menggagalkan unit test-nya.
- **Gegi jauh di bawah layar pertama memakai `lazy`**, supaya tidak diunduh di awal.
- **Pratinjau link:** WhatsApp menyimpan gambar lama, jadi gambar pengganti
  `pratinjau.jpg` perlu nama baru.
- Panjang halaman dibatasi 11.700 px (1280×800) dan 12.500 px (390×844), dijaga e2e.
  Di HP, rincian Level dan Simulasi dilipat supaya tetap di bawah batas itu.
- **Teks di Linux sedikit lebih lebar daripada di Mac** (Windows dan Android belum
  dicek). Baris yang pas-pasan bisa pecah dan menambah tinggi halaman: di CI pernah 10.823 px, padahal
  di Mac 10.720. Beri sisa ruang di baris tombol dan menu. Untuk melihatnya, buka halaman
  dari container `mcr.microsoft.com/playwright` dengan versi yang sama.
- **Komputer atau tablet di Sehari:** satu tempat, dipilih dengan tombol. Di lebar
  700–899 px selalu tablet, di HP hanya HP-nya. Foto tablet ada di lapisan `.lt` di
  atas foto komputer. Foto layarnya: `public/landing/rencana-<tema>[-tablet|-desktop].webp`.
- **Kartu kosakata dua arah** meniru Ulang: Inggris → Indo dibuka, Indo → Inggris
  diketik. Penilainya `nilaiKata`, bukan `judgeTyped`, karena yang itu ikut memuat
  155 KB jawaban alternatif. Tesnya menjaga hasil keduanya sama untuk isi `KARTU`.
- **Tempo cerita malam** (`langit.ts`): jarak gulirnya dari tinggi `.ganti`, dan
  gambarnya menyusul gulir dengan halus. Dari "Lihat besok paginya" sampai pagi
  sekitar 5 detik; lamanya sudah disetujui pemilik.

## Melihat keadaan lain

`/dev/landing` (hanya `next dev` atau `NEXT_PUBLIC_DEV_UI=1`, perlu sesi):
`?data=contoh` mengisi `DATA_PEMILIK`, `?simulasi=mati` menyembunyikan
simulasi.

## Tes

- `npx vitest run components/features/landing`
- E2E: `landing.spec.ts`. Kalau `proxy.ts` atau `routes.ts` berubah, juga
  `access.spec.ts`, `shell.spec.ts`, `admin.spec.ts`, dan `install.spec.ts`.
