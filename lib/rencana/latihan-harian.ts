import {
  PRACTICE,
  type PracticeTopic,
  setsForLevel,
} from "@/const/practice-sets.constant";
import { TOPIK_HALAMAN } from "@/const/rencana.config";
import { VOCAB_ASK } from "@/lib/content";
import type { PracticeStage } from "@/lib/types/ask-practice.types";
import { GRAMMAR_SUBS } from "@/lib/types/grammar.types";

// The day's one grammar practice: one set (or Bertanya rule) × one kind of
// practice, from the active level only. Chosen by date, so every learner of
// a level gets the same one, on any device, without storing anything.

export interface LatihanHarian {
  /** Report topic ("r" = Bertanya), as in jawaban_grammar. */
  topik: string;
  /** Set id ("bedo2") or Bertanya rule id ("r1"). */
  set: string;
  tahap: PracticeStage;
  /** Grammar page (/grammar/<halaman>). */
  halaman: string;
  /** "Susun kata · Kata bantu, Set 2". */
  judul: string;
}

const TAHAP: [PracticeStage, string][] = [
  ["mc", "Pilihan ganda"],
  ["order", "Susun kata"],
  ["type", "Ketik"],
];

const urutanTab = (halaman: string) =>
  GRAMMAR_SUBS.findIndex((s) => s.id === halaman);
const namaTab = (halaman: string) =>
  GRAMMAR_SUBS.find((s) => s.id === halaman)?.label ?? halaman;

/** From this day (days since 1970, as `today()`), 2026-12-28 a Monday,
 * Bertanya's rules (A1–A2 grammar) stay in the daily practice of beginner
 * and pre only. Days before it keep the old rotation, so a week's checkpoint
 * still counts the practice each of its days had. */
export const BERTANYA_TERBATAS_MULAI = Date.UTC(2026, 11, 28) / 86_400_000;
const BERTANYA_LEVEL = ["beginner", "pre"];

/** The level's sets, Bertanya's rules included for A1–A2, taking turns
 * between topics (each topic's first set in the Grammar menu's order, then
 * each one's second, …) so the topic changes from day to day. `T` is the
 * day the rotation is for. */
export const daftarLatihan = (level: string, T = BERTANYA_TERBATAS_MULAI) => {
  const bank = setsForLevel(level).map(([t, set]) => ({
    topik: t as string,
    set,
    no: PRACTICE[t as PracticeTopic].sets.find((s) => s[0] === set)![1],
  }));
  const withAsk = T < BERTANYA_TERBATAS_MULAI || BERTANYA_LEVEL.includes(level);
  const ask = withAsk
    ? ((VOCAB_ASK?.rules ?? []) as { id: string; no: string }[]).map((r) => ({
        topik: "r",
        set: r.id,
        no: r.no,
      }))
    : [];
  const ke: Record<string, number> = {};
  return [...bank, ...ask]
    .map((x) => ({
      ...x,
      halaman: TOPIK_HALAMAN[x.topik],
      ke: (ke[x.topik] = (ke[x.topik] ?? -1) + 1),
    }))
    .sort((a, b) => a.ke - b.ke || urutanTab(a.halaman) - urutanTab(b.halaman));
};

/** Weekdays since the epoch; Saturday and Sunday keep Friday's. */
export const hariKerjaKe = (T: number) => {
  const pos = (((T + 3) % 7) + 7) % 7; // 0 = Monday
  return Math.floor((T + 3) / 7) * 5 + Math.min(pos, 4);
};

export const latihanHarian = (
  level: string,
  T: number,
): LatihanHarian | null => {
  const list = daftarLatihan(level, T);
  if (!list.length) return null;
  const d = hariKerjaKe(T);
  const n = list.length;
  const i = d % n;
  const x = list[i];
  // The kind moves on with each set and once more each round, so three
  // rounds give every set every kind.
  const [tahap, nama] = TAHAP[(i + Math.floor(d / n)) % TAHAP.length];
  const no = x.no.charAt(0) + x.no.slice(1).toLowerCase();
  return {
    topik: x.topik,
    set: x.set,
    tahap,
    halaman: x.halaman,
    judul: `${nama} · ${namaTab(x.halaman)}, ${no}`,
  };
};

/** Link that opens the practice on that set and kind. */
export const tautanLatihan = (l: LatihanHarian) =>
  `/grammar/${l.halaman}?latihan=${l.tahap}&set=${l.set}`;
