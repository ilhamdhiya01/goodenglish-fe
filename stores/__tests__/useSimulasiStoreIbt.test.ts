import { afterEach, beforeEach, expect, it, vi } from "vitest";

import {
  LAMA_CONTOH_IBT,
  SET_KECIL_IBT,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import { hasilDari } from "@/lib/simulasi/hasil";
import { posisiListening } from "@/lib/simulasi/jadwal";
import { buatJadwalIbt } from "@/lib/simulasi/jadwal-ibt";
import { keadaan, type Mode } from "@/lib/simulasi/ujian";

import { useHasilSimulasiStore } from "../useHasilSimulasiStore";
import { useSimulasiStore } from "../useSimulasiStore";

// Ujian iBT di store yang sama dengan tes lain.
const T = 1_800_000_000_000;
const set = SET_KECIL_IBT;
const jadwal = buatJadwalIbt(set, LAMA_CONTOH_IBT);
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
const kini = () => keadaan(S().ujian!, Date.now());
const terdengar = () => {
  const c = S().ujian!.bagian.listening!;
  const p = posisiListening(jadwal(c), Date.now() - c.mulai)!;
  return [p.langkah.audio ?? p.langkah.no, p.detik];
};

beforeEach(() => {
  vi.useFakeTimers();
  pada(0);
  localStorage.clear();
  S().hydrate("ani");
});
afterEach(() => vi.useRealTimers());

it("continues in the middle of the audio, and doesn't replay it", () => {
  mulai("listening");
  pada(4);
  S().jawab("listening", 1, 0, jadwal);
  S().lanjut(1, jadwal);
  reload(5);
  expect(terdengar()).toEqual(["r2.mp3", 1]);
  reload(5.5);
  expect(terdengar()).toEqual(["r2.mp3", 1.5]);
});

it("continues in the middle of a question's clock, without extra time", () => {
  mulai("listening");
  pada(4);
  S().lanjut(1, jadwal); // soal 2: detik 6–16
  reload(12);
  expect(terdengar()).toEqual([2, 6]);
  S().jawab("listening", 2, 1, jadwal);
  reload(16);
  expect(terdengar()).toEqual(["c1.mp3", 0]);
  S().jawab("listening", 2, 3, jadwal);
  expect(S().ujian!.bagian.listening!.jawaban).toEqual({ 2: 1 });
});

it("waits between the modules, also after a reload", () => {
  mulai("listening");
  reload(5000);
  expect(kini()).toEqual({ status: "siap", bagian: "listening", modul: 2 });
  reload(9000);
  expect(kini()).toEqual({ status: "siap", bagian: "listening", modul: 2 });
  S().mulai(set, jadwal);
  expect(terdengar()).toEqual(["r3.mp3", 0]);
  reload(9001);
  expect(terdengar()).toEqual(["r3.mp3", 1]);
  reload(9999);
  expect(kini()).toEqual({ status: "selesai" });
});

/** Tab kedua: layarnya masih memegang ujian dari sebelum tab ini berubah. */
const tabLain = (kerja: () => void) => {
  const lama = S().ujian;
  kerja();
  useSimulasiStore.setState({ ujian: lama });
};

it("uses the stored Next when another tab is behind", () => {
  mulai("listening");
  pada(4);
  tabLain(() => S().lanjut(1, jadwal));
  S().jawab("listening", 1, 0, jadwal);
  S().lanjut(1, jadwal);
  expect(S().ujian!.bagian.listening).toMatchObject({
    jawaban: {},
    modul: { next: { 1: 4000 } },
  });
});

it("keeps the path another tab started, and its open module", () => {
  mulai("reading");
  "ve all at ine uries he ass ot"
    .split(" ")
    .forEach((h, i) => S().jawab("reading", i + 1, h));
  tabLain(() => {
    S().selesaikan("reading", undefined, 1);
    pada(10);
    S().mulai(set);
  });
  pada(15);
  // Tab ini masih di modul 1.
  S().jawab("reading", 1, "x");
  S().selesaikan("reading", undefined, 1);
  S().mulai(set);
  expect(S().ujian!.bagian.reading).toMatchObject({
    ditutup: null,
    jawaban: { 1: "ve" },
    modul: { dua: { jalur: "sulit", mulai: T + 10_000 } },
  });
  expect(kini()).toMatchObject({ modul: 2, sisa: 55_000 });
});

it("records the result with its path", () => {
  mulai("reading");
  S().jawab("reading", 1, "ve");
  S().selesaikan("reading", undefined, 1);
  S().mulai(set);
  S().selesaikan("reading", undefined, 2);
  const H = () => useHasilSimulasiStore.getState();
  H().hydrate();
  H().catat(hasilDari(set, S().ujian!)!);
  H().hydrate();
  expect(H().hasil).toMatchObject([
    { tes: "ibt", jalur: { reading: "mudah" }, benar: { reading: 1 } },
  ]);
});
