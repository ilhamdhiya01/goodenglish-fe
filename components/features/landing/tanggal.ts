import { useSyncExternalStore } from "react";

let hariIni: Date | undefined;
const baca = () => (hariIni ??= new Date());
const tidakBerubah = () => () => {};

/** Hari ini menurut pengunjung. `null` di server, karena halamannya dibuat saat
 * build. */
export const useHariIni = () =>
  useSyncExternalStore(tidakBerubah, baca, () => null);

/** "Sabtu, 26 Des", atau "26 Des" kalau `pendek`. */
export const tanggal = (dari: Date | null, tambah: number, pendek = false) =>
  dari
    ? new Intl.DateTimeFormat("id-ID", {
        ...(!pendek && { weekday: "long" }),
        day: "numeric",
        month: "short",
      }).format(
        new Date(dari.getFullYear(), dari.getMonth(), dari.getDate() + tambah),
      )
    : "";
