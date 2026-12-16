/* eslint-disable @typescript-eslint/no-explicit-any -- the content packs are untyped JS data (see raw/*.js); typing them is phase-2 work when content moves to the database. */
import { MEANING_CONTEXT } from "./meaning-context";
import { PRON_WORD_PAIRS } from "./pron-extra";
import ask from "./raw/ask.js";
import askgen from "./raw/askgen.js";
import beginner from "./raw/beginner.js";
import extras from "./raw/extras.js";
import extras2 from "./raw/extras2.js";
import extras3 from "./raw/extras3.js";
import extras4 from "./raw/extras4.js";
import forms from "./raw/forms.js";
import idmap from "./raw/id.js";
import inter from "./raw/inter.js";
import notes from "./raw/notes.js";
import notesV2GoalIndex from "./raw/notes-v2-goal-index.js";
import notesV2Index from "./raw/notes-v2-index.js";
import pron from "./raw/pron.js";
import ttt from "./raw/ttt.js";
import upper from "./raw/upper.js";
import w1 from "./raw/w1.js";
import w2 from "./raw/w2.js";
import w3 from "./raw/w3.js";
import w4 from "./raw/w4.js";
import w5 from "./raw/w5.js";
import w6 from "./raw/w6.js";
import w7 from "./raw/w7.js";
import w8 from "./raw/w8.js";
import w9 from "./raw/w9.js";
import w10 from "./raw/w10.js";
import w11 from "./raw/w11.js";
import w12 from "./raw/w12.js";
import x1 from "./raw/x1.js";
import x2 from "./raw/x2.js";
import x3 from "./raw/x3.js";
import x4 from "./raw/x4.js";
import x5 from "./raw/x5.js";
import x6 from "./raw/x6.js";
import x7 from "./raw/x7.js";
import { SCENARIO_ROLEPLAY } from "./roleplay";

// Semua paket data dijalankan berurutan ke satu objek bersama, meniru urutan <script> pada versi HTML.
const W: Record<string, any> = {};
let exIdBase: Record<string, string> = {};
[
  w1,
  w2,
  w3,
  w4,
  w5,
  w6,
  w7,
  w8,
  w9,
  w10,
  w11,
  w12,
  x1,
  x2,
  x3,
  x4,
  x5,
  x6,
  x7,
  beginner,
  inter,
  upper,
  extras,
  forms,
  pron,
  ask,
  askgen,
  idmap,
  notes,
  notesV2Index,
  notesV2GoalIndex,
  extras2,
  ttt,
  // ex-id.js loads later (loadExId); remember VOCAB_ID as it is at its place.
  (w: any) => {
    exIdBase = { ...w.VOCAB_ID?.map };
  },
  // Last: appends to VOCAB_L / VOCAB_X / VERB_FORMS / VOCAB_ID set up above.
  extras3,
  extras4,
].forEach((f) => f(W));

// Meanings shared by several English words get their context (see
// meaning-context.ts), so an Indonesian prompt points to one word.
const withContext = (x: any): void => {
  if (!Array.isArray(x)) {
    if (x && typeof x === "object") Object.values(x).forEach(withContext);
    return;
  }
  if (typeof x[1] === "string" && typeof x[3] === "string") {
    x[3] = MEANING_CONTEXT[`${x[1]}|${x[3]}`] ?? x[3];
    return;
  }
  x.forEach(withContext);
};
[W.VOCAB, W.VOCAB_X, W.VOCAB_L].forEach(withContext);

export const VOCAB: Record<string, any> = W.VOCAB || {};
export const VOCAB_X: Record<string, any[]> = W.VOCAB_X || {};
export const VOCAB_L: Record<string, any> = W.VOCAB_L || {};
// Word packs per learning goal: level → tujuan → week → items. Empty until
// loadGoalPacks(tujuan) has fetched that goal's files (raw/goal/).
export const VOCAB_GOAL: Record<
  string,
  Record<string, Record<string, any[]>>
> = (W.VOCAB_GOAL = {});
// Each scenario also gets its static "Main peran" data (lib/content/roleplay).
export const VOCAB_SCEN: any[] = (W.VOCAB_SCEN || []).map((s: any) => ({
  ...s,
  roleplay: SCENARIO_ROLEPLAY[s.id],
}));
export const VOCAB_ERRORS: any[] = W.VOCAB_ERRORS || [];
export const VERB_FORMS: {
  IRREG: Record<string, string[]>;
  SPELL: Record<string, string[]>;
} = W.VERB_FORMS || { IRREG: {}, SPELL: {} };
// Sounds whose own pairs are only mispronunciations also get real-word
// pairs (lib/content/pron-extra) as `wordPairs`.
export const VOCAB_PRON: any = W.VOCAB_PRON
  ? {
      ...W.VOCAB_PRON,
      sounds: (W.VOCAB_PRON.sounds || []).map((s: any) =>
        PRON_WORD_PAIRS[s.name]
          ? { ...s, wordPairs: PRON_WORD_PAIRS[s.name] }
          : s,
      ),
    }
  : null;
export const VOCAB_ASK: any = W.VOCAB_ASK || null;
export const ASK_GEN: {
  make: (
    rule: string,
    n: number,
    seed: number,
    done: Record<string, 1>,
  ) => any[];
  norm: (s: string) => string;
  explain: (q: any, opt: string) => string;
} | null = W.ASK_GEN || null;

// Bentuk V2 / V3 per kartu kata kerja: kunci "type|en|arti" → [V2, V3, 1 = tak beraturan].
import verbCards from "./verb-forms.json";

export const VERB_CARDS: Record<string, [string, string, number]> = {
  ...(verbCards as unknown as Record<string, [string, string, number]>),
};
// The json is keyed by the meaning as written in raw/*.js; a card whose
// meaning got its context (withContext above) is looked up by the new one.
for (const [k, shown] of Object.entries(MEANING_CONTEXT)) {
  const en = k.slice(0, k.indexOf("|"));
  for (const t of ["w", "pv", "col", "st", "ex", "cj"]) {
    const forms = VERB_CARDS[`${t}|${k}`];
    if (forms) VERB_CARDS[`${t}|${en}|${shown}`] ??= forms;
  }
}

export const VOCAB_ID: { get: (en: string) => string } = W.VOCAB_ID || {
  get: () => "",
};
export const idOf = (en?: string): string => (en ? VOCAB_ID.get(en) : "");

// Penjelasan detail per kata: mekanisme di notes.js, indeks kata di notes-v2-index.js (langsung),
// isi penjelasan di notes-v2-<level>.js (±2,6 MB) yang dimuat belakangan lewat loadNotes() supaya bundle awal tetap ringan.
export interface WordNote {
  core: string;
  forms?: [string, string][];
  use?: [string, string][];
  traps?: [string, string, string?][];
  see?: string[];
}
export const VOCAB_NOTES: {
  has: (en: string) => boolean;
  get: (en: string) => WordNote | null;
  count: number;
} = W.VOCAB_NOTES || { has: () => false, get: () => null, count: 0 };
/** Ada penjelasan untuk kata ini? Langsung tersedia, tanpa menunggu loadNotes(). */
export const hasNote = (en?: string): boolean =>
  en ? VOCAB_NOTES.has(en) : false;
/** Isi penjelasan; null sampai loadNotes() selesai. */
export const noteOf = (en?: string): WordNote | null =>
  en ? VOCAB_NOTES.get(en) : null;

let notesReady = false;
let notesLoading: Promise<void> | null = null;
const notesListeners = new Set<() => void>();
export const notesLoaded = (): boolean => notesReady;
export const onNotesLoaded = (fn: () => void): (() => void) => {
  notesListeners.add(fn);
  return () => notesListeners.delete(fn);
};
/** Muat isi penjelasan semua level (sekali saja; kalau gagal, misalnya offline, boleh dicoba lagi). */
export const loadNotes = (): Promise<void> => {
  if (notesReady) return Promise.resolve();
  notesLoading ||= Promise.all([
    import("./raw/notes-v2-beginner.js"),
    import("./raw/notes-v2-pre.js"),
    import("./raw/notes-v2-inter.js"),
    import("./raw/notes-v2-upper.js"),
    import("./raw/notes-v2-extra.js"),
    import("./raw/notes-v2-goal.js"),
  ])
    .then((mods) => {
      mods.forEach((m) => m.default(W));
      notesReady = true;
      notesListeners.forEach((fn) => fn());
    })
    .catch((e) => {
      notesLoading = null;
      throw e;
    });
  return notesLoading;
};

// Example translations (raw/ex-id.js, ±180 KB gzip) are their own chunk,
// fetched right after the app starts (AppShell). Packs fill VOCAB_ID only
// where a key is still empty, so the first one wins: ex-id runs on a copy of
// VOCAB_ID as it was at its old place in the order above, and what it added
// or fixed there is copied over, so idOf() answers exactly as before.
let exIdReady = false;
let exIdLoading: Promise<void> | null = null;
const exIdListeners = new Set<() => void>();
export const exIdLoaded = (): boolean => exIdReady;
export const onExIdLoaded = (fn: () => void): (() => void) => {
  exIdListeners.add(fn);
  return () => exIdListeners.delete(fn);
};
/** Fetch the example translations (once; after a failure it may retry). */
export const loadExId = (): Promise<void> => {
  if (exIdReady) return Promise.resolve();
  exIdLoading ||= import("./raw/ex-id.js")
    .then((m) => {
      const map: Record<string, string> = { ...exIdBase };
      m.default({ VOCAB_ID: { map } });
      const real: Record<string, string> | undefined = W.VOCAB_ID?.map;
      if (real)
        for (const k in map) if (map[k] !== exIdBase[k]) real[k] = map[k];
      exIdBase = {};
      exIdReady = true;
      exIdListeners.forEach((fn) => fn());
    })
    .catch((e) => {
      exIdLoading = null;
      throw e;
    });
  return exIdLoading;
};

// One file per level × goal, fetched on demand: a learner downloads only
// their own goal's packs (all levels: the level picker and search read them).
const GOAL_PACKS: Record<
  string,
  (() => Promise<{ default: (w: any) => void }>)[]
> = {
  harian: [
    () => import("./raw/goal/beginner-harian.js"),
    () => import("./raw/goal/pre-harian.js"),
    () => import("./raw/goal/inter-harian.js"),
    () => import("./raw/goal/upper-harian.js"),
  ],
  kerja: [
    () => import("./raw/goal/beginner-kerja.js"),
    () => import("./raw/goal/pre-kerja.js"),
    () => import("./raw/goal/inter-kerja.js"),
    () => import("./raw/goal/upper-kerja.js"),
  ],
  "luar-negeri": [
    () => import("./raw/goal/beginner-luar-negeri.js"),
    () => import("./raw/goal/pre-luar-negeri.js"),
    () => import("./raw/goal/inter-luar-negeri.js"),
    () => import("./raw/goal/upper-luar-negeri.js"),
  ],
};
const goalLoading: Record<string, Promise<void>> = {};
let goalVersion = 0;
const goalListeners = new Set<() => void>();
/** Bumps each time a goal's packs arrive (memo key for level data). */
export const goalPacksVersion = (): number => goalVersion;
export const onGoalPacksLoaded = (fn: () => void): (() => void) => {
  goalListeners.add(fn);
  return () => goalListeners.delete(fn);
};
/** Fetch one goal's packs (once; after a failure, e.g. offline, it may be tried again). */
export const loadGoalPacks = (tujuan: string): Promise<void> => {
  goalLoading[tujuan] ||= Promise.all(
    (GOAL_PACKS[tujuan] ?? []).map((f) => f()),
  )
    .then((mods) => {
      mods.forEach((m) => m.default(W));
      Object.values(VOCAB_GOAL).forEach((lv) => withContext(lv[tujuan]));
      goalVersion++;
      goalListeners.forEach((fn) => fn());
    })
    .catch((e) => {
      delete goalLoading[tujuan];
      throw e;
    });
  return goalLoading[tujuan];
};

export interface ScenKey {
  phrases: [string, string, string][];
  variants: [string, string][];
}
export const VOCAB_SCEN_KEY: Record<string, ScenKey> = W.VOCAB_SCEN_KEY || {};
export const CONJ_JOIN: Record<string, [string, string, string, string]> =
  W.CONJ_JOIN || {};
