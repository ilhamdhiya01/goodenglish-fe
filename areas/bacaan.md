# Bacaan

Teks bacaan per level/minggu dan harian, kuis bacaan, lembar arti kata dari
bacaan, dan arti kata yang dikelola admin.

## Lingkup

- `app/(main)/reading/`
- `components/features/reading/`
- `lib/helpers/reading.helper.ts`
- `lib/helpers/word-card.helper.ts`
- `lib/hooks/reading/`
- `stores/useReadingStore.ts`
- `lib/types/reading.types.ts`
- `../goodenglish-be/src/modules/reading/`
- `e2e/reading.spec.ts`

Bersama: admin `ReadingManager`, `WordMeaningManager`, `app/admin/reading/`
([admin](admin.md)); konten harian `src/common/daily-content.ts`
([menyimak](menyimak.md)).

## Aturan dan keputusan

- Tujuan belajar: kolom `goal` (NULL = semua tujuan). Konten harian dibuat
  per level × tujuan. Pelajar melihat konten NULL dan konten tujuannya; konten
  khusus tujuan menggantikan konten NULL di tempat yang sama (`preferGoal` di
  BE `src/common/tujuan.ts`).

## Tes

- Unit: `lib/helpers/__tests__/` (reading, word-card), BE
  `src/modules/reading/*.spec.ts`.
- E2E: `reading.spec.ts`.

## Fokus audit

- Teks dan soal buatan AI (parse, level kata), arti kata salah atau tidak
  cocok konteks, kata yang tidak bisa diketuk, kuis dengan kunci ganda.
