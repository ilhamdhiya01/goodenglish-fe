# Kerangka

Yang dipakai semua bagian: akses token, layout (bar atas, sidebar, tab
halaman, panel kanan, menu bawah HP), tema, suara (TTS), panduan, instal PWA,
sinkron progres, komponen UI bersama, dan fondasi BE (auth, progress, common).

## Lingkup

- `app/layout.tsx`
- `app/not-found.tsx`
- `app/error.tsx`
- `app/manifest.ts`
- `app/globals.css`
- `app/access/`
- `app/coba/`
- `app/dev/`
- `app/(main)/layout.tsx`
- `app/(main)/error.tsx`
- `components/features/access/`
- `components/features/coba/`
- `components/features/onboarding/`
- `components/ui/`
- `components/providers/`
- `components/shared/layout/`
- `components/shared/patterns/`
- `components/shared/rich/`
- `components/shared/install/`
- `components/shared/error-screen/`
- `components/shared/connection-error/`
- `components/dev/`
- `components/brand/`
- `lib/akses.ts`
- `lib/axios.ts`
- `lib/theme/`
- `lib/tts/`
- `../goodenglish-be/src/modules/tts/`
- `../goodenglish-be/tts/`
- `lib/sound/`
- `lib/guide/`
- `lib/install/`
- `lib/pengingat/`
- `lib/toast/`
- `lib/hooks/auth/`
- `lib/hooks/progress/`
- `lib/hooks/useInstallOffer.ts`
- `lib/hooks/useInstallPrompt.ts`
- `lib/hooks/useMediaQuery.ts`
- `lib/hooks/useOnline.ts`
- `lib/hooks/usePengingat.ts`
- `lib/hooks/useShellData.ts`
- `lib/hooks/useSpeaking.ts`
- `lib/hooks/useUnlockedLevels.ts`
- `lib/helpers/pengaturan.helper.ts`: pengaturan yang ikut token (suara, mikrofon, jawab dengan suara atau ketik, Ngobrol Live)
- `lib/helpers/progress-export.helper.ts`
- `lib/helpers/progress-hydrate.helper.ts`
- `lib/helpers/progress-merge.helper.ts`
- `lib/helpers/progress-sync.helper.ts`
- `lib/helpers/storage.helper.ts`
- `lib/helpers/date.helper.ts`
- `lib/helpers/trial.helper.ts`
- `lib/helpers/scroll-lock.helper.ts`
- `lib/helpers/speech.helper.ts`
- `lib/helpers/web-vitals.helper.ts`
- `stores/useAccessStore.ts`
- `stores/useShellStore.ts`
- `stores/usePageTabsStore.ts`
- `stores/useJejakStore.ts`
- `stores/useThemeStore.ts`
- `stores/useTtsStore.ts`
- `stores/useGuideStore.ts`
- `stores/useInstallStore.ts`
- `stores/usePengingatStore.ts`
- `services/pengingat.service.ts`
- `stores/useConfirmStore.ts`
- `stores/useLevelStore.ts`
- `stores/useProgressStore.ts`
- `const/access.constant.ts`
- `lib/helpers/in-app-browser.helper.ts`
- `const/levels.constant.ts`
- `const/nav.constant.ts`
- `const/guide.constant.ts`
- `const/tujuan.constant.ts`
- `const/storage-keys.constant.ts`
- `const/pilot.constant.ts`
- `lib/types/api.types.ts`
- `lib/types/session.types.ts`
- `lib/types/progress-sync.types.ts`
- `../goodenglish-be/src/main.ts`
- `../goodenglish-be/src/app.module.ts`
- `../goodenglish-be/src/config/`
- `../goodenglish-be/src/scripts/`
- `../goodenglish-be/src/common/`
- `../goodenglish-be/src/modules/auth/`
- `../goodenglish-be/src/modules/progress/`
- `../goodenglish-be/src/modules/health/`
- `../goodenglish-be/src/modules/vitals/`
- `../goodenglish-be/src/modules/pengingat/`
- `e2e/shell.spec.ts`
- `e2e/access.spec.ts`
- `e2e/akses.spec.ts`
- `e2e/coba.spec.ts`
- `e2e/themes.spec.ts`
- `e2e/brand.spec.ts`
- `e2e/sync.spec.ts`
- `e2e/install.spec.ts`
- `e2e/pengingat.spec.ts`
- `e2e/guide.spec.ts`
- `e2e/tujuan.spec.ts`
- `e2e/a11y.spec.ts`
- `e2e/visual.spec.ts`
- `e2e/screens.spec.ts`
- `e2e/dev-ui.spec.ts`
- `e2e/dev-ui-phone.spec.ts`
- `e2e/gerakan.spec.ts`
- `e2e/skeleton.spec.ts`
- `e2e/global-setup.ts`
- `e2e/a11y-baseline.json`

File di `src/common/` yang milik satu bagian diaudit di peta bagian itu:
`cheat-rules.ts` ([grammar](grammar.md)), `mistake-categories.ts`
([kesalahan](kesalahan.md)), `rencana.config.ts` ([rencana](rencana.md)),
`daily-content.ts` ([menyimak](menyimak.md)).

## Aturan dan keputusan

- Maskot = Gegi (`components/brand/Gegi.tsx`, `public/brand/gegi-*.webp`, 9 mood).
  Satu Gegi per layar; dialog/lembar dihitung lapisan sendiri. Minimum 64px.
  Hiasan saja (`alt=""`), teksnya harus lengkap tanpa gambar. Tidak dipakai di
  toast, status kecil di baris, umpan balik per soal, dan admin. Logo: kepala
  Gegi + tulisan SVG hasil trace (warna dari token tema); `variant="word"` di
  bawah Gegi berbadan (layar token).

- Kecepatan halaman dari browser pelajar (`components/providers/WebVitals.tsx`) dikirim
  sekali per muat halaman saat halaman disembunyikan, ke `POST /vitals` (tabel BE
  `web_vitals`, disimpan 30 hari). Hanya path dan kelas perangkat, tanpa identitas pelajar.
  Web-vitals memakai `Math.random`, jadi kuis di tes visual (seedRandom) mendapat urutan
  acak yang bergeser bila jumlah pemanggilnya berubah.

- Suara dibuat server (`GET /tts`, BE modul `tts`): sekali per teks+voice+kecepatan, dipakai
  bersama. `generate()` di `lib/tts/audio.ts`: simpanan → server (batas 6 detik, dilewati
  saat offline). Tanpa audio dari server, `speech.helper` membaca dengan suara browser;
  pembicara pria memakai suara pria, atau nada lebih rendah bila browser tidak punya.
  Kecepatan di bawah `CLEAN_SPEED` (0,8) diminta 0,8 lalu di-`stretch` di HP. Tidak ada lagi
  model di perangkat. Di e2e `/tts` selalu 503. Balasan AI di Main peran dibacakan per
  kalimat (`speakReply`), karena belum pernah dibuat server. "read" bentuk lampau dikirim
  sebagai "red" (`spokenForm`).
- Mesin suaranya (Kokoro atau Supertonic) dipilih BE. Versinya datang lewat `ttsVersion` di
  data sesi, dikirim balik sebagai `v`, dan ikut di kunci simpanan (memori dan Cache Storage
  `tts-audio-v2`, maks 400 entri), jadi audio dua mesin tidak pernah tercampur. Bila header
  `X-TTS-Version` berbeda, audionya diputar tanpa disimpan dan sesi pindah ke versi baru.
- Dua voice saja, tanpa pilihan pelajar: semua dibaca `VOICE_F` (`af_heart`), pria di
  dialog `VOICE_M` (`am_michael`), di `lib/tts/voices.ts`. Kecepatan global hanya
  Normal (0,95) / Pelan (0,6); simpanan lama dipetakan oleh `speedFrom()` di
  `useTtsStore` (Agak pelan → Pelan, Cepat → Normal). Tujuannya: tiap teks paling banyak
  2 file di server, dipakai bersama semua pelajar.
- Font: hanya subset latin yang di-preload (latin-ext tetap di CSS untuk simbol IPA); IBM Plex
  Mono tidak di-preload.

- Blok profil (`account/ProfileBlock`, api `ui/flame`) di atas sidebar desktop
  dan layar Lainnya HP; bukan tombol. Nama = label token, streak = `streakOf`,
  api menyala hanya bila hari ini selesai. Baris token hanya muncul bila
  token habis dalam 14 hari ("Token habis …").
- Satu komponen untuk semua lebar layar; HP hanya beda gaya (`max-md:`),
  tidak ada komponen atau kondisi tampil terpisah untuk isi yang sama.
- Bar bawah HP: empat menu pertama lalu Lainnya. Ngobrol Live (`BOTTOM_NAV_PINNED`)
  selalu dapat tempat keempat bila tokennya punya, dengan nama pendek "Ngobrol"
  (`shortLabel`), dan menu yang digantikannya pindah ke Lainnya (`navItemsOf`).
- Breakpoint: `md` = 700px, `lg` = 1100px. Panel kanan `--panel-w`: 380px saat
  melayang (<1100px) dan di ≥1440px, 340px di antaranya.
- **Aturan halaman yang boleh dibuka hanya di `alihkan` (`lib/akses.ts`)**; jangan menulis
  pengalihan karena role, menu, atau coba gratis di halaman. `proxy.ts` memakainya sebelum
  halaman dikirim, dari cookie `akses` (role, menu, akhir masa coba) yang dipasang BE saat
  masuk dan diperbarui tiap `GET /auth/me`. `useJagaHalaman` memakainya dari sesi, untuk
  yang berubah selagi aplikasi terbuka. Jangan memanggil BE dari proxy: ia jalan di tiap
  halaman dan prefetch. Cookie ini bukan pengaman; BE tetap memeriksa tiap permintaan.
  Menu baru yang punya halaman = tambah juga di `MENU_BERHALAMAN` (dijaga tes).
- Coba gratis (`components/features/coba/`, aturan di `docs/coba-gratis/RENCANA.md`,
  angka di `COBA` `const/kontak.constant.ts` = BE `src/common/coba.config.ts`):
  - Token coba = `session.trial` terisi. Paket yang dibeli hanya menghapus tanggal
    habis dan mengisi menu + jatah di token yang sama, jadi progresnya ikut.
  - `/coba/mulai` sambutan, `/coba` pilih paket. Setelah masanya habis
    semua halaman dialihkan ke `/coba`, dan BE hanya menjawab `GET /auth/me`,
    `GET /auth/trial`, dan `POST /auth/logout`.
  - `BilahCoba` (sisa hari) hanya di Rencana. `JatahHabis` dipakai Tanya AI dan Main
    peran; di hari terakhir tidak menyebut "besok". Ngobrol Live punya layar sendiri.
  - Tidak ada barrel di folder ini: `coba.css` dan gaya landing tidak boleh ikut
    termuat di aplikasi. Suasana `/coba` mengikuti `dayPart()`.
  - Token coba tidak pernah melihat tulisan tokennya, jadi "lepas tautan Google"
    disembunyikan (`googleOnly`).
- Sheet (`components/ui/sheet`) tanpa ✕ di HP: ditutup dengan ditarik turun (dari
  gagang, judul, atau isi yang sudah di paling atas), mengetuk gagang, latar gelap,
  atau Escape. Lewat 30% tinggi atau usapan cepat = tutup. Sheet berisi ketikan
  memakai `unsaved`: `null` selama belum ada yang berubah, terisi = ditanya dulu.
  Layar penuh (`PhoneScreen`, Tema, Akun Google, Pengingat) tetap punya tombolnya.
- Tarik untuk memuat ulang (`layout/pull-refresh`, HP): hanya di Rencana, Kosakata,
  Bacaan, Menyimak, dan Progres (`PAGES`), tidak di halaman mengerjakan. Progres
  perangkat ini dikirim dulu, baru sesi (paket), progres, laporan, bacaan, dan audio
  diambil lagi. Gagal = isinya tetap, dengan notifikasi. Bawaan browser dimatikan lewat
  `overscroll-behavior` di `globals.css`, jadi `[data-app-shell]` harus tetap ada.
- Skeleton (`components/ui/skeleton`: `Skeleton` + `Bone`): blok di tempat isi yang
  sedang dimuat, tanpa Gegi dan tanpa teks yang terlihat. Satu gerakan (`.bone` di
  `globals.css`), satu blok beraksen di tempat tombol utama, dan baru tampil setelah
  200 ms. Dipakai untuk data yang diambil dari server saja; pindah menu yang isinya
  sudah ada tidak memakainya.
  - Saat aplikasi dibuka: `layout/app-skeleton` menggambar bingkai `AppShell` (juga dari
    server, sebelum skrip jalan). Menunya dari sesi, kalau belum ada dari kunjungan
    terakhir (`ge-menu-v1`, `useSavedMenus`; dihapus saat keluar).
  - Bentuk tiap halaman ada di `*Skeleton.tsx` di folder menunya. **Mengubah susunan
    halaman = ubah juga skeletonnya**; tempat tombol utamanya dijaga
    `e2e/skeleton.spec.ts`.
- Kolom pencarian di bar atas `minmax(220px, min(560px, 36vw))`.
- Jejak halaman di bar atas (`top-bar/JejakHalaman`): nama menunya, atau isi
  `useJejakStore` untuk menu yang punya layar di dalamnya. Kolom
  pencarian tidak pernah bergeser; jejak yang panjang yang disingkat: nama level
  hilang di bawah 1700px, dan yang pertama dari tiga hilang di bawah 1520px.
- Menu yang belum boleh tampil disaring di `NAV` dan `MENU_OPTIONS`. Halaman
  awal token hanya dipilih dari menu yang ada di `NAV`.
- Tema: Terang (datar), Gelap (versi malam dari Terang: aksen terakota yang sama,
  datar di ≥700px, tombol HP tetap bertepi), Retro, Buku tulis. Hijau dan merah hanya
  berarti benar dan salah. Latar dialog memakai `bg-scrim`, bukan `bg-ink/40`.
- Tombol yang hanya berisi ikon tidak pernah berbingkai di Retro dan Buku tulis
  (dijaga `e2e/themes.spec.ts`).
- Progres disimpan di server (`ProgressDoc`) dengan versi; konflik
  digabung (`progress-merge`).
- BE: migrasi produksi jalan otomatis lewat service `migrate` di compose.
- Alur pembuka (`onboarding/Pembuka`, dibuka di `AppShell` lewat TestHost):
  tujuan → level (baru mulai = Pemula minggu 1, hanya bila token punya
  Pemula / pilih sendiri / tes penempatan) → durasi. Muncul selama
  `plan.tujuan`, `exam.placement`, dan kata hafal/SRS masih kosong; tiap
  langkah bisa dilewati, tujuan yang dilewati = `harian`.
  Tampilan = mock v2 (kartu `Pilihan` dengan `onboarding/Ilustrasi`, SVG
  berwarna token; kuning = `--color-ilustrasi`). Tujuan baru = satu entri di
  peta `GAMBAR` `TujuanPilihan` + satu SVG. Dijaga `e2e:visual`
  `pembuka-tujuan` dan `pembuka-level`.
- Pengingat belajar (push): BE modul `pengingat` mengirim paling banyak 1 per hari
  per perangkat di jam pilihan (zona token), hanya bila hari itu belum dihitung
  streak. Absen hari 1–3 dikirim, hari 7 pamit, lalu diam sampai ada langkah lagi.
  Mati bila `VAPID_*` kosong (`session.pushKey` kosong, menunya hilang). Pilihan
  disimpan di perangkat (`usePengingatStore`) dan dikirim ulang tiap aplikasi dibuka,
  karena sesi login hanya 30 hari. Logout / reset perangkat menghentikannya; sesi yang
  hanya kedaluwarsa tidak. Izin diminta dari ketukan pelajar saja (Pengaturan, atau
  balon Gegi di Rencana sejak kunjungan pertama). iPhone: hanya setelah dipasang.
- Pasang aplikasi: Chrome menawarkannya sekali tiap halaman dimuat, jadi disimpan
  skrip di `<head>` (`INSTALL_SCRIPT`), bukan di komponen. Menunya ada selama
  belum dipasang; tanpa tawaran browser yang dibuka langkah-langkahnya
  (`InstallSheet`). Balon Rencana dan panduan awal hanya ikut kalau memang bisa
  dipasang, karena browser tidak memberi tahu kalau aplikasinya sudah terpasang.
- Tujuan belajar disimpan di `plan.tujuan` (dokumen plan, tanpa migrasi);
  daftar id di `const/tujuan.constant.ts` dan BE `src/common/tujuan.ts`
  harus sama. Diganti lewat Pengaturan › Tujuan belajar dan langsung berlaku.

## Tes

- Unit: `components/ui/**/__tests__/`, `components/shared/**/__tests__/`,
  `lib/theme`, `lib/tts`, `lib/install`, `lib/sound`, `lib/guide`,
  `stores/__tests__/`, `lib/helpers/__tests__/` (progress-*, storage,
  scroll-lock, speech-fallback), BE `src/modules/{auth,progress}/*.spec.ts`.
- E2E: `shell.spec.ts`, `access.spec.ts`, `coba.spec.ts`, `tujuan.spec.ts`, `exams.spec.ts`
  (alur pembuka), `themes.spec.ts`, `sync.spec.ts`,
  `gerakan.spec.ts` (sheet dan tarik untuk memuat ulang, dengan sentuhan), `skeleton.spec.ts`,
  `a11y.spec.ts`, lalu `e2e:visual` (baseline di-gitignore; cadangkan dulu).

## Fokus audit

- Sesi dan token (kedaluwarsa, dicabut, level terkunci), sinkron progres
  (data hilang saat dua perangkat), layout di 700/1100/1440px, aksesibilitas
  (label, fokus, kontras), kebocoran data di localStorage.
