import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  type TugasDinilai,
  usePenilaian,
} from "@/components/features/simulasi/usePenilaian";
import { ACCESS_ERRORS } from "@/const/access.constant";
import { setProgressSnapshot } from "@/lib/helpers/storage.helper";
import { SET_KECIL_IBT } from "@/lib/simulasi/contoh/set-contoh-ibt";
import { SET_KECIL_IELTS } from "@/lib/simulasi/contoh/set-contoh-ielts";
import type { HasilPenilai, HasilSimulasi, TugasAi } from "@/lib/simulasi/data";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));
const rekaman = vi.hoisted(() => ({
  bacaRekaman: vi.fn(),
  hapusRekaman: vi.fn(),
}));
vi.mock("@/lib/simulasi/rekaman", () => rekaman);

import { useHasilSimulasiStore } from "../useHasilSimulasiStore";
import { usePenilaianStore } from "../usePenilaianStore";

const nilai: HasilPenilai = {
  band: 6,
  kriteria: [{ id: "grammar", band: 6, catatan: "x" }],
  contoh: null,
};
const penilai = {
  writing: vi.fn(),
  speaking: vi.fn(),
  writingIbt: vi.fn(),
  speakingIbt: vi.fn(),
};
const galat = (status: number, message?: string) => ({
  response: { status, data: message ? { errors: [{ message }] } : "" },
});
const h: HasilSimulasi = {
  id: "contoh-ielts:penuh:1",
  tes: "ielts",
  set: SET_KECIL_IELTS.id,
  mode: "penuh",
  versi: "academic",
  mulai: 1,
  selesai: 2,
  jawaban: { writing: { 1: "One." }, speaking: { 1: 9, 2: 5 } },
  benar: {},
};
const S = () => useHasilSimulasiStore.getState();
const tunggu = () => act(() => new Promise((ok) => setTimeout(ok, 0)));
const buka = async (x = h) => {
  const r = renderHook(() => usePenilaian("ani", SET_KECIL_IELTS, x, penilai));
  await tunggu();
  return r.result as { current: TugasDinilai<TugasAi>[] };
};

beforeEach(() => {
  localStorage.clear();
  setProgressSnapshot({});
  S().hydrate();
  S().catat(h);
  usePenilaianStore.setState({ status: {} });
  penilai.writing.mockReset().mockResolvedValue({ data: nilai });
  penilai.speaking.mockReset().mockResolvedValue({ data: nilai });
  rekaman.bacaRekaman.mockReset().mockResolvedValue(
    new Map([
      [1, new Blob(["a"])],
      [2, new Blob(["b"])],
    ]),
  );
  rekaman.hapusRekaman.mockReset();
});
afterEach(cleanup);

it("scores the three tasks by itself, once, and leaves the result alone", async () => {
  const r = await buka();
  expect(r.current.map((t) => [t.tugas, t.nilai?.band, t.status])).toEqual([
    ["writing-1", 6, undefined],
    ["writing-2", 6, undefined],
    ["speaking", 6, undefined],
  ]);
  expect(rekaman.hapusRekaman).toHaveBeenCalledWith("ani", h.id);
  expect(S().hasil).toEqual([h]);
  // Dibuka lagi, juga setelah halaman dimuat ulang.
  cleanup();
  usePenilaianStore.setState({ status: {} });
  S().hydrate();
  const lagi = await buka();
  await act(async () => lagi.current.forEach((t) => t.cobaLagi()));
  expect(penilai.writing).toHaveBeenCalledTimes(2);
  expect(penilai.speaking).toHaveBeenCalledTimes(1);
});

it("never sends a task twice at the same time", async () => {
  let selesai: (x: unknown) => void = () => {};
  penilai.speaking.mockReturnValue(new Promise((ok) => (selesai = ok)));
  const r = await buka({ ...h, mode: "speaking" });
  expect(r.current[0].status).toEqual({ jenis: "jalan" });
  await act(async () => r.current[0].cobaLagi());
  // Pindah halaman dan kembali
  cleanup();
  const lagi = await buka({ ...h, mode: "speaking" });
  selesai({ data: nilai });
  await tunggu();
  expect(penilai.speaking).toHaveBeenCalledTimes(1);
  expect(lagi.current[0].nilai?.band).toBe(6);
});

it("retries one failed task, without the others", async () => {
  penilai.writing.mockImplementation(async ({ tugas }) => {
    if (tugas === "task2") throw galat(429, "ai_quota_exceeded");
    return { data: nilai };
  });
  const r = await buka();
  expect(r.current[0].nilai).toBeTruthy();
  expect(r.current[1].status).toEqual({
    jenis: "gagal",
    kode: "ai_quota_exceeded",
  });
  penilai.writing.mockResolvedValue({ data: nilai });
  await act(async () => r.current[1].cobaLagi());
  await tunggu();
  expect(r.current[1]).toMatchObject({ nilai: { band: 6 }, status: undefined });
  expect(penilai.writing).toHaveBeenCalledTimes(3);
  expect(penilai.speaking).toHaveBeenCalledTimes(1);
});

it.each([
  [galat(413), "simulasi_audio_too_large"],
  [galat(422, "simulasi_bad_audio"), "simulasi_bad_audio"],
  [galat(401), "session_invalid"],
])("keeps the recordings when Speaking fails: %j", async (e, kode) => {
  penilai.speaking.mockRejectedValue(e);
  const r = await buka({ ...h, mode: "speaking" });
  expect(r.current[0].status).toEqual({ jenis: "gagal", kode });
  expect(ACCESS_ERRORS[kode]).toBeTruthy();
  expect(rekaman.hapusRekaman).not.toHaveBeenCalled();
});

it("fails on an answer it can't show", async () => {
  penilai.speaking.mockResolvedValue({ data: { band: 6 } });
  const r = await buka({ ...h, mode: "speaking" });
  expect(r.current[0].status).toEqual({ jenis: "gagal", kode: "ai_failed" });
  expect(S().nilaiAi[h.id]).toBeUndefined();
});

it("doesn't spend quota on a Speaking test without answers or recordings", async () => {
  const kosong = await buka({ ...h, mode: "speaking", jawaban: {} });
  expect(kosong.current[0].status).toEqual({ jenis: "kosong" });
  usePenilaianStore.setState({ status: {} });
  rekaman.bacaRekaman.mockResolvedValue(new Map());
  const lain = await buka({ ...h, mode: "speaking" });
  expect(lain.current[0].status).toEqual({ jenis: "tanpa-rekaman" });
  expect(penilai.speaking).not.toHaveBeenCalled();
});

it("scores what is left, and says which recordings were lost", async () => {
  rekaman.bacaRekaman.mockResolvedValue(new Map([[1, new Blob(["a"])]]));
  const r = await buka({ ...h, mode: "speaking" });
  expect(r.current[0].nilai?.hilang).toEqual([2]);
});

it("never replaces a score that came from another device", () => {
  const n = { ...nilai, dinilai: 1 };
  S().catatNilai(h.id, "speaking", n);
  S().catatNilai(h.id, "speaking", { ...n, band: 9 });
  expect(S().nilaiAi[h.id]!.speaking!.band).toBe(6);
  expect(S().hasil).toEqual([h]);
});

describe("TOEFL iBT", () => {
  const isi = {
    kriteria: [{ id: "isi", catatan: "x" }],
    contoh: null,
  };
  const ibt: HasilSimulasi = {
    id: "contoh-ibt:penuh:1",
    tes: "ibt",
    set: SET_KECIL_IBT.id,
    mode: "penuh",
    jalur: { reading: "mudah", listening: "mudah" },
    mulai: 1,
    selesai: 2,
    jawaban: {
      reading: {},
      listening: {},
      writing: { 11: "Dear" },
      speaking: { 1: 6, 8: 20 },
    },
    benar: {},
  };
  const bukaIbt = async (x = ibt) => {
    const r = renderHook(() => usePenilaian("ani", SET_KECIL_IBT, x, penilai));
    await tunggu();
    return r.result;
  };
  beforeEach(() => {
    S().catat(ibt);
    penilai.writingIbt
      .mockReset()
      .mockResolvedValue({ data: { ...isi, nilai: 4, jumlahKata: 1 } });
    penilai.speakingIbt
      .mockReset()
      .mockResolvedValue({ data: { ...isi, soal: [{ nomor: 1, nilai: 4 }] } });
  });

  it("scores the three tasks once, then deletes the recordings", async () => {
    const r = await bukaIbt();
    expect(r.current.map((t) => [t.tugas, t.status])).toEqual([
      ["email", undefined],
      ["discussion", undefined],
      ["speaking-ibt", undefined],
    ]);
    expect(penilai.writingIbt.mock.calls.map(([x]) => x.jawaban)).toEqual([
      "Dear",
      "",
    ]);
    // Pertanyaan 8 dijawab, tetapi rekamannya tidak ada.
    expect(S().nilaiAi[ibt.id]).toMatchObject({
      email: { nilai: 4 },
      discussion: { nilai: 4 },
      "speaking-ibt": { soal: [{ nomor: 1, nilai: 4 }], hilang: [8] },
    });
    expect(rekaman.hapusRekaman).toHaveBeenCalledWith("ani", ibt.id);
    cleanup();
    usePenilaianStore.setState({ status: {} });
    S().hydrate();
    await bukaIbt();
    expect(penilai.writingIbt).toHaveBeenCalledTimes(2);
    expect(penilai.speakingIbt).toHaveBeenCalledTimes(1);
    expect(penilai.writing).not.toHaveBeenCalled();
    expect(penilai.speaking).not.toHaveBeenCalled();
  });

  it("retries one task, and refuses an answer in the IELTS shape", async () => {
    penilai.speakingIbt.mockResolvedValueOnce({ data: nilai });
    const r = await bukaIbt({ ...ibt, mode: "speaking" });
    expect(r.current[0].status).toEqual({ jenis: "gagal", kode: "ai_failed" });
    expect(rekaman.hapusRekaman).not.toHaveBeenCalled();
    await act(async () => r.current[0].cobaLagi());
    await tunggu();
    expect(r.current[0].status).toBeUndefined();
    expect(penilai.speakingIbt).toHaveBeenCalledTimes(2);
    expect(penilai.writingIbt).not.toHaveBeenCalled();
  });

  it("asks nothing for a result from before Writing and Speaking", async () => {
    const lama = { ...ibt, jawaban: { reading: {}, listening: {} } };
    expect((await bukaIbt(lama)).current).toEqual([]);
    expect(penilai.writingIbt).not.toHaveBeenCalled();
  });
});
