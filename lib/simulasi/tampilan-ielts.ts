import type { Versi } from "@/lib/simulasi/data";
import type { BagianIelts } from "@/lib/simulasi/ielts.types";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { type IsiBagian, teksRentang } from "@/lib/simulasi/tampilan-itp";

// Teks untuk layar IELTS.

export const NAMA_VERSI: Record<Versi, string> = {
  academic: "Academic",
  umum: "General Training",
};

const LISTENING: IsiBagian = {
  nama: "Listening",
  isi: "4 rekaman, termasuk 2 menit untuk memeriksa",
  soal: 40,
  menit: 32,
};

/** Isi satu set di halaman depan dan halaman set, sama di semua set rilis
 * (dijaga periksaSetIelts). Lama Listening sebenarnya mengikuti audionya,
 * 30–36 menit. */
export const ISI_BAGIAN_IELTS: Record<Versi, Record<BagianIelts, IsiBagian>> = {
  academic: {
    listening: LISTENING,
    reading: {
      nama: "Academic Reading",
      isi: "3 teks panjang",
      soal: 40,
      menit: 60,
    },
  },
  umum: {
    listening: LISTENING,
    reading: {
      nama: "General Training Reading",
      isi: "Teks pendek, 2 teks dunia kerja, 1 teks panjang",
      soal: 40,
      menit: 60,
    },
  },
};

/** "6,5–7" */
export const teksBand = (r: Rentang): string =>
  teksRentang(r).replaceAll(".", ",");

/** Sisi kotak huruf di denah, dalam satuan viewBox-nya. */
export const SISI_HURUF = 34;
