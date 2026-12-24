import type { Rentang } from "@/lib/simulasi/skor-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";

// Menghitung jawaban benar, dan membandingkan skor dengan patokannya. Sama di
// semua tes.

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
  semua: ({ kelompok: string; jenis: string } & (
    | { soal: { no: number; kunci: number } }
    /** IELTS: sudah dinilai, karena caranya berbeda tiap bentuk soal. */
    | { soal: { no: number }; benar: boolean }
  ))[],
  jawaban: Jawaban,
): Hitungan => {
  const perJenis: BenarJenis[] = [];
  let benar = 0;
  let kosong = 0;
  semua.forEach((s) => {
    const { kelompok, jenis } = s;
    const jawab = jawaban[s.soal.no];
    let baris = perJenis.find(
      (j) => j.kelompok === kelompok && j.jenis === jenis,
    );
    if (!baris) {
      baris = { kelompok, jenis, benar: 0, jumlah: 0 };
      perJenis.push(baris);
    }
    baris.jumlah++;
    if (jawab === undefined) kosong++;
    if ("benar" in s ? s.benar : jawab === s.soal.kunci) {
      benar++;
      baris.benar++;
    }
  });
  return { benar, kosong, jumlah: semua.length, perJenis };
};

/** "bawah" = seluruh rentang sudah mencapai patokan, "dalam" = mungkin
 * tercapai, "atas" = belum tercapai. */
export type Letak = "bawah" | "dalam" | "atas";

/** Letak patokan terhadap rentang skor. */
export const letakPatokan = (patokan: number, skor: Rentang): Letak =>
  patokan <= skor[0] ? "bawah" : patokan <= skor[1] ? "dalam" : "atas";
