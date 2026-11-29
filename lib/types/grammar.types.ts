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
  | "num";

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
  { id: "thit", label: "This / It", group: "Mulai dari sini" },
  { id: "tense", label: "Memilih tense", group: "Mulai dari sini" },
  { id: "ask", label: "Bertanya", group: "Mulai dari sini" },
  { id: "been", label: "Was / Have / Been", group: "Lanjut" },
  { id: "prep", label: "In / On / At", group: "Lanjut" },
  { id: "conj", label: "Kata sambung", group: "Lanjut" },
  { id: "irr", label: "Kata kerja tak beraturan", group: "Lanjut" },
  { id: "num", label: "Angka", group: "Lanjut" },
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
