import { LEVELS } from "@/const/levels.constant";
import type { Tujuan } from "@/const/tujuan.constant";
import { sharedItem } from "@/lib/content";
import { RENAMED_KEYS } from "@/lib/content/renamed-keys";
import type { LevelData } from "@/lib/helpers/level-data.helper";
import { levelData } from "@/lib/helpers/level-data.helper";
import { itemKey, today } from "@/lib/helpers/storage.helper";
import type { SrsEntry } from "@/lib/types/progress.types";
import type { CustomWord, Item } from "@/lib/types/vocab.types";

// Perhitungan turunan dari state — pure function, dipanggil lewat useMemo di komponen.

export const allLevelData = (
  custom: CustomWord[],
  tujuan?: Tujuan,
): Record<string, LevelData> => {
  const o: Record<string, LevelData> = {};
  LEVELS.forEach(([id]) => {
    o[id] = levelData(id, custom, tujuan);
  });
  return o;
};

const baruLupa = (e: SrsEntry) => e.st === 0 && !!e.lapses;

/** Kunci-kata yang jatuh tempo hari ini (hanya yang ditandai hafal). Dengan
 * `allLevels`, kunci yang katanya sudah tidak ada (kata bersama dihapus admin,
 * Kataku dihapus) tidak dihitung: Ulang melewatinya, jadi hitungan jatuh
 * tempo, badge, dan blok Ulang tidak boleh menunggu kartu itu. Ulang dibatasi
 * per hari (`leftToday`), jadi urutannya penting: kata yang terakhir dijawab
 * lupa duluan, lalu yang paling lama terlambat. */
export const dueKeysOf = (
  srs: Record<string, SrsEntry>,
  known: Record<string, 1>,
  allLevels?: Record<string, LevelData>,
  T: number = today(),
): string[] =>
  Object.keys(srs)
    .filter(
      (k) =>
        srs[k].due <= T &&
        known[k] &&
        (!allLevels || !!resolveItemKey(allLevels, k)),
    )
    .sort(
      (a, b) =>
        Number(baruLupa(srs[b])) - Number(baruLupa(srs[a])) ||
        srs[a].due - srs[b].due,
    );

/** Kunci → item kata. Format: "[level|]minggu:tipe:kataInggris" (level 'pre' tanpa prefix).
 * Kunci lama tanpa segmen tipe masih dikenali dan diarahkan ke item pertama yang cocok. */
export const resolveItemKey = (
  allLevels: Record<string, LevelData>,
  k: string,
): { lid: string; w: string; it: Item } | null => {
  const m = k.match(/^(?:([a-z]+)\|)?(\d+):(?:(w|pv|col|st|ex|cj):)?(.*)$/);
  if (!m) return null;
  const lid = m[1] || "pre";
  const w = m[2];
  const type = m[3];
  const en = m[4];
  const d = allLevels[lid];
  // Week 0: a shared word an admin added from Bacaan (outside the level's
  // cards).
  const it =
    w === "0"
      ? sharedItem(lid, type, en)
      : d &&
        d.V[w] &&
        d.V[w].items.find((i) => i[1] === en && (!type || i[0] === type));
  return it ? { lid, w, it } : null;
};

/** Tulis ulang peta progres ke format kunci bertipe. Kunci lama tanpa tipe
 * diarahkan ke item pertama yang cocok; kunci yang tidak resolve dibiarkan apa adanya. */
export const migrateProgress = <T>(
  m: Record<string, T>,
  allLevels: Record<string, LevelData>,
): Record<string, T> => {
  const out: Record<string, T> = {};
  Object.entries(m).forEach(([old, v]) => {
    // A renamed card: its old progress moves, unless the new card has its own.
    const to = RENAMED_KEYS[old];
    const k = to && !(to in m) ? to : old;
    const r = resolveItemKey(allLevels, k);
    out[r ? itemKey(r.lid, r.w, r.it[0], r.it[1]) : k] = v;
  });
  return out;
};
