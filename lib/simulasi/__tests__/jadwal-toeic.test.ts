import { existsSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_TOEIC, SET_KECIL_TOEIC } from "../contoh/set-contoh-toeic";
import { SET_PENUH_TOEIC } from "../contoh/set-penuh-toeic";
import { SET_CONTOH_TOEIC } from "../daftar-set";
import { bolehJawab, posisiListening, soalTerlewat } from "../jadwal";
import {
  buatJadwalToeic,
  periksaAudioToeic,
  waktuBagianToeic,
} from "../jadwal-toeic";
import { alamatAudio } from "../unduh-audio";
import { buatSetToeic, lamaToeic } from "./buat-set-toeic";

const s = (detik: number) => detik * 1000;
const jadwal = buatJadwalToeic(SET_KECIL_TOEIC, LAMA_CONTOH_TOEIC);
/** Ringkas: jenis, part, soal, audio, dan detiknya. */
const di = (detik: number) => {
  const p = posisiListening(jadwal, s(detik));
  const l = p?.langkah;
  return l && [l.jenis, l.part, l.no, l.audio, p.detik];
};

describe("jadwal dengan ukuran TOEIC asli", () => {
  const set = buatSetToeic();
  const lama = lamaToeic(set);
  const { langkah, jendela } = buatJadwalToeic(set, lama);

  it("pauses 5 seconds in Parts 1–2, 8 in 3–4, 12 after a graphic", () => {
    const grafik = [...set.part3, ...set.part4]
      .flatMap((r) => r.soal)
      .filter((q) => q.jenis === "Grafik")
      .map((q) => q.no);
    expect(grafik).toHaveLength(5);
    const jeda = langkah.filter((l) => l.jenis === "jeda");
    expect(jeda.map((l) => l.no)).toEqual(
      Array.from({ length: 100 }, (_, i) => i + 1),
    );
    jeda.forEach((l) =>
      expect(l.selesai - l.mulai).toBe(
        s(grafik.includes(l.no!) ? 12 : l.part <= 2 ? 5 : 8),
      ),
    );
  });

  it("has no gap or overlap, and plays every file for its full length", () => {
    langkah.forEach((l, i) => {
      expect(l.mulai).toBe(i ? langkah[i - 1].selesai : 0);
      if (l.audio)
        expect(l.selesai - l.mulai).toBe(Math.round(lama[l.audio] * 1000));
    });
    expect(langkah.filter((l) => l.audio)).toHaveLength(4 + 31 + 23 + 69);
    expect(Object.keys(jendela)).toHaveLength(100);
  });

  it("lasts as long as its audio and pauses", () => {
    const menit = waktuBagianToeic(set, "listening", { langkah, jendela })!;
    expect(menit).toBe(langkah.at(-1)!.selesai);
    expect(menit / 60_000).toBeGreaterThan(43);
    expect(menit / 60_000).toBeLessThan(47);
    expect(waktuBagianToeic(set, "listening", null)).toBeNull();
    expect(waktuBagianToeic(set, "reading", null)).toBe(s(75 * 60));
  });
});

describe("posisi", () => {
  it("finds the file and the second in it, or the pause", () => {
    expect(di(0)).toEqual(["petunjuk", 1, null, "petunjuk-1.mp3", 0]);
    expect(di(3.5)).toEqual(["rekaman", 1, 1, "f1.mp3", 1.5]);
    expect(di(9)).toEqual(["jeda", 1, 1, null, 4]);
    expect(di(14)).toEqual(["rekaman", 2, 2, "r1.mp3", 2]);
    expect(di(24)).toEqual(["rekaman", 3, null, "p3-1.mp3", 2]);
    expect(di(38)).toEqual(["tanya", 3, 4, "t2.mp3", 1]);
    expect(di(50.5)).toEqual(["jeda", 3, 4, null, 11.5]);
    expect(di(51)).toEqual(["tanya", 3, 5, "t3.mp3", 0]);
    expect(di(98.999)![2]).toBe(8);
    expect(di(99)).toBeUndefined();
  });
  it("counts the recording within its part", () => {
    expect(posisiListening(jadwal, s(65))!.langkah).toMatchObject({
      part: 4,
      rekaman: 0,
    });
  });
});

describe("soal yang boleh dijawab", () => {
  const boleh = (detik: number) =>
    [1, 2, 3, 4, 5, 6, 7, 8].filter((no) => bolehJawab(jadwal, no, s(detik)));
  it("locks a question once its pause is over", () => {
    expect(boleh(1)).toEqual([]);
    expect(boleh(2)).toEqual([1]);
    expect(boleh(9.999)).toEqual([1]);
    expect(boleh(10)).toEqual([]);
  });
  it("opens all three questions when the conversation starts", () => {
    expect(boleh(21.9)).toEqual([]);
    expect(boleh(22)).toEqual([3, 4, 5]);
    expect(boleh(37)).toEqual([4, 5]);
    expect(boleh(51)).toEqual([5]);
    // Rekaman pertama Part 4 punya jendelanya sendiri.
    expect(boleh(61)).toEqual([]);
    expect(boleh(63)).toEqual([6, 7, 8]);
  });
  it("lists the unanswered ones that ended while away", () => {
    expect(soalTerlewat(jadwal, { 1: 0, 3: 2 }, s(5), s(52))).toEqual([2, 4]);
  });
});

describe("periksaAudioToeic", () => {
  const set = buatSetToeic();
  const lama = lamaToeic(set);
  const dengan = (petunjuk: number) => ({
    ...lama,
    "petunjuk-1.mp3": petunjuk,
  });

  it("accepts 43 to 47 minutes, and the samples at any length", () => {
    expect(periksaAudioToeic(set, lama)).toEqual([]);
    expect(periksaAudioToeic(SET_KECIL_TOEIC, LAMA_CONTOH_TOEIC)).toEqual([]);
    expect(periksaAudioToeic(SET_PENUH_TOEIC, LAMA_CONTOH_TOEIC)).toEqual([]);
  });
  it("rejects a release set outside that, at the exact limits", () => {
    const total = buatJadwalToeic(set, lama).langkah.at(-1)!.selesai / 1000;
    const untuk = (menit: number) => 60.5 + menit * 60 - total;
    expect(periksaAudioToeic(set, dengan(untuk(47)))).toEqual([]);
    const panjang = dengan(untuk(47) + 1);
    expect(periksaAudioToeic(set, panjang).join()).toContain("harus 43–47");
    expect(() => buatJadwalToeic(set, panjang)).toThrow("harus 43–47");
    const pendek = { ...lama };
    set.part2.forEach((q) => (pendek[q.audio] = 3));
    expect(periksaAudioToeic(set, pendek).join()).toContain("harus 43–47");
  });
  it("reports a missing length", () => {
    expect(periksaAudioToeic(set, { ...lama, "q40.mp3": 0 })).toEqual([
      "Audio q40.mp3: lamanya tidak ada",
    ]);
  });
});

it("has every sample file in public/", async () => {
  for (const { id, muat } of SET_CONTOH_TOEIC) {
    const { set, lama } = await muat();
    expect(set.id).toBe(id);
    const berkas = [
      ...Object.keys(lama),
      ...set.part1.map((q) => q.foto.berkas),
    ];
    expect(
      berkas.filter((f) => !existsSync("public" + alamatAudio(id, f))),
    ).toEqual([]);
  }
});
