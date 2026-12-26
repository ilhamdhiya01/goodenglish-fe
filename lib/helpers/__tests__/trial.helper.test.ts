import { describe, expect, it } from "vitest";

import { dayOf } from "../storage.helper";
import {
  hariCobaKe,
  hariTerakhir,
  namaDepan,
  rentangCoba,
  sisaHari,
  tanggalTerakhir,
} from "../trial.helper";

// Mulai Senin 28 Des 2026 pukul 22.00 WIB, jadi berakhir 31 Des pukul 00.00.
const MULAI = "2026-12-28T15:00:00.000Z";
const AKHIR = "2026-12-30T17:00:00.000Z";

describe("tanggal coba gratis", () => {
  it("menyebut hari terakhirnya, bukan pukul 00.00 sesudahnya", () => {
    expect(hariTerakhir(AKHIR)).toBe("Rabu, 30 Desember");
    expect(tanggalTerakhir("2027-03-30T17:00:00.000Z")).toBe("30 Maret 2027");
    expect(rentangCoba(MULAI, AKHIR)).toBe("28–30 Desember");
    // Spasi di sekitar tandanya bukan spasi biasa.
    expect(rentangCoba("2026-11-29T03:00:00Z", "2026-12-01T17:00:00Z")).toMatch(
      /^29 November\s–\s1 Desember$/,
    );
  });

  it.each([
    ["2026-12-28T15:30:00Z", 3],
    ["2026-12-28T17:00:00Z", 2],
    ["2026-12-30T16:59:00Z", 1],
  ])("sisa hari pada %s: %i", (kini, sisa) => {
    expect(sisaHari(AKHIR, Date.parse(kini))).toBe(sisa);
  });

  it("hari coba ke berapa", () => {
    const T = dayOf(Date.parse(MULAI), "Asia/Jakarta");
    expect([T, T + 2].map((t) => hariCobaKe(MULAI, t))).toEqual([0, 2]);
  });

  it("menyapa dengan nama depan", () => {
    expect(namaDepan(" Rani Putri ")).toBe("Rani");
  });
});
