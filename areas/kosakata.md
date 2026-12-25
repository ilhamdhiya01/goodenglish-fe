# Kosakata

Kartu kata per level dan minggu, penjelasan kata, Ulang (SRS), Tes cepat, dan
isi kosakata (data mentah) yang dipakai juga oleh pencarian.

## Lingkup

- `app/(main)/vocab/`
- `app/(main)/review/`
- `components/features/vocab/`
- `components/features/review/ReviewPage/`
- `components/features/review/ReviewQuiz/`
- `components/features/quiz/`
- `components/shared/layout/global-search/`
- `components/shared/patterns/word-marks/`
- `components/shared/patterns/word-tile/`
- `components/shared/patterns/target-mark/`
- `lib/content/index.ts`
- `stores/useSharedWordsStore.ts`
- `lib/content/raw/`
- `lib/content/meaning-context.ts`
- `lib/content/alternatives.ts`
- `lib/content/renamed-keys.ts`
- `lib/content/verb-forms.json`
- `lib/helpers/srs.helper.ts`
- `lib/helpers/derived.helper.ts`
- `lib/helpers/level-data.helper.ts`
- `lib/helpers/lemma.helper.ts`
- `lib/helpers/target.helper.ts`
- `lib/helpers/typed-answer.helper.ts`
- `lib/helpers/verb-forms.helper.ts`
- `lib/helpers/word-twins.helper.ts`
- `lib/helpers/quiz.helper.ts`
- `lib/helpers/quiz-pass.helper.ts`
- `lib/helpers/review-quiz.helper.ts`
- `lib/helpers/plan-check.helper.ts`
- `lib/hooks/useJumpToWord.ts`
- `lib/hooks/useGoalPacks.ts`
- `lib/hooks/useNote.ts`
- `lib/hooks/useExId.ts`
- `lib/hooks/useGradeOnLeave.ts`
- `stores/useVocabUiStore.ts`
- `stores/useQuizStore.ts`
- `const/vocab-types.constant.ts`
- `const/srs.constant.ts`
- `lib/types/vocab.types.ts`
- `lib/types/quiz.types.ts`
- `e2e/vocab.spec.ts`
- `e2e/content.spec.ts`
- `e2e/flows.spec.ts`

Bersama (baca kalau perlu, audit di peta lain): `stores/useProgressStore.ts`
dan sinkron progres ([kerangka](kerangka.md)); `lib/content/raw/ask.js`,
`askgen.js` ([grammar](grammar.md)); `lib/content/raw/pron.js`
([pelafalan](pelafalan.md)); `MistakeReviewCard`, `RuleSheet`
([kesalahan](kesalahan.md)).

## Data

- `lib/content/raw/*.js`: data kata. File berkepala "Dihasilkan dari vocab/…
  isi data tidak diubah" adalah hasil konversi; `w1–w12` per minggu, `x1–x7`,
  `extras*`, `ttt.js` (eBook Talk the Talk) tambahan. Format kartu
  `[type, en, pron, id, ex, syn]`.
- `notes-v2-<level>.js` + `notes-v2-index.js`: penjelasan kata, DIBUAT
  OTOMATIS per batch. Ubah isinya langsung di file, jaga gaya "satu kata satu
  penjelasan, kalimat utuh". Kartu paket Intermediate/Upper punya penjelasan
  di `notes-v2-goal.js` (id `g:<kata>`, dimuat lewat `loadNotes()`) +
  `notes-v2-goal-index.js` (indeks, langsung); kata paket yang sudah punya
  penjelasan di level lain memakai yang lama. Pemula/Pre paket tanpa
  penjelasan.
- `adv.js` (C1 · Advanced, 8 minggu, 713 kartu inti) belum punya paket tujuan;
  penjelasannya di `notes-v2-adv.js`, indeks kata→id ditempel di akhir
  `adv.js` (`R.M`).
- `goal/<level>-<tujuan>.js`: paket kata per tujuan belajar
  (`VOCAB_GOAL[level][tujuan][minggu]`), terjemahan contohnya di file yang
  sama. Tidak ikut bundle awal: `loadGoalPacks(tujuan)` memuat paket satu
  tujuan untuk semua level (AppShell menunggunya sebelum tampil; offline =
  kata inti saja), daftar file di `GOAL_PACKS` (`lib/content/index.ts`).
  Pemula: 12 kartu per minggu per tujuan (kata dasar). Pre-intermediate:
  ±25 kartu per minggu per tujuan. Intermediate: 25 kartu per minggu per
  tujuan; minggu jenis kata (2 collocation, 3 phrasal verb) berisi jenis
  yang sama dalam situasi tujuannya. Upper-intermediate: 25 kartu per minggu
  per tujuan, pola yang sama (minggu 1 idiom, minggu 2 kata mirip tapi beda
  sebagai kartu tunggal, bukan "X vs Y").
- `ex-id.js`: terjemahan Indonesia tiap contoh kalimat (kunci = kalimat
  Inggris tanpa keterangan dalam kurung).
- `meaning-context.ts`: arti per konteks; `alternatives.ts`: cara lain
  mengucapkan kalimat yang sama.
- Arti kata yang diubah admin disimpan di BE (`WordMeaning`, lihat
  [bacaan](bacaan.md)).

## Aturan dan keputusan

- "Dari bacaan": kata yang admin tambahkan dari Bacaan untuk semua pelajar
  satu level (BE `shared_words`, `GET /vocab/shared-words`). Disimpan di
  perangkat (`useSharedWordsStore`) dan didaftarkan lewat `setSharedWords`,
  **di luar LevelData**, jadi tidak masuk total kartu, persentase, ujian, tes
  penempatan, atau latihan. Kuncinya minggu 0 (`<level>|0:<jenis>:<kata>`);
  Ulang menemukannya lewat `resolveItemKey`, yang hilang dilewati. Kode yang
  membaca minggu sebuah kunci harus siap minggu 0 tidak ada di `V`.

- Penjelasan kata ada di 7 file (`NOTE_FILES` di `lib/content/index.ts`). AppShell memuat
  file level aktif + `extra` di latar; `useNote(kata)` memuat sisanya bila penjelasan
  yang diminta belum ada. Terjemahan contoh dari file-file itu digabung mengikuti urutan
  lama (beginner → goal), apa pun yang selesai dulu; dijaga `notes-load.test.ts`.

- Terjemahan contoh kalimat (`raw/ex-id.js`) adalah chunk terpisah: `loadExId()` dipanggil
  AppShell setelah mount; komponen yang menampilkan `idOf(contoh)` memakai `useExId()`.
  Hasilnya dijaga sama dengan urutan pack lama oleh `lib/content/__tests__/ex-id.test.ts`.

- Konten untuk pelajar Indonesia: arti dan catatan pakai bahasa Indonesia
  sehari-hari, contoh harus natural (bukan terjemahan kaku). Catatan
  US/UK ditulis eksplisit, misalnya "(di Amerika)".
- Alternatif harus benar-benar setara arti dan nada; yang meragukan dibuang,
  bukan dipaksakan.
- Ulang paling banyak 30 kartu per hari (`RENCANA.ulangKartu`), kata dan
  kesalahan digabung. Batasnya dihitung `leftToday` di halaman Ulang, angka
  menu, sapaan Gegi, dan Progres; tanggal jatuh tempo kartu tidak diubah.
  Urutannya (`dueKeysOf`): kata yang terakhir dijawab lupa dulu, lalu yang
  paling lama terlambat.
- Lebih dari 6 kata baru sehari ditanya dulu, tidak dilarang
  (`lib/helpers/more-words.helper.ts`): di Kosakata sebelum kata diketik, di
  Bacaan sebelum disimpan. Hitungannya dari laporan aktivitas hari itu, jadi
  sama di semua perangkat, dan batal hafal menguranginya. "Lanjut" berlaku
  sampai hari berganti (`plan.tally.lebih`, ikut tersinkron); "Cukup dulu"
  tidak, jadi kata berikutnya ditanya lagi. Kata minggu aktif tidak ditanya
  selama langkah Kata hari itu (Senin sampai Kamis) belum selesai.
- Tes cepat "Minggu ini" (20 soal, lulus 16) dibuka dari `/vocab?tes` dan
  dihitung checkpoint Kosakata ([rencana](rencana.md)).
- Satu komponen untuk desktop dan HP; HP hanya beda gaya.
- Paket tujuan: `levelData(level, custom, tujuan)` menambah kata paket setelah
  kata inti, lalu dedupe (kata inti menang). Pelajar (shell, Ulang, ujian
  naik level, pemilih level, lompat ke kata) memakai tujuannya; admin dan tes
  penempatan tanpa paket. Ganti tujuan = kartu paket lama tidak tampil dan
  tidak jatuh tempo di Ulang, progresnya tetap tersimpan per kunci.
- Paket baru = file baru di `raw/goal/` + satu baris di `GOAL_PACKS` + level
  di `PACKED` (`goal-pack.test.ts`). Kunci paket Pre dikunci oleh
  `__fixtures__/pre-pack-keys.json`. Komponen yang menghitung level data
  memakai `useGoalPacks(tujuan)` sebagai dependensi memo.
- Halaman Kosakata: kartu paket tujuan tampil paling atas di "Semua" (hanya
  urutan tampilan; `levelData` tetap kata inti dulu), dan ada tab/pill
  bernama tujuan (`GOAL_TYPE`) yang hanya berisi kartu paket minggu itu.
  Tab disembunyikan bila paket belum termuat (offline). E2E yang butuh
  kartu "be" memakai `beCard(page)`, bukan kartu pertama.

## Tes

- Unit: `lib/content/__tests__/`, `lib/helpers/__tests__/` (srs, derived,
  target, typed-answer, word-twins, word-card, lemma, review-quiz, due-keys,
  word-dedupe, goal-pack), `components/features/vocab/**/__tests__/`,
  `components/features/review/**/__tests__/`.
- E2E: `vocab.spec.ts`, `content.spec.ts`, `flows.spec.ts`,
  `plan-review.spec.ts` (Ulang dari Rencana), lalu `e2e:visual` sebagai
  penjaga.

## Fokus audit

- Isi: arti salah, contoh tidak natural, terjemahan `ex-id` tidak cocok,
  catatan bertentangan dengan arti, alternatif tidak setara, duplikat kata
  antar file.
- Logika: jadwal SRS (jatuh tempo, interval), penilaian jawaban ketik,
  bentuk kata kerja, kata kembar, lompat dari pencarian.
