import { describe, expect, it } from "vitest";

import { LAMA_CONTOH, SET_CONTOH } from "../contoh/set-contoh";
import {
  bolehJawab,
  buatJadwal,
  periksaAudioItp,
  posisiListening,
  soalTerlewat,
} from "../jadwal-itp";
import type { LamaAudio } from "../simulasi.types";
import { buatSet } from "./buat-set";

const s = (detik: number) => detik * 1000;
const jadwal = buatJadwal(SET_CONTOH, LAMA_CONTOH);
/** Ringkas: jenis, soal, audio, dan detiknya. */
const di = (detik: number) => {
  const p = posisiListening(jadwal, s(detik));
  return p && [p.langkah.jenis, p.langkah.no, p.langkah.audio, p.detik];
};

describe("jadwal dengan ukuran ITP asli", () => {
  const set = buatSet();
  // Lama yang tidak bulat, supaya pembulatannya ikut teruji.
  const lama: LamaAudio = {
    "petunjuk-a.mp3": 41.237,
    "petunjuk-b.mp3": 28.619,
    "petunjuk-c.mp3": 33.333,
  };
  set.listening.forEach((r, i) => {
    lama[r.audio] = { A: 11.127, B: 74.681, C: 118.459 }[r.part] + i / 7;
    r.soal.forEach((q) => (lama[q.audio] = 3.313 + q.no / 13));
  });
  const { langkah } = buatJadwal(set, lama);

  it("ends at exactly 35 minutes", () => {
    expect(langkah[0].mulai).toBe(0);
    expect(langkah.at(-1)!.selesai).toBe(35 * 60 * 1000);
  });

  it("has no gap or overlap, and plays every file for its full length", () => {
    langkah.forEach((l, i) => {
      if (i) expect(l.mulai).toBe(langkah[i - 1].selesai);
      if (l.audio)
        expect(l.selesai - l.mulai).toBe(Math.round(lama[l.audio] * 1000));
    });
    expect(langkah.filter((l) => l.audio)).toHaveLength(3 + 35 + 50);
  });

  it("gives all 50 questions the same pause", () => {
    const jeda = langkah
      .filter((l) => l.jenis === "jeda")
      .map((l) => l.selesai - l.mulai);
    expect(jeda).toHaveLength(50);
    expect(Math.max(...jeda) - Math.min(...jeda)).toBeLessThanOrEqual(1);
    expect(Math.min(...jeda)).toBeGreaterThan(0);
  });
});

describe("posisiListening", () => {
  it("finds the file and the second in it", () => {
    expect(di(0)).toEqual(["petunjuk", null, "petunjuk-a.mp3", 0]);
    expect(di(3.5)).toEqual(["rekaman", 1, "a1.mp3", 1.5]);
    expect(di(6)).toEqual(["tanya", 1, "q1.mp3", 1]);
  });

  it("finds the question during a pause", () => {
    expect(di(9)).toEqual(["jeda", 1, null, 2]);
    expect(di(41)).toEqual(["jeda", 4, null, 3]);
  });

  it("asks nothing yet during a Part B or C recording", () => {
    expect(di(26)).toEqual(["rekaman", null, "b1.mp3", 2]);
    expect(posisiListening(jadwal, s(26))!.langkah.rekaman).toBe(2);
  });

  it("moves on exactly at the boundary, and ends with the section", () => {
    expect(di(11.999)![1]).toBe(1);
    expect(di(12)).toEqual(["rekaman", 2, "a2.mp3", 0]);
    expect(di(64.999)![1]).toBe(6);
    expect(di(65)).toBeNull();
  });

  it("stays at the start when the clock was turned back", () => {
    expect(di(-10)).toEqual(["petunjuk", null, "petunjuk-a.mp3", 0]);
  });
});

describe("bolehJawab", () => {
  it("opens a Part A question from its recording to the end of its pause", () => {
    expect([1.9, 2, 11.9, 12].map((t) => bolehJawab(jadwal, 1, s(t)))).toEqual([
      false,
      true,
      true,
      false,
    ]);
  });

  it("opens all questions of a talk at once, and closes them one by one", () => {
    expect([3, 4].map((no) => bolehJawab(jadwal, no, s(23)))).toEqual([
      false,
      false,
    ]);
    expect([3, 4].map((no) => bolehJawab(jadwal, no, s(24)))).toEqual([
      true,
      true,
    ]);
    expect([3, 4].map((no) => bolehJawab(jadwal, no, s(36)))).toEqual([
      false,
      true,
    ]);
    expect(bolehJawab(jadwal, 4, s(43))).toBe(false);
  });

  it("refuses a question that doesn't exist", () => {
    expect(bolehJawab(jadwal, 99, s(10))).toBe(false);
  });
});

describe("soalTerlewat", () => {
  it("lists unanswered questions that ended while away", () => {
    expect(soalTerlewat(jadwal, { 1: 0, 3: 2 }, s(10), s(44))).toEqual([2, 4]);
    expect(soalTerlewat(jadwal, {}, s(12), s(21))).toEqual([]);
  });
});

describe("periksaAudioItp", () => {
  it("accepts the sample", () => {
    expect(periksaAudioItp(SET_CONTOH, LAMA_CONTOH)).toEqual([]);
  });

  it.each<[string, LamaAudio, string]>([
    ["too long", { "c1.mp3": 60 }, "Audio: totalnya 89 detik"],
    ["exactly as long, so no pause", { "c1.mp3": 36 }, "harus kurang dari 65"],
    ["a missing length", { "q3.mp3": NaN }, "Audio q3.mp3: lamanya tidak ada"],
    ["an empty file", { "a1.mp3": 0 }, "Audio a1.mp3: lamanya tidak ada"],
  ])("reports audio that is %s", (_, ubah, pesan) => {
    const lama = { ...LAMA_CONTOH, ...ubah };
    expect(periksaAudioItp(SET_CONTOH, lama).join()).toContain(pesan);
    expect(() => buatJadwal(SET_CONTOH, lama)).toThrow(pesan);
  });

  it("reports missing directions", () => {
    expect(periksaAudioItp(SET_CONTOH, {})[0]).toContain("petunjuk-a.mp3");
  });
});
