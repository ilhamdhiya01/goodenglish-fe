// Domain kosakata.

/** [type, en, pron, id, ex, syn, mineKey?] — baris kata mentah dari paket data. */
export type Item = [string, string, string, string, string, string, string?];

export interface Tense {
  name: string;
  use: string;
  /** Rumus satu baris. */
  rule?: string;
  /** [label, kalimat]: satu kalimat contoh per baris; artinya dari idOf(). */
  form: [string, string][];
  /** Penanda waktu, dipisah koma; kosong kalau tense-nya tidak punya. */
  markers?: string;
  tip: string;
  /** Jebakan khas: [salah, benar, alasan]. */
  trap?: [string, string, string?];
}

export interface Week {
  week: number;
  title: string;
  topic: string;
  tense: Tense | null;
  conj?: string[];
  items: Item[];
  /** "X vs Y" cards: read in Kosakata, never memorised, counted or asked. */
  compare?: Item[];
}

/** [minggu, judul, fokus tense, kata sambung] — baris rencana per level. */
export type PlanRow = [number, string, string, string];

/** Kata buatan pengguna ("Kataku"). */
export interface CustomWord {
  key: string;
  level: string;
  week: number;
  type: string;
  en: string;
  id: string;
  pron: string;
  ex: string;
  syn?: string;
  /** Kartu pribadi yang disimpan dari Bacaan ("Simpan ke Ulang"). */
  personal?: boolean;
  /** Asal kartu pribadi, mis. "Bacaan: A busy Monday". */
  source?: string;
  /** V2/V3 dari AI saat disimpan dari Bacaan (hanya bila kata kerja di kalimatnya). */
  v2?: string;
  v3?: string;
  /** Penjelasan dari AI saat disimpan (hanya bila kata itu perlu dijelaskan). */
  note?: WordNote;
  /** Penjelasan sudah ditanyakan ke server (ada atau memang tidak perlu). */
  noteChecked?: boolean;
}

/** State form tambah/ubah Kataku. */
export interface FormState {
  editKey?: string;
  en: string;
  id: string;
  pron: string;
  ex: string;
  type: string;
  week: number;
}

/** Penjelasan detail per kata (dari data/raw/notes-*.js). */
export interface WordNote {
  core: string;
  forms?: [string, string][];
  use?: [string, string][];
  traps?: [string, string, string?][];
  see?: string[];
}

/** Frasa kunci & variasi jawaban per skenario. */
export interface ScenKey {
  phrases: [string, string, string][];
  variants: [string, string][];
}

/** Kata yang ditambahkan admin dari Bacaan untuk semua pelajar satu level
 * ("Dari bacaan" di Kosakata). Tidak dihitung ke total, ujian, maupun latihan. */
export interface SharedWord {
  id: string;
  level: string;
  type: string;
  en: string;
  pron: string;
  meaningId: string;
  example: string;
  v2: string;
  v3: string;
  source: string;
  note: WordNote | null;
}
