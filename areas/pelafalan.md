# Pelafalan

Halaman Pelafalan: bunyi, pasangan kata, contoh dengan suara, dan bagian
Bunyi mirip (`?bagian=bunyi`).

## Lingkup

- `app/(main)/pronunciation/`
- `components/features/pronunciation/`
- `const/pronunciation.constant.ts`
- `lib/content/pron-extra.ts`
- `lib/content/raw/pron.js`

Bersama: Bunyi mirip memakai `MinimalPairsTab` dan datanya dari
[menyimak](menyimak.md) (`components/features/listening/MinimalPairsTab/`,
`minimal-pairs.helper.ts`). Suara (TTS Kokoro, `speech.helper.ts`, `useSpeaking`) di
[kerangka](kerangka.md).

## Aturan dan keputusan

- Bunyi mirip adalah latihan biasa: soal pertama langsung tampil, tanpa
  tahap dan tanpa kunci 80%. Kata selalu diputar dalam "Say ___ again."
  dengan kecepatan normal; "Lebih pelan" per soal.

## Tes

- Tidak ada spec khusus. E2E yang menyentuh: `screens.spec.ts`,
  `a11y.spec.ts`, `e2e:visual`, `listening.spec.ts` (Bunyi mirip).

## Fokus audit

- Simbol bunyi dan contoh yang salah untuk pelajar Indonesia, pasangan kata
  yang bunyinya sebenarnya sama, tombol suara tanpa teks.
