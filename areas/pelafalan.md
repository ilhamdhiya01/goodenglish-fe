# Pelafalan

Halaman Pelafalan: bunyi, pasangan kata, contoh dengan suara, bagian Bunyi
mirip (`?bagian=bunyi`), dan Ucapkan (`?bagian=ucapkan`, untuk sementara hanya
admin): ucapkan satu kata, gambarnya mengikuti kata yang terdengar.

## Lingkup

- `app/(main)/pronunciation/`
- `components/features/pronunciation/`
- `const/pronunciation.constant.ts`
- `lib/content/pron-extra.ts`
- `lib/content/raw/pron.js`
- `docs/ucapkan/`

Bersama: Bunyi mirip memakai `MinimalPairsTab` dan datanya dari
[menyimak](menyimak.md) (`components/features/listening/MinimalPairsTab/`,
`minimal-pairs.helper.ts`). Suara (TTS server, `speech.helper.ts`, `useSpeaking`) di
[kerangka](kerangka.md). Ucapkan merekam dengan `useVoiceRecorder` dan bertanya
ke `/stt/compare` (`services/stt.service.ts`).

## Aturan dan keputusan

- Bunyi mirip adalah latihan biasa: soal pertama langsung tampil, tanpa
  tahap dan tanpa kunci 80%. Kata selalu diputar dalam "Say ___ again."
  dengan kecepatan normal; "Lebih pelan" per soal.
- Ucapkan tidak punya skor dan tidak menyimpan apa pun. "Tidak jelas", tidak ada
  suara, dan server gagal tidak dihitung salah, dan pelajar selalu bisa memilih
  "Menurutku sudah benar".
- Kedua kata di satu pasangan selalu diminta, karena pengeceknya condong ke kata
  yang lebih umum. Server tidak diberi tahu mana yang diminta.
- Bunyi atau kata baru di `Ucapkan/data.ts` harus diuji dulu dengan rekaman orang.
  Angka, sumber, dan cara membukanya untuk pelajar: `docs/ucapkan/RENCANA.md`.
- Gambarnya digambar sendiri di `Ucapkan/gambar.tsx`; panggungnya berwarna sama di
  semua tema.

## Tes

- `ucapkan.spec.ts`: satu latihan penuh dengan mikrofon palsu, keyboard,
  mikrofon ditolak, dan pelajar yang belum melihatnya.
- Bagian lain tidak punya spec khusus. E2E yang menyentuh: `screens.spec.ts`,
  `a11y.spec.ts`, `e2e:visual`, `listening.spec.ts` (Bunyi mirip).

## Fokus audit

- Simbol bunyi dan contoh yang salah untuk pelajar Indonesia, pasangan kata
  yang bunyinya sebenarnya sama, tombol suara tanpa teks.
