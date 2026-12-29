// Kapan pelajar mulai dan selesai bicara, dari kerasnya suara. Dipakai untuk
// status di layar, dan untuk memilih suara yang dikirim ke Google (`obrolan.ts`).
// Yang memutuskan kapan AI menjawab tetap Google.

/** Suara sependek ini belum dianggap bicara (klik, batuk). */
const MULAI_MS = 60;
/** Selagi AI terdengar harus lebih lama: menyela, bukan sisa gemanya. */
const SELA_MS = 160;
/** Diam selama ini: waktunya menulis teksnya. Lebih pendek berarti lebih banyak
 * permintaan ke Gemini, yang jatahnya per menit. */
const JEDA_MS = 800;
const KERAS_MIN = 0.008;
/** Bicara = sekian kali lebih keras dari suara latar. */
const KALI = 3;
/** Orang lain di dekat HP: jauh lebih pelan dari pelajar, jadi bukan ucapannya.
 * Dibanding suara pelajar yang paling keras akhir-akhir ini. */
const DEKAT = 0.2;
/** Patokannya turun setengah tiap sekitar 20 detik, supaya yang tadinya keras
 * lalu pelan tetap terdengar. */
const LUPA = 0.9993;

export const buatTelinga = (tungguMs: number) => {
  let latar = 0.004;
  let pelajar = 0;
  let suara = 0;
  let diam = 0;
  let bicara = false;
  let jeda = true;
  return {
    /** Satu potongan suara: kerasnya (RMS), panjangnya, dan batas dari gema
     * suara AI (`gema.ts`). `tahan`: sedang mikir (`mikir.ts`), diamnya belum
     * dihitung. */
    dengar: (
      keras: number,
      ms: number,
      gema = 0,
      tahan = false,
    ): "mulai" | "jeda" | "lanjut" | "selesai" | null => {
      // Suara latar cepat turun dan pelan naik, supaya ucapan tidak dihitung.
      // Gema bukan suara latar.
      if (keras < latar) latar += (keras - latar) * 0.1;
      else if (!gema) latar += (keras - latar) * 0.002;
      const batas = Math.max(KERAS_MIN, latar * KALI, pelajar * DEKAT, gema);
      suara = keras > batas ? suara + ms : 0;
      if (!gema) pelajar *= LUPA;
      const cukup = suara >= (gema && !bicara ? SELA_MS : MULAI_MS);
      if (cukup) diam = 0;
      else if (!tahan) diam += ms;
      if (cukup && !gema) pelajar = Math.max(pelajar, keras);
      if (cukup) {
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
