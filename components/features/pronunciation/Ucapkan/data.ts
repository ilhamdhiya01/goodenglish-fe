import { shuffle } from "@/lib/helpers/bank-practice.helper";

import type { NamaGambar, NamaMulut } from "./gambar";

// Tiga bunyi yang paling sering membuat pelajar Indonesia disalahpahami dan
// terbukti bisa dibedakan pengenal suaranya. Alasan dan angkanya, juga bunyi yang
// sengaja tidak ada (th, v dan f, d dan t di akhir): docs/ucapkan/RENCANA.md.

export interface Kata {
  teks: NamaGambar;
  /** Hurufnya yang dilatih, di antara garis bawah: "sh_i_p". */
  tulis: string;
  arti: string;
}

/** Cara membunyikannya. */
interface Cara {
  mulut: NamaMulut;
  tip: string;
}

export interface Bunyi {
  id: string;
  nama: string;
  judul: string;
  /** Untuk kata kiri dan kata kanan. */
  cara: [Cara, Cara];
  pasangan: [Kata, Kata][];
}

const k = (tulis: string, arti: string): Kata => ({
  teks: tulis.replaceAll("_", "") as NamaGambar,
  tulis,
  arti,
});

export const BUNYI: Bunyi[] = [
  {
    id: "i",
    nama: "i pendek dan panjang",
    judul: "Mau naik kapal, yang datang domba.",
    cara: [
      { mulut: "santai", tip: "Bibirnya santai saja. Bunyinya pendek." },
      {
        mulut: "senyum",
        tip: "Tarik bibir seperti senyum. Bunyinya panjang.",
      },
    ],
    pasangan: [
      [k("sh_i_p", "kapal"), k("sh_ee_p", "domba")],
      [k("s_i_t", "duduk"), k("s_ea_t", "kursi")],
      [k("ch_i_ck", "anak ayam"), k("ch_ee_k", "pipi")],
      [k("h_i_ll", "bukit"), k("h_ee_l", "tumit")],
    ],
  },
  {
    id: "sh",
    nama: "s dan sh",
    judul: "Mau cari kerang, malah disangka jualan.",
    cara: [
      {
        mulut: "desis",
        tip: "Gigi hampir rapat, bibir ke samping. Bunyinya s biasa.",
      },
      {
        mulut: "monyong",
        tip: "Bibir maju sedikit. Bunyinya seperti sy di kata syarat.",
      },
    ],
    pasangan: [
      [k("_s_ell", "menjual"), k("_sh_ell", "kerang")],
      [k("_s_ee", "melihat"), k("_sh_e", "dia (perempuan)")],
      [k("_s_ock", "kaus kaki"), k("_sh_ock", "kaget")],
      [k("_s_ip", "menyeruput"), k("_sh_ip", "kapal")],
    ],
  },
  {
    id: "a",
    nama: "a lebar dan a pendek",
    judul: "Mau beli topi, malah ditawari gubuk.",
    cara: [
      {
        mulut: "lebar",
        tip: "Buka mulut lebar. Bunyinya di tengah-tengah a dan e.",
      },
      {
        mulut: "setengah",
        tip: "Mulut buka setengah saja. Bunyinya a, tapi pendek.",
      },
    ],
    pasangan: [
      [k("h_a_t", "topi"), k("h_u_t", "gubuk")],
      [k("c_a_t", "kucing"), k("c_u_t", "memotong")],
      [k("b_a_g", "tas"), k("b_u_g", "serangga")],
      [k("c_a_p", "topi pet"), k("c_u_p", "cangkir")],
    ],
  },
];

/** Satu giliran: kata yang diucapkan, dan pasangannya yang mirip. */
export interface Giliran {
  kata: Kata;
  cara: Cara;
  mirip: Kata;
  caraMirip: Cara;
}

const PASANG = 3;
export const JUMLAH_KATA = PASANG * 2;

/** Tiga pasang, dan kedua katanya selalu diucapkan. Kalau bunyinya sama saja di
 * mulut, salah satunya pasti ketahuan. */
export const susun = ({ pasangan, cara: [ca, cb] }: Bunyi): Giliran[] =>
  shuffle(Math.random, pasangan)
    .slice(0, PASANG)
    .flatMap(([a, b], i) => {
      const x = { kata: a, cara: ca, mirip: b, caraMirip: cb };
      const y = { kata: b, cara: cb, mirip: a, caraMirip: ca };
      return i % 2 ? [y, x] : [x, y];
    });
