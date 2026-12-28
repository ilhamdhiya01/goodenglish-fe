# Ngobrol Live

Obrolan suara langsung dengan AI: pilih topik, bicara bergantian paling lama
5 menit, lalu dapat catatan koreksi. Mock: [canvas](https://claude.ai/artifact/9b1Pk1nQhkmkzbBy2sQrs4).

**Sudah bisa ngobrol di laptop** lewat `/ngobrol`: suara dua arah, menyela, waktu,
dan akhiri, dengan teks kedua pihak. Yang belum ada tidak tampil: jeda dan
menyambung lagi, Bantu aku, Ulangi, Arti (pilihan "dan artinya" di Pengaturan belum
berpengaruh), catatan, dan riwayat. Semua layarnya ada dengan isi contoh di
`/dev/ngobrol`.

## Lingkup

- `lib/ngobrol/`: mesin obrolannya (`obrolan.ts`: izin, sambungan ke Google,
  giliran, waktu), mikrofon dan pengeras suara (`suara.ts`), kapan pelajar mulai
  dan selesai bicara (`telinga.ts`), teks ucapan pelajar (`tulisan.ts`), teks tiap keadaan (`tampilan.ts`), tipe data
- `const/ngobrol.constant.ts`: topik dan kalimat "Coba pakai"
- `app/(main)/ngobrol/`: menunya di aplikasi
- `services/ngobrol.service.ts`: panggilan ke BE
- `lib/hooks/ngobrol/`: jatah minggu ini, dan obrolan yang sedang berjalan
- `stores/useNgobrolStore.ts`: pengaturan, diingat per perangkat
- `components/features/ngobrol/`: akarnya `NgobrolPage.tsx`; `Depan.tsx` (pilih topik), `LembarAtur.tsx`,
  `Riwayat.tsx`, `JatahHabis.tsx`, `CaraNgobrol.tsx` (sebelum izin mikrofon),
  `Halangan.tsx` (mikrofon, browser, atau sambungan bermasalah),
  `LayarObrolan.tsx`, `BantuAku.tsx`, `CatatanObrolan.tsx`; bagian bersamanya
  di `Potongan.tsx`
- `app/dev/ngobrol/`: ke-32 layar dengan isi contoh, hanya di development.
  `/dev/ngobrol` menampilkan daftarnya, `?layar=<nama>` membuka satu layar
- `components/dev/NgobrolContoh.tsx`: layar contohnya
- `components/dev/ngobrol-contoh.ts`: isi contohnya
- `../goodenglish-be/src/modules/ngobrol/`: jatah, izin sekali pakai ke Gemini
  Live, dan hitungan waktu

## Aturan dan keputusan

- Yang memutuskan kapan AI menjawab atau berhenti disela adalah Google;
  `telinga.ts` hanya untuk status di layar.
- Tulisan ucapan pelajar dari Google sengaja tidak ditampilkan: sering beda
  dengan yang diucapkan. Gantinya Whisper milik sendiri: di tiap jeda 0,4 detik
  teks cepat, lalu teks teliti setelah AI mulai menjawab. Salah grammar tidak
  dibetulkan, dan kalimat Indonesia ditulis Indonesia.
- Dalam satu kalimat campuran, kata Indonesianya bisa salah tulis.
- Pelajar bicara bahasa Indonesia: AI membantu dalam bahasa Indonesia, lalu bertanya lagi dalam bahasa
  Inggris. Aturannya di BE (`ngobrol.prompt.ts`), jadi balasan AI di layar bisa berisi dua bahasa.
- Mikrofon earphone Bluetooth membuat AI salah dengar, jadi di laptop dipakai
  mikrofon bawaannya (`suara.ts`).
- Waktu di layar mulai saat AI menyapa; jatah dan lama obrolan memakai jam server.
- **Belum dibuka untuk pelajar** (`BELUM_DIBUKA` di `access.constant.ts`): admin
  selalu punya menunya; token baru, paket, dan coba gratis tidak. Pelajar baru
  mendapatnya kalau admin mencentangnya di form token.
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
- E2E: `admin.spec.ts` (batas di form token), `akses.spec.ts`, dan layar
  `ngobrol` di `a11y.spec.ts` dan `visual.spec.ts`
