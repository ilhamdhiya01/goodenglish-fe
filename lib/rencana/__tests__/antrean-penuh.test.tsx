import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { allLevelData } from "@/lib/helpers/derived.helper";
import { itemKey } from "@/lib/helpers/storage.helper";
import { useAccessStore } from "@/stores/useAccessStore";
import { useLaporanStore } from "@/stores/useLaporanStore";
import { useProgressStore } from "@/stores/useProgressStore";

vi.mock("@/services/roleplay.service", () => ({
  getRoleplayUsage: async () => ({ data: { used: 0, limit: 2 } }),
}));
vi.mock("@/services/rencana.service", () => ({
  getPetaMinggu: async () => ({ data: [] }),
}));
// 2026-11-16 is a Monday: the step Kata is the 6-word mission.
const MON = Date.UTC(2026, 10, 16) / 86_400_000;
vi.mock("@/lib/hooks/useToday", () => ({ useToday: () => MON }));

const { useRencana } = await import("../useRencana");

const keys = Object.entries(allLevelData([]).pre.V)
  .flatMap(([w, s]) => s.items.map((it) => itemKey("pre", w, it[0], it[1])))
  .slice(0, 31);

const due = (n: number, done: number) =>
  useProgressStore.setState({
    known: Object.fromEntries(keys.slice(0, n).map((k) => [k, 1 as const])),
    srs: Object.fromEntries(
      keys.slice(0, n).map((k) => [k, { st: 1, due: MON }]),
    ),
    doneToday: done,
    doneDay: MON,
  });

const lewati = (menus: string[]) => {
  useAccessStore.setState({ session: { menus } as never });
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const { result, unmount } = renderHook(() => useRencana(), {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={qc}>{children}</QueryClientProvider>
    ),
  });
  const kata = () => result.current.hari.langkah.find((l) => l.id === "kata");
  return { kata, unmount };
};

describe("useRencana · antrean Ulang penuh", () => {
  beforeEach(() => useLaporanStore.setState({ items: [] }));

  it("offers to skip the words only above 30 cards that day", () => {
    due(30, 0);
    const { kata } = lewati(["plan", "vocab", "review"]);
    expect(kata()?.lewati).toBeUndefined();
    act(() => due(31, 0));
    expect(kata()?.lewati).toContain("Antrean Ulang masih panjang");
    // Answering cards doesn't take the offer away again.
    act(() => due(1, 30));
    expect(kata()?.lewati).toContain("Antrean Ulang masih panjang");
  });

  it("not for a learner without the menu Ulang", () => {
    due(31, 0);
    expect(lewati(["plan", "vocab"]).kata()?.lewati).toBeUndefined();
  });
});
