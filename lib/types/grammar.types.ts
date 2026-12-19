// Panduan grammar: daftar sub-tab + bentuk materi "dibedah" di const/grammar.ts.

export type GrammarSub =
  | "istilah"
  | "tense"
  | "bedo"
  | "thit"
  | "been"
  | "ask"
  | "prep"
  | "conj"
  | "irr"
  | "num"
  | "pron"
  | "art"
  | "modal"
  | "comp"
  | "pasif"
  | "ving"
  | "cond"
  | "rel"
  | "rep"
  | "emph"
  | "tag";

/** Where a section sits in the list: what to start with, what comes next,
 * and what is only looked up. */
export const GRAMMAR_GROUPS = [
  "Mulai dari sini",
  "Lanjut",
  "Referensi",
] as const;

/** Urutan sub-tab di halaman Grammar (urutan belajar); id-nya jadi segmen URL /grammar/:sub. */
export const GRAMMAR_SUBS: {
  id: GrammarSub;
  label: string;
  group: (typeof GRAMMAR_GROUPS)[number];
}[] = [
  { id: "bedo", label: "Kata bantu", group: "Mulai dari sini" },
  { id: "pron", label: "Kata ganti", group: "Mulai dari sini" },
  { id: "thit", label: "This / It", group: "Mulai dari sini" },
  { id: "tense", label: "Tense", group: "Mulai dari sini" },
  { id: "ask", label: "Bertanya", group: "Mulai dari sini" },
  { id: "art", label: "A / An / The & jamak", group: "Lanjut" },
  { id: "prep", label: "In / On / At", group: "Lanjut" },
  // Before Was / Have / Been: have been / have gone need V3.
  { id: "irr", label: "Kata kerja tak beraturan", group: "Lanjut" },
  { id: "been", label: "Was / Have / Been", group: "Lanjut" },
  { id: "modal", label: "Modal", group: "Lanjut" },
  { id: "comp", label: "Perbandingan", group: "Lanjut" },
  { id: "conj", label: "Kata sambung", group: "Lanjut" },
  { id: "pasif", label: "Pasif (di-)", group: "Lanjut" },
  { id: "ving", label: "To + V1 / V-ing", group: "Lanjut" },
  { id: "cond", label: "Pengandaian (if)", group: "Lanjut" },
  { id: "rel", label: "Klausa relatif (who, which)", group: "Lanjut" },
  { id: "rep", label: "Kalimat tidak langsung", group: "Lanjut" },
  { id: "emph", label: "Penekanan (cleft & inversi)", group: "Lanjut" },
  { id: "tag", label: "Question tag & ellipsis", group: "Lanjut" },
  { id: "num", label: "Angka", group: "Referensi" },
  { id: "istilah", label: "Istilah (S, V1…)", group: "Referensi" },
];

export interface DetailStep {
  t: string;
  b: string;
  ex: [string, string][];
}

export interface Detail {
  label: string;
  title: string;
  idea: string;
  steps: DetailStep[];
  traps: [string, string, string][];
  summary: string;
  drill: [string, string, string?][];
  /** Upper-level forms of the same topic: folded away below Menengah. */
  advanced?: {
    /** What it covers, after "Lanjutan · ". */
    title: string;
    steps: DetailStep[];
    traps: [string, string, string][];
  };
}

/** A small table to look things up in, above a topic's steps. */
export interface LookupTable {
  title: string;
  note: string;
  /** Column names, without the first (row name) column. */
  cols: string[];
  /** [row name, ...one cell per column] */
  rows: string[][];
}

/** One tense on the Tense page: every tense has the same blocks. */
export interface TenseCard {
  name: string;
  /** Its everyday Indonesian equivalent ("Lagi …"), shown in the list. */
  k: string;
  inti: string;
  /** [what for, time markers ("a, b"), example, its meaning] */
  uses: [string, string, string, string][];
  /** The + / − / ? rows: [formula, example]. */
  forms: [[string, string], [string, string], [string, string]];
  note: string;
  /** Two sentences to tell it from its neighbour: [en, id, en, id]. */
  cmp: [string, string, string, string];
  traps: [string, string, string][];
}
