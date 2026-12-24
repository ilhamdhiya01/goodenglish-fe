import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_IELTS, SET_KECIL_IELTS } from "../contoh/set-contoh-ielts";
import { SET_CONTOH_IELTS } from "../daftar-set";
import { bolehJawab, posisiListening, soalTerlewat } from "../jadwal";
import {
  audioTerlewat,
  buatJadwalIelts,
  periksaAudioIelts,
  soalAudio,
  tahapIelts,
  waktuBagianIelts,
} from "../jadwal-ielts";
import { alamatAudio } from "../unduh-audio";
import { buatSetIelts, lamaIelts } from "./buat-set-ielts";

const s = (detik: number) => detik * 1000;
const set = buatSetIelts();
const lama = lamaIelts(set);
const jadwal = buatJadwalIelts(set, lama);
const { langkah } = jadwal;

describe("the schedule of a full-size set", () => {
  it("introduces, gives time to read, and plays each piece; then a check", () => {
    const urut = (part: number) =>
      langkah.filter((l) => l.part === part).map((l) => l.jenis);
    const potong = ["petunjuk", "baca", "rekaman"];
    expect(urut(1)).toEqual([...potong, ...potong, "periksa"]);
    expect(urut(3)).toEqual([...potong, ...potong, "periksa"]);
    expect(urut(4)).toEqual([...potong, "periksa"]);
  });

  it("pauses 30 seconds, 45 before Part 4, and 2 minutes at the end", () => {
    const detik = (jenis: string) =>
      langkah
        .filter((l) => l.jenis === jenis)
        .map((l) => (l.selesai - l.mulai) / 1000);
    expect(detik("baca")).toEqual([30, 30, 30, 30, 30, 30, 45]);
    expect(detik("periksa")).toEqual([30, 30, 30, 120]);
  });

  it("has no gap or overlap, and plays every file for its full length", () => {
    langkah.forEach((l, i) => {
      expect(l.mulai).toBe(i ? langkah[i - 1].selesai : 0);
      if (l.audio)
        expect(l.selesai - l.mulai).toBe(Math.round(lama[l.audio] * 1000));
    });
    expect(langkah.filter((l) => l.audio)).toHaveLength(14);
  });

  it("opens every question from start to end", () => {
    const habis = waktuBagianIelts(set, "listening", jadwal)!;
    expect(Object.keys(jadwal.jendela)).toHaveLength(40);
    for (const lewat of [0, s(700), habis - 1]) {
      expect(bolehJawab(jadwal, 1, lewat)).toBe(true);
      expect(bolehJawab(jadwal, 40, lewat)).toBe(true);
    }
    expect(bolehJawab(jadwal, 1, habis)).toBe(false);
    expect(bolehJawab(jadwal, 41, 0)).toBe(false);
    expect(soalTerlewat(jadwal, {}, 0, habis - 1)).toEqual([]);
  });

  it("may end early only after the last recording", () => {
    const akhir = langkah.filter((l) => l.jenis === "rekaman").at(-1)!;
    expect(jadwal.bolehSelesai).toBe(akhir.selesai);
  });
});

it("gives Reading 60 minutes, and Listening no time without a schedule", () => {
  expect(waktuBagianIelts(set, "reading", null)).toBe(s(3600));
  expect(waktuBagianIelts(set, "listening", null)).toBeNull();
});

describe("periksaAudioIelts", () => {
  const dengan = (part4: number) =>
    periksaAudioIelts(set, { ...lama, "p4-1.mp3": part4 });
  it("wants 28–34 minutes before the final check", () => {
    expect(dengan(400)).toEqual([]);
    expect(dengan(100)[0]).toMatch(/menit sebelum pemeriksaan akhir/);
    expect(dengan(800)[0]).toContain("harus 28–34");
  });
  it("names the files without a length, and no schedule is made", () => {
    // 14 di Listening dan 15 pertanyaan Speaking.
    expect(periksaAudioIelts(set, {})).toHaveLength(29);
    expect(() => buatJadwalIelts(set, {})).toThrow("Set x");
  });
});

describe("tahapIelts", () => {
  const kecil = buatJadwalIelts(SET_KECIL_IELTS, LAMA_CONTOH_IELTS);
  const di = (detik: number) =>
    tahapIelts(SET_KECIL_IELTS.listening, kecil, s(detik));
  // Part 1: pengantar 0–2, membaca 2–7, rekaman 7–13, pengantar 13–15,
  // membaca 15–20, rekaman 20–23, memeriksa 23–28.
  it.each<[number, object]>([
    [0, { jenis: "putar", yang: "pengantar", part: 1, nomor: [1, 5] }],
    [3, { jenis: "baca", part: 1, nomor: [1, 5], sisa: 4000 }],
    [7, { jenis: "putar", yang: "rekaman", part: 1, nomor: [1, 5] }],
    [16, { jenis: "baca", part: 1, nomor: [6, 7], sisa: 4000 }],
    [
      24,
      { jenis: "periksa", part: 1, nomor: [1, 7], sisa: 4000, akhir: false },
    ],
    [28, { jenis: "putar", yang: "pengantar", part: 2, nomor: [8, 11] }],
  ])("at %i seconds", (detik, tahap) => {
    expect(di(detik)).toEqual(tahap);
  });
  it("ends with a check of every question, then nothing", () => {
    const mulai = kecil.bolehSelesai! / 1000;
    expect(di(mulai)).toEqual({
      jenis: "periksa",
      part: 4,
      nomor: [1, 18],
      sisa: 20_000,
      akhir: true,
    });
    expect(di(mulai + 20)).toBeNull();
    expect(posisiListening(kecil, s(mulai + 20))).toBeNull();
  });
});

describe("leaving while the audio plays", () => {
  const { listening } = SET_KECIL_IELTS;
  const kecil = buatJadwalIelts(SET_KECIL_IELTS, LAMA_CONTOH_IELTS);
  it("names the first question of the piece that plays or comes next", () => {
    expect(soalAudio(listening, kecil, s(8))).toBe(1);
    expect(soalAudio(listening, kecil, s(14))).toBe(6);
    expect(soalAudio(listening, kecil, s(25))).toBe(8);
    expect(soalAudio(listening, kecil, kecil.bolehSelesai!)).toBeNull();
  });
  it("lists only empty questions whose recording ended meanwhile", () => {
    const lewat = (dari: number, sampai: number) =>
      audioTerlewat(listening, kecil, { 2: "14 June" }, s(dari), s(sampai));
    expect(lewat(3, 12)).toEqual([]);
    expect(lewat(3, 22)).toEqual([1, 3, 4, 5]);
    expect(lewat(3, 25)).toEqual([1, 3, 4, 5, 6, 7]);
    expect(lewat(14, 25)).toEqual([6, 7]);
  });
});

it("has every audio file of the sample sets", async () => {
  for (const { id, muat } of SET_CONTOH_IELTS) {
    const { set, lama } = await muat();
    expect(set.id).toBe(id);
    for (const l of buatJadwalIelts(set, lama).langkah)
      if (l.audio)
        expect(existsSync("public" + alamatAudio(id, l.audio))).toBe(true);
  }
});
