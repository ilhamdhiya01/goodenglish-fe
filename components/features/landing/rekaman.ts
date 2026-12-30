import {
  KALIMAT,
  KALIMAT_AUDIO,
  KALIMAT_LANCAR,
  KARTU,
  PASANGAN,
  TUJUAN,
} from "./data";
import { UCAPAN } from "./isiNgobrol";
import { CONTOH, GILIRAN, PENUTUP, polos } from "./periksa";

// Kalimat landing page yang suaranya sudah dibuat dengan model aplikasi
// (Supertonic) dan disimpan di public/landing/suara, karena /tts butuh sesi.
// Setelah kalimatnya berubah: node --experimental-strip-types docs/landing/buat-suara.mjs

/** Kedua suara aplikasi (lib/tts/voices.ts), dan satu suara pria lagi
 * untuk percakapan yang kedua orangnya pria. */
export type Suara = "af_heart" | "am_michael" | "am_fenrir";

export interface Rekaman {
  teks: string;
  suara: Suara;
}

/** Pembetulan yang paling sering muncul di kedai. Kalimat lain yang diketik
 * pengunjung dibacakan suara browser. */
const BETULAN = [
  CONTOH.benar,
  "I want two lattes please.",
  "I'd like two lattes.",
  "Can I get two lattes?",
  "Can I have two lattes?",
  "How much is it?",
  "How much is the total?",
];

/** Suara satu baris percakapan di Situasi. */
export const suaraBaris = (
  s: { pria?: boolean },
  siapa: "AI" | "Kamu",
): Suara => (siapa === "AI" ? "am_michael" : s.pria ? "am_fenrir" : "af_heart");

export const REKAMAN: Rekaman[] = [
  ...[
    ...GILIRAN.map((g) => g.gegi),
    PENUTUP.gegi,
    ...BETULAN,
    ...KALIMAT.flat().flatMap((k) => (typeof k === "string" ? [] : k.dasar)),
    ...KARTU.map((k) => k.kata),
    ...PASANGAN.flat(),
    KALIMAT_AUDIO,
    KALIMAT_LANCAR,
  ].map((teks): Rekaman => ({ teks, suara: "af_heart" })),
  ...UCAPAN.map((u) => ({ teks: u.en, suara: suaraBaris({}, u.siapa) })),
  ...TUJUAN.flatMap((t) =>
    t.situasi.flatMap((s) =>
      s.baris.map((b) => ({ teks: b.en, suara: suaraBaris(s, b.siapa) })),
    ),
  ),
];

/** Nama file tanpa `.mp3`. Tanda baca, huruf besar, dan 2 atau two tidak
 * membedakan. */
export const namaRekaman = ({ teks, suara }: Rekaman) =>
  polos(teks)
    .replace(/\b2\b/g, "two")
    .replace(/[^a-z0-9]+/g, "-") +
  (suara === "af_heart" ? "" : `--${suara.slice(3)}`);

const ADA = new Set(REKAMAN.map(namaRekaman));

/** Alamat rekamannya, atau `null` kalau kalimat ini tidak direkam. */
export const alamatRekaman = (teks: string, suara: Suara) => {
  const nama = namaRekaman({ teks, suara });
  return ADA.has(nama) ? `/landing/suara/${nama}.mp3` : null;
};
