// Tujuan belajar: chosen in the first-run flow or in Pengaturan, stored as
// plan.tujuan. Shared with goodenglish-be src/common/tujuan.ts — keep the
// ids in sync. A new goal (e.g. persiapan ujian) is one more entry here and
// there; content without a goal tag is for every goal.
export const TUJUAN = [
  {
    id: "harian",
    label: "Sehari-hari",
    desc: "Ngobrol, jalan-jalan, belanja, dan kenalan dengan orang baru.",
  },
  {
    id: "kerja",
    label: "Untuk kerja",
    desc: "Meeting, email, presentasi, dan wawancara kerja.",
  },
  {
    id: "luar-negeri",
    label: "Kerja di luar negeri",
    desc: "Bekerja dan tinggal di negara lain: kantor, tempat tinggal, urusan harian.",
  },
] as const;

export type Tujuan = (typeof TUJUAN)[number]["id"];

/** Skipped, or a learner from before goals existed. */
export const TUJUAN_BAWAAN: Tujuan = "harian";

export const isTujuan = (v: unknown): v is Tujuan =>
  TUJUAN.some((t) => t.id === v);

export const tujuanLabel = (id: Tujuan) =>
  TUJUAN.find((t) => t.id === id)!.label;

/** Bacaan / Menyimak: content without a goal is for every goal. */
export const untukTujuan = (id: Tujuan | null | undefined) =>
  id ? tujuanLabel(id) : "Semua tujuan";
