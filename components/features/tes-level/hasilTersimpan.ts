import type { Hasil } from "./mesin";

export const KUNCI = "ge-tes-level";

/** Hasil tes yang sudah selesai di browser ini, atau `null`. Terpisah dari
 * simpan.ts supaya layar pembuka aplikasi tidak ikut memuat bank soalnya. */
export const hasilTersimpan = (): Hasil | null => {
  try {
    return JSON.parse(localStorage.getItem(KUNCI)!)?.hasil ?? null;
  } catch {
    return null;
  }
};
