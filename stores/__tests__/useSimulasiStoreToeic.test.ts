import { afterEach, beforeEach, expect, it, vi } from "vitest";

import {
  LAMA_CONTOH_TOEIC,
  SET_KECIL_TOEIC,
} from "@/lib/simulasi/contoh/set-contoh-toeic";
import { posisiListening } from "@/lib/simulasi/jadwal";
import { buatJadwalToeic } from "@/lib/simulasi/jadwal-toeic";
import { nilaiToeic } from "@/lib/simulasi/nilai-toeic";
import { ringkasanReading } from "@/lib/simulasi/soal-toeic";
import { keadaan, type Mode } from "@/lib/simulasi/ujian";

import { useSimulasiStore } from "../useSimulasiStore";

// Ujian TOEIC di store yang sama dengan TOEFL ITP.
const T = 1_800_000_000_000;
const set = SET_KECIL_TOEIC;
const jadwal = buatJadwalToeic(set, LAMA_CONTOH_TOEIC);
const S = () => useSimulasiStore.getState();
const pada = (detik: number) => vi.setSystemTime(T + detik * 1000);
const mulai = (mode: Mode) => {
  S().buat(set.id, mode);
  S().mulai(set, jadwal);
};
/** Aplikasi ditutup, lalu dibuka lagi pada detik ini. */
const reload = (detik: number) => {
  useSimulasiStore.setState({ owner: "", ujian: null });
  pada(detik);
  S().hydrate("ani");
};
const posisi = () =>
  posisiListening(jadwal, Date.now() - S().ujian!.bagian.listening!.mulai);

beforeEach(() => {
  vi.useFakeTimers();
  pada(0);
  localStorage.clear();
  S().hydrate("ani");
});
afterEach(() => vi.useRealTimers());

it("continues in the middle of an audio file, without the missed questions", () => {
  mulai("penuh");
  pada(3);
  S().jawab("listening", 1, 2, jadwal);
  reload(38);
  expect(posisi()).toMatchObject({
    langkah: { audio: "t2.mp3", part: 3, no: 4 },
    detik: 1,
  });
  S().jawab("listening", 3, 0, jadwal);
  S().jawab("listening", 5, 3, jadwal);
  expect(S().ujian!.bagian.listening!.jawaban).toEqual({ 1: 2, 5: 3 });
});

it("continues in the middle of a pause", () => {
  mulai("penuh");
  reload(45);
  expect(posisi()).toMatchObject({
    langkah: { jenis: "jeda", no: 4 },
    detik: 6,
  });
});

it("keeps the marks after a reload, and counts for Review", () => {
  mulai("reading");
  S().tandai("reading", 108, true);
  S().tandai("reading", 101, true);
  S().tandai("reading", 101, false);
  S().jawab("reading", 102, 3);
  reload(20);
  const r = ringkasanReading(set, S().ujian!.bagian.reading!);
  expect(r.ditandai).toEqual([108]);
  expect(r.terjawab).toEqual([102]);
  expect(r.kosong).toHaveLength(12);
});

it("closes Reading when its time passed, with the last answer", () => {
  mulai("reading");
  pada(59.9);
  S().jawab("reading", 101, 1);
  reload(500);
  expect(keadaan(S().ujian!, Date.now())).toEqual({ status: "selesai" });
  S().jawab("reading", 102, 3);
  S().tandai("reading", 102, true);
  expect(S().ujian!.bagian.reading).toMatchObject({
    ditutup: T + 60_000,
    jawaban: { 101: 1 },
  });
  expect(nilaiToeic(set, S().ujian!, null)!.bagian[0]).toMatchObject({
    benar: 1,
    kosong: 12,
  });
});

it("waits in the break after Listening ran out", () => {
  mulai("penuh");
  reload(100_000);
  expect(keadaan(S().ujian!, Date.now())).toEqual({
    status: "siap",
    bagian: "reading",
  });
});
