import { SET_KECIL_TOEIC } from "@/lib/simulasi/contoh/set-contoh-toeic";
import { PART_TOEIC, type PartToeic } from "@/lib/simulasi/soal-toeic";
import type { SetToeic, SoalKalimat } from "@/lib/simulasi/toeic.types";

// BUKAN SOAL RILIS. Set contoh dengan jumlah soal asli dan Reading 75 menit,
// untuk melihat layar Review, skor, dan hasil dengan angka yang wajar. Soalnya
// hanya mengulang SET_KECIL_TOEIC, jadi kembar semua; Listening-nya hanya
// sekitar 18 menit karena audionya pendek.

const { part1, part2, part3, part4, part5, part6, part7 } = SET_KECIL_TOEIC;
const deret = <T>(n: number, f: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => f(i));

/** `n` soal bernomor urut, mengulang yang ada. */
const penomor = (part: PartToeic) => {
  let no = PART_TOEIC[part].awal;
  return <T extends { no: number }>(soal: T[], n = soal.length): T[] =>
    deret(n, (i) => ({ ...soal[i % soal.length], no: no++ }));
};
const [no3, no4, no6, no7] = ([3, 4, 6, 7] as const).map(penomor);

const JENIS_PART5: [SoalKalimat["jenis"], number][] = [
  ["Bentuk kata", 10],
  ["Kata kerja", 9],
  ["Kosakata", 11],
];
const [tunggal, ganda, tiga] = part7;

export const SET_PENUH_TOEIC: SetToeic = {
  id: "contoh-toeic-2",
  waktu: { reading: 75 * 60 },
  part1: penomor(1)(part1, 6),
  part2: penomor(2)(part2, 25),
  // Tiga percakapan terakhir bergrafik, seperti tes asli.
  part3: deret(13, (i) => {
    const r = i < 10 ? part4[0] : part3[0];
    return { ...r, soal: no3(r.soal) };
  }),
  part4: deret(10, () => ({ ...part4[0], soal: no4(part4[0].soal) })),
  part5: penomor(5)(
    JENIS_PART5.flatMap(([jenis, n]) =>
      deret(n, (i) => ({ ...part5[i % part5.length], jenis })),
    ),
  ),
  part6: deret(4, () => ({ ...part6[0], soal: no6(part6[0].soal) })),
  part7: [
    ...deret(10, (i) => ({
      ...tunggal,
      soal: no7(tunggal.soal, i < 9 ? 3 : 2),
    })),
    ...deret(5, (i) => {
      const k = i < 2 ? ganda : tiga;
      return { ...k, soal: no7(k.soal, 5) };
    }),
  ],
};
