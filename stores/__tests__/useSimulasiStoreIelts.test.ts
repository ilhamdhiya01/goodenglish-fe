import { afterEach, beforeEach, expect, it, vi } from "vitest";

import {
  LAMA_CONTOH_IELTS,
  SET_KECIL_IELTS,
} from "@/lib/simulasi/contoh/set-contoh-ielts";
import { posisiListening } from "@/lib/simulasi/jadwal";
import { buatJadwalIelts, tahapIelts } from "@/lib/simulasi/jadwal-ielts";
import { nilaiIelts } from "@/lib/simulasi/nilai-ielts";
import { tambahSorotan } from "@/lib/simulasi/sorotan";
import { keadaan, type Mode } from "@/lib/simulasi/ujian";

import { useHasilSimulasiStore } from "../useHasilSimulasiStore";
import { useSimulasiStore } from "../useSimulasiStore";

// Ujian IELTS di store yang sama dengan TOEFL ITP dan TOEIC.
const T = 1_800_000_000_000;
const set = SET_KECIL_IELTS;
const jadwal = buatJadwalIelts(set, LAMA_CONTOH_IELTS);
const akhirAudio = jadwal.bolehSelesai! / 1000;
const S = () => useSimulasiStore.getState();
const pada = (detik: number) => vi.setSystemTime(T + detik * 1000);
const mulai = (mode: Mode, versi: "academic" | "umum" = "academic") => {
  S().buat(set.id, mode, versi);
  S().mulai(set, jadwal);
};
/** Aplikasi ditutup, lalu dibuka lagi pada detik ini. */
const reload = (detik: number) => {
  useSimulasiStore.setState({ owner: "", ujian: null });
  pada(detik);
  S().hydrate("ani");
};
const lewat = () => Date.now() - S().ujian!.bagian.listening!.mulai;
const tahap = () => tahapIelts(set.listening, jadwal, lewat());

beforeEach(() => {
  vi.useFakeTimers();
  pada(0);
  localStorage.clear();
  S().hydrate("ani");
});
afterEach(() => vi.useRealTimers());

it("continues in the middle of a recording, with nothing locked", () => {
  mulai("penuh");
  pada(3);
  S().jawab("listening", 1, "garden", jadwal);
  reload(9);
  expect(posisiListening(jadwal, lewat())).toMatchObject({
    langkah: { audio: "p1-1.mp3" },
    detik: 2,
  });
  S().jawab("listening", 1, "Garden", jadwal);
  S().jawab("listening", 18, "fog", jadwal);
  expect(S().ujian!.bagian.listening!.jawaban).toEqual({
    1: "Garden",
    18: "fog",
  });
});

it("continues in the middle of the reading time", () => {
  mulai("penuh");
  reload(17);
  expect(tahap()).toEqual({
    jenis: "baca",
    part: 1,
    nomor: [6, 7],
    sisa: 3000,
  });
});

it("continues in the final check, which can end early", () => {
  mulai("penuh");
  pada(akhirAudio - 1);
  S().selesaikan("listening", jadwal);
  expect(S().ujian!.bagian.listening!.ditutup).toBeNull();
  reload(akhirAudio + 5);
  expect(tahap()).toMatchObject({
    jenis: "periksa",
    akhir: true,
    sisa: 15_000,
  });
  S().jawab("listening", 2, "14 June", jadwal);
  S().selesaikan("listening", jadwal);
  expect(keadaan(S().ujian!, Date.now())).toEqual({
    status: "siap",
    bagian: "reading",
  });
  expect(S().ujian!.bagian.listening!.jawaban).toEqual({ 2: "14 June" });
});

it("closes Listening when the check ran out while away", () => {
  mulai("listening");
  reload(akhirAudio + 500);
  expect(keadaan(S().ujian!, Date.now())).toEqual({ status: "selesai" });
  expect(S().ujian!.bagian.listening!.ditutup).toBe(
    T + (akhirAudio + 20) * 1000,
  );
});

it("keeps the version, typed answers and highlights of Reading", () => {
  mulai("reading", "umum");
  S().jawab("reading", 5, "ticket ");
  S().sorot("1:1", (d) => tambahSorotan(d, { mulai: 0, akhir: 7 }));
  S().sorot("1:1", (d) =>
    tambahSorotan(d, { mulai: 5, akhir: 9, catatan: "bus" }),
  );
  reload(20);
  expect(S().ujian).toMatchObject({
    versi: "umum",
    bagian: {
      reading: {
        jawaban: { 5: "ticket " },
        sorotan: { "1:1": [{ mulai: 0, akhir: 9, catatan: "bus" }] },
      },
    },
  });
  reload(500);
  S().jawab("reading", 5, "late");
  const [n] = nilaiIelts(set, S().ujian!, { target: null })!.bagian;
  expect(n).toMatchObject({ bagian: "reading", benar: 1, kosong: 38 });
});

it("starts the other version as a new test", () => {
  mulai("reading", "academic");
  S().jawab("reading", 1, 0);
  mulai("reading", "umum");
  expect(S().ujian).toMatchObject({
    versi: "umum",
    bagian: { reading: { jawaban: {} } },
  });
});

it("stores the chosen version with the goal, only for IELTS", () => {
  const H = () => useHasilSimulasiStore.getState();
  H().hydrate();
  H().pilihTujuan("itp", "kampus", 475);
  H().pilihTujuan("ielts", "visa-australia", null, "umum");
  H().hydrate();
  expect(H().tujuan).toEqual({
    itp: { id: "kampus", isi: 475, diubah: T },
    ielts: { id: "visa-australia", isi: null, versi: "umum", diubah: T },
  });
});
