import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import { lamaTepat, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { confirmDialog, type ConfirmOptions } from "@/stores/useConfirmStore";

import { TOMBOL } from "./LayarUjian";

/** confirmDialog dengan ukuran dan warna mock Simulasi. Dialog di layar lain
 * tidak ikut berubah. */
export const tanya = (opsi: ConfirmOptions) =>
  confirmDialog({
    ...opsi,
    cta: true,
    boxClassName: "flat:border! flat:shadow-none!",
    buttonClassName: TOMBOL,
  });

/** Keluar saat waktunya berjalan. */
export const tanyaKeluar = (k: { bagian: BagianItp; sisa: number }) =>
  tanya({
    title: "Keluar dari simulasi?",
    message: `Waktu tetap berjalan seperti di tes asli. Jawabanmu tersimpan. ${NAMA_BAGIAN[k.bagian].pendek} masih bisa dilanjutkan dalam ${lamaTepat(k.sisa)}.`,
    confirmLabel: "Keluar",
    cancelLabel: "Lanjut mengerjakan",
    tone: "danger",
  });
