// Pemeriksa kalimat di demo landing page. Naskahnya tetap, bukan AI: kalimat
// pengunjung dirapikan lewat `aturan`, dan kalau hasilnya cocok dengan `pola`,
// kalimatnya dikenali. Yang tidak dikenali tidak dinilai, hanya diminta ditulis
// lagi.

import { GAPS } from "@/const/srs.constant";

/** Yang dicari, gantinya, dan alasannya. */
type Aturan = [cari: RegExp, ganti: string, kenapa: string];

export interface Giliran {
  /** Kata Gegi sebelum giliran ini, dan artinya. */
  gegi: string;
  arti: string;
  tugas: string;
  pilih: string[];
  pola: RegExp;
  aturan: Aturan[];
}

export const GILIRAN: Giliran[] = [
  {
    gegi: "Hi, what can I get for you?",
    arti: "Hai, mau pesan apa?",
    tugas: "Aku Gegi. Coba pesan dua latte ke aku, ya.",
    pilih: ["I want two latte.", "Can I get two lattes, please?"],
    pola: /^((hi|hello|hey) )?((i|we)('d| would) like( to (get|have|order|buy))? |(i|we) (want|need)( to (get|have|order|buy))? |(can|could|may) (i|we) (please )?(get|have|order) |(i|we)'ll (get|have|take) |(please )?give me |)(two|2) ((hot|iced|large|small|medium) )?(lattes|cups of latte)( please)?( thanks| thank you)?$/,
    aturan: [
      [
        /\blatte's\b/i,
        "lattes",
        "Jamak cukup pakai -s, tanpa tanda petik: two lattes.",
      ],
      [
        /\blattes? (two|2)\b/i,
        "$1 lattes",
        "Jumlah ditulis sebelum bendanya: two lattes.",
      ],
      [
        /\b(two|2) (?:cup of latte|cups? latte)\b/i,
        "$1 cups of latte",
        "Gelasnya dua, jadi pakai -s, lalu of: two cups of latte.",
      ],
      [
        /\b(two|2) ((?:hot|iced|large|small|medium) )?latte\b/i,
        "$1 $2lattes",
        "Latte-nya dua, jadi pakai -s: two lattes.",
      ],
      [
        /\bi(?:'m| am) want\b/i,
        "I want",
        "Want sudah kata kerja, jadi nggak perlu am.",
      ],
      [/^want\b/i, "I want", "Kalimatnya butuh subjek: I want …"],
      [
        /\b(i|we) like\b/i,
        "$1'd like",
        "I like artinya suka. Untuk memesan, pakai I'd like.",
      ],
      [
        /(want|need|like) (get|have|order|buy)\b/i,
        "$1 to $2",
        "Setelah want, need, dan would like, kata kerjanya pakai to.",
      ],
    ],
  },
  {
    gegi: "Sure. Anything else?",
    arti: "Siap. Ada lagi?",
    tugas: "Sekarang tanya totalnya.",
    pilih: ["How much it is?", "How much is it?"],
    pola: /^((ok|okay|no|nope|and|so|thanks|thank you|that's all) )*(how much( (is (it|that|everything|the total)( (in total|altogether|for (both|two)))?|are they|does it cost|do i owe you|for (both|two|everything)|in total))?|what('s| is) the (total|price))( please)?$/,
    aturan: [
      [
        /\bhow many (?:is it|it is|is that|(?:is )?the (?:price|total)|does it cost)\b/i,
        "how much is it",
        "Untuk harga pakai how much, bukan how many.",
      ],
      [
        /\bhow much (?:is )?(?:the )?price(?: is)?\b/i,
        "how much is it",
        "How much sudah berarti “berapa harganya”, jadi price nggak perlu.",
      ],
      [
        /\bhow much (it|that) is\b/i,
        "how much is $1",
        "Di pertanyaan, is ditaruh sebelum it atau that.",
      ],
      [
        /\bhow much (?:is )?(?:the )?total(?: is)?\b/i,
        "how much is the total",
        "Bentuk lengkapnya: How much is the total?",
      ],
      [
        /\bhow much (?:it costs?|is it costs?|does it costs|do it costs?|is cost)\b/i,
        "how much does it cost",
        "Pertanyaannya pakai does: How much does it cost?",
      ],
      [
        /\bwhat(?: the| is|'s)? (total|price)\b/i,
        "what's the $1",
        "Bentuk lengkapnya pakai is dan the: What's the …?",
      ],
    ],
  },
];

/** Kata Gegi setelah kedua giliran selesai. */
export const PENUTUP = {
  gegi: "That's 65,000. Cash or card?",
  arti: "Jadi 65.000. Tunai atau kartu?",
};

export const bersih = (s: string) =>
  s
    .replace(/[’‘`]/g, "'")
    .replace(/[^A-Za-z0-9',.?! ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const polos = (s: string) =>
  bersih(s)
    .toLowerCase()
    .replace(/[,.?!]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const rapi = (s: string) => {
  const t = s
    .replace(/[\s,.?!]+$/, "")
    .replace(/\bi\b/g, "I")
    .replace(/([.?!] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
  const tanya = /\b(can|could|may) (I|we)\b|\bhow much\b|\bwhat/i.test(t);
  return t[0].toUpperCase() + t.slice(1) + (tanya ? "?" : ".");
};

export interface Hasil {
  benar: string;
  /** Hanya ada kalau ada yang dibetulkan. */
  salah?: string;
  kenapa?: string;
}

/** `null` = kalimatnya tidak dikenali. */
export const periksa = (g: Giliran, mentah: string): Hasil | null => {
  const asli = bersih(mentah);
  const kenapa: string[] = [];
  let s = asli;
  for (const [cari, ganti, alasan] of g.aturan) {
    const baru = s.replace(cari, ganti);
    if (polos(baru) === polos(s)) continue;
    s = baru;
    kenapa.push(alasan);
  }
  if (!g.pola.test(polos(s))) return null;
  return {
    benar: rapi(s),
    ...(kenapa.length && { salah: asli, kenapa: kenapa.join(" ") }),
  };
};

/** Kalimat yang salah, betulannya, dan giliran asalnya (untuk menilai lagi). */
export interface Kesalahan {
  salah: string;
  benar: string;
  kenapa: string;
  giliran: number;
}

/** Dipakai kalau pengunjung tidak membuat kesalahan. */
export const CONTOH: Kesalahan = {
  salah: "I want two latte.",
  benar: "I want two lattes.",
  kenapa: "Latte-nya dua, jadi pakai -s: two lattes.",
  giliran: 0,
};

export interface Potongan {
  teks: string;
  beda: boolean;
}

/** Kalimat salah, dipotong menjadi bagian yang sama dan yang berbeda dari
 * kalimat benar. */
export const tandai = (salah: string, benar: string): Potongan[] => {
  const A = salah.split(" ");
  const B = benar.split(" ");
  const n = A.length;
  const m = B.length;
  const sama = (i: number, j: number) =>
    i < n && j < m && polos(A[i]) === polos(B[j]);
  // Panjang urutan kata yang sama mulai dari i dan j.
  const L = Array.from({ length: n + 2 }, () => Array<number>(m + 2).fill(0));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      L[i][j] = sama(i, j)
        ? L[i + 1][j + 1] + 1
        : Math.max(L[i + 1][j], L[i][j + 1]);
  const beda = new Set<number>();
  for (let i = 0, j = 0; i < n || j < m;) {
    if (sama(i, j)) {
      i++;
      j++;
      continue;
    }
    const mulai = i;
    while ((i < n || j < m) && !sama(i, j)) {
      if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) i++;
      else j++;
    }
    if (i > mulai) for (let k = mulai; k < i; k++) beda.add(k);
    // Kata yang kurang: tandai kata di sebelahnya.
    else beda.add(beda.has(i - 2) ? i - 1 : Math.min(i, n - 1));
  }
  return A.reduce<Potongan[]>((hasil, teks, i) => {
    const akhir = hasil.at(-1);
    if (akhir && akhir.beda === beda.has(i)) akhir.teks += ` ${teks}`;
    else hasil.push({ teks, beda: beda.has(i) });
    return hasil;
  }, []);
};

const jarak = (a: string, b: string) => {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let p = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(
        d[j] + 1,
        d[j - 1] + 1,
        p + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      p = t;
    }
  }
  return d[b.length];
};

export type Nilai = "ok" | "near" | "bad";

/** Tepat, hampir, atau salah: satu huruf meleset dihitung hampir. */
export const nilai = (k: Kesalahan, jawaban: string): Nilai => {
  const p = periksa(GILIRAN[k.giliran], jawaban);
  if (polos(jawaban) === polos(k.benar) || (p && !p.salah)) return "ok";
  return !p && jarak(polos(jawaban), polos(k.benar)) <= 1 ? "near" : "bad";
};

/** Kata yang diketik di kartu, dinilai seperti di Ulang (`judgeTyped`): spasi dan
 * tanda hubung bebas, satu huruf meleset dihitung hampir. */
export const nilaiKata = (kata: string, jawaban: string): Nilai => {
  const rapat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const n = jarak(rapat(kata), rapat(jawaban));
  return n === 0 ? "ok" : n === 1 ? "near" : "bad";
};

export interface Jejak {
  /** Hari ke-berapa, dihitung dari hari ini. */
  hari: number;
  betul: boolean;
  label: string;
}

/** Perjalanan satu kalimat sampai dikuasai, kalau jawaban pertamanya `pertama`
 * dan sesudahnya selalu betul. Aturannya sama dengan nextSrs di aplikasi. */
export const jadwal = (pertama: Nilai | null): Jejak[] => {
  const t: Jejak[] = [{ hari: 0, betul: false, label: "Salah" }];
  let hari = 1;
  let tahap = 0;
  let betul = 0;
  let hasil: Nilai = pertama ?? "ok";
  while (hari < 28) {
    if (hasil === "ok") {
      tahap++;
      betul++;
    } else {
      betul = 0;
      if (hasil === "bad") tahap = 0;
    }
    const berikut = hasil === "ok" ? GAPS[tahap] : 1;
    const dikuasai = betul >= 3 && berikut >= 21;
    t.push({
      hari,
      betul: hasil === "ok",
      label:
        hasil === "bad"
          ? "Masih salah"
          : hasil === "near"
            ? "Hampir betul"
            : dikuasai
              ? "Dikuasai"
              : ["Betul", "Betul lagi", "Masih ingat"][betul - 1],
    });
    if (dikuasai) break;
    hari += berikut;
    hasil = "ok";
  }
  return t;
};
