import { describe, expect, it } from "vitest";

import { BUNYI, JUMLAH_KATA, susun } from "../data";

describe("susun", () => {
  it.each(BUNYI)("$id: tiga pasang, dan kedua katanya diucapkan", (b) => {
    for (let i = 0; i < 20; i++) {
      const daftar = susun(b);
      expect(daftar).toHaveLength(JUMLAH_KATA);
      expect(new Set(daftar.map((g) => g.kata.teks)).size).toBe(JUMLAH_KATA);
      const kata = daftar.map((g) => g.kata.teks);
      for (const g of daftar) {
        expect(kata).toContain(g.mirip.teks);
        // Cara membunyikannya ikut katanya, juga di pasangan yang dibalik.
        const kiri = b.pasangan.some(([a]) => a === g.kata);
        expect(g.cara).toBe(b.cara[kiri ? 0 : 1]);
        expect(g.caraMirip).toBe(b.cara[kiri ? 1 : 0]);
      }
      // Yang pertama dipakai "Dengar dulu bedanya": urutannya seperti mulutnya.
      expect(b.pasangan.some(([a]) => a === daftar[0].kata)).toBe(true);
    }
  });

  it("server hanya menerima kata huruf kecil, dan tiap kata punya satu arti", () => {
    const arti = new Map<string, string>();
    for (const k of BUNYI.flatMap((b) => b.pasangan.flat())) {
      expect(k.teks).toMatch(/^[a-z]{2,20}$/);
      expect(k.tulis.split("_")).toHaveLength(3);
      expect(arti.get(k.teks) ?? k.arti).toBe(k.arti);
      arti.set(k.teks, k.arti);
    }
  });
});
