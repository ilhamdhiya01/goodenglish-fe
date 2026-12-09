# Progres

Halaman Progres (grafik mingguan, heatmap) dan laporan progres.

## Lingkup

- `app/(main)/progress/`
- `components/features/progress/`
- `components/shared/charts/`
- `lib/helpers/progress-report.helper.ts`
- `lib/types/progress.types.ts`
- `e2e/progress.spec.ts`

Bersama: data progres dan sinkronnya di [kerangka](kerangka.md); laporan yang
sama dipakai admin (`LearnerOverview`, [admin](admin.md)).

## Tes

- Unit: `lib/helpers/__tests__/progress-report.helper.test.ts`.
- E2E: `progress.spec.ts`.

## Fokus audit

- Angka yang tidak cocok dengan data (hari, minggu, zona waktu), grafik
  kosong atau salah sumbu.
