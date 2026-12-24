import {
  TUJUAN_IBT,
  TUJUAN_IELTS,
  TUJUAN_ITP,
  TUJUAN_TOEIC,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { Tes, Versi } from "@/lib/simulasi/data";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import { SKOR_IBT } from "@/lib/simulasi/skor-ibt";
import { SKOR_IELTS } from "@/lib/simulasi/skor-ielts";
import { type Rentang, SKOR_ITP } from "@/lib/simulasi/skor-itp";
import { SKOR_TOEIC } from "@/lib/simulasi/skor-toeic";
import { ISI_BAGIAN_IBT } from "@/lib/simulasi/tampilan-ibt";
import { ISI_BAGIAN_IELTS } from "@/lib/simulasi/tampilan-ielts";
import { ISI_BAGIAN, type IsiBagian } from "@/lib/simulasi/tampilan-itp";
import { ISI_BAGIAN_TOEIC } from "@/lib/simulasi/tampilan-toeic";
import { bagianUjian } from "@/lib/simulasi/ujian";

// Yang berbeda antar tes di halaman depan, tujuan, set, dan hasil. Dibaca tanpa
// memuat isi soalnya.

interface InfoTes {
  nama: string;
  /** Bagian akhir alamatnya: /simulasi/<alamat>. */
  alamat: string;
  untuk: string;
  /** Pemilik tesnya, untuk "Tidak dibuat atau disetujui oleh …". */
  pemilik: string;
  /** Lama satu set, kalau bukan jumlah menit bagiannya. */
  lama?: string;
  /** Urut seperti tesnya. */
  bagian: (IsiBagian & { id: BagianTes })[];
  /** Di halaman set. */
  aturan: string[];
  tujuan: TujuanSimulasi[];
  skor: Record<"total" | "bagian", Rentang>;
}

const susun = (tes: Tes, isi: Partial<Record<BagianTes, IsiBagian>>) =>
  bagianUjian("penuh", tes).map((id) => ({ id, ...isi[id]! }));

export const INFO_TES: Record<Tes, InfoTes> = {
  itp: {
    nama: "TOEFL ITP",
    alamat: "toefl-itp",
    untuk: "Kampus dan beasiswa dalam negeri",
    pemilik: "ETS",
    bagian: susun("itp", ISI_BAGIAN),
    aturan: [
      "Audio diputar satu kali. Pertanyaannya hanya terdengar.",
      "Bagian yang sudah lewat tidak bisa dibuka lagi.",
      "Jawaban salah tidak mengurangi nilai.",
    ],
    tujuan: TUJUAN_ITP,
    skor: SKOR_ITP,
  },
  toeic: {
    nama: "TOEIC",
    alamat: "toeic",
    untuk: "Lamaran kerja dan karier",
    pemilik: "ETS",
    bagian: susun("toeic", ISI_BAGIAN_TOEIC),
    aturan: [
      "Audio diputar satu kali, soal berganti sendiri.",
      "Di Reading, soal bisa ditandai dan ditinjau lagi.",
      "Jawaban salah tidak mengurangi nilai.",
    ],
    tujuan: TUJUAN_TOEIC,
    skor: SKOR_TOEIC,
  },
  ielts: {
    nama: "IELTS",
    alamat: "ielts",
    untuk: "Kuliah, kerja, pindah negara",
    pemilik: "British Council, IDP, atau Cambridge",
    lama: "±2 jam 45 menit",
    // Isi General Training: bagianTes.
    bagian: susun("ielts", ISI_BAGIAN_IELTS.academic),
    aturan: [
      "Audio diputar satu kali.",
      "Salah eja dan kelebihan kata dihitung salah.",
    ],
    tujuan: TUJUAN_IELTS,
    skor: SKOR_IELTS,
  },
  ibt: {
    nama: "TOEFL iBT",
    alamat: "toefl-ibt",
    untuk: "Kuliah dan beasiswa luar negeri",
    pemilik: "ETS",
    lama: "±90 menit",
    bagian: susun("ibt", ISI_BAGIAN_IBT),
    aturan: [
      "Audio diputar satu kali. Boleh mencatat.",
      "Reading dan Listening punya 2 modul. Modul 2 bisa lebih mudah atau lebih sulit, tergantung hasil modul 1. Modul 1 tidak bisa dibuka lagi.",
    ],
    tujuan: TUJUAN_IBT,
    skor: SKOR_IBT,
  },
};

/** Urutan tes di halaman depan. */
export const SEMUA_TES: Tes[] = ["itp", "toeic", "ielts", "ibt"];

/** Bagian satu tes, urut. Di IELTS isinya mengikuti versinya. */
export const bagianTes = (tes: Tes, versi?: Versi): InfoTes["bagian"] =>
  tes === "ielts" && versi
    ? susun(tes, ISI_BAGIAN_IELTS[versi])
    : INFO_TES[tes].bagian;

export const isiBagian = (
  tes: Tes,
  bagian: BagianTes,
  versi?: Versi,
): IsiBagian => bagianTes(tes, versi).find((b) => b.id === bagian)!;

export const jumlahMenit = (bagian: IsiBagian[]) =>
  bagian.reduce((n, b) => n + b.menit, 0);

/** "140 soal"; di IELTS "4 bagian", karena Writing dan Speaking tidak dihitung
 * per soal. */
export const jumlahIsi = (bagian: IsiBagian[]): string =>
  bagian.some((b) => b.satuan)
    ? `${bagian.length} bagian`
    : `${bagian.reduce((n, b) => n + b.soal, 0)} soal`;

/** "60 menit", atau "11–14 menit" di Speaking. */
export const lamaBagian = (b: IsiBagian): string =>
  b.lama ?? `${b.menit} menit`;
