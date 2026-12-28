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
  remainingSec: number;
}

/** Bantuan untuk satu ucapan AI: POST /ngobrol/sessions/:id/help. */
export interface BantuanNgobrol {
  meaning: string;
  question: Kalimat;
  starts: Kalimat[];
}

/** Waktu satu obrolan menurut server, detik. */
export interface WaktuNgobrol {
  usedSec: number;
  remainingSec: number;
}
