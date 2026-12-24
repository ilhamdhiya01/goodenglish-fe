import type { HasilSimulasi } from "@/lib/simulasi/data";
import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import {
  kataBerlubang,
  type SoalDinilaiIbt,
  soalDinilaiIbt,
} from "@/lib/simulasi/soal-ibt";
import { HURUF, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";
import { bagianUjian } from "@/lib/simulasi/ujian";

/** Satu soal iBT di pembahasan, juga yang tanpa skor. */
export interface SoalBahasIbt extends SoalDinilaiIbt {
  bagian: BagianIbt;
  /** "Listening, Modul 1" */
  letak: string;
}

/** Soal Reading dan Listening yang dikerjakan di satu hasil, urut seperti saat ujian. Jalur
 * yang tidak dikerjakan tidak ikut. */
export const soalBahasIbt = (
  set: SetIbt,
  hasil: HasilSimulasi,
): SoalBahasIbt[] =>
  bagianUjian(hasil.mode, "ibt").flatMap((bagian) =>
    bagian === "reading" || bagian === "listening"
      ? soalDinilaiIbt(
          set,
          bagian,
          hasil.jalur?.[bagian],
          hasil.jawaban[bagian] ?? {},
        ).map((s) => ({
          ...s,
          bagian,
          letak: `${NAMA_BAGIAN[bagian].pendek}, Modul ${s.modul}`,
        }))
      : [],
  );

/** Jawaban benarnya, untuk "Kenapa …": "B", atau "“small”". */
export const kunciBahasIbt = ({
  k,
  i,
}: Pick<SoalDinilaiIbt, "k" | "i">): string =>
  k.tugas === "kata" ? `“${kataBerlubang(k)[i]}”` : HURUF[k.soal[i].kunci];
