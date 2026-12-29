// Kunci localStorage — sama persis dengan versi HTML supaya progres lama
// dan file ekspor tetap terbaca. JANGAN diubah nilainya.

export const STORAGE_KEYS = {
  known: "vocab-known-v1",
  srs: "vocab-srs-v1",
  own: "vocab-own-v1",
  done: "vocab-done-v1",
  custom: "vocab-custom-v1",
  level: "vocab-level-v1",
  week: (level: string) => "vocab-week-" + level,
  weekLegacy: "vocab-week-v1",
  voice: "vocab-voice-v1",
  askprac: "vocab-askprac-v1",
  flip: "vocab-flip-v1",
  searchScope: "vocab-search-scope-v1",
  plan: "vocab-plan-v1",
  practiceSession: "vocab-practice-session-v1",
  // Ditambahkan bersama "Main peran": riwayat sesi dan kesalahan yang
  // terkumpul darinya (bakal dipakai Buku kesalahanku).
  roleplay: "vocab-roleplay-v1",
  mistakes: "vocab-mistakes-v1",
  // "Menyimak": set results, unlocked stages, seen items, pair stats.
  listening: "vocab-listening-v1",
  // "Bacaan": quiz results, texts done, cached word meanings.
  reading: "vocab-reading-v1",
  // Tes penempatan + ujian akhir level.
  exam: "vocab-exam-v1",
  // "Progres": minutes per day and menu, reviews, words learned, sessions.
  activity: "vocab-activity-v1",
  // Panduan (guide tours): { [tour id]: version seen }.
  guide: "ge-guide-v1",
  // Simulasi: salinan ujian yang sedang berjalan di perangkat ini, satu per
  // token. Yang diikuti semua perangkat: simulasiBerjalan.
  simulasiUjian: (owner: string) => "ge-simulasi-ujian-v1:" + owner,
  // Simulasi: hasil dan tujuan per tes.
  simulasi: "ge-simulasi-v1",
  // Simulasi: ujian yang sedang berjalan, di token.
  simulasiBerjalan: "ge-simulasi-berjalan-v1",
  // Pengaturan yang ikut token (lib/helpers/pengaturan.helper.ts).
  pengaturan: "ge-pengaturan-v1",
  // Yang sama untuk set contoh di /dev/simulasi: hanya di perangkat.
  simulasiContoh: "ge-simulasi-v1:dev",
} as const;
