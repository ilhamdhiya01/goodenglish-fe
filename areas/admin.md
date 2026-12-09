# Admin

Panel admin: token akses, ringkasan pelajar, konten Bacaan/Menyimak, arti
kata, pengaturan AI, Peta minggu.

## Lingkup

- `app/admin/`
- `components/features/admin/`
- `lib/hooks/admin/`
- `lib/types/admin.types.ts`
- `../goodenglish-be/src/modules/admin/`
- `e2e/admin.spec.ts`

Bersama: controller admin di modul lain (`admin-ai-settings.controller.ts`,
`admin-listening.controller.ts`, `admin-reading.controller.ts`,
`admin-word-meanings.controller.ts`, `AdminRencanaController`) diaudit di
peta modulnya.

## Aturan dan keputusan

- Endpoint admin dijaga `@AccessAuth({ admin: true })` di tingkat controller; token pelajar tidak boleh bisa membaca
  atau mengubah data pelajar lain.
- Peta minggu hanya mengatur skenario; kolom topik grammar tidak dipakai lagi.

## Tes

- Unit: `components/features/admin/LearnerOverview/__tests__/`, BE
  `src/modules/admin/*.spec.ts`.
- E2E: `admin.spec.ts`.

## Fokus audit

- Controller admin tanpa `@AccessAuth({ admin: true })`, token yang bocor di respons atau log, aksi
  massal tanpa konfirmasi, ringkasan pelajar yang salah hitung.
