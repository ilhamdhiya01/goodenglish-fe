import { SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import type { Bacaan, SetItp } from "@/lib/simulasi/simulasi.types";

// BUKAN SOAL RILIS. Set contoh dengan jumlah soal dan waktu asli, untuk melihat
// skor, hasil, dan pembahasan dengan angka yang wajar. Soalnya hanya mengulang
// SET_CONTOH, jadi kembar semua.

const [a1, a2, b, c] = SET_CONTOH.listening;
const [rumpang, , salah] = SET_CONTOH.structure;
const deret = <T>(n: number, f: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => f(i));
const jenis = (daftar: [string, number][]) =>
  daftar.flatMap(([nama, n]) => deret(n, () => nama));

let no = 0;
const rekaman = (r: typeof a1, jumlah: number) => ({
  ...r,
  soal: deret(jumlah, (i) => ({ ...r.soal[i % r.soal.length], no: ++no })),
});

const JENIS_STRUCTURE = jenis([
  ["Kata hubung", 5],
  ["Klausa", 5],
  ["Susunan kata", 5],
  ["Bentuk kata", 9],
  ["Kata kerja", 8],
  ["Kata depan", 8],
]);

const PARAGRAF = [
  [
    "Long before harbors were lit by electricity, a lighthouse",
    "warned ships of rocks near the shore. The earliest ones were",
    "simple towers with an open fire at the top, and their keepers",
    "carried wood up the stairs several times each night.",
  ],
  [
    "Later towers used oil lamps, which burned more steadily than",
    "wood. In the eighteenth century, builders placed curved",
    "mirrors behind the lamps, so that the light could be seen",
    "from a much greater distance, even in light rain.",
  ],
];

const bacaan = (awal: number): Bacaan => ({
  paragraf: PARAGRAF,
  soal: deret(10, (i) => {
    const jenisSoal =
      i < 3 || (i === 3 && awal < 40)
        ? "Kosakata"
        : i % 2
          ? "Rincian"
          : "Kesimpulan";
    const kosakata = jenisSoal === "Kosakata";
    return {
      ...SET_CONTOH.reading[0].soal[kosakata ? 1 : 2],
      ...(kosakata
        ? {}
        : { tanya: "What did the earliest lighthouses use as fuel?" }),
      no: awal + i + 1,
      jenis: jenisSoal,
    };
  }),
});

export const SET_PENUH: SetItp = {
  id: "contoh-itp-3",
  listening: [
    ...deret(30, (i) => rekaman(i % 2 ? a2 : a1, 1)),
    rekaman(b, 4),
    rekaman(b, 3),
    rekaman(c, 4),
    rekaman(c, 5),
    rekaman(c, 4),
  ],
  structure: JENIS_STRUCTURE.map((j, i) => ({
    ...(i < 15 ? rumpang : salah),
    no: i + 1,
    jenis: j,
  })),
  reading: deret(5, (i) => bacaan(i * 10)),
};
