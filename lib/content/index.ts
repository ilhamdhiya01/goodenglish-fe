/* eslint-disable @typescript-eslint/no-explicit-any -- the content packs are untyped JS data (see raw/*.js); typing them is phase-2 work when content moves to the database. */
import type { Item } from "@/lib/types/vocab.types";

import { MEANING_CONTEXT } from "./meaning-context";
import { PRON_WORD_PAIRS } from "./pron-extra";
import adv from "./raw/adv.js";
import ask from "./raw/ask.js";
import askgen from "./raw/askgen.js";
import beginner from "./raw/beginner.js";
import extras from "./raw/extras.js";
import extras2 from "./raw/extras2.js";
import extras3 from "./raw/extras3.js";
import extras4 from "./raw/extras4.js";
import extras5 from "./raw/extras5.js";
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
  adv,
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
  extras5,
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
export const idOf = (en?: string): string =>
  en ? VOCAB_ID.get(en) || PERSONAL_ID.get(exKey(en)) || "" : "";

// Penjelasan detail per kata: mekanisme di notes.js, indeks kata di notes-v2-index.js (langsung),
// isi penjelasan di notes-v2-<file>.js (±3,7 MB semuanya) yang dimuat belakangan: level aktif di
// latar (loadLevelNotes), sisanya baru saat ada penjelasan yang diminta (loadNotes).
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
  refresh: () => void;
} = W.VOCAB_NOTES || {
  has: () => false,
  get: () => null,
  count: 0,
  refresh: () => {},
};
// Kartu pribadi dari Bacaan membawa V2/V3 dan penjelasannya sendiri (dari
// AI). Didaftarkan di sini oleh useProgressStore, supaya formsOf, hasNote,
// noteOf dan idOf memakainya di Kosakata, Ulang, Bacaan dan Tanya AI.
const PERSONAL_FORMS = new Map<string, [string, string]>();
const PERSONAL_NOTES = new Map<string, WordNote>();
const PERSONAL_ID = new Map<string, string>();
const exKey = (s: string) =>
  s
    .replace(/\s*\(.*$/, "")
    .replace(/\s+/g, " ")
    .trim();

export const setPersonalCards = (
  cards: {
    key: string;
    en: string;
    v2?: string;
    v3?: string;
    note?: WordNote;
  }[],
) => {
  PERSONAL_FORMS.clear();
  PERSONAL_NOTES.clear();
  PERSONAL_ID.clear();
  for (const c of cards) {
    if (c.v2 && c.v3) PERSONAL_FORMS.set(c.key, [c.v2, c.v3]);
    if (!c.note?.core) continue;
    PERSONAL_NOTES.set(c.en.toLowerCase(), c.note);
    for (const [en, id] of c.note.use ?? [])
      if (id) PERSONAL_ID.set(exKey(en), id);
  }
  notesVersion++;
  notesListeners.forEach((fn) => fn());
};
// Kata bersama dari admin ("Dari bacaan"): disimpan per level di luar
// LevelData, jadi tidak masuk total, ujian, atau latihan. Ulang menemukannya
// lewat sharedItem (minggu 0); bentuk kata lewat VERB_CARDS seperti kartu
// bawaan, penjelasan lewat noteOf.
const SHARED_ITEMS = new Map<string, Item[]>();
const SHARED_NOTES = new Map<string, Map<string, WordNote>>();
const SHARED_VERBS = new Map<string, string[]>();

export const setSharedWords = (
  level: string,
  words: {
    type: string;
    en: string;
    pron: string;
    meaningId: string;
    example: string;
    v2: string;
    v3: string;
    note: WordNote | null;
  }[],
) => {
  for (const k of SHARED_VERBS.get(level) ?? []) delete VERB_CARDS[k];
  const verbs: string[] = [];
  const notes = new Map<string, WordNote>();
  SHARED_ITEMS.set(
    level,
    words.map((w) => {
      if (w.v2 && w.v3) {
        const k = `${w.type}|${w.en}|${w.meaningId}`;
        if (!VERB_CARDS[k]) {
          VERB_CARDS[k] = [w.v2, w.v3, 0];
          verbs.push(k);
        }
      }
      if (w.note?.core) {
        notes.set(w.en.toLowerCase(), w.note);
        for (const [en, id] of w.note.use ?? [])
          if (id) PERSONAL_ID.set(exKey(en), id);
      }
      return [w.type, w.en, w.pron, w.meaningId, w.example, ""] as Item;
    }),
  );
  SHARED_VERBS.set(level, verbs);
  SHARED_NOTES.set(level, notes);
  notesVersion++;
  notesListeners.forEach((fn) => fn());
};
/** Kata bersama satu level, urut ditambahkan. */
export const sharedItemsOf = (level: string): Item[] =>
  SHARED_ITEMS.get(level) ?? [];
/** Satu kata bersama (untuk kunci minggu 0 di Ulang). */
export const sharedItem = (
  level: string,
  type: string | undefined,
  en: string,
): Item | null =>
  sharedItemsOf(level).find((i) => i[1] === en && (!type || i[0] === type)) ??
  null;
const sharedNote = (en: string): WordNote | null => {
  const k = en.toLowerCase();
  for (const m of SHARED_NOTES.values()) {
    const n = m.get(k);
    if (n) return n;
  }
  return null;
};

/** V2/V3 kartu pribadi (kunci kartunya), atau null. */
export const personalFormsOf = (key: string): [string, string] | null =>
  PERSONAL_FORMS.get(key) ?? null;

/** Ada penjelasan untuk kata ini? Langsung tersedia, tanpa menunggu file penjelasannya. */
export const hasNote = (en?: string): boolean =>
  en
    ? VOCAB_NOTES.has(en) ||
      !!sharedNote(en) ||
      PERSONAL_NOTES.has(en.toLowerCase())
    : false;
/** Isi penjelasan; null sampai file yang memuatnya selesai dimuat. Penjelasan
 * bawaan menang atas penjelasan kartu pribadi. */
export const noteOf = (en?: string): WordNote | null =>
  en
    ? (VOCAB_NOTES.get(en) ??
      sharedNote(en) ??
      PERSONAL_NOTES.get(en.toLowerCase()) ??
      null)
    : null;

// One file per level, the cross-level extras and the goal packs. Each note
// lives in exactly one file; the key order is the order they used to load in.
const NOTE_FILES = {
  beginner: () => import("./raw/notes-v2-beginner.js"),
  pre: () => import("./raw/notes-v2-pre.js"),
  inter: () => import("./raw/notes-v2-inter.js"),
  upper: () => import("./raw/notes-v2-upper.js"),
  adv: () => import("./raw/notes-v2-adv.js"),
  extra: () => import("./raw/notes-v2-extra.js"),
  goal: () => import("./raw/notes-v2-goal.js"),
};
type NoteFile = keyof typeof NOTE_FILES;
const NOTE_ORDER = Object.keys(NOTE_FILES) as NoteFile[];
const isNoteFile = (f: string): f is NoteFile => f in NOTE_FILES;

const notesIn = new Set<NoteFile>();
const notesLoading = new Map<NoteFile, Promise<void>>();
const notesListeners = new Set<() => void>();
// Grows with each file that arrives, so a component can re-read noteOf().
let notesVersion = 0;
export const notesVersionNow = (): number => notesVersion;
export const allNotesLoaded = (): boolean => notesIn.size === NOTE_ORDER.length;
export const onNotesLoaded = (fn: () => void): (() => void) => {
  notesListeners.add(fn);
  return () => notesListeners.delete(fn);
};

// Notes files also fill example translations, only where VOCAB_ID has none.
// For a few sentences two files word it differently; when all files loaded
// at once the earlier file won, so it still does, whatever arrives first.
const filledBy = new Map<string, { rank: number; value: string }>();
const applyNotes = (file: NoteFile, load: (w: any) => void) => {
  const rank = NOTE_ORDER.indexOf(file);
  const map: Record<string, string> = {};
  load({ VOCAB_NOTES_RAW: W.VOCAB_NOTES_RAW, VOCAB_ID: { map } });
  const real: Record<string, string> | undefined = W.VOCAB_ID?.map;
  if (!real) return;
  for (const [k, value] of Object.entries(map)) {
    const prev = filledBy.get(k);
    // A later file's wording, not changed since (ex-id.js may override it).
    const later = prev && prev.rank > rank && real[k] === prev.value;
    if (real[k] && !later) continue;
    real[k] = value;
    filledBy.set(k, { rank, value });
  }
};

/** Fetch one notes file (once; after a failure, e.g. offline, it may retry). */
const loadNoteFile = (file: NoteFile): Promise<void> => {
  if (notesIn.has(file)) return Promise.resolve();
  let p = notesLoading.get(file);
  if (!p) {
    p = NOTE_FILES[file]()
      .then((m) => {
        applyNotes(file, m.default);
        VOCAB_NOTES.refresh();
        notesIn.add(file);
        notesVersion++;
        notesListeners.forEach((fn) => fn());
      })
      .finally(() => notesLoading.delete(file));
    notesLoading.set(file, p);
  }
  return p;
};

/** Notes of one level and the cross-level extras: fetched in the background. */
export const loadLevelNotes = (level: string): Promise<void> =>
  Promise.all([level, "extra"].filter(isNoteFile).map(loadNoteFile)).then(
    () => {},
  );

/** Every notes file not fetched yet (a note was asked for that isn't in). */
export const loadNotes = (): Promise<void> =>
  Promise.all(NOTE_ORDER.map(loadNoteFile)).then(() => {});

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
