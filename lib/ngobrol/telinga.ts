// Kapan pelajar mulai dan selesai bicara, dari kerasnya suara. Hanya untuk
// status di layar: yang memutuskan kapan AI menjawab adalah Google.

/** Suara sependek ini belum dianggap bicara (klik, batuk). */
const MULAI_MS = 60;
const KERAS_MIN = 0.008;
/** Bicara = sekian kali lebih keras dari suara latar. */
const KALI = 3;

export const buatTelinga = (tungguMs: number) => {
  let latar = 0.004;
  let suara = 0;
  let diam = 0;
  let bicara = false;
  return {
    /** Satu potongan suara: kerasnya (RMS) dan panjangnya. */
    dengar: (keras: number, ms: number): "mulai" | "selesai" | null => {
      // Suara latar cepat turun dan pelan naik, supaya ucapan tidak dihitung.
      const ikut = keras < latar ? 0.1 : 0.002;
      latar += (keras - latar) * ikut;
      suara = keras > Math.max(KERAS_MIN, latar * KALI) ? suara + ms : 0;
      diam = suara >= MULAI_MS ? 0 : diam + ms;
      if (!bicara && suara >= MULAI_MS) {
        bicara = true;
        return "mulai";
      }
      if (bicara && diam >= tungguMs) {
        bicara = false;
        return "selesai";
      }
      return null;
    },
    /** Giliran baru. */
    ulang: () => {
      bicara = false;
      suara = diam = 0;
    },
  };
};
