import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import { lamaKasar, lamaTepat, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { confirmDialog, type ConfirmOptions } from "@/stores/useConfirmStore";

import { TOMBOL } from "./LayarUjian";

/** confirmDialog dengan ukuran dan warna mock Simulasi. Dialog di layar lain
 * tidak ikut berubah. */
export const tanya = (opsi: ConfirmOptions) =>
  confirmDialog({
    cta: true,
    ...opsi,
    boxClassName: "flat:border! flat:shadow-none!",
    buttonClassName: TOMBOL,
  });

/** Menutup bagian sebelum waktunya habis. `cta`: warna tombolnya di desktop,
 * terakota di mock ITP dan hitam di mock TOEIC. */
export const tanyaSelesai = (
  bagian: BagianItp,
  kosong: number,
  sisa: number,
  cta = true,
) =>
  tanya({
    cta,
    title: `Selesaikan ${NAMA_BAGIAN[bagian].pendek}?`,
    message: `${kosong ? `${kosong} soal belum dijawab` : "Semua soal sudah dijawab"} dan waktumu masih ${lamaKasar(sisa)}. Setelah selesai, bagian ini tidak bisa dibuka lagi.`,
    confirmLabel: "Selesaikan",
    cancelLabel: "Periksa lagi",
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
