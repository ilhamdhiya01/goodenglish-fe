// Tujuan per tes di menu Simulasi. Terpisah dari tujuan belajar
// (tujuan.constant.ts): di sini tujuan hanya menentukan target skor.
// Angkanya berubah tiap tahun: cek ke sumber resmi sebelum rilis
// (docs/simulasi-tes/RENCANA.md bagian 3).

export interface TujuanSimulasi {
  id: string;
  label: string;
  /** Angka, "isi" = pelajar mengisi sendiri, null = tanpa target. */
  target: number | "isi" | null;
  /** Asal angkanya, dengan tahun. */
  sumber: string;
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
