import type { Berpilihan } from "@/lib/simulasi/simulasi.types";
import type { BarisToeic, Blok } from "@/lib/simulasi/toeic.types";

// Isi satu set TOEFL iBT (format sejak Januari 2026). Reading dan Listening
// punya dua modul: semua orang mengerjakan `modul1`, lalu `mudah` atau `sulit`
// menurut hasilnya. Susunannya modul → kelompok → soal. Nomor soal mulai dari 1
// dan lanjut di modul 2: Reading 1–35 lalu 36–50, Listening 1–32 lalu 33–47;
// `mudah` dan `sulit` memakai nomor yang sama. Harus lulus periksaSetIbt()
// sebelum rilis. Writing dan Speaking menyusul di Tahap 4b.

/** Bagian yang bermodul. */
export type BagianIbt = "reading" | "listening";

export type TugasBaca = "kata" | "harian" | "akademik";
export type TugasDengar = "respons" | "percakapan" | "pengumuman" | "kuliah";
export type TugasIbt = TugasBaca | TugasDengar;

interface DasarKelompok {
  /** Tetap dikerjakan dan dibahas, tetapi tidak dihitung. Hanya di modul 1. */
  tanpaSkor?: true;
}

/** Soal dengan empat pilihan. Jenisnya di hasil dibaca dari `tugas`
 * kelompoknya. */
export interface SoalIbt extends Omit<Berpilihan, "jenis"> {
  /** Kutipan persis dari satu baris naskah, satu paragraf, atau satu baris
   * tabel yang membuktikan jawabannya. */
  bukti: string;
}

export interface SoalTanya extends SoalIbt {
  tanya: string;
}

// ── Reading ──────────────────────────────────────────────────────────────────

/** Complete the Words: 10 soal per paragraf. */
export interface KelompokKata extends DasarKelompok {
  tugas: "kata";
  /**
   * Paragraf utuh, 70–100 kata. Kata yang dilubangi ditulis lengkap di dalam
   * [kurung siku]: "Archaeologists [have] found [small] beads". Potongan yang
   * tampil dan jawabannya dihitung dari kata itu (pecahKata), jadi jangan
   * ditulis. Yang dilubangi: tiap kata kedua mulai kalimat kedua, sampai 10
   * kata. Kata satu huruf, angka, dan kata bertanda hubung atau apostrof tidak
   * ikut dihitung.
   */
  paragraf: string;
  /** Urut seperti lubangnya. */
  soal: { no: number; bahas: string }[];
}

/** Read in Daily Life: pesan, pengumuman, jadwal, atau tagihan. 2–3 soal. */
export interface KelompokHarian extends DasarKelompok {
  tugas: "harian";
  teks: Blok[];
  soal: SoalTanya[];
}

/** Read an Academic Passage: sekitar 200 kata, 5 soal. */
export interface KelompokAkademik extends DasarKelompok {
  tugas: "akademik";
  judul: string;
  paragraf: string[];
  soal: SoalTanya[];
}

export type KelompokBaca = KelompokKata | KelompokHarian | KelompokAkademik;

// ── Listening ────────────────────────────────────────────────────────────────

/** Listen and Choose a Response. Kalimatnya hanya terdengar. */
export interface KelompokRespons extends DasarKelompok {
  tugas: "respons";
  audio: string;
  naskah: [BarisToeic];
  soal: [SoalIbt];
}

/** Conversation dan Announcement 2 soal, Academic Talk 4 soal. */
export interface KelompokRekaman extends DasarKelompok {
  tugas: "percakapan" | "pengumuman" | "kuliah";
  audio: string;
  naskah: BarisToeic[];
  soal: SoalTanya[];
}

export type KelompokDengar = KelompokRespons | KelompokRekaman;

// ── Set ──────────────────────────────────────────────────────────────────────

/** Kelompoknya urut seperti saat dikerjakan. */
export interface BagianModul<K> {
  modul1: K[];
  mudah: K[];
  sulit: K[];
}

export type KelompokIbt = KelompokBaca | KelompokDengar;

export interface SetIbt {
  id: string;
  /** Hanya untuk set contoh, dalam detik: Reading modul 1 dan 2, dan waktu
   * menjawab tiap soal Listening. */
  waktu?: { reading: [modul1: number, modul2: number]; jawab: number };
  reading: BagianModul<KelompokBaca>;
  listening: BagianModul<KelompokDengar>;
}
