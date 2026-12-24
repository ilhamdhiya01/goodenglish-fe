import {
  dengan,
  KACA,
  KAMERA,
  KOTA,
  KURSI,
  LAPORAN,
  nomori,
  PASAR,
  PENGUMUMAN_AIR,
  PERPUSTAKAAN,
  PETA,
  RAWA,
  SPEAKING_CONTOH,
  TAGIHAN,
  WRITING_CONTOH,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import type { KelompokDengar, SetIbt } from "@/lib/simulasi/ibt.types";

// BUKAN SOAL RILIS. Set contoh dengan jumlah soal dan waktu asli, untuk melihat
// hasil dengan angka yang wajar. Soalnya hanya mengulang SET_KECIL_IBT, jadi
// kembar semua; audionya pendek, jadi Listening-nya lebih cepat dari 25 menit.

/** Kelompok yang sama dengan `n` soal. */
const sebanyak = <K extends { soal: unknown[] }>(k: K, n: number): K => ({
  ...k,
  soal: Array.from({ length: n }, (_, i) => k.soal[i % k.soal.length]),
});
const tanpaSkor = <K extends object>(k: K) => ({
  ...k,
  tanpaSkor: true as const,
});

const respons = (n: number): KelompokDengar[] =>
  Array.from({ length: n }, (_, i) =>
    i % 2 ? dengan(KURSI, "r2.mp3") : dengan(LAPORAN, "r1.mp3"),
  );
const kamera = dengan(KAMERA, "c1.mp3");
const perpustakaan = dengan(PERPUSTAKAAN, "a1.mp3");
const peta = sebanyak(dengan(PETA, "t1.mp3"), 4);
const kota = sebanyak(KOTA, 5);

export const SET_PENUH_IBT: SetIbt = {
  id: "contoh-ibt-2",
  waktu: {
    reading: [21 * 60, 9 * 60],
    jawab: 20,
    writing: [360, 420, 600],
    wawancara: 45,
  },
  reading: {
    modul1: nomori([
      KACA,
      tanpaSkor(RAWA),
      PENGUMUMAN_AIR,
      sebanyak(TAGIHAN, 3),
      kota,
      tanpaSkor(kota),
    ]),
    mudah: nomori([PASAR, PENGUMUMAN_AIR, sebanyak(TAGIHAN, 3)], 36),
    sulit: nomori([RAWA, kota], 36),
  },
  listening: {
    modul1: nomori([
      ...respons(8),
      ...respons(4).map(tanpaSkor),
      kamera,
      kamera,
      tanpaSkor(kamera),
      perpustakaan,
      perpustakaan,
      tanpaSkor(perpustakaan),
      peta,
      tanpaSkor(peta),
    ]),
    mudah: nomori(
      [...respons(7), kamera, kamera, perpustakaan, perpustakaan],
      33,
    ),
    sulit: nomori([...respons(3), kamera, kamera, peta, peta], 33),
  },
  writing: WRITING_CONTOH,
  speaking: SPEAKING_CONTOH,
};
