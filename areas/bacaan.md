# Bacaan

Teks bacaan harian per level, kuis bacaan, lembar arti kata dari
bacaan, dan arti kata yang dikelola admin.

## Lingkup

- `app/(main)/reading/`
- `components/features/reading/`
- `lib/helpers/reading.helper.ts`
- `lib/helpers/word-card.helper.ts`
- `lib/helpers/personal-note.helper.ts`
- `lib/hooks/reading/`
- `stores/useReadingStore.ts`
- `lib/types/reading.types.ts`
- `../goodenglish-be/src/modules/reading/`
- `e2e/reading.spec.ts`

Bersama: admin `ReadingManager`, `WordMeaningManager`, `WordNoteManager`,
`SharedWordManager`, `app/admin/reading/`
([admin](admin.md)); konten harian `src/common/daily-content.ts`
([menyimak](menyimak.md)).

## Aturan dan keputusan

- Hanya bacaan harian (admin tidak bisa membuat teks): satu teks per level ×
  tujuan × hari WIB, pelajar melihat minggu kalender ini, hari sebelum Senin
  dihapus job ([menyimak](menyimak.md)). Topik bergilir lewat `topicOf`.
- Garis bawah = kata Kosakata minggu aktif pelajar yang kebetulan ada di teks;
  kalimat "Kata yang digaris bawah…" hanya tampil bila ada yang cocok. Teks
  tidak ditulis dari kosakata minggu kursus.

- Tujuan belajar: kolom `goal` (NULL = semua tujuan). Konten harian dibuat
  per level × tujuan. Pelajar melihat konten NULL dan konten tujuannya; konten
  khusus tujuan menggantikan konten NULL di tempat yang sama (`preferGoal` di
  BE `src/common/tujuan.ts`).

- Kata yang diketuk: arti, lafal, dan V2/V3 (hanya bila kata kerja di kalimat
  itu) dari satu panggilan AI, disimpan bersama per kata dan kalimat
  (`WordMeaning`). Kartu pribadi yang disimpan membawa V2/V3 dan penjelasan
  dari AI (`WordNoteShared`, satu per lemma × arti × level, dibuat hanya bila
  AI menilai kata itu perlu dijelaskan). Keduanya didaftarkan lewat
  `setPersonalCards` (lib/content) supaya `formsOf`/`noteOf`/`idOf` memakainya
  di Kosakata, Ulang, Bacaan, dan Tanya AI. Penjelasan bawaan menang. Admin
  bisa mengoreksi keduanya; kartu yang sudah tersimpan memegang salinannya.

## Tes

- Unit: `lib/helpers/__tests__/` (reading, word-card), BE
  `src/modules/reading/*.spec.ts`.
- E2E: `reading.spec.ts`.

## Fokus audit

- Teks dan soal buatan AI (parse, level kata), arti kata salah atau tidak
  cocok konteks, kata yang tidak bisa diketuk, kuis dengan kunci ganda.
