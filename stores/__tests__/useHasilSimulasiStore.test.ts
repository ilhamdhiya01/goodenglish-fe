import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import type { HasilSimulasi } from "@/lib/simulasi/hasil";

import { useHasilSimulasiStore } from "../useHasilSimulasiStore";

const S = () => useHasilSimulasiStore.getState();
const h = (id: string): HasilSimulasi => ({
  id,
  tes: "itp",
  set: "a",
  mode: "structure",
  mulai: 1,
  selesai: 2,
  jawaban: { structure: { 1: 0 } },
  benar: { structure: 1 },
});
const reload = (owner = "ani") => {
  useHasilSimulasiStore.setState({ owner: "", hasil: [], tujuan: {} });
  S().hydrate(owner);
};

beforeEach(() => {
  localStorage.clear();
  reload();
});
afterEach(() => vi.useRealTimers());

it("records one exam once, also after a reload", () => {
  S().catat(h("x"));
  S().catat({ ...h("x"), benar: { structure: 9 } });
  reload();
  S().catat(h("x"));
  expect(S().hasil).toEqual([h("x")]);
});

it("keeps what another tab saved", () => {
  S().catat(h("x"));
  useHasilSimulasiStore.setState({ hasil: [] });
  S().catat(h("y"));
  expect(S().hasil.map((x) => x.id)).toEqual(["x", "y"]);
});

it("keeps the goal with the time it changed, without touching results", () => {
  vi.useFakeTimers();
  vi.setSystemTime(500);
  S().catat(h("x"));
  S().pilihTujuan("itp", "kampus", 475);
  reload();
  expect(S().tujuan).toEqual({ itp: { id: "kampus", isi: 475, diubah: 500 } });
  expect(S().hasil).toHaveLength(1);
});

it("is separate per token, on this device only", () => {
  S().catat(h("x"));
  reload("budi");
  expect(S().hasil).toEqual([]);
  expect(localStorage.getItem(STORAGE_KEYS.simulasiHasil("ani"))).toContain(
    '"x"',
  );
});
