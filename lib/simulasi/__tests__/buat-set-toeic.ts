import { PETUNJUK_TOEIC } from "../jadwal-toeic";
import type { LamaAudio } from "../simulasi.types";
import type { RekamanToeic, SetToeic } from "../toeic.types";

const deret = <T>(n: number, f: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => f(i));

// Set tiruan: bentuknya benar, isinya bukan soal sungguhan.
export const buatSetToeic = (id = "x"): SetToeic => {
  let no = 0;
  const soal = () => {
    const kunci = (no % 4) as 0 | 1 | 2 | 3;
    return {
      no: ++no,
      kunci,
      bahas: "Karena begitu.",
      pilihan: ["one", "two", "three", "four"] as [
        string,
        string,
        string,
        string,
      ],
      kenapaSalah: [0, 1, 2, 3].map((k) => (k === kunci ? "" : "Bukan.")) as [
        string,
        string,
        string,
        string,
      ],
    };
  };
  const rekaman = (part: number, i: number, grafik: boolean): RekamanToeic => ({
    rujukan: "conversation",
    audio: `p${part}-${i + 1}.mp3`,
    naskah: [{ oleh: "Man", teks: `Talk ${id} ${part} ${i}` }],
    ...(grafik && {
      grafik: [
        { tipe: "tabel", kolom: ["Room", "Price"], baris: [["Oak", "$1"]] },
      ],
    }),
    soal: deret(3, (q) => {
      const s = soal();
      const bergrafik = grafik && q === 1;
      return {
        ...s,
        jenis: bergrafik ? "Grafik" : "Rincian",
        tanya: bergrafik ? "Look at the graphic. Which one?" : `Question ${q}?`,
        audio: `q${s.no}.mp3`,
      };
    }),
  });

  const part1 = deret(6, (i) => {
    const s = soal();
    return {
      ...s,
      pilihan: s.pilihan.map((p) => `${p} ${id} ${i}`) as typeof s.pilihan,
      jenis: "Orang" as const,
      foto: {
        berkas: `foto-${i + 1}.jpg`,
        alt: "A street",
        sumber: `https://foto.test/${id}/${i}`,
        lisensi: "CC0",
      },
      audio: `f${i + 1}.mp3`,
    };
  });
  const part2 = deret(25, (i) => {
    const kunci = (i % 3) as 0 | 1 | 2;
    return {
      no: ++no,
      kunci,
      jenis: "Kata tanya" as const,
      bahas: "Karena begitu.",
      tanya: `Where is ${id} ${i}?`,
      pilihan: ["one", "two", "three"] as [string, string, string],
      kenapaSalah: [0, 1, 2].map((k) => (k === kunci ? "" : "Bukan.")) as [
        string,
        string,
        string,
      ],
      audio: `r${i + 1}.mp3`,
    };
  });
  const paragraf = (teks: string) => ({ tipe: "paragraf" as const, teks });
  return {
    id,
    part1,
    part2,
    part3: deret(13, (i) => rekaman(3, i, i >= 10)),
    part4: deret(10, (i) => rekaman(4, i, i >= 8)),
    part5: deret(30, (i) => ({
      ...soal(),
      jenis: "Kosakata" as const,
      kalimat: `Sentence ${id} ${i} ___ here.`,
    })),
    part6: deret(4, (i) => ({
      rujukan: "e-mail",
      teks: [
        { tipe: "isian" as const, isi: [["To", `Staff ${id} ${i}`]] },
        paragraf("A ___ b ___ c."),
        paragraf("D ___ e. ___"),
      ],
      soal: deret(4, (q) => ({
        ...soal(),
        tipe: q === 3 ? ("kalimat" as const) : ("kata" as const),
      })),
    })) as SetToeic["part6"],
    part7: deret(15, (i) => ({
      rujukan: "notice",
      teks: deret(i < 10 ? 1 : i < 12 ? 2 : 3, (t) => [
        paragraf(`Notice ${id} ${i} ${t}`),
      ]),
      soal: deret(i < 9 ? 3 : i < 10 ? 2 : 5, (q) => ({
        ...soal(),
        tanya: `Question ${q}?`,
      })),
    })),
  };
};

/** Lama audio untuk set di atas: Listening sekitar 45 menit. */
export const lamaToeic = (set: SetToeic): LamaAudio => ({
  ...Object.fromEntries(Object.values(PETUNJUK_TOEIC).map((a) => [a, 60.5])),
  ...Object.fromEntries(set.part1.map((s) => [s.audio, 20.123])),
  ...Object.fromEntries(set.part2.map((s) => [s.audio, 14.017])),
  ...Object.fromEntries(
    [...set.part3, ...set.part4].flatMap((r) => [
      [r.audio, 41.333],
      ...r.soal.map((s) => [s.audio, 5.111]),
    ]),
  ),
});
