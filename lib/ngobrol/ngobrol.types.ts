import type { LevelId } from "@/lib/types/session.types";

export type TopikId =
  "rutinitas" | "kenalan" | "makanan" | "akhir-pekan" | "pekerjaan" | "bebas";

/** Detik diam sebelum AI menjawab. */
export type Tunggu = 1 | 2 | 3;

/** Teks ucapan AI: Inggris saja, dengan artinya, atau disembunyikan. */
export type ModeTeks = "inggris" | "arti" | "sembunyi";

export interface Pengaturan {
  tunggu: Tunggu;
  teks: ModeTeks;
}

/** Yang sedang terjadi di layar obrolan. */
export type Keadaan =
  | "sambung"
  | "ai"
  | "ulang"
  | "siap"
  | "aku"
  | "ramai"
  | "pikir"
  | "lama"
  | "bisu"
  | "akhir"
  | "jeda"
  | "jeda-otomatis"
  | "lanjut"
  | "putus";

/** Satu ucapan di teks obrolan. */
export interface Ucapan {
  id: string;
  dari: "ai" | "aku";
  teks: string;
  /** Ucapan AI: tidak akan bertambah lagi. */
  lengkap?: boolean;
  arti?: string;
}

/** Kalimat Inggris dan artinya. */
export interface Kalimat {
  en: string;
  id: string;
}

/** Isi "Bantu aku": pertanyaan AI terakhir dan cara memulai jawabannya. */
export interface Bantuan {
  /** Arti seluruh ucapannya. */
  arti: string;
  tanya: Kalimat;
  mulai: Kalimat[];
}

export interface Koreksi {
  id: string;
  salah: string;
  benar: string;
  alasan: string;
  /** Artinya berubah, atau pendengar harus menebak. */
  fatal?: boolean;
  /** Berapa kali muncul di obrolan ini. */
  kali: number;
}

export interface Catatan {
  /** Satu kalimat: apa yang sudah bisa. */
  ringkas: string;
  /** Yang pertama dilatih lebih dulu. */
  koreksi: Koreksi[];
  natural: { dari: string; jadi: string; alasan: string } | null;
}

/** Satu obrolan yang sudah selesai. */
export interface Obrolan {
  id: string;
  topik: TopikId;
  level: LevelId;
  /** Waktu mulai, ISO. */
  mulai: string;
  detik: number;
  giliran: number;
  /** Jumlah koreksi; `null` = catatannya belum jadi. */
  koreksi: number | null;
}

/** GET /ngobrol/usage: obrolan minggu ini. */
export interface JatahNgobrol {
  used: number;
  /** `null` = tanpa batas. */
  limit: number | null;
  /** Batas satu obrolan, detik. */
  maxSec: number;
}

/** POST /ngobrol/sessions dan /resume: izin sekali pakai untuk menyambung ke Google. */
export interface IzinNgobrol {
  id: string;
  token: string;
  model: string;
  /** Untuk sambungan kedua, yang menulis ucapan pelajar selagi ia bicara. */
  words: { token: string; model: string } | null;
  remainingSec: number;
}

/** Bantuan untuk satu ucapan AI: POST /ngobrol/sessions/:id/help. */
export interface BantuanNgobrol {
  meaning: string;
  question: Kalimat;
  starts: Kalimat[];
}

/** Satu baris obrolan, seperti disimpan server. */
export interface BarisNgobrol {
  role: "ai" | "user";
  text: string;
}

export interface KoreksiNgobrol {
  id: number;
  original: string;
  corrected: string;
  explanation: string;
  /** Kategori dan aturan untuk Buku kesalahanku. */
  category: string;
  rule?: string;
  /** Kosong di catatan yang dibuat sebelum 29 Des 2026. */
  importance?: "meaning" | "wrong" | "small";
  times: number;
}

/** POST /ngobrol/sessions/:id/notes. */
export interface CatatanNgobrol {
  /** `null` = AI-nya gagal, boleh dicoba lagi. */
  notes: {
    summary: string;
    corrections: KoreksiNgobrol[];
    natural: { original: string; natural: string; explanation: string } | null;
  } | null;
  transcript: BarisNgobrol[];
  /** Koreksi yang ditandai "Aku tidak bilang begitu". */
  removed: number[];
}

/** GET /ngobrol/sessions: satu obrolan yang sudah selesai. */
export interface RiwayatNgobrol {
  id: string;
  topic: TopikId;
  level: LevelId;
  startedAt: string;
  usedSec: number;
  turns: number;
  corrections: number | null;
  /** Koreksinya belum masuk Buku kesalahanku. */
  fresh: boolean;
}

/** Waktu satu obrolan menurut server, detik. */
export interface WaktuNgobrol {
  usedSec: number;
  remainingSec: number;
}
