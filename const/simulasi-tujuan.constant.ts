import type { Versi } from "@/lib/simulasi/data";

// Tujuan per tes di menu Simulasi. Terpisah dari tujuan belajar
// (tujuan.constant.ts): di sini tujuan hanya menentukan target skor, dan di
// IELTS juga versi tesnya.
// Angkanya berubah tiap tahun: cek ke sumber resmi sebelum rilis
// (docs/simulasi-tes/RENCANA.md bagian 3).

export interface TujuanSimulasi {
  id: string;
  label: string;
  /** Angka, "isi" = pelajar mengisi sendiri, null = tanpa target. */
  target: number | "isi" | null;
  /** Angkanya seperti ditulis sumbernya, kalau bukan `target` apa adanya. */
  tertulis?: string;
  /** Asal angkanya, dengan tahun. */
  sumber: string;
  /** Targetnya berlaku di tiap bagian, bukan untuk skor total. */
  tiapBagian?: true;
  /** IELTS: versi yang boleh dipilih; yang pertama terpilih lebih dulu. */
  versi?: Versi[];
}

export const TUJUAN_ITP: TujuanSimulasi[] = [
  {
    id: "s2-dalam-negeri",
    label: "Beasiswa S2 dalam negeri",
    target: 500,
    sumber: "LPDP 2026",
  },
  {
    id: "s3-dalam-negeri",
    label: "Beasiswa S3 dalam negeri",
    target: 530,
    sumber: "LPDP 2026",
  },
  {
    id: "bumn",
    label: "Rekrutmen BUMN",
    target: "isi",
    sumber: "Tiap perusahaan berbeda",
  },
  {
    id: "kampus",
    label: "Syarat kampus",
    target: "isi",
    sumber: "Tiap kampus berbeda",
  },
  { id: "latihan", label: "Latihan saja", target: null, sumber: "" },
];

// Angka KAI hanya ada di berita, jadi BUMN memakai "isi sendiri".
export const TUJUAN_TOEIC: TujuanSimulasi[] = [
  {
    id: "bumn",
    label: "Rekrutmen BUMN",
    target: "isi",
    sumber: "Tiap perusahaan berbeda",
  },
  {
    id: "kerja",
    label: "Lamaran atau kenaikan jabatan",
    target: "isi",
    sumber: "Tiap perusahaan berbeda",
  },
  { id: "latihan", label: "Latihan saja", target: null, sumber: "" },
];

export const TUJUAN_IELTS: TujuanSimulasi[] = [
  {
    id: "s2-luar-negeri",
    label: "S2 luar negeri",
    target: 6.5,
    sumber: "LPDP 2026",
    versi: ["academic"],
  },
  {
    id: "s3-luar-negeri",
    label: "S3 luar negeri",
    target: 7,
    tertulis: "7,0",
    sumber: "LPDP 2026",
    versi: ["academic"],
  },
  {
    id: "s2-dalam-negeri",
    label: "S2 dalam negeri",
    target: 6,
    tertulis: "6,0",
    sumber: "LPDP 2026",
    versi: ["academic"],
  },
  {
    id: "visa-australia",
    label: "Visa kerja Australia",
    target: 6,
    sumber: "Competent English",
    tiapBagian: true,
    versi: ["academic", "umum"],
  },
  {
    id: "kanada",
    label: "Pindah ke Kanada",
    target: 6,
    tertulis: "6,0",
    sumber: "Express Entry CLB 7",
    tiapBagian: true,
    versi: ["umum"],
  },
  {
    id: "latihan",
    label: "Latihan saja",
    target: null,
    sumber: "",
    versi: ["academic", "umum"],
  },
];

// Skor lama dari buku panduan LPDP; padanan di skala baru dipilih satu tingkat
// aman di atasnya (RENCANA bagian 3).
export const TUJUAN_IBT: TujuanSimulasi[] = [
  {
    id: "s2-luar-negeri",
    label: "S2 luar negeri",
    target: 4.5,
    sumber: "LPDP 2026 · setara 80 di skala lama",
  },
  {
    id: "s3-luar-negeri",
    label: "S3 luar negeri",
    target: 5,
    sumber: "LPDP 2026 · setara 94 di skala lama",
  },
  {
    id: "dalam-negeri",
    label: "S2 atau S3 dalam negeri",
    target: 4,
    sumber: "LPDP 2026 · setara 61–70 di skala lama",
  },
  { id: "latihan", label: "Latihan saja", target: null, sumber: "" },
];

/** Dua kalimat di layar tujuan iBT: `skala` di kotak, `visa` di bawah "Syarat
 * bisa berubah". */
export const CATATAN_TUJUAN_IBT = {
  skala:
    "Format baru sejak Januari 2026 memakai skala 1 sampai 6, bukan 0 sampai 120.",
  visa: "Untuk visa Australia, tesnya TOEFL iBT Australia, bukan yang ini. Kamu bisa berlatih lewat IELTS.",
};
