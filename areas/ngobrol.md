# Ngobrol Live

Obrolan suara langsung dengan AI: pilih topik, bicara bergantian paling lama
5 menit, lalu dapat catatan koreksi. Mock: [canvas](https://claude.ai/artifact/9b1Pk1nQhkmkzbBy2sQrs4).

**Baru tampilannya.** Semua layar sudah ada dengan isi contoh di
`/dev/ngobrol`; menunya, mikrofon, dan sambungan ke AI belum dipasang.

## Lingkup

- `lib/ngobrol/`: tipe data, dan teks tiap keadaan obrolan (`tampilan.ts`)
- `const/ngobrol.constant.ts`: topik dan kalimat "Coba pakai"
- `components/features/ngobrol/`: `Depan.tsx` (pilih topik), `LembarAtur.tsx`,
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

- Komponennya hanya menerima data dan memanggil balik; tidak ada yang
  mengambil data sendiri.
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
