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
