import type { Tes } from "@/lib/simulasi/data";
import type { SetIbt } from "@/lib/simulasi/ibt.types";
import type { SetIelts } from "@/lib/simulasi/ielts.types";
import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import type { SetToeic } from "@/lib/simulasi/toeic.types";

export interface IsiSet<S = SetItp> {
  set: S;
  lama: LamaAudio;
}

/** Set dari tes mana pun. */
export type SetTes = SetItp | SetToeic | SetIelts | SetIbt;

/** Satu set yang bisa dikerjakan. Isinya baru dimuat saat dibuka. */
export interface SetTerdaftar<S = SetItp> {
  id: string;
  muat: () => Promise<IsiSet<S>>;
}

/**
 * Set yang boleh tampil di aplikasi, urut Set 1, 2, 3. Diisi saat setnya lulus
 * (Tahap 1d). Id yang sudah dirilis tidak boleh diganti: hasil dan ujian yang
 * tersimpan menunjuk ke id itu.
 */
export const SET_ITP: SetTerdaftar[] = [
  { id: "itp-1", muat: () => import("@/lib/simulasi/set/itp-1") },
  { id: "itp-2", muat: () => import("@/lib/simulasi/set/itp-2") },
  { id: "itp-3", muat: () => import("@/lib/simulasi/set/itp-3") },
];

export const SET_TOEIC: SetTerdaftar<SetToeic>[] = [
  { id: "toeic-1", muat: () => import("@/lib/simulasi/set/toeic-1") },
  { id: "toeic-2", muat: () => import("@/lib/simulasi/set/toeic-2") },
  { id: "toeic-3", muat: () => import("@/lib/simulasi/set/toeic-3") },
];

export const SET_IELTS: SetTerdaftar<SetIelts>[] = [
  { id: "ielts-1", muat: () => import("@/lib/simulasi/set/ielts-1") },
  { id: "ielts-2", muat: () => import("@/lib/simulasi/set/ielts-2") },
  { id: "ielts-3", muat: () => import("@/lib/simulasi/set/ielts-3") },
];

export const SET_IBT: SetTerdaftar<SetIbt>[] = [
  { id: "ibt-1", muat: () => import("@/lib/simulasi/set/ibt-1") },
  { id: "ibt-2", muat: () => import("@/lib/simulasi/set/ibt-2") },
  { id: "ibt-3", muat: () => import("@/lib/simulasi/set/ibt-3") },
];

/** Menu Simulasi tes baru ada kalau sudah ada set yang bisa dikerjakan. */
export const SIMULASI_TAMPIL =
  SET_ITP.length + SET_TOEIC.length + SET_IELTS.length + SET_IBT.length > 0;

/**
 * Set contoh untuk tes dan app/dev/simulasi, bukan soal rilis. Dua yang pertama
 * kecil dan berwaktu pendek; yang ketiga berukuran asli.
 */
export const SET_CONTOH_ITP: SetTerdaftar[] = [
  ...["contoh-itp", "contoh-itp-2"].map((id) => ({
    id,
    muat: async () => {
      const m = await import("@/lib/simulasi/contoh/set-contoh");
      return { set: { ...m.SET_CONTOH, id }, lama: m.LAMA_CONTOH };
    },
  })),
  {
    id: "contoh-itp-3",
    muat: async () => {
      const [{ SET_PENUH }, { LAMA_CONTOH }] = await Promise.all([
        import("@/lib/simulasi/contoh/set-penuh"),
        import("@/lib/simulasi/contoh/set-contoh"),
      ]);
      return { set: SET_PENUH, lama: LAMA_CONTOH };
    },
  },
];

const setKecilToeic = (id: string): SetTerdaftar<SetToeic> => ({
  id,
  muat: async () => {
    const m = await import("@/lib/simulasi/contoh/set-contoh-toeic");
    return { set: { ...m.SET_KECIL_TOEIC, id }, lama: m.LAMA_CONTOH_TOEIC };
  },
});

/** Set contoh TOEIC: yang pertama dan ketiga kecil dan berwaktu pendek, berisi
 * semua jenis soal; yang kedua berukuran asli, untuk Review dan hasil. */
export const SET_CONTOH_TOEIC: SetTerdaftar<SetToeic>[] = [
  setKecilToeic("contoh-toeic"),
  {
    id: "contoh-toeic-2",
    muat: async () => {
      const [{ SET_PENUH_TOEIC }, { LAMA_CONTOH_TOEIC }] = await Promise.all([
        import("@/lib/simulasi/contoh/set-penuh-toeic"),
        import("@/lib/simulasi/contoh/set-contoh-toeic"),
      ]);
      return { set: SET_PENUH_TOEIC, lama: LAMA_CONTOH_TOEIC };
    },
  },
  setKecilToeic("contoh-toeic-3"),
];

const setKecilIelts = (id: string): SetTerdaftar<SetIelts> => ({
  id,
  muat: async () => {
    const m = await import("@/lib/simulasi/contoh/set-contoh-ielts");
    return { set: { ...m.SET_KECIL_IELTS, id }, lama: m.LAMA_CONTOH_IELTS };
  },
});

/** Set contoh IELTS: yang pertama dan ketiga kecil dan berwaktu pendek, berisi
 * semua bentuk soal di kedua versi; yang kedua berukuran asli, untuk Review dan
 * hasil. */
export const SET_CONTOH_IELTS: SetTerdaftar<SetIelts>[] = [
  setKecilIelts("contoh-ielts"),
  {
    id: "contoh-ielts-2",
    muat: async () => {
      const [{ SET_PENUH_IELTS }, { LAMA_CONTOH_IELTS }] = await Promise.all([
        import("@/lib/simulasi/contoh/set-penuh-ielts"),
        import("@/lib/simulasi/contoh/set-contoh-ielts"),
      ]);
      return { set: SET_PENUH_IELTS, lama: LAMA_CONTOH_IELTS };
    },
  },
  setKecilIelts("contoh-ielts-3"),
];

const setKecilIbt = (id: string): SetTerdaftar<SetIbt> => ({
  id,
  muat: async () => {
    const m = await import("@/lib/simulasi/contoh/set-contoh-ibt");
    return { set: { ...m.SET_KECIL_IBT, id }, lama: m.LAMA_CONTOH_IBT };
  },
});

/** Set contoh iBT: yang pertama dan ketiga kecil dan berwaktu pendek, berisi
 * semua jenis tugas di kedua jalur; yang kedua berukuran asli, untuk hasil. */
export const SET_CONTOH_IBT: SetTerdaftar<SetIbt>[] = [
  setKecilIbt("contoh-ibt"),
  {
    id: "contoh-ibt-2",
    muat: async () => {
      const [{ SET_PENUH_IBT }, { LAMA_CONTOH_IBT }] = await Promise.all([
        import("@/lib/simulasi/contoh/set-penuh-ibt"),
        import("@/lib/simulasi/contoh/set-contoh-ibt"),
      ]);
      return { set: SET_PENUH_IBT, lama: LAMA_CONTOH_IBT };
    },
  },
  setKecilIbt("contoh-ibt-3"),
];

/** Tes sebuah set; null kalau setnya tidak terdaftar. */
export const tesSet = (id: unknown): Tes | null => {
  const ada = (daftar: { id: string }[]) => daftar.some((s) => s.id === id);
  if (ada(SET_ITP) || ada(SET_CONTOH_ITP)) return "itp";
  if (ada(SET_TOEIC) || ada(SET_CONTOH_TOEIC)) return "toeic";
  if (ada(SET_IELTS) || ada(SET_CONTOH_IELTS)) return "ielts";
  return ada(SET_IBT) || ada(SET_CONTOH_IBT) ? "ibt" : null;
};
