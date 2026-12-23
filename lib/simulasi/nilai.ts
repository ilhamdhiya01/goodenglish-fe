import type { Jawaban } from "@/lib/simulasi/ujian";

// Menghitung jawaban benar, sama di semua tes.

interface BenarJenis {
  /** "Part A", "Written Expression", dan seterusnya. */
  kelompok: string;
  jenis: string;
  benar: number;
  jumlah: number;
}

export interface Hitungan {
  benar: number;
  kosong: number;
  jumlah: number;
  /** Urut seperti kemunculannya di soal. */
  perJenis: BenarJenis[];
}

export const hitungBenar = (
  semua: {
    kelompok: string;
    jenis: string;
    soal: { no: number; kunci: number };
  }[],
  jawaban: Jawaban,
): Hitungan => {
  const perJenis: BenarJenis[] = [];
  let benar = 0;
  let kosong = 0;
  semua.forEach(({ kelompok, jenis, soal }) => {
    let baris = perJenis.find(
      (j) => j.kelompok === kelompok && j.jenis === jenis,
    );
    if (!baris) {
      baris = { kelompok, jenis, benar: 0, jumlah: 0 };
      perJenis.push(baris);
    }
    baris.jumlah++;
    if (jawaban[soal.no] === undefined) kosong++;
    if (jawaban[soal.no] === soal.kunci) {
      benar++;
      baris.benar++;
    }
  });
  return { benar, kosong, jumlah: semua.length, perJenis };
};
