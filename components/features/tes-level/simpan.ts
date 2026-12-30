import { create } from "zustand";

import { KUNCI } from "./hasilTersimpan";
import { hitungRentang, type Jawaban, JUMLAH, peta } from "./mesin";
import { SOAL } from "./soal";

// Jawaban tes level hanya disimpan di browser ini, supaya tesnya bisa dilanjutkan
// dan hasilnya bisa dibuka lagi. Tidak ada yang dikirim ke backend.

export interface Tes {
  jawaban: Jawaban[];
  /** Soal yang pernah tampil di browser ini; tes berikutnya memakai yang lain
   * dulu. */
  pernah: string[];
  /** Lagi nggak bisa dengar suara: soal suaranya jadi soal bacaan. */
  bisu: boolean;
}

export const BANKU = peta(SOAL);
const KOSONG: Tes = { jawaban: [], pernah: [], bisu: false };
const PILIHAN = [null, 0, 1, 2, 3];

/** Isi yang rusak, atau soal yang sudah tidak ada di bank, diabaikan. */
export const bacaTes = (): Tes => {
  try {
    const t = JSON.parse(localStorage.getItem(KUNCI)!) as Tes;
    return {
      jawaban: t.jawaban
        .filter((j) => BANKU.has(j.id) && PILIHAN.includes(j.pilih))
        .slice(0, JUMLAH),
      pernah: t.pernah.filter((id) => BANKU.has(id)),
      bisu: !!t.bisu,
    };
  } catch {
    return KOSONG;
  }
};

/** Rentangnya, atau `null` selama tesnya belum selesai. */
export const hasilDari = (jawaban: Jawaban[]) =>
  jawaban.length === JUMLAH ? hitungRentang(SOAL, jawaban) : null;

export const useTes = create<Tes>(() => KOSONG);

/** Dipanggil sekali di browser. Mengembalikan pemutusnya. */
export const muatTes = () => {
  useTes.setState(bacaTes());
  return useTes.subscribe((t) => {
    try {
      const hasil = hasilDari(t.jawaban);
      localStorage.setItem(KUNCI, JSON.stringify({ ...t, hasil }));
    } catch {
      // Penyimpanan ditutup atau penuh: tesnya tetap jalan, cuma tidak diingat.
    }
  });
};
