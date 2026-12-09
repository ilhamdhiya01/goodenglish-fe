# Pelafalan

Halaman Pelafalan: bunyi, pasangan kata, contoh dengan suara.

## Lingkup

- `app/(main)/pronunciation/`
- `components/features/pronunciation/`
- `const/pronunciation.constant.ts`
- `lib/content/pron-extra.ts`
- `lib/content/raw/pron.js`

Bersama: suara (TTS Kokoro, `speech.helper.ts`, `useSpeaking`) di
[kerangka](kerangka.md).

## Tes

- Tidak ada spec khusus. E2E yang menyentuh: `screens.spec.ts`,
  `a11y.spec.ts`, `e2e:visual`.

## Fokus audit

- Simbol bunyi dan contoh yang salah untuk pelajar Indonesia, pasangan kata
  yang bunyinya sebenarnya sama, tombol suara tanpa teks.
