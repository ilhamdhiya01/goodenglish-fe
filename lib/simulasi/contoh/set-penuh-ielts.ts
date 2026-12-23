import {
  BENAR,
  BOLA_WAKTU,
  CATATAN,
  DUA_DENGAR,
  FORMULIR,
  INFORMASI,
  JADWAL_BUS,
  JUDUL,
  KALIMAT,
  KELOMPOK_DENAH,
  nomori,
  PENGUMUMAN,
  PERNYATAAN,
  PILIHAN_DENGAR,
  RINGKASAN,
  SET_KECIL_IELTS,
  TANYA_BUS,
  TANYA_PENGUMUMAN,
  TULIS_BICARA,
} from "@/lib/simulasi/contoh/set-contoh-ielts";
import type {
  KelompokBenar,
  KelompokIelts,
  KelompokIsian,
  PartDengar,
  SetIelts,
} from "@/lib/simulasi/ielts.types";

// BUKAN SOAL RILIS. Set contoh dengan 40 soal per bagian dan waktu asli, untuk
// melihat Review dan hasil dengan angka yang wajar. Soalnya hanya mengulang
// SET_KECIL_IELTS, jadi kembar semua; Listening-nya hanya sekitar 8 menit
// karena audionya pendek. Pembagian jenis soal di Listening dan Academic
// Reading sama dengan layar hasil di mock.

const ulang = <T>(daftar: T[], n: number): T[] =>
  Array.from({ length: n }, (_, i) => daftar[i % daftar.length]);

/** Kelompok yang sama dengan `n` soal. */
const sebanyak = <K extends { soal: unknown[] }>(k: K, n: number): K => ({
  ...k,
  soal: ulang(k.soal, n),
});

/** Isian dengan `n` soal, tiap soal satu paragraf dari `baris`. */
const isian = (
  k: KelompokIsian,
  n: number,
  baris: string[],
): KelompokIsian => ({
  ...sebanyak(k, n),
  isi: ulang(baris, n).map((teks) => ({ tipe: "paragraf", teks })),
});
const kalimat = (n: number) =>
  isian(KALIMAT, n, [
    "The balls were usually painted red or ___.",
    "Some ports used a gun, although ___ is slow.",
  ]);
const ringkasan = isian(RINGKASAN, 6, [
  "The ball was raised to the top of a ___ before one o’clock.",
  "It could not be seen in ___.",
  "It was no longer needed once ___ signals were common.",
]);

const [tidakAda, benar1, benar2, salah] = BENAR.soal;
const pernyataan = (...soal: KelompokBenar["soal"]): KelompokBenar => ({
  ...BENAR,
  soal,
});

/** Rekaman dari set kecil, dengan 10 soal di tiap part. `pertama` = jumlah soal
 * di potongan pertama. */
const dengar = (
  i: number,
  pertama: number,
  kelompok: KelompokIelts[],
): PartDengar => {
  const awal = i * 10 + 1;
  const { rekaman } = SET_KECIL_IELTS.listening[i];
  return {
    rekaman: rekaman.map((r, j) => ({
      ...r,
      nomor: j ? [awal + pertama, awal + 9] : [awal, awal + pertama - 1],
    })),
    kelompok: nomori(kelompok, awal),
  };
};

export const SET_PENUH_IELTS: SetIelts = {
  id: "contoh-ielts-2",
  waktu: {
    reading: 60 * 60,
    writing: 60 * 60,
    baca: 30,
    periksa: 30,
    akhir: 120,
  },
  ...TULIS_BICARA,
  // Isian 22, pilihan ganda 10, mencocokkan 8.
  listening: [
    dengar(0, 5, [FORMULIR, FORMULIR]),
    dengar(1, 4, [KELOMPOK_DENAH, sebanyak(PILIHAN_DENGAR, 4), DUA_DENGAR]),
    dengar(2, 4, [
      sebanyak(PERNYATAAN, 4),
      sebanyak(PILIHAN_DENGAR, 4),
      CATATAN,
    ]),
    dengar(3, 10, [
      isian(CATATAN, 10, [
        "ships set their ___ by the signal",
        "the signal was hidden by ___",
      ]),
    ]),
  ],
  // Judul 7, informasi 9, kalimat 8, ringkasan 6, True/False/Not given 3/4/3.
  readingAcademic: [
    {
      teks: [BOLA_WAKTU],
      kelompok: nomori([
        JUDUL,
        kalimat(2),
        pernyataan(salah, tidakAda, benar1),
        sebanyak(INFORMASI, 5),
      ]),
    },
    {
      teks: [BOLA_WAKTU],
      kelompok: nomori(
        [sebanyak(JUDUL, 4), pernyataan(tidakAda, benar1, benar2), kalimat(6)],
        14,
      ),
    },
    {
      teks: [BOLA_WAKTU],
      kelompok: nomori(
        [
          sebanyak(INFORMASI, 4),
          pernyataan(salah, salah, salah, tidakAda),
          ringkasan,
        ],
        27,
      ),
    },
  ],
  readingUmum: [
    {
      teks: [PENGUMUMAN, JADWAL_BUS],
      kelompok: nomori([
        TANYA_PENGUMUMAN,
        TANYA_BUS,
        sebanyak(TANYA_PENGUMUMAN, 7),
        TANYA_BUS,
      ]),
    },
    {
      teks: [BOLA_WAKTU, BOLA_WAKTU],
      kelompok: nomori(
        [kalimat(6), { ...JUDUL, teks: 1 }, { ...BENAR, teks: 1 }],
        15,
      ),
    },
    {
      teks: [BOLA_WAKTU],
      kelompok: nomori([JUDUL, sebanyak(INFORMASI, 4), ringkasan], 28),
    },
  ],
};
