import type { HasilSimulasi } from "@/lib/simulasi/data";
import { kesalahanRumpang } from "@/lib/simulasi/salah";
import type { SetToeic } from "@/lib/simulasi/toeic.types";
import type { Pilihan } from "@/lib/simulasi/ujian";
import type { MistakeInput } from "@/lib/types/mistake.types";
import type { LevelId } from "@/lib/types/session.types";

/**
 * Jawaban Part 5 yang salah, untuk Buku kesalahanku. Yang tidak dijawab
 * dilewati. Part lain tidak ikut: tidak bisa diulang tanpa audio, foto, atau
 * teksnya.
 */
export const kesalahanPart5 = (
  set: SetToeic,
  hasil: HasilSimulasi,
  level: LevelId,
): MistakeInput[] =>
  set.part5.flatMap((soal) => {
    const jawab = hasil.jawaban.reading?.[soal.no] as Pilihan | undefined;
    if (jawab === undefined || jawab === soal.kunci) return [];
    return [
      kesalahanRumpang({
        kalimat: soal.kalimat,
        salah: soal.pilihan[jawab],
        betul: soal.pilihan[soal.kunci],
        options: [...soal.pilihan],
        soal,
        level,
        refId: `${set.id}:part5:${soal.no}`,
      }),
    ];
  });
