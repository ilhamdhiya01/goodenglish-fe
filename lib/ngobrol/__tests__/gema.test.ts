import { describe, expect, it } from "vitest";

import { buatGema } from "../gema";

const BIASA = { aiBicara: false, belajar: true };

describe("buatGema", () => {
  it("tidak ada yang diputar: tidak ada batasnya", () => {
    expect(buatGema().ambang(0.1, 0, 20, BIASA)).toBe(0);
  });

  it("AI baru mulai dan belum terdengar: sudah ada batasnya", () => {
    expect(
      buatGema().ambang(0.1, 0, 20, { ...BIASA, aiBicara: true }),
    ).toBeGreaterThan(0.1);
  });

  it("belajar sekeras apa gemanya, dan tidak belajar dari ucapan pelajar", () => {
    const g = buatGema();
    let batas = g.ambang(0.01, 0.1, 20, BIASA);
    expect(batas).toBeGreaterThan(0.1); // belum tahu: dianggap keras
    for (let i = 0; i < 400; i++) batas = g.ambang(0.01, 0.1, 20, BIASA);
    expect(batas).toBeGreaterThan(0.01);
    expect(batas).toBeLessThan(0.03);
    for (let i = 0; i < 100; i++)
      batas = g.ambang(0.2, 0.1, 20, { ...BIASA, belajar: false });
    expect(batas).toBeLessThan(0.03);
  });

  it("gema masih bisa datang setengah detik setelah selesai diputar", () => {
    const g = buatGema();
    g.ambang(0.05, 0.1, 20, BIASA);
    for (let i = 0; i < 23; i++)
      expect(g.ambang(0.05, 0, 20, BIASA)).toBeGreaterThan(0);
    for (let i = 0; i < 5; i++) g.ambang(0.001, 0, 20, BIASA);
    expect(g.ambang(0.001, 0, 20, BIASA)).toBe(0);
  });
});
