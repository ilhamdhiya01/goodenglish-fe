import { describe, expect, it } from "vitest";

import { SET_LEVEL } from "@/const/practice-sets.constant";

import {
  BERTANYA_TERBATAS_MULAI,
  daftarLatihan,
  hariKerjaKe,
  latihanHarian,
} from "../latihan-harian";

// 2026-11-16 Monday.
const MON = Date.UTC(2026, 10, 16) / 86_400_000;
const LEVELS = ["beginner", "pre", "inter", "upper", "adv"];
const AFTER = BERTANYA_TERBATAS_MULAI;

describe("latihan grammar harian", () => {
  it("the same all day, another one the next weekday", () => {
    const a = latihanHarian("pre", MON)!;
    expect(latihanHarian("pre", MON)).toEqual(a);
    const b = latihanHarian("pre", MON + 1)!;
    expect([b.set, b.tahap]).not.toEqual([a.set, a.tahap]);
    expect(b.set).not.toBe(a.set);
    expect(b.tahap).not.toBe(a.tahap);
  });

  it("the topic changes from one weekday to the next", () => {
    for (const level of ["beginner", "pre", "inter"])
      for (let t = MON; t < MON + 4; t++)
        expect(latihanHarian(level, t + 1)!.topik, level).not.toBe(
          latihanHarian(level, t)!.topik,
        );
  });

  it("weekdays count on; the weekend keeps Friday's", () => {
    expect(hariKerjaKe(MON + 1) - hariKerjaKe(MON)).toBe(1);
    expect(hariKerjaKe(MON + 5)).toBe(hariKerjaKe(MON + 4));
    expect(hariKerjaKe(MON + 6)).toBe(hariKerjaKe(MON + 4));
    expect(hariKerjaKe(MON + 7) - hariKerjaKe(MON + 4)).toBe(1);
  });

  it("only the level's sets, plus Bertanya's rules for A1 and A2", () => {
    for (const level of LEVELS)
      for (const x of daftarLatihan(level, AFTER))
        expect(
          x.topik === "r"
            ? ["beginner", "pre"].includes(level)
            : SET_LEVEL[x.set] === level,
          `${level} ${x.set}`,
        ).toBe(true);
    expect(daftarLatihan("pre", AFTER).some((x) => x.topik === "r")).toBe(true);
  });

  it("days before the change keep the old rotation, Bertanya included", () => {
    for (const level of ["inter", "upper", "adv"]) {
      expect(
        daftarLatihan(level, AFTER - 1).filter((x) => x.topik === "r"),
        level,
      ).toHaveLength(4);
      // The checkpoint re-reads past days: they must stay what they were.
      const old = latihanHarian(level, AFTER - 3);
      expect(latihanHarian(level, AFTER - 3), level).toEqual(old);
      expect(old!.set, level).toBe(
        daftarLatihan(level, AFTER - 3)[
          hariKerjaKe(AFTER - 3) % daftarLatihan(level, AFTER - 3).length
        ].set,
      );
    }
  });

  it("A1 and A2 keep the same practice across the change", () => {
    for (const level of ["beginner", "pre"])
      for (const t of [AFTER - 2, AFTER, AFTER + 9])
        expect(daftarLatihan(level, t)).toEqual(
          daftarLatihan(level, AFTER - 1),
        );
  });

  it("three rounds give every set every kind", () => {
    for (const level of LEVELS) {
      const n = daftarLatihan(level).length;
      const seen = new Set<string>();
      // Weekdays only: 7 calendar days hold 5 of them.
      for (let t = MON; seen.size < n * 3 && t < MON + 7 * n; t++) {
        const x = latihanHarian(level, t)!;
        seen.add(`${x.set}:${x.tahap}`);
      }
      expect(seen.size, level).toBe(n * 3);
    }
  });

  it("names the kind, the tab and the set", () => {
    const x = latihanHarian("pre", MON)!;
    expect(x.judul).toMatch(
      /^(Pilihan ganda|Susun kata|Ketik) · .+, (Set|Rumus) \d$/,
    );
  });
});
