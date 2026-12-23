import type { Tes } from "@/lib/simulasi/data";
import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";
import type { SetToeic } from "@/lib/simulasi/toeic.types";

export interface IsiSet<S = SetItp> {
  set: S;
  lama: LamaAudio;
}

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

/** Selama kosong, TOEIC tidak tampil di aplikasi. Diisi di Tahap 2b. */
export const SET_TOEIC: SetTerdaftar<SetToeic>[] = [];

/** Menu Simulasi tes baru ada kalau sudah ada set yang bisa dikerjakan. */
export const SIMULASI_TAMPIL = SET_ITP.length + SET_TOEIC.length > 0;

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

/** Set contoh TOEIC: satu kecil berwaktu pendek dengan semua jenis soal, dan
 * satu berukuran asli untuk layar Review dan hasil. */
export const SET_CONTOH_TOEIC: SetTerdaftar<SetToeic>[] = [
  {
    id: "contoh-toeic",
    muat: async () => {
      const m = await import("@/lib/simulasi/contoh/set-contoh-toeic");
      return { set: m.SET_KECIL_TOEIC, lama: m.LAMA_CONTOH_TOEIC };
    },
  },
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
];

/** Tes sebuah set; null kalau setnya tidak terdaftar. */
export const tesSet = (id: unknown): Tes | null => {
  const ada = (daftar: { id: string }[]) => daftar.some((s) => s.id === id);
  if (ada(SET_ITP) || ada(SET_CONTOH_ITP)) return "itp";
  return ada(SET_TOEIC) || ada(SET_CONTOH_TOEIC) ? "toeic" : null;
};
