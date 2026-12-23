import {
  TUJUAN_IELTS,
  TUJUAN_ITP,
  TUJUAN_TOEIC,
  type TujuanSimulasi,
} from "@/const/simulasi-tujuan.constant";
import type { Tes } from "@/lib/simulasi/data";
import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import { SKOR_IELTS } from "@/lib/simulasi/skor-ielts";
import { type Rentang, SKOR_ITP } from "@/lib/simulasi/skor-itp";
import { SKOR_TOEIC } from "@/lib/simulasi/skor-toeic";
import { ISI_BAGIAN_IELTS } from "@/lib/simulasi/tampilan-ielts";
import { ISI_BAGIAN, type IsiBagian } from "@/lib/simulasi/tampilan-itp";
import { ISI_BAGIAN_TOEIC } from "@/lib/simulasi/tampilan-toeic";
import { bagianUjian } from "@/lib/simulasi/ujian";

// Yang berbeda antar tes di halaman depan, tujuan, set, dan hasil. Dibaca tanpa
// memuat isi soalnya.

interface InfoTes {
  nama: string;
  untuk: string;
  /** Urut seperti tesnya. */
  bagian: (IsiBagian & { id: BagianItp })[];
  /** Di halaman set. */
  aturan: string[];
  tujuan: TujuanSimulasi[];
  skor: Record<"total" | "bagian", Rentang>;
}

const susun = (tes: Tes, isi: Partial<Record<BagianItp, IsiBagian>>) =>
  bagianUjian("penuh", tes).map((id) => ({ id, ...isi[id]! }));

export const INFO_TES: Record<Tes, InfoTes> = {
  itp: {
    nama: "TOEFL ITP",
    untuk: "Kampus dan beasiswa dalam negeri",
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
    untuk: "Lamaran kerja dan karier",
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
    untuk: "Kuliah, kerja, pindah negara",
    // Isi General Training ada di ISI_BAGIAN_IELTS.
    bagian: susun("ielts", ISI_BAGIAN_IELTS.academic),
    aturan: [
      "Audio diputar satu kali.",
      "Salah eja dan kelebihan kata dihitung salah.",
    ],
    tujuan: TUJUAN_IELTS,
    skor: SKOR_IELTS,
  },
};

/** Urutan tes di halaman depan. */
export const SEMUA_TES: Tes[] = ["itp", "toeic", "ielts"];

export const isiBagian = (tes: Tes, bagian: BagianItp): IsiBagian =>
  INFO_TES[tes].bagian.find((b) => b.id === bagian)!;
