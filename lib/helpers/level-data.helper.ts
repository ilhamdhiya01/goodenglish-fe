import { PRE_PLAN } from "@/const/plan.constant";
import type { Tujuan } from "@/const/tujuan.constant";
import { VOCAB, VOCAB_GOAL, VOCAB_L, VOCAB_X } from "@/lib/content";
import type { CustomWord, Item, PlanRow, Week } from "@/lib/types/vocab.types";

export interface LevelData {
  plan: PlanRow[];
  V: Record<string, Week>;
}

export interface Flat {
  w: number;
  it: Item;
  lv?: string;
}

// Dua arti dianggap sama kalau ada kata (≥3 huruf) yang beririsan, mis. "sebelum" vs "sebelum". "jam tangan" vs "menonton" dianggap beda.
// Sinonim Indonesia yang sering dipakai bergantian dalam data.
const SYN: string[][] = [
  ["rekan", "kolega"],
  ["penasaran", "ingin tahu"],
  ["performa", "kinerja"],
  ["target", "tujuan", "sasaran"],
  ["pilihan", "opsi"],
  ["masuk akal", "wajar"],
  ["segera", "langsung"],
  ["menguji", "tes", "ujian"],
  ["tinggal", "menginap"],
  ["beres", "merapikan", "rapi"],
  ["mengantar", "menurunkan"],
  ["tenang", "menenangkan"],
  ["permintaan", "permohonan"],
  ["tawaran", "menawarkan"],
  ["nggak mungkin", "masa sih", "serius"],
  ["maksudmu", "maksudnya"],
  ["mungkin", "barangkali"],
];
const norm = (s: string) => {
  let x = s.toLowerCase().replace(/\(.*?\)/g, " ");
  SYN.forEach((g) =>
    g.forEach((w) => {
      if (x.includes(w)) x = x.replace(w, " " + g[0].replace(/ /g, "_") + " ");
    }),
  );
  return x;
};
const tokens = (s: string) =>
  norm(s)
    .split(/[^a-z_]+/)
    .filter((x) => x.length >= 3);
export const sameMeaning = (a: string, b: string): boolean => {
  const ta = tokens(a),
    tb = tokens(b);
  if (!ta.length || !tb.length) return true;
  return ta.some((x) =>
    tb.some(
      (y) =>
        x === y ||
        (x.length >= 4 &&
          y.length >= 4 &&
          (x.includes(y) || y.includes(x) || x.slice(0, 5) === y.slice(0, 5))),
    ),
  );
};

/**
 * Kartu yang sama: ejaan dan jenis kata sama, artinya juga sama (lihat sameMeaning).
 * "chicken = ayam" di Pemula dan Pre-intermediate itu satu kata; "watch = jam tangan"
 * dan "watch = menonton" dua kata.
 */
export const sameWord = (a: Item, b: Item): boolean =>
  a[0] === b[0] &&
  a[1].toLowerCase().trim() === b[1].toLowerCase().trim() &&
  sameMeaning(a[3], b[3]);

// Buang kata yang muncul lebih dari sekali dalam satu level (dipakai yang paling awal). Kata yang sama tapi artinya beda (watch = jam tangan / menonton) tetap dipertahankan.
// Kata yang sengaja muncul dua kali dengan kelas kata berbeda (sifat vs kerja, benda vs kerja) dan artinya mirip di bahasa Indonesia.
const KEEP_BOTH = new Set(["open", "clean", "stop", "turn"]);
export const dedupe = (V: Record<string, Week>): Record<string, Week> => {
  const seen: Record<string, string[]> = {};
  const out: Record<string, Week> = {};
  Object.keys(V)
    .sort((a, b) => +a - +b)
    .forEach((w) => {
      const items: Item[] = [];
      V[w].items.forEach((it) => {
        const k = it[1].toLowerCase().trim();
        const prev = seen[k] || [];
        if (!KEEP_BOTH.has(k) && prev.some((m) => sameMeaning(m, it[3])))
          return;
        seen[k] = [...prev, it[3]];
        items.push(it);
      });
      out[w] = { ...V[w], items };
    });
  return out;
};

/** A "X vs Y" card compares words already learned: reading, not a card to
 * memorise. */
export const isCompare = (it: Item) => / vs /.test(it[1]);

// "X vs Y" cards move out of `items` (every count, Ulang, quiz and exam reads
// `items`) into `compare`, shown in Kosakata as reading.
const withCompare = (V: Record<string, Week>): Record<string, Week> => {
  const out: Record<string, Week> = {};
  Object.entries(V).forEach(([w, d]) => {
    const compare = d.items.filter(isCompare);
    out[w] = compare.length
      ? { ...d, items: d.items.filter((it) => !isCompare(it)), compare }
      : d;
  });
  return out;
};

// Paket kata tujuan belajar ditaruh setelah kata inti tiap minggu, jadi kata
// inti menang saat dedupe. Kosong sampai loadGoalPacks(tujuan) selesai.
const withPack = (
  V: Record<string, Week>,
  id: string,
  tujuan?: Tujuan,
): Record<string, Week> => {
  const P = tujuan && VOCAB_GOAL[id]?.[tujuan];
  if (!P) return V;
  const out: Record<string, Week> = {};
  Object.keys(V).forEach((w) => {
    out[w] = P[w]
      ? { ...V[w], items: V[w].items.concat(P[w] as Item[]) }
      : V[w];
  });
  return out;
};

// Susun {plan, V} untuk satu level. Pre-intermediate memakai VOCAB + VOCAB_X,
// level lain dari VOCAB_L; lalu paket kata tujuan belajar (dedupe per kata).
// Tanpa `tujuan` (admin, tes penempatan): tanpa paket tujuan.
export const levelData = (
  id: string,
  custom: CustomWord[],
  tujuan?: Tujuan,
): LevelData => {
  let out: LevelData;
  if (id === "pre") {
    const V: Record<string, Week> = {};
    Object.keys(VOCAB)
      .sort((a, b) => +a - +b)
      .forEach((w) => {
        V[w] = {
          ...VOCAB[w],
          items: (VOCAB[w].items as Item[]).concat(
            (VOCAB_X[w] || []) as Item[],
          ),
        };
      });
    out = { plan: PRE_PLAN, V: dedupe(withPack(V, id, tujuan)) };
  } else {
    const L = VOCAB_L[id];
    out = L
      ? {
          plan: L.plan || [],
          V: dedupe(withPack({ ...(L.weeks || {}) }, id, tujuan)),
        }
      : { plan: [], V: {} };
  }
  out = { ...out, V: withCompare(out.V) };
  // Kata bersama (admin) lalu Kataku: [type,en,pron,id,ex,syn] + key di index 6.
  // Yang sudah ada di level ini dengan arti sama (dari data bawaan atau kata
  // tambahan sebelumnya) tidak ditampilkan lagi. Kedua form menolak duplikat
  // saat menambah, tapi data bawaan bisa belakangan memuat kata yang sama.
  const have: Item[] = flatten(out.V).map((x) => x.it);
  const mine = custom.filter((c) => {
    if (c.level !== id) return false;
    const it: Item = [c.type, c.en, "", c.id, "", ""];
    if (have.some((h) => sameWord(h, it))) return false;
    have.push(it);
    return true;
  });
  if (mine.length) {
    const V: Record<string, Week> = {};
    Object.keys(out.V).forEach((w) => {
      V[w] = { ...out.V[w], items: [...out.V[w].items] };
    });
    mine.forEach((c) => {
      const w = String(c.week);
      if (!V[w]) {
        const p = out.plan.find((x) => x[0] === c.week);
        V[w] = {
          week: c.week,
          title: p ? p[1] : "Minggu " + c.week,
          topic: "",
          tense: null,
          conj: [],
          items: [],
        };
      }
      V[w].items.push([
        c.type,
        c.en,
        c.pron || "",
        c.id,
        c.ex || "",
        c.syn || "",
        c.key,
      ]);
    });
    out = { plan: out.plan, V };
  }
  return out;
};

export const flatten = (V: Record<string, Week>): Flat[] => {
  const all: Flat[] = [];
  Object.keys(V).forEach((w) =>
    V[w].items.forEach((it) => all.push({ w: +w, it })),
  );
  return all;
};

// Tebak jenis kata dari bentuknya. Bisa diubah manual di form.
export const guessType = (en: string): string => {
  const s = en.trim(),
    low = s.toLowerCase(),
    words = low.split(/\s+/);
  const CJ = [
    "and",
    "but",
    "so",
    "because",
    "although",
    "though",
    "however",
    "whereas",
    "while",
    "since",
    "unless",
    "until",
    "therefore",
    "moreover",
    "otherwise",
    "meanwhile",
    "despite",
    "besides",
    "nevertheless",
    "furthermore",
    "instead",
    "yet",
    "as",
    "if",
    "once",
    "whenever",
    "wherever",
  ];
  if (words.length === 1 && CJ.includes(low)) return "cj";
  if (/[?!]$/.test(s) || /^(hey|oh|wow|yeah|nope|yep|okay|ok)\b/.test(low))
    return "ex";
  if (
    /…|\.\.\.|\+|\b(sb|sth|someone|something)\b/.test(low) ||
    /^(i|you|we|they|it|let's|would|could|shall|do|does|did|how|what|why|where|when)\b.*\b(you|i|we|me|us)\b/.test(
      low,
    )
  )
    return "st";
  const PART = [
    "up",
    "down",
    "out",
    "off",
    "on",
    "in",
    "into",
    "over",
    "away",
    "back",
    "through",
    "along",
    "around",
    "about",
    "after",
    "for",
    "with",
    "to",
    "by",
    "at",
  ];
  if (
    words.length === 2 &&
    PART.includes(words[1]) &&
    /^[a-z]+$/.test(words[0])
  )
    return "pv";
  if (words.length === 3 && PART.includes(words[1]) && PART.includes(words[2]))
    return "pv";
  if (words.length === 1) return "w";
  if (words.length >= 4) return "ex";
  return "col";
};
