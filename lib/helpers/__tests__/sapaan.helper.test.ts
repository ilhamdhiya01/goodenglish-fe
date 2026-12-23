import { describe, expect, it } from "vitest";

import { sapaan } from "../sapaan.helper";
import type { PlanDays } from "../streak.helper";

const T = 20411;
// v2 days: `s` is the day's verdict.
const done = { v2: true, s: true, ulang: true };
const started = { v2: true, s: false, ulang: true };
const run = (from: number, to: number): PlanDays =>
  Object.fromEntries(
    Array.from({ length: to - from + 1 }, (_, i) => [String(from + i), done]),
  );
const at = (days: PlanDays, jam = 10) =>
  sapaan({
    days,
    today: T,
    jam,
    selesai: 5,
    jumlah: 5,
    berikutnya: "Ulang",
  });

describe("sapaan", () => {
  it("new learner: nothing", () => {
    expect(at({})).toBeNull();
    expect(at({}, 20)).toBeNull();
  });

  it("away 7 days or more: the return sheet", () => {
    expect(at(run(T - 20, T - 7))).toEqual({
      jenis: "balik",
      mood: "sedih",
      hari: 7,
    });
    expect(at(run(T - 20, T - 6))?.jenis).not.toBe("balik");
  });

  it("a streak of 2+ broken within the week: sad once, then a small ask", () => {
    const s = at(run(T - 6, T - 2));
    expect(s?.jenis).toBe("putus");
    expect(s?.mood).toBe("sedih");
    expect(s && "judul" in s && s.judul).toBe("Yah, streak 5 hari putus.");
  });

  it("a broken streak of 1 is not worth a word", () => {
    expect(at(run(T - 2, T - 2))).toBeNull();
  });

  it("milestones 7, 30, 100 beat the plain day done", () => {
    expect(at(run(T - 6, T))?.jenis).toBe("tonggak");
    expect(at(run(T - 6, T))?.mood).toBe("berhasil");
    expect(at(run(T - 29, T))?.jenis).toBe("tonggak");
    expect(at(run(T - 99, T))?.jenis).toBe("tonggak");
    expect(at(run(T - 7, T))?.jenis).toBe("selesai");
  });

  it("today done: proud, with the steps and streak", () => {
    const s = at(run(T - 2, T));
    expect(s).toMatchObject({ jenis: "selesai", mood: "bangga" });
    expect(s).toMatchObject({
      judul: "5 dari 5 beres!",
      teks: "Streak 3 hari. Sampai besok ya.",
    });
  });

  // The streak counts from the required steps alone (4 of the 6 in 25
  // minutes): the rest is still open, so no "sampai besok" yet.
  it("streak safe but steps left: nothing, a milestone still counts", () => {
    const at4of6 = (days: PlanDays) =>
      sapaan({
        days,
        today: T,
        jam: 20,
        selesai: 4,
        jumlah: 6,
        berikutnya: "Bentuk",
      });
    expect(at4of6(run(T - 2, T))).toBeNull();
    expect(at4of6(run(T - 6, T))?.jenis).toBe("tonggak");
  });

  it("evening with nothing done keeps the streak in mind; not before 17", () => {
    const days = run(T - 3, T - 1);
    expect(at(days, 16)).toBeNull();
    expect(at(days, 17)).toEqual({
      jenis: "sore",
      mood: "bicara",
      judul: "Streak 3 harimu belum aman hari ini.",
      teks: "Mulai dari Ulang dulu, yuk.",
    });
    // A step started today: no nudge.
    expect(at({ ...days, [T]: started }, 20)).toBeNull();
  });

  it("the return sheet wins over everything", () => {
    expect(at(run(T - 120, T - 8), 20)?.jenis).toBe("balik");
  });
});
