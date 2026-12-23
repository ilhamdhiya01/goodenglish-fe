import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { LAMA_CONTOH, SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import { buatJadwal, posisiListening } from "@/lib/simulasi/jadwal-itp";
import { nilaiItp } from "@/lib/simulasi/nilai-itp";
import { ID_CONTOH, keadaan, type Mode } from "@/lib/simulasi/ujian";

import { useSimulasiStore } from "../useSimulasiStore";

const T = 1_800_000_000_000;
const jadwal = buatJadwal(SET_CONTOH, LAMA_CONTOH);
const S = () => useSimulasiStore.getState();
const KUNCI = STORAGE_KEYS.simulasiUjian("ani");
const pada = (detik: number) => vi.setSystemTime(T + detik * 1000);
const mulai = (mode: Mode) => {
  S().buat(ID_CONTOH, mode);
  S().mulai(SET_CONTOH);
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

describe("reload", () => {
  it("continues in the middle of an audio file", () => {
    mulai("penuh");
    pada(3);
    S().jawab("listening", 1, 1, jadwal);
    reload(26);
    expect(posisi()).toMatchObject({
      langkah: { audio: "b1.mp3", rekaman: 2 },
      detik: 2,
    });
    expect(S().ujian!.bagian.listening!.jawaban).toEqual({ 1: 1 });
    // Soal 2 lewat selama ditutup; soal 4 masih boleh.
    S().jawab("listening", 2, 0, jadwal);
    S().jawab("listening", 4, 3, jadwal);
    expect(S().ujian!.bagian.listening!.jawaban).toEqual({ 1: 1, 4: 3 });
  });

  it("continues in the middle of a pause", () => {
    mulai("penuh");
    reload(9);
    expect(posisi()).toMatchObject({
      langkah: { jenis: "jeda", no: 1 },
      detik: 2,
    });
  });

  it("closes the section when its time passed, with the last answer", () => {
    mulai("structure");
    pada(29.9);
    S().jawab("structure", 1, 0);
    reload(500);
    expect(keadaan(S().ujian!, Date.now())).toEqual({ status: "selesai" });
    const { ditutup, selesai } = S().ujian!.bagian.structure!;
    expect(ditutup).toBe(selesai);
    // Penutupannya tersimpan, bukan hanya di memori.
    reload(1);
    S().jawab("structure", 2, 0);
    expect(S().ujian!.bagian.structure!.jawaban).toEqual({ 1: 0 });
    expect(nilaiItp(SET_CONTOH, S().ujian!, null)!.bagian[0]).toMatchObject({
      benar: 1,
      kosong: 3,
    });
  });

  it("keeps a break as long as needed", () => {
    mulai("penuh");
    reload(100_000);
    expect(keadaan(S().ujian!, Date.now())).toEqual({
      status: "siap",
      bagian: "structure",
    });
  });

  it("knows when the app was last open", () => {
    mulai("listening");
    pada(10);
    S().detak();
    reload(44);
    expect(S().ujian!.bagian.listening!.terlihat).toBe(T + 10_000);
  });
});

describe("penyimpanan", () => {
  it.each(["{rusak", "null", "[]", '{"set":"itp-99","mode":"penuh"}'])(
    "ignores %s",
    (isi) => {
      localStorage.setItem(KUNCI, isi);
      S().hydrate("ani");
      expect(S().ujian).toBeNull();
      S().detak();
      S().jawab("structure", 1, 0);
      expect(S().ujian).toBeNull();
      mulai("structure");
      expect(S().ujian!.bagian.structure).toBeDefined();
    },
  );

  it("keeps one exam per token", () => {
    mulai("structure");
    S().hydrate("budi");
    expect(S().ujian).toBeNull();
    S().hydrate("ani");
    expect(S().ujian!.mode).toBe("structure");
  });

  it("doesn't lose answers saved by another tab", () => {
    mulai("structure");
    const basi = S().ujian;
    S().jawab("structure", 1, 0);
    useSimulasiStore.setState({ ujian: basi });
    S().detak();
    expect(S().ujian!.bagian.structure!.jawaban).toEqual({ 1: 0 });
  });

  it("removes the exam", () => {
    mulai("structure");
    S().hapus();
    expect(localStorage.getItem(KUNCI)).toBeNull();
    reload(1);
    expect(S().ujian).toBeNull();
  });
});
