import { describe, expect, it } from "vitest";

import { bandIbt, pilihJalur, skalaLama } from "../skor-ibt";
import { skorTotalIelts } from "../skor-ielts";

describe("module 2 path", () => {
  it("is hard from 12 of 20", () => {
    expect(pilihJalur(11, 20)).toBe("mudah");
    expect(pilihJalur(12, 20)).toBe("sulit");
  });
  it("keeps the same share in a smaller sample set", () => {
    expect(pilihJalur(7, 12)).toBe("mudah");
    expect(pilihJalur(8, 12)).toBe("sulit");
  });
});

it.each([
  ["sulit", 35, [5.5, 6]],
  ["sulit", 33, [5.5, 6]],
  ["sulit", 32, [5, 5.5]],
  ["sulit", 29, [5, 5.5]],
  ["sulit", 28, [4.5, 5]],
  ["sulit", 24, [4.5, 5]],
  ["sulit", 23, [4, 4.5]],
  ["sulit", 18, [4, 4.5]],
  ["sulit", 17, [3.5, 4]],
  ["sulit", 12, [3.5, 4]],
  ["mudah", 35, [3.5, 4]],
  ["mudah", 30, [3.5, 4]],
  ["mudah", 29, [3, 3.5]],
  ["mudah", 23, [3, 3.5]],
  ["mudah", 22, [2, 3]],
  ["mudah", 15, [2, 3]],
  ["mudah", 14, [1.5, 2]],
  ["mudah", 8, [1.5, 2]],
  ["mudah", 7, [1, 1.5]],
  ["mudah", 0, [1, 1.5]],
] as const)("band %s, %i correct", (jalur, benar, band) => {
  expect(bandIbt(jalur, benar)).toEqual(band);
});

it("averages the four sections like the result mock", () => {
  const total = skorTotalIelts([
    [4.5, 5],
    [4, 4.5],
    [4, 4.5],
    [4, 4.5],
  ]);
  expect(total).toEqual([4, 4.5]);
  expect(skalaLama(total)).toEqual([72, 94]);
});

it("rounds an average ending in .25 up", () => {
  const b = (n: number): [number, number] => [n, n];
  expect(skorTotalIelts([b(4), b(4), b(4), b(5)])).toEqual([4.5, 4.5]);
  expect(skorTotalIelts([b(4), b(4), b(4), b(4.5)])).toEqual([4, 4]);
});

it("converts to the old scale", () => {
  expect(skalaLama([5.5, 6])).toEqual([107, 120]);
  expect(skalaLama([3, 3])).toEqual([44, 57]);
  expect(skalaLama([1, 2.5])).toEqual([0, 43]);
});
