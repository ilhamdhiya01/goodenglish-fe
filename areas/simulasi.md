# Simulasi

Latihan tes utuh: TOEFL ITP, lalu TOEIC, IELTS, dan TOEFL iBT, 3 set per tes.
Belum tampil di aplikasi. Rencana dan keputusan lengkapnya di
`docs/simulasi-tes/RENCANA.md`, tampilannya di `docs/simulasi-tes/mock/`.

## Lingkup

- `lib/simulasi/`
- `stores/useSimulasiStore.ts`: ujian yang sedang berjalan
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

- Mesin ujian (`ujian.ts`, `jadwal-itp.ts`, `nilai-itp.ts`) hanya fungsi murni;
  waktu sekarang selalu diberikan sebagai argumen (milidetik).
- Ujian yang berjalan disimpan di perangkat, satu per token, dan tidak
  disinkronkan. Yang disimpan waktu selesainya, bukan sisa detik.
- Lama audio ada di peta terpisah (`LamaAudio`), bukan di file soal. Tiap set
  harus lulus `periksaAudioItp` setelah audionya dibuat.
- Id set baru didaftarkan di `SET_ITP` (`ujian.ts`); ujian dari set yang tidak
  terdaftar dibuang.
- `contoh/set-contoh.ts` hanya untuk tes, bukan soal rilis.

## Tes

- `npx vitest run lib/simulasi stores/__tests__/useSimulasiStore.test.ts`
