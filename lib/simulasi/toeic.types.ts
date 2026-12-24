import type { Berpilihan, EmpatPilihan } from "@/lib/simulasi/simulasi.types";

// Isi satu set TOEIC Listening & Reading, disusun per part. Nomor soalnya
// seperti tes asli: 1–100 di Listening, 101–200 di Reading. Harus lulus
// periksaSetToeic() sebelum rilis.

export type BagianToeic = "listening" | "reading";

/** Soal dengan empat pilihan. Jenis soal untuk rincian hasil hanya ditulis di
 * Part 1–5; di Part 6 dan 7 dibaca dari bentuk soalnya (soal-toeic.ts). */
type Soal4 = Omit<Berpilihan, "jenis">;

// ── Listening ────────────────────────────────────────────────────────────────

/** Foto di public/simulasi/<id set>/. */
export interface Foto {
  berkas: string;
  /** Teks alternatif berbahasa Inggris yang netral: menyebut apa yang ada di
   * foto tanpa membocorkan pernyataan yang benar. */
  alt: string;
  /** Alamat halaman asal fotonya. */
  sumber: string;
  /** Misalnya "CC0" atau "Unsplash License". */
  lisensi: string;
}

/** Part 1. `pilihan` = empat pernyataan, hanya terdengar saat ujian. */
export interface SoalFoto extends Soal4 {
  jenis: "Orang" | "Benda dan tempat";
  foto: Foto;
  /** Satu file berisi keempat pernyataannya. */
  audio: string;
}

export type TigaPilihan = [string, string, string];

/** Part 2. `tanya` dan `pilihan` (tiga respons) hanya terdengar saat ujian. */
export interface SoalRespons extends Omit<
  Soal4,
  "kunci" | "pilihan" | "kenapaSalah"
> {
  /** 0–2 = A–C. */
  kunci: 0 | 1 | 2;
  jenis: "Kata tanya" | "Ya atau tidak" | "Pilihan" | "Pernyataan";
  tanya: string;
  pilihan: TigaPilihan;
  kenapaSalah: TigaPilihan;
  /** Satu file berisi pertanyaan dan ketiga responsnya. */
  audio: string;
}

export interface BarisToeic {
  oleh: "Man" | "Woman" | "Man 2" | "Woman 2";
  teks: string;
}

/** Soal Part 3 dan 4: tampil di layar, dan pertanyaannya juga dibacakan. */
export interface SoalRekaman extends Soal4 {
  /** "Grafik" = pertanyaannya diawali "Look at the graphic."; jedanya 12
   * detik dan rekamannya harus punya `grafik`. */
  jenis: "Topik" | "Rincian" | "Kesimpulan" | "Maksud ucapan" | "Grafik";
  tanya: string;
  /** File audio pertanyaannya. */
  audio: string;
}

/** Satu percakapan (Part 3) atau pembicaraan (Part 4) dengan tiga soal. */
export interface RekamanToeic {
  /** Lanjutan "Questions 62–64 refer to the following …", misalnya
   * "conversation and price list". Kalimat utuhnya ada di awal audio, tetapi
   * tidak ditulis di naskah. */
  rujukan: string;
  audio: string;
  naskah: BarisToeic[];
  grafik?: Blok[];
  soal: SoalRekaman[];
}

// ── Teks bacaan dan grafik ───────────────────────────────────────────────────

/**
 * Satu potong teks, dirender sebagai HTML. Baris baru di dalam `teks` dan
 * nilai isian ditulis "\n" (alamat, penutup surat).
 */
export type Blok =
  /** Judul, nama perusahaan, atau subjudul. */
  | { tipe: "judul"; teks: string }
  | { tipe: "paragraf"; teks: string }
  /** Label dan nilainya: kepala surel (To, From, Date, Subject), formulir,
   * rincian pesanan. */
  | { tipe: "isian"; isi: [label: string, nilai: string][] }
  | { tipe: "daftar"; isi: string[] }
  /** Jadwal, daftar harga, tagihan. Tiap baris sepanjang `kolom`. */
  | { tipe: "tabel"; kolom: string[]; baris: string[][] }
  /** Satu pesan di obrolan atau pesan singkat. */
  | { tipe: "pesan"; oleh: string; jam: string; teks: string };

// ── Reading ──────────────────────────────────────────────────────────────────

/** Part 5. Tempat kosongnya ditulis "___". */
export interface SoalKalimat extends Soal4 {
  jenis:
    | "Bentuk kata"
    | "Kata kerja"
    | "Kosakata"
    | "Kata depan"
    | "Kata hubung"
    | "Kata ganti";
  kalimat: string;
}

/** Part 6. Soal pertama mengisi "___" pertama di teksnya, dan seterusnya. */
export interface SoalIsi extends Soal4 {
  /** "kalimat" = memilih satu kalimat utuh; tepat satu di tiap teks. */
  tipe: "kata" | "kalimat";
}

export interface TeksRumpang {
  /** Lanjutan "Questions 131–134 refer to the following …": "e-mail". */
  rujukan: string;
  teks: Blok[];
  soal: SoalIsi[];
}

/** Part 7. Teksnya tidak punya nomor baris: sebut paragrafnya saja. */
export interface SoalTeks extends Soal4 {
  tanya: string;
}

/** Satu sampai tiga teks yang ditanyakan bersama. */
export interface KelompokTeks {
  /** "e-mail", "advertisement and e-mail", dan seterusnya. */
  rujukan: string;
  teks: Blok[][];
  soal: SoalTeks[];
}

export interface SetToeic {
  id: string;
  /** Hanya untuk set contoh: detik di Reading. Lama Listening selalu mengikuti
   * audionya. */
  waktu?: { reading: number };
  part1: SoalFoto[];
  part2: SoalRespons[];
  part3: RekamanToeic[];
  part4: RekamanToeic[];
  part5: SoalKalimat[];
  part6: TeksRumpang[];
  /** Teks tunggal dulu, lalu kelompok ganda dan tiga. */
  part7: KelompokTeks[];
}

/** Bentuk yang sama di semua part. */
export type SoalToeic = Omit<Soal4, "pilihan" | "kenapaSalah"> & {
  pilihan: EmpatPilihan | TigaPilihan;
  kenapaSalah: EmpatPilihan | TigaPilihan;
};
