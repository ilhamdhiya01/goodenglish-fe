import type { LamaAudio, SetItp } from "@/lib/simulasi/simulasi.types";

export interface IsiSet {
  set: SetItp;
  lama: LamaAudio;
}

/** Satu set yang bisa dikerjakan. Isinya baru dimuat saat dibuka. */
export interface SetTerdaftar {
  id: string;
  muat: () => Promise<IsiSet>;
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

/** Menu Simulasi tes baru ada kalau sudah ada set yang bisa dikerjakan. */
export const SIMULASI_TAMPIL = SET_ITP.length > 0;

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
