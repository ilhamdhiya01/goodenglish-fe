# Admin

Panel admin: token akses, ringkasan pelajar, konten Bacaan/Menyimak, arti
kata, pengaturan AI, Peta minggu.

## Lingkup

- `app/admin/`
- `components/features/admin/`
- `lib/hooks/admin/`
- `lib/types/admin.types.ts`
- `lib/helpers/paket.helper.ts`
- `../goodenglish-be/src/modules/admin/`
- `e2e/admin.spec.ts`

Bersama: controller admin di modul lain (`admin-ai-settings.controller.ts`,
`admin-listening.controller.ts`, `admin-reading.controller.ts`,
`admin-word-meanings.controller.ts`, `AdminRencanaController`) diaudit di
peta modulnya.

## Aturan dan keputusan

- Endpoint admin dijaga `@AccessAuth({ admin: true })` di tingkat controller; token pelajar tidak boleh bisa membaca
  atau mengubah data pelajar lain.
- Paket hanya isi menu dan jatah, tidak disimpan sebagai kolom. `isiPaket()` dipakai
  "Aktifkan Basic/Premium" di daftar token dan "Isi sesuai paket" di formulir. Yang
  pertama juga menghapus tanggal habis; selalu ke token yang sama, tidak membuat baru.
- Token coba gratis ditandai dari `trial` di daftar token. Pencarian memakai nama dan
  email Google.
- Kartu "Halaman depan" di Ringkasan pelajar (`LandingSummary/`) membandingkan 7 hari terakhir
  dengan 7 hari sebelumnya, dari `GET /admin/landing`. Yang dihitung halaman dibuka, bukan
  orang. Coba gratis yang benar-benar dimulai dihitung dari token, jadi ada juga untuk masa
  sebelum hitungannya dipasang.
- Peta minggu hanya mengatur skenario; kolom topik grammar tidak dipakai lagi.

## Tes

- Unit: `components/features/admin/LearnerOverview/__tests__/`, BE
  `src/modules/admin/*.spec.ts` dan `src/modules/landing/*.spec.ts`.
- E2E: `admin.spec.ts`.

## Fokus audit

- Controller admin tanpa `@AccessAuth({ admin: true })`, token yang bocor di respons atau log, aksi
  massal tanpa konfirmasi, ringkasan pelajar yang salah hitung.
