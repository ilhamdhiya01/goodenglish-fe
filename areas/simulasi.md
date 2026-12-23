# Simulasi

Latihan tes utuh: TOEFL ITP, lalu TOEIC, IELTS, dan TOEFL iBT, 3 set per tes.
Belum tampil di aplikasi. Rencana dan keputusan lengkapnya di
`docs/simulasi-tes/RENCANA.md`, tampilannya di `docs/simulasi-tes/mock/`.

## Lingkup

- `lib/simulasi/`
- `stores/useSimulasiStore.ts`: ujian yang sedang berjalan
- `const/simulasi-tujuan.constant.ts`
- `components/features/simulasi/`: layar saat ujian, akarnya `UjianItp.tsx`
- `app/dev/simulasi/` dan `components/dev/SimulasiContoh.tsx`: pintu masuk
  sementara, hanya di development
- `public/simulasi/<id set>/`: audio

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

### Layar ujian

- Audio Listening diunduh penuh sebelum waktu berjalan (`unduh-audio.ts`).
- Satu elemen audio, dibuka di dalam ketukan, dipakai sampai Listening
  selesai (`pemutar-listening.ts`). Posisinya selalu mengikuti jadwal, bukan
  sebaliknya; beda sampai 1 detik dibiarkan. Setelah reload pengguna harus
  mengetuk sekali lagi (`KembaliAudio`).
- Audio petunjuk harus membacakan teks yang sama dengan `TEKS_PETUNJUK`
  (`tampilan-itp.ts`).
- Baris bacaan paling panjang 60 karakter, termasuk spasi. Mulai 1100 px baris
  tidak dilipat, jadi yang lebih panjang harus digulir. Di bawah itu teks
  mengalir tanpa nomor baris dan soal memakai `tanyaHp`.
- Sudut kecil HP datang dari `:root:has([data-simulasi])` di `globals.css`,
  supaya layar lain tidak ikut berubah.

## Tes

- `npx vitest run lib/simulasi components/features/simulasi stores/__tests__/useSimulasiStore.test.ts`
