import { expect, it } from "vitest";

import { makeMistake } from "@/lib/helpers/mistakes.helper";

import { SET_CONTOH } from "../contoh/set-contoh";
import type { HasilSimulasi } from "../data";
import { kesalahanStructure } from "../salah-itp";

const soal = (tipe: "rumpang" | "salah") =>
  SET_CONTOH.structure.find((s) => s.tipe === tipe)!;
const lain = (k: number) => ((k + 1) % 4) as 0 | 1 | 2 | 3;
const hasil = (structure: Record<number, 0 | 1 | 2 | 3>): HasilSimulasi => ({
  id: "x",
  tes: "itp",
  set: SET_CONTOH.id,
  mode: "penuh",
  mulai: 1,
  selesai: 2,
  jawaban: { listening: { 1: 3 }, structure, reading: { 1: 3 } },
  benar: {},
});

it("saves wrong Structure answers as sentences; not the right or empty ones", () => {
  const a = soal("rumpang");
  const b = soal("salah");
  expect(kesalahanStructure(SET_CONTOH, hasil({}), "pre")).toEqual([]);
  expect(
    kesalahanStructure(SET_CONTOH, hasil({ [a.no]: a.kunci }), "pre"),
  ).toEqual([]);
  const xs = kesalahanStructure(
    SET_CONTOH,
    hasil({ [a.no]: lain(a.kunci), [b.no]: lain(b.kunci) }),
    "pre",
  );
  expect(xs).toHaveLength(2);
  for (const x of xs) {
    expect(x.wrong + x.correct).not.toMatch(/[[\]]|___/);
    if (x.form?.kind !== "mc") throw new Error("harus pilihan ganda");
    const { prompt, options } = x.form;
    const isi = options.map((o) => prompt.replace("___", o));
    expect(isi).toContain(x.wrong);
    expect(isi.filter((k) => k === x.correct)).toHaveLength(1);
    expect(makeMistake(x, "2026-12-23T00:00:00.000Z", 1)).toBeTruthy();
  }
});
