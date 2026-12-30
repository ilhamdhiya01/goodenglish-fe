# Ujian

Tes penempatan, ujian akhir level (terbuka saat 80% kata hafal, atau minggu
12 dengan 50%), dan sertifikat.

## Lingkup

- `components/features/tests/`
- `lib/helpers/exam.helper.ts`
- `lib/helpers/test-engine.helper.ts`
- `stores/useExamStore.ts`
- `stores/useTestRunStore.ts`
- `lib/types/exam.types.ts`
- `e2e/exams.spec.ts`

Tes level publik di `/tes-level` terpisah dari tes penempatan: [tes-level](tes-level.md).
Bersama: kartu ujian di panel kanan (`ExamPart` di
`components/shared/layout/right-panel/TodayPane.tsx`, [rencana](rencana.md)).

## Tes

- Unit: `components/features/tests/__tests__/`,
  `lib/helpers/__tests__/` (exam, test-engine).
- E2E: `exams.spec.ts`.

## Aturan dan keputusan

- Level C1 (`adv`) memakai mesin ujian dan tes penempatan yang sama. Level
  itu hanya muncul di pemilih level dan tes penempatan bila token pelajar
  memuat `adv`; e2e "level C1 pada token yang memuatnya".

## Fokus audit

- Syarat buka ujian, skor dan batas lulus, soal berulang, sertifikat dengan
  data salah, ujian yang bisa diulang tanpa batas.
