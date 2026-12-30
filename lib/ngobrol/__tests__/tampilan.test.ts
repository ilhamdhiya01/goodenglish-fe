import { describe, expect, it } from "vitest";

import { teksHari, teksJatah, teksLama, teksSisa } from "../tampilan";

describe("teks Ngobrol Live", () => {
  it("sisa waktu: menit penuh, lalu detik di menit terakhir", () => {
    expect(teksSisa(300)).toBe("5 menit");
    expect(teksSisa(241)).toBe("5 menit");
    expect(teksSisa(60)).toBe("1 menit");
    expect(teksSisa(59.4)).toBe("0:59");
    expect(teksSisa(5)).toBe("0:05");
    expect(teksSisa(-1)).toBe("0:00");
  });

  it("lama ngobrol", () => {
    expect(teksLama(260)).toBe("4 mnt 20 dtk");
    expect(teksLama(185)).toBe("3 mnt 05 dtk");
    expect(teksLama(20)).toBe("20 dtk");
  });

  it("jatah tanpa batas tidak ditulis", () => {
    expect(teksJatah(0)).toBe("Sisa 0 obrolan minggu ini");
    expect(teksJatah(1, true)).toBe("Sisa 1 obrolan selama coba gratis");
    expect(teksJatah(null)).toBe("");
  });

  it("hari menurut kalender, bukan 24 jam", () => {
    const kini = new Date(2026, 11, 28, 1, 0);
    const jam = (d: number, h: number) =>
      new Date(2026, 11, d, h, 0).toISOString();
    expect(teksHari(jam(28, 0), kini)).toBe("Hari ini");
    expect(teksHari(jam(27, 23), kini)).toBe("Kemarin");
    expect(teksHari(jam(25, 12), kini)).toBe("25 Des");
  });
});
