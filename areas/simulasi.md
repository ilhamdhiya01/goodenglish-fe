# Simulasi

Latihan tes utuh: TOEFL ITP, lalu TOEIC, IELTS, dan TOEFL iBT, 3 set per tes.
Belum tampil di aplikasi. Rencana dan keputusan lengkapnya di
`docs/simulasi-tes/RENCANA.md`, tampilannya di `docs/simulasi-tes/mock/`.

## Lingkup

- `lib/simulasi/`
- `const/simulasi-tujuan.constant.ts`

## Aturan dan keputusan

- Skor ITP memakai tabel resmi ETS (`skor-itp.ts`) dan selalu ditampilkan
  sebagai perkiraan berbentuk rentang. Structure 39–40 benar tidak ada di
  tabel resmi, jadi dipakai 68.
- Setiap set harus lulus `periksaSetItp`, dan semua set sekaligus harus lulus
  `soalKembarItp`, sebelum rilis.
- Soal bacaan yang menyebut nomor baris wajib punya `tanyaHp`, karena baris di
  HP berubah.
- Mesin `components/features/tests/` tidak dipakai di sini.

## Tes

- `npx vitest run lib/simulasi`
