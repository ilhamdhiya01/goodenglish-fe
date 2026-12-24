import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import {
  getProgressSnapshot,
  setProgressSnapshot,
} from "@/lib/helpers/storage.helper";
import type { HasilSimulasi } from "@/lib/simulasi/data";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));

import { queueProgress } from "@/lib/helpers/progress-sync.helper";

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
const reload = (kunci?: string) => {
  useHasilSimulasiStore.setState({ kunci: "", hasil: [], tujuan: {} });
  S().hydrate(kunci);
};

beforeEach(() => {
  localStorage.clear();
  setProgressSnapshot({});
  vi.mocked(queueProgress).mockClear();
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

it("keeps the TOEIC goal and result beside the old TOEFL ITP ones", () => {
  // Dokumen dari versi yang hanya mengenal ITP.
  const lama = {
    hasil: [h("x")],
    tujuan: { itp: { id: "kampus", isi: 475, diubah: 5 } },
  };
  setProgressSnapshot({ simulasi: lama });
  reload();
  const toeic: HasilSimulasi = {
    ...h("y"),
    tes: "toeic",
    mode: "reading",
    jawaban: { reading: { 101: 0 } },
    benar: { reading: 1 },
  };
  S().catat(toeic);
  S().pilihTujuan("toeic", "bumn", 500);
  reload();
  expect(S().hasil).toEqual([h("x"), toeic]);
  expect(S().tujuan).toMatchObject({
    itp: lama.tujuan.itp,
    toeic: { id: "bumn", isi: 500 },
  });
});

it("goes to the server progress; the sample sets stay on this device", () => {
  S().catat(h("x"));
  expect(queueProgress).toHaveBeenCalledWith("simulasi", {
    hasil: [h("x")],
    tujuan: {},
  });
  reload(STORAGE_KEYS.simulasiContoh);
  expect(S().hasil).toEqual([]);
  S().catat(h("contoh"));
  expect(queueProgress).toHaveBeenCalledTimes(1);
  expect(localStorage.getItem(STORAGE_KEYS.simulasiContoh)).toContain("contoh");
});

it("saves back what a newer version wrote", () => {
  const baru = { id: "z", tes: "ielts", band: 7 };
  setProgressSnapshot({
    simulasi: { v: 2, hasil: [baru], tujuan: { ielts: { target: 7 } } },
  });
  reload();
  expect(S().hasil).toEqual([]);
  S().catat(h("x"));
  S().pilihTujuan("itp", "bumn", null);
  expect(getProgressSnapshot().simulasi).toMatchObject({
    v: 2,
    hasil: [baru, h("x")],
    tujuan: { ielts: { target: 7 }, itp: { id: "bumn" } },
  });
});

it("adds an export file without removing anything", () => {
  S().catat(h("x"));
  S().gabung({ hasil: [h("x"), h("y")], tujuan: {} });
  expect(S().hasil.map((r) => r.id)).toEqual(["x", "y"]);
});
