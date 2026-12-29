// Kapan pelajar mulai dan selesai bicara, dari kerasnya suara. Hanya untuk
// status di layar: yang memutuskan kapan AI menjawab adalah Google.

/** Suara sependek ini belum dianggap bicara (klik, batuk). */
const MULAI_MS = 60;
/** Diam selama ini: waktunya menulis teksnya. Lebih pendek berarti lebih banyak
 * permintaan ke Gemini, yang jatahnya per menit. */
const JEDA_MS = 800;
const KERAS_MIN = 0.008;
/** Bicara = sekian kali lebih keras dari suara latar. */
const KALI = 3;

export const buatTelinga = (tungguMs: number) => {
  let latar = 0.004;
  let suara = 0;
  let diam = 0;
  let bicara = false;
  let jeda = true;
  return {
    /** Satu potongan suara: kerasnya (RMS) dan panjangnya. */
    dengar: (
      keras: number,
      ms: number,
    ): "mulai" | "jeda" | "lanjut" | "selesai" | null => {
      // Suara latar cepat turun dan pelan naik, supaya ucapan tidak dihitung.
      const ikut = keras < latar ? 0.1 : 0.002;
      latar += (keras - latar) * ikut;
      suara = keras > Math.max(KERAS_MIN, latar * KALI) ? suara + ms : 0;
      diam = suara >= MULAI_MS ? 0 : diam + ms;
      if (suara >= MULAI_MS) {
        const lanjut = jeda;
        jeda = false;
        if (bicara) return lanjut ? "lanjut" : null;
        bicara = true;
        return "mulai";
      }
      if (bicara && diam >= tungguMs) {
        bicara = false;
        return "selesai";
      }
      if (bicara && !jeda && diam >= JEDA_MS) {
        jeda = true;
        return "jeda";
      }
      return null;
    },
    /** Pelajar menyela AI: sudah pasti sedang bicara. */
    mulai: () => {
      bicara = true;
      jeda = false;
      suara = diam = 0;
    },
    /** Giliran baru. */
    ulang: () => {
      bicara = false;
      suara = diam = 0;
    },
  };
};
