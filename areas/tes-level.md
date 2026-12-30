# Tes level

Halaman publik `/tes-level`: 20 soal yang mengikuti jawaban, tanpa login, hasilnya
rentang dua level. Keputusan, sumber, dan angka simulasinya di
`docs/tes-level/RENCANA.md`. Mock: https://claude.ai/artifact/6ReMPob3PbK7isewKVRSmG

## Lingkup

- `components/features/tes-level/`
- `app/tes-level/`
- `e2e/tes-level.spec.ts`

Bersama: token, tombol, dan papan nama dari `components/features/landing/gaya/dasar.css`,
`TombolCoba.tsx`, dan rekaman kalimat contoh ([landing](landing.md)). Rekaman soalnya di
`public/landing/tes-level/`.

## Isi folder

- `soal.ts`: 100 soal. Pilihan pertama selalu yang benar; urutannya diacak saat tampil.
- `mesin.ts`: memilih soal berikutnya dan menghitung rentang. Tanpa React.
- `simpan.ts`: jawaban di browser (`ge-tes-level`). `hasilTersimpan.ts` membaca hasilnya
  tanpa memuat bank soal, dipakai layar pembuka aplikasi (`onboarding/Pembuka`).
- `TesLevel.tsx`: alur tiga layar, `Depan`, `Kerjakan`, dan `Hasil`.
- `Benda.tsx`: yang dibaca. `Dengar.tsx`: yang didengar. `Tangga.tsx`: tangga dan Gegi.

## Aturan dan keputusan

- **Hasilnya rentang**, dan 7 benar atau kurang tidak diberi level. Jangan diganti satu
  level atau persen ketepatan: tingkat soalnya belum pernah diuji ke orang.
- **Klaim:** "dirancang mengacu pada CEFR" dan "perkiraan". Bicara dan menulis ditulis
  "belum dites". Tanpa sertifikat.
- **Tidak ada yang dikirim ke backend**, dijaga e2e. Kalau nanti jawabannya dicatat, ubah
  `IsiPrivasi.tsx` dulu.
- **Suaranya file siap pakai**, karena `/tts` butuh sesi. Setelah mengubah naskah, hapus
  file lamanya lalu jalankan `node --experimental-strip-types docs/tes-level/buat-suara.mjs`
  (butuh container TTS di port 8201), dan dengarkan hasilnya.
- **Setelah mengubah soal atau `mesin.ts`**, jalankan
  `node --experimental-strip-types docs/tes-level/simulasi.mjs`. Rentangnya harus memuat
  level aslinya minimal 90%.
- **Tes penempatan di aplikasi tetap terpisah** ([ujian](ujian.md)). Hasil tes level hanya
  memilihkan level di layar pembuka, dan bisa diganti.
- Halamannya juga terbuka untuk yang sudah masuk dan yang masa cobanya habis
  (`UNTUK_SEMUA` di `lib/akses.ts`).

## Tes

- `npx vitest run components/features/tes-level`
- E2E: `tes-level.spec.ts`.
