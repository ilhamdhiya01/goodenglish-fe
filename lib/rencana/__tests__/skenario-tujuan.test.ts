import { describe, expect, it } from "vitest";

import { skenarioUntuk } from "@/lib/helpers/scenario.helper";
import { skenarioBergilir, skenarioMinggu } from "@/lib/rencana/useRencana";
import type { Scenario } from "@/lib/types/scenario.types";

const sc = (id: string, level: string, tujuan?: Scenario["tujuan"]) =>
  ({ id, level, tujuan, title: id, where: "", lines: [] }) as Scenario;

describe("scenarios by goal", () => {
  it("keeps the level's scenarios for the goal, or all of them when none fit", () => {
    const list = [
      sc("a", "pre", ["kerja"]),
      sc("b", "pre", ["harian"]),
      sc("c", "pre"),
      sc("d", "inter", ["kerja"]),
    ];
    expect(skenarioUntuk(list, "pre", "kerja").map((s) => s.id)).toEqual([
      "a",
      "c",
    ]);
    expect(skenarioUntuk(list, "inter", "harian").map((s) => s.id)).toEqual([
      "d",
    ]);
  });

  // Real content: pre = standup (kerja), smalltalk (kerja, luar negeri),
  // hotel (harian, luar negeri).
  it("rotates only through the goal's scenarios of the level", () => {
    expect([1, 2, 3].map((w) => skenarioBergilir("pre", w, "kerja"))).toEqual([
      "standup",
      "smalltalk",
      "standup",
    ]);
    expect(skenarioBergilir("pre", 2, "harian")).toBe("hotel");
  });

  it("the admin's pick wins only if it fits the goal", () => {
    expect(skenarioMinggu("standup", "pre", 1, "kerja")).toBe("standup");
    expect(skenarioMinggu("standup", "pre", 1, "harian")).toBe("hotel");
    expect(skenarioMinggu(null, "pre", 2, "kerja")).toBe("smalltalk");
  });
});
