import type { NilaiBagian } from "@/lib/simulasi/nilai-itp";
import type { BagianItp } from "@/lib/simulasi/simulasi.types";
import {
  type Rentang,
  skorBagianItp,
  skorTotalItp,
} from "@/lib/simulasi/skor-itp";
import { ISI_BAGIAN } from "@/lib/simulasi/tampilan-itp";

// Saran dari tabel skor: bagian mana yang paling cepat menaikkan skor, dan
// kira-kira berapa jawaban benar yang dibutuhkan untuk satu target.

export interface SaranNaik {
  bagian: BagianItp;
  dari: number;
  jadi: number;
  /** Perkiraan skor total kalau hanya bagian itu yang naik. */
  skor: Rentang;
}

/** Tambahan yang dicoba kalau satu bagian saja tidak cukup untuk target. */
const COBA = 10;

/**
 * Bagian yang butuh tambahan jawaban benar paling sedikit supaya batas bawah
 * skor totalnya mencapai target, sedangkan bagian lain tetap. Kalau sama,
 * dipilih yang skornya jadi lebih tinggi. Kalau tidak ada bagian yang bisa
 * mencapainya sendirian, dipilih yang naik paling banyak dengan 10 jawaban
 * benar tambahan. Null kalau target sudah tercapai atau tidak ada yang naik.
 */
export const saranNaik = (
  bagian: NilaiBagian[],
  target: number,
): SaranNaik | null => {
  const benar = Object.fromEntries(
    bagian.map((n) => [n.bagian, n.benar]),
  ) as Record<BagianItp, number>;
  const kalau = (b: BagianItp, n: number) => skorTotalItp({ ...benar, [b]: n });
  const kini = skorTotalItp(benar)[0];
  if (kini >= target) return null;

  const saran = (n: NilaiBagian, jadi: number): SaranNaik => ({
    bagian: n.bagian,
    dari: n.benar,
    jadi,
    skor: kalau(n.bagian, jadi),
  });
  const cukup = bagian.flatMap((n) => {
    for (let jadi = n.benar + 1; jadi <= n.jumlah; jadi++)
      if (kalau(n.bagian, jadi)[0] >= target) return [saran(n, jadi)];
    return [];
  });
  const calon = cukup.length
    ? cukup
    : bagian
        .map((n) => saran(n, Math.min(n.jumlah, n.benar + COBA)))
        .filter((s) => s.skor[0] > kini);
  const tambah = (s: SaranNaik) => (cukup.length ? s.jadi - s.dari : 0);
  return (
    calon.sort((a, b) => tambah(a) - tambah(b) || b.skor[0] - a.skor[0])[0] ??
    null
  );
};

/**
 * Jumlah benar tiap bagian yang kira-kira setara dengan target. Dimulai dari
 * nol, lalu bagian yang skornya paling rendah dinaikkan satu tingkat di tabel
 * (kalau sama, yang benarnya paling sedikit) sampai batas bawah totalnya
 * mencapai target.
 */
export const setaraTarget = (target: number): Record<BagianItp, number> => {
  const benar = { listening: 0, structure: 0, reading: 0 };
  const skor = (b: BagianItp) => skorBagianItp(b, benar[b])[0];
  const tingkatBerikut = (b: BagianItp) => {
    for (let n = benar[b] + 1; n <= ISI_BAGIAN[b].soal; n++)
      if (skorBagianItp(b, n)[0] > skor(b)) return n;
    return null;
  };
  while (skorTotalItp(benar)[0] < target) {
    const naik = (Object.keys(benar) as BagianItp[])
      .map((b) => ({ b, n: tingkatBerikut(b) }))
      .filter((x) => x.n !== null)
      .sort((x, y) => skor(x.b) - skor(y.b) || benar[x.b] - benar[y.b])[0];
    if (!naik) break;
    benar[naik.b] = naik.n!;
  }
  return benar;
};

export interface BarisNilai {
  nama: string;
  benar: number;
  jumlah: number;
  rinci: { nama: string; benar: number; jumlah: number }[];
}

/**
 * Nilai satu bagian per kelompok soal, dengan jenis soal di dalamnya. Reading
 * hanya satu kelompok, jadi barisnya langsung per jenis.
 */
export const barisNilai = (n: NilaiBagian): BarisNilai[] => {
  const nama = [...new Set(n.perJenis.map((j) => j.kelompok))];
  const jenis = n.perJenis.map(({ jenis, ...j }) => ({ nama: jenis, ...j }));
  if (nama.length < 2)
    return jenis.map((j) => ({
      nama: j.nama,
      benar: j.benar,
      jumlah: j.jumlah,
      rinci: [],
    }));
  return nama.map((kelompok) => {
    const rinci = jenis.filter((j) => j.kelompok === kelompok);
    return {
      nama: kelompok,
      benar: rinci.reduce((t, j) => t + j.benar, 0),
      jumlah: rinci.reduce((t, j) => t + j.jumlah, 0),
      rinci,
    };
  });
};

const palingSalah = <T extends { benar: number; jumlah: number }>(xs: T[]) =>
  xs
    .filter((x) => x.benar < x.jumlah)
    .sort((a, b) => b.jumlah - b.benar - (a.jumlah - a.benar))[0];

/** Kelompok dengan salah terbanyak, dan jenis soal terbanyak di dalamnya. */
export const banyakSalah = (
  baris: BarisNilai[],
): { nama: string; jenis: string | null } | null => {
  const b = palingSalah(baris);
  if (!b) return null;
  return {
    nama: b.nama,
    jenis: b.rinci.length > 1 ? palingSalah(b.rinci)!.nama : null,
  };
};
