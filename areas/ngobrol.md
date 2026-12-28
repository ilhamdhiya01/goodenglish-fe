# Ngobrol Live

Obrolan suara langsung dengan AI: pilih topik, bicara bergantian paling lama
5 menit, lalu dapat catatan koreksi. Mock: [canvas](https://claude.ai/artifact/9b1Pk1nQhkmkzbBy2sQrs4).

**Belum bisa dipakai ngobrol.** Menunya (`/ngobrol`), jatah, dan pengaturan
sudah jalan; mikrofon dan sambungan ke AI belum dipasang, jadi "Mulai ngobrol"
masih mati. Semua layarnya ada dengan isi contoh di `/dev/ngobrol`.

## Lingkup

- `lib/ngobrol/`: tipe data, dan teks tiap keadaan obrolan (`tampilan.ts`)
- `const/ngobrol.constant.ts`: topik dan kalimat "Coba pakai"
- `app/(main)/ngobrol/`: menunya di aplikasi
- `services/ngobrol.service.ts`: panggilan ke BE
- `lib/hooks/ngobrol/`: jatah minggu ini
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
