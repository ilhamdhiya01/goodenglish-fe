# Grammar

Menu Grammar (topik, penjelasan, drill), Bertanya (rumus r1–r4, soalnya
diturunkan dari kalimat yang ditulis tangan), bank latihan per topik, dan Cheat sheet.

## Lingkup

- `app/(main)/grammar/`
- `app/(main)/cheatsheet/`
- `components/features/grammar/`
- `components/features/ask/`
- `components/features/cheatsheet/`
- `lib/content/practice/`
- `lib/content/raw/ask.js`
- `lib/content/ask-bank.ts`
- `lib/helpers/ask-gen.helper.ts`
- `lib/helpers/bank-practice.helper.ts`
- `lib/helpers/cheat-rules.helper.ts`
- `lib/helpers/practice-ref.helper.ts`
- `stores/useAskPracticeStore.ts`
- `stores/usePracticeSessionStore.ts`
- `const/grammar.constant.ts`
- `const/practice-sets.constant.ts`
- `const/cheatsheet.constant.ts`
- `const/tenses.constant.ts`
- `const/articles.constant.ts`
- `const/comparison.constant.ts`
- `const/conditionals.constant.ts`
- `const/conjunctions.constant.ts`
- `const/emphasis.constant.ts`
- `const/glossary.constant.ts`
- `const/modals.constant.ts`
- `const/passive.constant.ts`
- `const/prepositions.constant.ts`
- `const/pronouns.constant.ts`
- `const/relative.constant.ts`
- `const/reported.constant.ts`
- `const/tags.constant.ts`
- `const/this-it.constant.ts`
- `const/to-ing.constant.ts`
- `const/was-have-been.constant.ts`
- `lib/types/grammar.types.ts`
- `lib/types/ask-practice.types.ts`
- `../goodenglish-be/src/common/cheat-rules.ts`
- `e2e/grammar.spec.ts`
- `e2e/grammar-topics.spec.ts`

Bersama: latihan harian di Rencana memilih set dari sini
(`lib/rencana/latihan-harian.ts`, [rencana](rencana.md)); id aturan Cheat sheet
dipakai cek kalimat AI ([tanya-ai](tanya-ai.md), [kesalahan](kesalahan.md)).

## Data

- `lib/content/practice/*.json`: 18 bank soal (art, bedo, comp, cond, conj,
  emph, irr, modal, pasif, prep, pron, rel, rep, tag, tense, thit, ving, whb). Tiap set diberi
  level di `SET_LEVEL` (`const/practice-sets.constant.ts`), dibaca lewat
  `setsForLevel`. Set C1 (`adv`): pasif5, pasif6, cond6, emph3, modal7,
  tense7; diajarkan di langkah lanjutan panduan passive, conditionals, dan
  modals (terbuka untuk upper dan adv).
- Bertanya: rumus di `ask.js`. Kalimatnya ditulis tangan di
  `lib/content/ask-bank.ts` (Inggris dan artinya), lalu `ask-gen.helper.ts`
  hanya mengubahnya menjadi pertanyaan. Jangan kembali merangkai subjek, kata
  kerja, dan keterangan secara acak: itu dulu menghasilkan kalimat aneh dan
  arti yang tidak cocok.
- Cheat sheet: `const/cheatsheet.constant.ts` (FE) dan
  `src/common/cheat-rules.ts` (BE) harus punya id aturan yang sama.

## Aturan dan keputusan

- `AskPractice` dipakai bersama oleh Bertanya dan bank topik; tahap
  `mc` / `order` / `type`.
- Jawaban lain yang juga benar ditulis di `alt` pada soalnya. Kalau ada
  laporan "jawabanku benar tapi disalahkan", tambah di situ. Pengecoh tidak
  boleh sama dengan jawaban yang diterima (dijaga `practice-banks.test.ts`).
- Kata dalam kurung pada `prompt` tampil di tahap ketik supaya pelajar tidak
  menebak kata kerjanya; disembunyikan kalau isinya sudah jawabannya
  (`CUE_IS_ANSWER`, dan daftar pilihan seperti "in / on / at").
- Alasan salah diambil dari pengecoh yang sama; kalau tidak ada, dari kata
  yang beda dengan jawaban benar terdekat (`wordDiff`). Koreksinya tidak
  memakai AI.
- "been" dan "gone" sengaja dibedakan (panduan was/have been), jadi "gone"
  tidak diterima untuk pengalaman.
- Tautan langsung `/grammar/<halaman>?latihan=<tahap>&set=<set>` memilih set
  dan tahap lalu menggulir ke latihan; URL dibersihkan dengan
  `history.replaceState` (bukan `router.replace`, yang me-remount).
- Satu set selesai melapor `latihan_grammar_selesai` (skor/total,
  topik, set, tahap) untuk Rencana.
- Mengubah daftar set atau `SET_LEVEL` menggeser rotasi latihan harian; ubah
  hanya di awal minggu.

## Tes

- Unit: `lib/content/__tests__/` (practice-banks, tense),
  `components/features/ask/AskPractice/__tests__/`,
  `components/features/grammar/GrammarDetail/__tests__/`,
  `lib/helpers/__tests__/` (ask-gen, bank-practice, cheat-rules,
  practice-ref), `stores/__tests__/usePracticeSessionStore.test.ts`.
- E2E: `grammar.spec.ts`, `grammar-topics.spec.ts`, ditambah `rencana.spec.ts`
  kalau tautan latihan atau laporan berubah.

## Fokus audit

- Isi: soal ambigu (lebih dari satu jawaban benar), kunci salah, penjelasan
  bertentangan dengan rumus, set salah level, contoh tidak natural.
- Logika: pertanyaan yang diturunkan dari `ask-bank.ts`, penilaian ketik/susun kata, deep link, laporan
  set selesai.
