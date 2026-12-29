// Suara AI dari pengeras suara HP yang ikut masuk ke mikrofon. Peredam gema
// browser tidak selalu menghapus semuanya, dan sisanya membuat Google mengira
// pelajar menyela: AI berhenti sendiri lalu menjawab suaranya sendiri (HP, Des
// 2026). Yang diputar diketahui, jadi sekeras apa gemanya bisa dipelajari.

/** Gema sampai di mikrofon paling lambat selama ini setelah diputar. */
const TUNDA_MS = 500;
/** Pelajar harus sekian kali lebih keras dari gemanya. */
const KALI = 2;
/** Tiap potongan 20 milidetik. Naiknya cepat: gema yang dikira ucapan lebih
 * mengganggu daripada menyela yang harus sedikit lebih keras. */
const NAIK = 1.06;
const TURUN = 0.99;
const TERKECIL = 0.01;
/** Kerasnya suara AI kalau belum terdengar, misalnya di awal kalimatnya. */
const KIRA = 0.1;

export const buatGema = () => {
  /** Kerasnya gema dibanding yang diputar. Dianggap besar sampai terdengar. */
  let rasio = 1;
  const diputar: { keras: number; ms: number }[] = [];
  return {
    /** Suara di mikrofon baru bisa dianggap ucapan kalau lebih keras dari ini;
     * 0 = tidak ada yang diputar. */
    ambang: (
      mik: number,
      putar: number,
      ms: number,
      { aiBicara, belajar }: { aiBicara: boolean; belajar: boolean },
    ): number => {
      diputar.push({ keras: putar, ms });
      let lama = diputar.reduce((a, p) => a + p.ms, 0);
      while (lama - diputar[0].ms >= TUNDA_MS) lama -= diputar.shift()!.ms;
      const puncak = Math.max(...diputar.map((p) => p.keras));
      if (puncak < 0.003) return aiBicara ? KIRA * rasio * KALI : 0;
      const batas = puncak * rasio * KALI;
      if (belajar)
        rasio = Math.max(
          TERKECIL,
          rasio * (mik > puncak * rasio ? NAIK : TURUN),
        );
      return batas;
    },
  };
};
