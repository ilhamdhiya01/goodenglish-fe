// Isi satu set simulasi. Setiap set satu file di lib/simulasi/set/, ditulis
// tangan dan harus lulus periksaSetItp() sebelum rilis. Bentuk set TOEIC ada di
// toeic.types.ts.

export type BagianItp = "listening" | "structure" | "reading";

/** Bagian dari tes mana pun. TOEIC: listening dan reading. */
export type BagianTes = BagianItp | "writing" | "speaking";

interface Soal {
  /** Nomor di dalam bagiannya, mulai 1. */
  no: number;
  /** Indeks jawaban benar, 0–3 = A–D. */
  kunci: 0 | 1 | 2 | 3;
  /** Jenis soal untuk rincian hasil, misalnya "Kosakata". */
  jenis: string;
  /** Pembahasan berbahasa Indonesia. */
  bahas: string;
}

export type EmpatPilihan = [string, string, string, string];

export interface Berpilihan extends Soal {
  pilihan: EmpatPilihan;
  /** Kenapa tiap pilihan salah, urut A–D; "" untuk kuncinya. Tampil di
   * pembahasan, di bawah pilihan salah yang dipilih pelajar. */
  kenapaSalah: EmpatPilihan;
}

export interface BarisNaskah {
  oleh: string;
  teks: string;
}

/** Pertanyaannya hanya terdengar saat ujian; teksnya tampil di pembahasan. */
export interface SoalDengar extends Berpilihan {
  tanya: string;
  /** File audio pertanyaannya. */
  audio: string;
}

/** Satu percakapan atau kuliah beserta soalnya. */
export interface Rekaman {
  part: "A" | "B" | "C";
  audio: string;
  naskah: BarisNaskah[];
  soal: SoalDengar[];
}

/** Kalimat rumpang, tempat kosongnya ditulis "___". */
export interface SoalRumpang extends Berpilihan {
  tipe: "rumpang";
  kalimat: string;
}

/** Empat bagian bergaris bawah ditulis dalam [kurung siku], urut A–D. */
export interface SoalSalah extends Soal {
  tipe: "salah";
  kalimat: string;
  /** Yang seharusnya tertulis di bagian yang salah. */
  betul: string;
}

export interface SoalBaca extends Berpilihan {
  /** Versi desktop, boleh menyebut nomor baris ("line 10"). */
  tanya: string;
  /** Versi HP kalau `tanya` menyebut baris: di HP barisnya berubah. */
  tanyaHp?: string;
}

export interface Bacaan {
  /** Paragraf → baris. Barisnya tetap supaya nomor baris di soal benar. */
  paragraf: string[][];
  soal: SoalBaca[];
}

export interface SetItp {
  id: string;
  /** Detik per bagian, hanya untuk set contoh. Set rilis memakai waktu asli. */
  waktu?: Record<BagianItp, number>;
  listening: Rekaman[];
  structure: (SoalRumpang | SoalSalah)[];
  reading: Bacaan[];
}

/**
 * Nama file audio → lamanya dalam detik. Terpisah dari isi soal karena baru
 * diketahui setelah audionya dibuat.
 */
export type LamaAudio = Record<string, number>;
