import type { BatasKata, SoalKetik } from "@/lib/simulasi/ielts.types";

// Jawaban ketik IELTS: apa yang boleh disimpan, menghitung kata, dan
// menilainya (selain Writing, yang dinilai AI). Kalau ragu, jawabannya salah: yang diterima hanya daftar di
// soalnya, setelah huruf besar, spasi, tanda baca di ujung, dan koma ribuan
// disamakan.

/** Huruf terbanyak yang disimpan. Kunci terpanjang jauh di bawahnya. */
export const PANJANG_KETIKAN = 100;

/**
 * Ketikan yang aman disimpan: tidak terlalu panjang, satu baris, tanpa huruf
 * kendali atau separuh emoji (ditolak database). Spasi di ujung dibiarkan,
 * karena kata berikutnya mungkin sedang diketik; "" kalau isinya hanya spasi.
 */
export const bersihkanKetikan = (teks: string): string => {
  const s = teks
    .slice(0, PANJANG_KETIKAN)
    .replace(/\s/g, " ")
    .replace(/\p{C}/gu, "");
  return s.trim() ? s : "";
};

/** Batas satu jawaban Writing di server, sekitar 1.700 kata. */
export const PANJANG_TULISAN = 10_000;

/** Yang sama untuk Writing: barisnya dipertahankan. */
export const bersihkanTulisan = (teks: string): string => {
  const s = teks
    .replace(/\r\n?/g, "\n")
    .slice(0, PANJANG_TULISAN)
    .replace(/(?!\n)\p{C}/gu, (c) => (c === "\t" ? " " : ""));
  return s.trim() ? s : "";
};

/** Jumlah kata seperti dihitung server: potongan antar spasi yang berisi huruf
 * atau angka. */
export const hitungKata = (teks: string): number =>
  teks.split(/\s+/).filter((k) => /[\p{L}\d]/u.test(k)).length;

/** Bentuk yang dibandingkan. */
const samakan = (teks: string): string =>
  teks
    .normalize("NFC")
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–]/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    // Titik di depan angka (".5") bagian dari angkanya.
    .replace(/^(?:[,;:!?"“”()\s]|\.(?!\d))+|[.,;:!?"“”()\s]+$/g, "")
    .replace(/^'(.*)'$/, "$1")
    .replace(/(?<![\d.,])\d{1,3}(?:,\d{3})+(?![\d,])/g, (n) =>
      n.replaceAll(",", ""),
    );

/** Membuang simbol atau satuan yang sudah tercetak, kalau ikut diketik. */
const lepasTercetak = (
  s: string,
  { sebelum, sesudah }: NonNullable<SoalKetik["tercetak"]>,
): string => {
  const huruf = (x: string | undefined) => !!x && /\p{L}/u.test(x);
  // "km" di "5km" dan "5 km", tetapi bukan "m" di "farm".
  const terpisah = (a?: string, b?: string) => !(huruf(a) && huruf(b));
  let x = s;
  const awal = sebelum?.toLowerCase();
  if (awal && x.startsWith(awal) && terpisah(awal.at(-1), x[awal.length]))
    x = x.slice(awal.length).trim();
  const akhir = sesudah?.toLowerCase();
  if (akhir && x.endsWith(akhir) && terpisah(x.at(-akhir.length - 1), akhir[0]))
    x = x.slice(0, -akhir.length).trim();
  return x;
};

/** "15", "£1200", "9:30", "14/3", "3rd", "20%". "a4" dan "3-day" kata. */
const ANGKA = /^[£$€]?\d[\d.,:/-]*(?:st|nd|rd|th|am|pm|%)?$/;
const KATA_ANGKA = new Set(
  "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion".split(
    " ",
  ),
);
const angkaTertulis = (kata: string) =>
  !!kata && kata.split("-").every((k) => KATA_ANGKA.has(k));

/**
 * Apakah jawabannya memenuhi batas kata. Kata bertanda hubung satu kata. Satu
 * angka, dengan angka atau dengan kata ("two hundred and ten"), tidak
 * menghabiskan jatah kata kalau `angka` boleh. Angka digit di soal tanpa "A
 * NUMBER" selalu melewati batas.
 */
export const dalamBatas = (teks: string, { kata, angka }: BatasKata) => {
  const semua = samakan(teks).split(" ").filter(Boolean);
  if (!semua.length) return false;
  // Deret angka yang bersambung dihitung sebagai satu angka.
  const deret: { digit: boolean; jumlah: number }[] = [];
  semua.forEach((k, i) => {
    const digit = ANGKA.test(k);
    const sambungan =
      k === "and" &&
      /^(?:hundred|thousand|million)$/.test(semua[i - 1] ?? "") &&
      angkaTertulis(semua[i + 1] ?? "");
    if (!digit && !angkaTertulis(k) && !sambungan) {
      deret.push({ digit: false, jumlah: 0 });
      return;
    }
    const akhir = deret.at(-1);
    if (akhir?.jumlah && akhir.digit === digit) akhir.jumlah++;
    else deret.push({ digit, jumlah: 1 });
  });
  const digit = deret.filter((d) => d.digit);
  if (digit.length > (angka ? 1 : 0)) return false;
  // Yang dipakai sebagai angkanya: deret digit, atau kata angka terpanjang.
  const satuAngka = angka
    ? (digit[0]?.jumlah ?? Math.max(0, ...deret.map((d) => d.jumlah)))
    : 0;
  return semua.length - satuAngka <= kata;
};

/** Apakah ketikan ini benar. */
export const nilaiKetikan = (
  teks: string,
  { jawaban, tercetak }: Pick<SoalKetik, "jawaban" | "tercetak">,
  batas: BatasKata,
): boolean => {
  const s = samakan(teks);
  // Kunci "£45" di soal yang mencetak "£" juga boleh ditulis utuh.
  const calon = tercetak ? [s, samakan(lepasTercetak(s, tercetak))] : [s];
  return calon.some(
    (c) => dalamBatas(c, batas) && jawaban.some((j) => samakan(j) === c),
  );
};

const JUMLAH = { 1: "ONE WORD", 2: "TWO WORDS", 3: "THREE WORDS" } as const;

/** "NO MORE THAN TWO WORDS AND/OR A NUMBER", "ONE WORD ONLY". */
export const teksBatas = ({ kata, angka }: BatasKata): string => {
  if (kata === 1) return angka ? "ONE WORD AND/OR A NUMBER" : "ONE WORD ONLY";
  return `NO MORE THAN ${JUMLAH[kata]}${angka ? " AND/OR A NUMBER" : ""}`;
};
