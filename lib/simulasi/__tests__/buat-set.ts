import type { SetItp } from "../simulasi.types";

// Set tiruan: bentuknya benar, isinya bukan soal sungguhan.
export const buatSet = (id = "x"): SetItp => {
  const dasar = (no: number) => ({
    no,
    kunci: ((no - 1) % 4) as 0 | 1 | 2 | 3,
    jenis: "Contoh",
    bahas: "Karena begitu.",
  });
  const pilihan = (): [string, string, string, string] => [
    "one",
    "two",
    "three",
    "four",
  ];
  const kenapaSalah = (n: number) =>
    [0, 1, 2, 3].map((k) => (k === (n - 1) % 4 ? "" : "Bukan itu.")) as [
      string,
      string,
      string,
      string,
    ];
  let no = 0;
  const rekaman = (part: "A" | "B" | "C", jumlah: number) => ({
    part,
    audio: `${part}-${no + 1}.mp3`,
    naskah: [{ oleh: "Man", teks: `Talk ${id} ${no + 1}` }],
    soal: Array.from({ length: jumlah }, () => ({
      ...dasar(++no),
      tanya: "What does the man mean?",
      audio: `soal-${no}.mp3`,
      pilihan: pilihan(),
      kenapaSalah: kenapaSalah(no),
    })),
  });
  const listening = [
    ...Array.from({ length: 30 }, () => rekaman("A", 1)),
    rekaman("B", 4),
    rekaman("B", 3),
    rekaman("C", 4),
    rekaman("C", 5),
    rekaman("C", 4),
  ];
  let baca = 0;
  return {
    id,
    listening,
    structure: Array.from({ length: 40 }, (_, i) =>
      i < 15
        ? {
            ...dasar(i + 1),
            tipe: "rumpang" as const,
            kalimat: `Sentence ${id} ${i} ___ here.`,
            pilihan: pilihan(),
            kenapaSalah: kenapaSalah(i + 1),
          }
        : {
            ...dasar(i + 1),
            tipe: "salah" as const,
            kalimat: `The [bees] ${id} ${i} [is] a [very] small [animal].`,
            betul: "are",
          },
    ),
    reading: Array.from({ length: 5 }, (_, b) => ({
      paragraf: Array.from({ length: 5 }, (_, p) =>
        Array.from({ length: 7 }, () => `text ${id} ${b} ${p} a b c d e f`),
      ),
      soal: Array.from({ length: 10 }, (_, s) => ({
        ...dasar(++baca),
        tanya: `Question ${s}?`,
        pilihan: pilihan(),
        kenapaSalah: kenapaSalah(baca),
      })),
    })),
  };
};
