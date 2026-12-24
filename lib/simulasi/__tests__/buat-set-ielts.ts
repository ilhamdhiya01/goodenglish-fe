import type {
  KelompokIelts,
  KelompokIsian,
  LimaPilihan,
  PartBaca,
  PartDengar,
  SetIelts,
  TeksBaca,
} from "../ielts.types";
import type { EmpatPilihan, LamaAudio } from "../simulasi.types";
import { soalSpeaking } from "../soal-speaking";
import type { TigaPilihan } from "../toeic.types";

const deret = <T>(n: number, f: (i: number) => T): T[] =>
  Array.from({ length: n }, (_, i) => f(i));

const bahas = "Karena begitu.";
/** Kalimat yang memuat jawaban soal bernomor ini. */
const kalimat = (kode: string) => `The word item${kode} stands here.`;
const alasan = (n: number, kunci: number[]) =>
  deret(n, (i) => (kunci.includes(i) ? "" : "Bukan."));

/** Pembuat kelompok; `kode` mengubah nomor jadi kode kalimat buktinya. */
const pembuat = (kode: (no: number) => string, awal: number) => {
  let no = awal;
  const dasar = () => ({ no: ++no, bahas, bukti: kalimat(kode(no)) });
  const tanya = () => {
    const s = dasar();
    return { ...s, tanya: `Statement ${kode(s.no)}` };
  };
  return {
    pilihan: (n: number, banyak: 3 | 4, teks?: number): KelompokIelts => ({
      bentuk: "pilihan",
      perintah: "Choose the correct letter.",
      teks,
      soal: deret(n, (i) => ({
        ...tanya(),
        kunci: (i % banyak) as 0 | 1 | 2 | 3,
        pilihan: deret(banyak, (j) => `option ${j}`) as
          TigaPilihan | EmpatPilihan,
        kenapaSalah: alasan(banyak, [i % banyak]) as TigaPilihan | EmpatPilihan,
      })),
    }),
    dua: (teks?: number): KelompokIelts => {
      const [a, b] = [dasar(), dasar()];
      return {
        bentuk: "dua",
        perintah: "Choose TWO letters, A–E.",
        teks,
        no: [a.no, b.no],
        tanya: `Which TWO ${kode(a.no)}?`,
        pilihan: deret(5, (j) => `option ${j}`) as LimaPilihan,
        kunci: [1, 3],
        kenapaSalah: alasan(5, [1, 3]) as LimaPilihan,
        bukti: [a.bukti, b.bukti],
        bahas,
      };
    },
    benar: (
      n: number,
      jenis: "True/False" | "Yes/No" = "True/False",
      teks?: number,
    ): KelompokIelts => ({
      bentuk: "benar",
      jenis,
      perintah: "Choose one.",
      teks,
      soal: deret(n, (i) => {
        const kunci = (i % 3) as 0 | 1 | 2;
        const s = tanya();
        return { ...s, kunci, bukti: kunci === 2 ? "" : s.bukti };
      }),
    }),
    judul: (n: number): KelompokIelts => ({
      bentuk: "cocok",
      jenis: "Judul",
      perintah: "Choose the correct heading for each paragraph.",
      pilihan: deret(n + 1, (i) => `Heading ${i}`),
      bolehUlang: false,
      kenapaSalah: alasan(
        n + 1,
        deret(n, (i) => i),
      ),
      soal: deret(n, (i) => ({
        ...dasar(),
        tanya: `Paragraph ${"ABCDEFGH"[i]}`,
        kunci: i,
      })),
    }),
    /** Soal ke-i dijawab paragraf ke-i. */
    informasi: (n: number, paragraf: number, teks?: number): KelompokIelts => ({
      bentuk: "cocok",
      jenis: "Informasi",
      perintah: "Which paragraph contains the following information?",
      teks,
      pilihan: "paragraf",
      bolehUlang: true,
      kenapaSalah: alasan(
        paragraf,
        deret(n, (i) => i),
      ),
      soal: deret(n, (i) => ({ ...tanya(), kunci: i })),
    }),
    cocok: (n: number): KelompokIelts => ({
      bentuk: "cocok",
      jenis: "Pernyataan",
      perintah: `Choose the correct letter, A–${"ABCDEFGH"[n]}.`,
      pilihan: deret(n + 1, (i) => `choice ${i}`),
      bolehUlang: false,
      kenapaSalah: alasan(
        n + 1,
        deret(n, (i) => i),
      ),
      soal: deret(n, (i) => ({ ...tanya(), kunci: i })),
    }),
    denah: (n: number): KelompokIelts => ({
      bentuk: "denah",
      perintah: `Label the map. Choose the correct letter, A–${"ABCDEFGH"[n]}.`,
      denah: {
        lebar: 560,
        tinggi: 400,
        latar: "gedung",
        alt: "Plan of a building",
        bentuk: [
          {
            jenis: "kotak",
            x: 10,
            y: 10,
            lebar: 100,
            tinggi: 80,
            warna: "ruang",
          },
          { jenis: "jalan", d: "M10 10L200 200" },
        ],
        huruf: deret(n + 1, (i) => [40 + i * 60, 200]),
      },
      kenapaSalah: alasan(
        n + 1,
        deret(n, (i) => i),
      ),
      soal: deret(n, (i) => ({ ...tanya(), kunci: i })),
    }),
    isian: (
      n: number,
      jenis: KelompokIsian["jenis"],
      teks?: number,
    ): KelompokIelts => {
      const soal = deret(n, () => {
        const s = dasar();
        return { ...s, jawaban: [`item${kode(s.no)}`] };
      });
      return {
        bentuk: "isian",
        jenis,
        perintah: "Complete the text.",
        teks,
        batas: { kata: 1, angka: true },
        isi: soal.map((s) => ({
          tipe: "paragraf",
          teks: `About ${kode(s.no)}: ___`,
        })),
        soal,
      };
    },
  };
};
type Pembuat = ReturnType<typeof pembuat>;

/** Kata pengisi yang berbeda di tiap teks. */
const pengisi = (kode: string, n: number) =>
  deret(n, (i) => (i ? "word" : `filler${kode}`)).join(" ");

// Set tiruan: bentuknya benar, isinya bukan soal sungguhan.
export const buatSetIelts = (id = "x"): SetIelts => {
  const dengar = (
    i: number,
    pertama: number,
    isi: (b: Pembuat) => KelompokIelts[],
  ): PartDengar => {
    const kode = (no: number) => `${id}l${no}`;
    const potongan = (ke: number, awal: number, akhir: number) => ({
      pengantar: { audio: `pengantar-${i + 1}-${ke}.mp3`, teks: "Listen." },
      nomor: [awal, akhir] as [number, number],
      audio: `p${i + 1}-${ke}.mp3`,
      naskah: deret(akhir - awal + 1, (j) => ({
        oleh: j % 2 && !(i % 2) ? ("Woman" as const) : ("Man" as const),
        teks: `Now, ${kalimat(kode(awal + j))} Thanks.`,
      })),
    });
    const awal = i * 10 + 1;
    return {
      rekaman:
        pertama === 10
          ? [potongan(1, awal, awal + 9)]
          : [
              potongan(1, awal, awal + pertama - 1),
              potongan(2, awal + pertama, awal + 9),
            ],
      kelompok: isi(pembuat(kode, awal - 1)),
    };
  };

  /** Tiap potong teks memuat kalimat bukti untuk nomor-nomor yang sisa
   * baginya sama, jadi soal ke-i ada di paragraf ke-i. */
  const baca = (
    versi: string,
    part: number,
    awal: number,
    /** Per teks: jumlah soal, paragraf, dan kata pengisi tiap paragraf. */
    ukuran: [soal: number, paragraf: number, kata: number][],
    isi: (b: Pembuat) => KelompokIelts[],
  ): PartBaca => {
    const kode = (no: number) => `${id}${versi}${no}`;
    let no = awal;
    const teks = ukuran.map(([soal, paragraf, kata], t): TeksBaca => {
      const mulai = no;
      no += soal;
      return {
        judul: `Text ${id} ${versi} ${part} ${t}`,
        berhuruf: true,
        isi: deret(paragraf, (p) =>
          [
            ...deret(soal, (s) => s)
              .filter((s) => s % paragraf === p)
              .map((s) => kalimat(kode(mulai + s))),
            pengisi(`${id}${versi}${part}${t}${p}`, kata),
          ].join(" "),
        ),
      };
    });
    return { teks, kelompok: isi(pembuat(kode, awal - 1)) };
  };

  return {
    id,
    listening: [
      dengar(0, 5, (b) => [b.isian(5, "Formulir"), b.pilihan(5, 3)]),
      dengar(1, 4, (b) => [b.denah(4), b.pilihan(4, 3), b.dua()]),
      dengar(2, 6, (b) => [b.cocok(6), b.pilihan(4, 3)]),
      dengar(3, 10, (b) => [b.isian(10, "Catatan")]),
    ],
    readingAcademic: [
      baca("a", 1, 1, [[13, 7, 100]], (b) => [
        b.judul(7),
        b.benar(3),
        b.isian(3, "Kalimat"),
      ]),
      baca("a", 2, 14, [[13, 7, 100]], (b) => [
        b.informasi(4, 7),
        b.benar(3, "Yes/No"),
        b.isian(4, "Ringkasan"),
        b.dua(),
      ]),
      baca("a", 3, 27, [[14, 7, 100]], (b) => [
        b.pilihan(5, 4),
        b.benar(3),
        b.isian(6, "Tabel"),
      ]),
    ],
    readingUmum: [
      baca(
        "u",
        1,
        1,
        [
          [7, 4, 70],
          [7, 4, 70],
        ],
        (b) => [
          b.informasi(4, 4, 0),
          b.benar(3, "True/False", 0),
          b.isian(7, "Jawaban singkat", 1),
        ],
      ),
      baca(
        "u",
        2,
        15,
        [
          [7, 4, 90],
          [6, 4, 90],
        ],
        (b) => [
          b.pilihan(4, 4, 0),
          b.benar(3, "True/False", 0),
          b.isian(4, "Ringkasan", 1),
          b.dua(1),
        ],
      ),
      baca("u", 3, 28, [[13, 7, 100]], (b) => [
        b.judul(7),
        b.benar(3, "Yes/No"),
        b.isian(3, "Kalimat"),
      ]),
    ],
    writingAcademic: {
      task1: {
        soal: `The chart shows trips in town ${id}.`,
        grafik: {
          jenis: "garis",
          satuan: "%",
          namaKategori: "Year",
          kategori: ["2000", "2010", "2020"],
          seri: [
            { nama: "Train", nilai: [20, 30, 45] },
            { nama: "Bus", nilai: [50, 40, 35] },
          ],
        },
      },
      task2: {
        pernyataan: `Some people think a${id} is best.`,
        tanya: "Do you agree or disagree?",
      },
    },
    writingUmum: {
      task1: {
        situasi: `You left something in hotel ${id}.`,
        perintah: "Write a letter to the owner. In your letter:",
        poin: ["describe it", "say where it is", "ask for it"],
        sapaan: "Dear Sir or Madam,",
      },
      task2: {
        pernyataan: `Some people think u${id} is best.`,
        tanya: "Do you agree or disagree?",
      },
    },
    speaking: {
      part1: deret(3, (t) => ({
        topik: `Topic ${t + 1}`,
        soal: deret(3, (i) => ({
          teks: `Question ${id} 1.${t * 3 + i + 1}?`,
          audio: `s1-${t * 3 + i + 1}.mp3`,
        })),
      })),
      part2: {
        pengantar: { teks: "Now you have one minute.", audio: "s2.mp3" },
        kartu: {
          judul: `Describe place ${id}.`,
          poin: ["where it is", "who goes there", "what you do there"],
          akhir: "and explain why you like it.",
        },
      },
      part3: deret(5, (i) => ({
        teks: `Question ${id} 3.${i + 1}?`,
        audio: `s3-${i + 1}.mp3`,
      })),
    },
  };
};

/** Lama audio untuk set di atas: Listening sekitar 31 menit sebelum
 * pemeriksaan akhir. */
export const lamaIelts = (set: SetIelts): LamaAudio =>
  Object.fromEntries([
    ...set.listening.flatMap((p, i) =>
      p.rekaman.flatMap((r) => [
        [r.pengantar.audio, 20.123],
        [r.audio, i === 3 ? 400.5 : 170.017],
      ]),
    ),
    ...soalSpeaking(set).map((s) => [s.audio, 5]),
  ]);
