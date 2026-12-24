import type {
  KelompokBaca,
  KelompokDengar,
  KelompokIbt,
  SetIbt,
  SoalIbt,
  SoalTanya,
  TugasIbt,
} from "../ibt.types";
import type { EmpatPilihan, LamaAudio } from "../simulasi.types";

const deret = <T>(n: number, f: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => f(i));

const huruf = (n: number): string =>
  n < 26
    ? String.fromCharCode(97 + n)
    : huruf(Math.floor(n / 26) - 1) + huruf(n % 26);
/** `n` kata yang hanya ada di kelompok ini. */
const kata = (kode: string, n: number) =>
  deret(n, (i) => `${kode}q${huruf(i)}`);

/** Set iBT yang lulus periksaSetIbt; isinya asal jadi. `id` membedakan isinya
 * juga. */
export const buatSetIbt = (id = "ibt-x"): SetIbt => {
  let ke = 0;
  const kodeBaru = () => `${id.replace(/[^a-z]/g, "")}z${huruf(ke++)}`;

  /** Kelompok-kelompok satu modul, bernomor mulai `awal`. */
  const modul = (
    awal: number,
    isi: [tugas: TugasIbt, soal: number, tanpaSkor?: true][],
  ): KelompokIbt[] => {
    let no = awal;
    let kunci = 0;
    return isi.map(([tugas, n, tanpaSkor]): KelompokIbt => {
      const kode = kodeBaru();
      const tanda = tanpaSkor && { tanpaSkor };
      if (tugas === "kata") {
        const isiKata = kata(kode, 70).map((k, i) =>
          i % 2 && i < 20 ? `[${k}]` : k,
        );
        return {
          tugas,
          ...tanda,
          paragraf: `This opens it. X${isiKata.join(" ")}.`,
          soal: deret(n, () => ({ no: no++, bahas: "Karena begitu." })),
        };
      }
      const teks = (banyak: number) => kata(kode, banyak).join(" ");
      const soal = deret(n, (i): SoalTanya => {
        const k = (kunci++ % 4) as 0 | 1 | 2 | 3;
        return {
          no: no++,
          tanya: `Question ${kode} ${i}?`,
          pilihan: deret(4, (j) => `${kode} ${i} ${j}`) as EmpatPilihan,
          kunci: k,
          kenapaSalah: deret(4, (j) =>
            j === k ? "" : "Bukan.",
          ) as EmpatPilihan,
          bukti: `${kode}qa ${kode}qb`,
          bahas: "Karena begitu.",
        };
      });
      const audio = `${kode}.mp3`;
      if (tugas === "harian")
        return {
          tugas,
          ...tanda,
          teks: [{ tipe: "paragraf", teks: teks(60) }],
          soal,
        };
      if (tugas === "akademik")
        return { tugas, ...tanda, judul: "Title", paragraf: [teks(200)], soal };
      if (tugas === "respons") {
        const satu: SoalIbt & { tanya?: string } = soal[0];
        delete satu.tanya;
        return {
          tugas,
          ...tanda,
          audio,
          naskah: [{ oleh: "Man", teks: teks(8) }],
          soal: [satu],
        };
      }
      return {
        tugas,
        ...tanda,
        audio,
        naskah: [
          { oleh: "Man", teks: teks(tugas === "kuliah" ? 200 : 80) },
          ...(tugas === "percakapan"
            ? [{ oleh: "Woman" as const, teks: `${kode} yes` }]
            : []),
        ],
        soal,
      };
    });
  };

  const tulisan = (n: number) => kata(kodeBaru(), n).join(" ");
  const kali = <T>(n: number, x: T): T[] => deret(n, () => x);
  const baca = (...x: Parameters<typeof modul>) =>
    modul(...x) as KelompokBaca[];
  const dengar = (...x: Parameters<typeof modul>) =>
    modul(...x) as KelompokDengar[];
  return {
    id,
    reading: {
      modul1: baca(1, [
        ["kata", 10],
        ["kata", 10, true],
        ["harian", 2],
        ["harian", 3],
        ["akademik", 5],
        ["akademik", 5, true],
      ]),
      mudah: baca(36, [
        ["kata", 10],
        ["harian", 3],
        ["harian", 2],
      ]),
      sulit: baca(36, [
        ["kata", 10],
        ["akademik", 5],
      ]),
    },
    listening: {
      modul1: dengar(1, [
        ...kali(8, ["respons", 1] as [TugasIbt, number]),
        ...kali(4, ["respons", 1, true] as [TugasIbt, number, true]),
        ["percakapan", 2],
        ["percakapan", 2],
        ["percakapan", 2, true],
        ["pengumuman", 2, true],
        ["pengumuman", 2],
        ["pengumuman", 2],
        ["kuliah", 4, true],
        ["kuliah", 4],
      ]),
      mudah: dengar(33, [
        ...kali(7, ["respons", 1] as [TugasIbt, number]),
        ["percakapan", 2],
        ["percakapan", 2],
        ["pengumuman", 2],
        ["pengumuman", 2],
      ]),
      sulit: dengar(33, [
        ...kali(3, ["respons", 1] as [TugasIbt, number]),
        ["percakapan", 2],
        ["percakapan", 2],
        ["kuliah", 4],
        ["kuliah", 4],
      ]),
    },
    writing: {
      susun: deret(10, (i) => {
        const potongan = kata(kodeBaru(), 5);
        return {
          no: i + 1,
          tanya: `What about ${potongan[0]}?`,
          potongan,
          acak: [4, 2, 0, 3, 1],
          akhir: i % 3 ? "." : "?",
          bahas: "Karena begitu.",
        } as const;
      }),
      email: {
        situasi: tulisan(40),
        perintah: `Write an email to Mr. ${kodeBaru()}, who runs it. In your email, do the following:`,
        poin: ["Say one thing", "Say another thing", "Ask a question"],
        kepada: "Mr. Lee",
        subjek: "The subject",
      },
      diskusi: {
        kelas: "history",
        dosen: { nama: "Dr. Lee", teks: tulisan(50) },
        siswa: [
          { nama: "Ann", teks: tulisan(30) },
          { nama: "Ben", teks: tulisan(30) },
        ],
      },
    },
    speaking: {
      ulang: {
        konteks: "You are learning to do a job.",
        soal: [4, 6, 8, 10, 12, 15, 18].map((n, i) => ({
          audio: `u${i + 1}.mp3`,
          teks: tulisan(n),
        })),
      },
      wawancara: {
        konteks: "You agreed to answer some questions.",
        soal: [15, 20, 25, 30].map((n, i) => ({
          audio: `w${i + 1}.mp3`,
          teks: `${tulisan(n)}?`,
        })),
      },
    },
  };
};

const LAMA: Record<string, number> = {
  respons: 4,
  percakapan: 40,
  pengumuman: 30,
  kuliah: 90,
};
/** Lama audio yang wajar untuk panjang naskahnya. */
export const lamaIbt = ({ listening: l, speaking }: SetIbt): LamaAudio =>
  Object.fromEntries([
    ...[...l.modul1, ...l.mudah, ...l.sulit].map((k) => [
      k.audio,
      LAMA[k.tugas],
    ]),
    ...[...speaking.ulang.soal, ...speaking.wawancara.soal].map((x) => [
      x.audio,
      6,
    ]),
  ]);
