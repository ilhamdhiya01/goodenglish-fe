# Kesalahan

Kesalahan umum (katalog), Buku kesalahanku (kalimat pelajar yang dicek AI),
dan kartu kesalahan di Ulang.

## Lingkup

- `app/(main)/errors/`
- `components/features/errors/`
- `components/features/review/MistakeReviewCard/`
- `components/features/review/RuleSheet/`
- `lib/helpers/mistakes.helper.ts`
- `stores/useMistakeStore.ts`
- `const/mistake-categories.constant.ts`
- `lib/types/mistake.types.ts`
- `../goodenglish-be/src/common/mistake-categories.ts`
- `e2e/mistakes.spec.ts`
- `e2e/mistakes-mic.spec.ts`

Bersama: cek kalimat dan `check-sentences.service.ts` di
[tanya-ai](tanya-ai.md); aturan Cheat sheet di [grammar](grammar.md).

## Aturan dan keputusan

- Kategori kesalahan FE (`const/mistake-categories.constant.ts`) dan BE
  (`src/common/mistake-categories.ts`) harus sama; kategori tak dikenal jatuh
  ke "kesalahan".
- Kartu di Ulang mengulang soal dalam bentuk aslinya lewat `form` di record
  (PG / Susun kata / Ketik isian / Ketik). Yang mengisinya: Latihan Grammar
  dan Ujian (`mistakeForm` di `bank-practice.helper.ts`). Kuis ulang tidak
  menimpa `form`. Simulasi tes mengirim PG dengan "___": pilihannya mengisi
  kalimatnya (`lib/simulasi/salah-itp.ts`). Record tanpa `form` (lama, Kalimatku, Main peran) memakai
  kartu ketik kalimat; Dikte memakai kartu dengar. PG dan Susun kata hanya
  benar/salah, tanpa "Hampir".

## Tes

- Unit: `lib/helpers/__tests__/mistakes.helper.test.ts`,
  `components/features/errors/MyMistakes/__tests__/`,
  `components/features/review/MistakeReviewCard/__tests__/`.
- E2E: `mistakes.spec.ts`, `mistakes-mic.spec.ts`.

## Fokus audit

- Kesalahan yang hilang atau dobel, kategori/aturan salah, kartu kesalahan
  di Ulang yang menilai jawaban benar sebagai salah.
