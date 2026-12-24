import { type SoalBahas, soalBahas } from "@/lib/simulasi/bahas-itp";
import type { HasilSimulasi } from "@/lib/simulasi/data";
import { kesalahanRumpang } from "@/lib/simulasi/salah";
import type { SetItp, SoalSalah } from "@/lib/simulasi/simulasi.types";
import { pecahKalimat } from "@/lib/simulasi/tampilan-itp";
import type { MistakeInput } from "@/lib/types/mistake.types";
import type { LevelId } from "@/lib/types/session.types";

const rumpang = (soal: SoalSalah) =>
  pecahKalimat(soal.kalimat)
    .map((p) => (p.pilihan === soal.kunci ? "___" : p.teks))
    .join("");

/**
 * Jawaban Structure yang salah, untuk Buku kesalahanku. Yang tidak dijawab
 * dilewati. Listening dan Reading tidak ikut: tidak bisa diulang tanpa audio
 * atau bacaannya.
 */
export const kesalahanStructure = (
  set: SetItp,
  hasil: HasilSimulasi,
  level: LevelId,
): MistakeInput[] =>
  soalBahas(set, hasil).flatMap((s: SoalBahas): MistakeInput[] => {
    if (s.bagian !== "structure") return [];
    const { soal, jawab, pilihan } = s;
    if (jawab === undefined || jawab === soal.kunci) return [];
    // Written Expression: yang salah selalu bagian kuncinya, apa pun pilihan
    // pelajar.
    const [kalimat, salah, betul, options] =
      soal.tipe === "rumpang"
        ? [soal.kalimat, pilihan[jawab], pilihan[soal.kunci], [...pilihan]]
        : [
            rumpang(soal),
            pilihan[soal.kunci],
            soal.betul,
            [pilihan[soal.kunci], soal.betul],
          ];
    return [
      kesalahanRumpang({
        kalimat,
        salah,
        betul,
        options,
        soal,
        level,
        refId: `${set.id}:structure:${soal.no}`,
      }),
    ];
  });
