# Menyimak

Menu Menyimak: Dikte, Jawab dari dengar, Pasangan bunyi; konten harian dan
mingguan dari server.

## Lingkup

- `app/(main)/listening/`
- `components/features/listening/`
- `lib/helpers/listening.helper.ts`
- `lib/helpers/dictation.helper.ts`
- `lib/helpers/minimal-pairs.helper.ts`
- `lib/hooks/listening/`
- `stores/useListeningStore.ts`
- `lib/types/listening.types.ts`
- `../goodenglish-be/src/modules/listening/`
- `../goodenglish-be/src/common/daily-content.ts`
- `e2e/listening.spec.ts`

Bersama: admin `components/features/admin/ListeningManager/`,
`app/admin/listening/` ([admin](admin.md)); suara (TTS) di
[kerangka](kerangka.md).

## Aturan dan keputusan

- Konten harian dibuat server per hari WIB dan tampil `DAILY_KEEP_DAYS` hari.
- Checkpoint Menyimak: satu set Dikte dengan minimal 80% kata benar.
- Tujuan belajar: kolom `goal` (NULL = semua tujuan). Konten harian dibuat
  per level × tujuan. Pelajar melihat konten NULL dan konten tujuannya; konten
  khusus tujuan menggantikan konten NULL di tempat yang sama (`preferGoal` di
  BE `src/common/tujuan.ts`): harian per hari + tipe, mingguan per minggu +
  tipe (dialog/monolog).

## Tes

- Unit: `lib/helpers/__tests__/` (listening, dictation, minimal-pairs),
  `components/features/listening/**/__tests__/`, BE
  `src/modules/listening/*.spec.ts`.
- E2E: `listening.spec.ts`.

## Fokus audit

- Penilaian dikte (tanda baca, huruf besar, kontraksi), soal dari teks yang
  dibuat AI (parse), konten harian yang hilang atau dobel, pemutaran suara.
