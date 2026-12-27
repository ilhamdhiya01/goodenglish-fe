import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import type { Modul } from "@/lib/simulasi/soal-ibt";
import { MIN_KATA } from "@/lib/simulasi/soal-writing";
import { JUDUL_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { lamaKasar, lamaTepat, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import {
  MIN_DISKUSI,
  type TahapTulis,
  TUGAS_TULIS,
} from "@/lib/simulasi/tulis-bicara-ibt";
import { confirmDialog, type ConfirmOptions } from "@/stores/useConfirmStore";

import { TOMBOL } from "./LayarUjian";

/** Ukuran dan warna mock Simulasi untuk confirmDialog. Dialog di layar lain
 * tidak ikut berubah. */
export const gayaTanya = (opsi: ConfirmOptions): ConfirmOptions => ({
  cta: true,
  ...opsi,
  boxClassName: "flat:border! flat:shadow-none!",
  buttonClassName: TOMBOL,
});

export const tanya = (opsi: ConfirmOptions) => confirmDialog(gayaTanya(opsi));

/** Menutup bagian sebelum waktunya habis. `cta`: warna tombolnya di desktop,
 * terakota di mock ITP dan hitam di mock TOEIC. */
export const tanyaSelesai = (
  bagian: BagianTes,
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

/** Menutup modul 1 iBT. Modul 2 memakai tanyaSelesai, karena bagiannya ikut
 * tertutup. */
export const tanyaSelesaiModul = (kosong: number, sisa: number) =>
  tanya({
    cta: false,
    title: "Selesaikan modul 1?",
    message: `${kosong ? `${kosong} soal belum dijawab` : "Semua soal sudah dijawab"} dan waktumu masih ${lamaKasar(sisa)}. Setelah modul 2 dimulai, modul ini tidak bisa dibuka lagi.`,
    confirmLabel: "Selesaikan",
    cancelLabel: "Periksa lagi",
  });

/** Menutup Writing. `kata` = jumlah kata Part 1 dan Part 2. */
export const tanyaSelesaiWriting = (kata: number[], sisa: number) =>
  tanya({
    cta: false,
    title: "Selesaikan Writing?",
    message: `Part 1: ${kata[0]} dari minimal ${MIN_KATA[1]} kata. Part 2: ${kata[1]} dari minimal ${MIN_KATA[2]} kata. Waktumu masih ${lamaKasar(sisa)}. Setelah selesai, bagian ini tidak bisa dibuka lagi.`,
    confirmLabel: "Selesaikan",
    cancelLabel: "Periksa lagi",
  });

/** Menutup satu tugas Writing iBT. `n` = kalimat yang belum lengkap di Build a
 * Sentence, selain itu jumlah kata. */
export const tanyaSelesaiTugas = (
  tahap: TahapTulis,
  n: number,
  sisa: number,
) => {
  const nama = (t: TahapTulis) => JUDUL_TUGAS_IBT[TUGAS_TULIS[t]];
  const isi = {
    1: n ? `${n} kalimat belum lengkap` : "Semua kalimat sudah lengkap",
    2: `Kamu menulis ${n} kata`,
    3: `Kamu menulis ${n} dari minimal ${MIN_DISKUSI} kata`,
  }[tahap];
  return tanya({
    cta: false,
    title: `Selesaikan ${nama(tahap)}?`,
    message: `${isi} dan waktumu masih ${lamaKasar(sisa)}. Setelah selesai, tugas ini tidak bisa dibuka lagi${tahap === 3 ? "" : ` dan waktu ${nama(tahap === 1 ? 2 : 3)} langsung berjalan`}.`,
    confirmLabel: "Selesaikan",
    cancelLabel: "Periksa lagi",
  });
};

/** Menutup Speaking tanpa menjawab sisanya, karena mikrofonnya bermasalah. */
export const tanyaLewatiSpeaking = (sudah: number) =>
  tanya({
    title: "Lewati Speaking?",
    message: `${sudah ? `Hanya ${sudah} jawaban yang sudah direkam yang dinilai.` : "Speaking tidak akan dinilai."} Bagian ini tidak bisa dibuka lagi.`,
    confirmLabel: "Lewati Speaking",
    cancelLabel: "Batal",
    tone: "danger",
  });

/** Keluar saat waktunya berjalan. Speaking tidak punya waktu keseluruhan. Di
 * iBT sisanya hanya untuk modul atau tugas Writing yang berjalan. */
export const tanyaKeluar = (k: {
  bagian: BagianTes;
  sisa: number;
  modul?: Modul;
  tahap?: TahapTulis;
}) => {
  const yang = k.tahap
    ? JUDUL_TUGAS_IBT[TUGAS_TULIS[k.tahap]]
    : `${NAMA_BAGIAN[k.bagian].pendek}${k.modul === 1 ? " modul 1" : ""}`;
  return tanya({
    title: "Keluar dari simulasi?",
    message:
      k.bagian === "speaking"
        ? "Jawaban yang sudah direkam tersimpan. Pertanyaan yang sedang dikerjakan diulang saat Speaking dilanjutkan."
        : `Waktu tetap berjalan seperti di tes asli. Jawabanmu tersimpan. ${yang} masih bisa dilanjutkan dalam ${lamaTepat(k.sisa)}${k.tahap && k.tahap < 3 ? ", lalu waktu tugas berikutnya langsung berjalan" : ""}.`,
    confirmLabel: "Keluar",
    cancelLabel: "Lanjut mengerjakan",
    tone: "danger",
  });
};
