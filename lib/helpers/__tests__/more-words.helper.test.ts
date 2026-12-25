import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { today } from "@/lib/helpers/storage.helper";
import type { Laporan } from "@/lib/rencana/rencana.contract";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useLevelStore } from "@/stores/useLevelStore";
import { usePlanStore } from "@/stores/usePlanStore";

import { confirmMoreWords, wordsBeforeAsking } from "../more-words.helper";

const MONDAY = "2026-11-16T09:00:00";
const FRIDAY = "2026-11-20T09:00:00";
const SATURDAY = "2026-11-21T09:00:00";

let n = 0;
/** k words marked today, of this week (level pre). */
const mark = (k: number, week: number | null, jenis = "kata_ditandai") =>
  useLaporanStore.getState().gabung(
    Array.from({ length: k }, (_, i) => ({
      id: `r${++n}`,
      jenis,
      menu: "vocab",
      level: "pre",
      week,
      day: today(),
      data: { kunci: `${week}:w:${i}`, sisa: 9 },
    })) as Laporan[],
  );
/** What RencanaWriter stores: is the step Kata done today. */
const mission = (kata: boolean) =>
  usePlanStore.setState({
    plan: { days: { [today()]: { v2: true, s: false, kata } } },
  });

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(MONDAY));
  useLaporanStore.setState({ items: [] });
  useLevelStore.setState({ level: "pre", week: 3 });
  usePlanStore.setState({ plan: {} });
});
afterEach(() => vi.useRealTimers());

describe("more than 6 words a day", () => {
  it("asks from the 7th word, counting every week and Bacaan together", () => {
    mission(true);
    mark(3, 3);
    mark(2, 1);
    expect(wordsBeforeAsking("pre", 3)).toBe(0);
    mark(1, null);
    expect(wordsBeforeAsking("pre", 3)).toBe(6);
    expect(wordsBeforeAsking("inter", 9)).toBe(6);
  });

  it("a word unmarked the same day no longer counts", () => {
    mission(true);
    mark(6, 3);
    mark(1, 3, "kata_batal");
    expect(wordsBeforeAsking("pre", 3)).toBe(0);
  });

  it("yesterday's words don't count", () => {
    mark(6, 3);
    vi.setSystemTime(new Date("2026-11-17T09:00:00"));
    expect(wordsBeforeAsking("pre", 3)).toBe(0);
  });

  it("never for words the mission still needs, but for all others", () => {
    mission(false);
    mark(6, 1);
    expect(wordsBeforeAsking("pre", 3)).toBe(0);
    expect(wordsBeforeAsking("pre", 1)).toBe(6);
    expect(wordsBeforeAsking("inter", 3)).toBe(6);
    // Done, or skipped: nothing is needed any more.
    mission(true);
    expect(wordsBeforeAsking("pre", 3)).toBe(6);
  });

  it("asks at 6 on days without a word mission too", () => {
    vi.setSystemTime(new Date(FRIDAY));
    // Friday's step Kata is the quiz.
    mission(false);
    mark(6, 3);
    expect(wordsBeforeAsking("pre", 3)).toBe(6);

    vi.setSystemTime(new Date(SATURDAY));
    expect(wordsBeforeAsking("pre", 3)).toBe(0);
    mark(6, 3);
    expect(wordsBeforeAsking("pre", 3)).toBe(6);
  });

  it("Lanjut settles it for the day, Cukup dulu doesn't", async () => {
    mark(7, 1);
    const answer = async (ok: boolean) => {
      const asked = confirmMoreWords(7);
      expect(useConfirmStore.getState().request).toMatchObject({
        title: "Sudah 7 kata hari ini. Mau tambah lagi?",
        confirmLabel: "Lanjut",
        cancelLabel: "Cukup dulu",
      });
      useConfirmStore.getState().settle(ok);
      expect(await asked).toBe(ok);
    };
    await answer(false);
    expect(wordsBeforeAsking("pre", 3)).toBe(7);
    await answer(true);
    expect(wordsBeforeAsking("pre", 3)).toBe(0);

    // The next day it asks again.
    vi.setSystemTime(new Date("2026-11-17T09:00:00"));
    mark(6, 1);
    expect(wordsBeforeAsking("pre", 3)).toBe(6);
  });
});
