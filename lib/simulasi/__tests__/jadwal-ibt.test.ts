import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_IBT, SET_KECIL_IBT } from "../contoh/set-contoh-ibt";
import { SET_CONTOH_IBT } from "../daftar-set";
import { posisiListening } from "../jadwal";
import { buatJadwalIbt, lamaModulIbt, periksaAudioIbt } from "../jadwal-ibt";
import type { CatatanModul } from "../ujian";
import { alamatAudio } from "../unduh-audio";
import { buatSetIbt, lamaIbt } from "./buat-set-ibt";

const set = SET_KECIL_IBT;
const jadwal = buatJadwalIbt(set, LAMA_CONTOH_IBT);
const modul = (x: Partial<CatatanModul> = {}): CatatanModul => ({
  akhir1: 8,
  tutup1: null,
  next: {},
  ...x,
});
/** "r1 0–2", "1 2–12": audio atau soal, dalam detik. */
const ringkas = (x: Partial<CatatanModul> = {}, mulai = 1000) =>
  jadwal({ mulai, modul: modul(x) }).langkah.map(
    (l) =>
      `${l.audio?.replace(".mp3", "") ?? l.no} ${l.mulai / 1000}–${l.selesai / 1000}`,
  );

describe("schedule", () => {
  it("gives every question its own clock after the audio", () => {
    expect(ringkas()).toEqual([
      "r1 0–2",
      "1 2–12",
      "r2 12–14",
      "2 14–24",
      "c1 24–27",
      "3 27–37",
      "4 37–47",
      "a1 47–52",
      "5 52–62",
      "6 62–72",
      "t1 72–78",
      "7 78–88",
      "8 88–98",
    ]);
  });
  it("moves everything after Next forward", () => {
    expect(ringkas({ next: { 1: 5000, 3: 23_000 } }).slice(0, 8)).toEqual([
      "r1 0–2",
      "1 2–5",
      "r2 5–7",
      "2 7–17",
      "c1 17–20",
      "3 20–23",
      "4 23–33",
      "a1 33–38",
    ]);
  });
  it("cannot be stretched by a broken Next", () => {
    expect(ringkas({ next: { 1: 99_000, 2: 1 } }).slice(0, 5)).toEqual([
      "r1 0–2",
      "1 2–12",
      "r2 12–14",
      "2 14–14",
      "c1 14–17",
    ]);
  });
  it("has only the chosen path in module 2, counted from the section start", () => {
    const dua = { tutup1: 1, dua: { jalur: "mudah", mulai: 201_000 } } as const;
    expect(ringkas(dua)).toEqual([
      "r3 200–202",
      "9 202–212",
      "c2 212–215",
      "10 215–225",
      "11 225–235",
      "a2 235–240",
      "12 240–250",
      "13 250–260",
    ]);
    const j = jadwal({ mulai: 1000, modul: modul(dua) });
    expect(Object.keys(j.jendela)).toEqual(["9", "10", "11", "12", "13"]);
    // Jam yang dimundurkan tidak memberi posisi negatif.
    expect(posisiListening(j, 0)).toMatchObject({ detik: 0 });
  });
});

describe("length of the modules", () => {
  it("is all audio plus the full time for every question", () => {
    const besar = buatSetIbt();
    const lama = lamaIbt(besar);
    const menit = (m: "modul1" | "mudah" | "sulit") =>
      lamaModulIbt(besar, besar.listening[m], lama) / 60_000;
    expect(menit("modul1")).toBeCloseTo((48 + 120 + 90 + 180 + 640) / 60);
    expect(menit("modul1")).toBeCloseTo(18, 0);
    expect(menit("mudah")).toBeCloseTo((28 + 80 + 60 + 300) / 60);
    expect(menit("sulit")).toBeCloseTo((12 + 80 + 180 + 300) / 60);
    expect(periksaAudioIbt(besar, lama)).toEqual([]);
  });
  it("must be near the real test in a release set", () => {
    const besar = buatSetIbt();
    const pendek = Object.fromEntries(
      Object.keys(lamaIbt(besar)).map((a) => [a, 1]),
    );
    expect(periksaAudioIbt(besar, pendek)).toEqual([
      "Listening modul 1: 11.0 menit kalau tiap soal dijawab 20 detik, harus 16–20",
      "Listening modul 2 mudah: 5.2 menit kalau tiap soal dijawab 20 detik, harus 6–9",
      "Listening modul 2 sulit: 5.1 menit kalau tiap soal dijawab 20 detik, harus 9–12",
    ]);
  });
  it("needs the length of every file, also of the other path", () => {
    const kurang = { ...LAMA_CONTOH_IBT };
    delete kurang["t2.mp3"];
    expect(periksaAudioIbt(set, kurang)).toEqual([
      "Audio t2.mp3: lamanya tidak ada",
    ]);
    expect(() => buatJadwalIbt(set, kurang)).toThrow("t2.mp3");
  });
});

it("has all the audio of the sample sets", async () => {
  for (const { id, muat } of SET_CONTOH_IBT) {
    const { set: s, lama } = await muat();
    expect(s.id).toBe(id);
    expect(periksaAudioIbt(s, lama)).toEqual([]);
    for (const f of Object.keys(lama))
      expect(existsSync("public" + alamatAudio(id, f))).toBe(true);
  }
});
