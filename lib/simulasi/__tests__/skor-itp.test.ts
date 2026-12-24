import { describe, expect, it } from "vitest";

import { skorBagianItp, skorTotalItp } from "../skor-itp";

describe("skor ITP", () => {
  it("matches the worked example in the official ETS practice book", () => {
    expect(skorBagianItp("listening", 28)).toEqual([48, 49]);
    expect(skorBagianItp("structure", 30)).toEqual([56, 58]);
    expect(skorBagianItp("reading", 39)).toEqual([57, 58]);
    expect(skorTotalItp({ listening: 28, structure: 30, reading: 39 })).toEqual(
      [537, 550],
    );
  });

  it("covers the whole official scale, 310 to 677", () => {
    expect(skorTotalItp({ listening: 0, structure: 0, reading: 0 })).toEqual([
      310, 310,
    ]);
    expect(skorTotalItp({ listening: 50, structure: 40, reading: 50 })[1]).toBe(
      677,
    );
  });

  it("uses the top section score for 39 and 40 right in Structure", () => {
    expect(skorBagianItp("structure", 38)).toEqual([63, 68]);
    expect(skorBagianItp("structure", 39)).toEqual([68, 68]);
    expect(skorBagianItp("structure", 40)).toEqual([68, 68]);
  });

  it.each([
    ["listening", 50],
    ["structure", 40],
    ["reading", 50],
  ] as const)("never drops when %s has more right answers", (bagian, soal) => {
    for (let n = 1; n <= soal; n++) {
      const [lama, baru] = [n - 1, n].map((b) => skorBagianItp(bagian, b));
      expect(baru[0]).toBeGreaterThanOrEqual(lama[0]);
      expect(baru[1]).toBeGreaterThanOrEqual(lama[1]);
      expect(baru[1]).toBeGreaterThanOrEqual(baru[0]);
    }
  });
});
