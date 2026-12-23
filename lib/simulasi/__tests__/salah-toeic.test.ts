import { expect, it } from "vitest";

import { makeMistake } from "@/lib/helpers/mistakes.helper";

import { SET_KECIL_TOEIC } from "../contoh/set-contoh-toeic";
import type { HasilSimulasi } from "../data";
import { kesalahanPart5 } from "../salah-toeic";

const hasil = (
  reading: HasilSimulasi["jawaban"]["reading"],
): HasilSimulasi => ({
  id: "x",
  tes: "toeic",
  set: SET_KECIL_TOEIC.id,
  mode: "penuh",
  mulai: 1,
  selesai: 2,
  jawaban: { listening: { 1: 3 }, reading },
  benar: {},
});

it("saves only wrong Part 5 answers, as sentences", () => {
  const salah = (r: HasilSimulasi["jawaban"]["reading"]) =>
    kesalahanPart5(SET_KECIL_TOEIC, hasil(r), "pre");
  // Kosong, benar, dan salah di Part 6 dan 7 tidak ikut.
  expect(salah({ 101: 1, 103: 3, 107: 3 })).toEqual([]);
  const [x, ...lain] = salah({ 101: 1, 102: 0 });
  expect(lain).toEqual([]);
  expect(x).toEqual({
    source: "Simulasi",
    wrong: "All forms must be returned at Friday.",
    correct: "All forms must be returned by Friday.",
    explanation_id: "Contoh pembahasan.",
    category: "preposisi",
    level: "pre",
    refId: "contoh-toeic:part5:102",
    form: {
      kind: "mc",
      prompt: "All forms must be returned ___ Friday.",
      options: ["at", "of", "to", "by"],
    },
  });
  expect(makeMistake(x, "2026-12-24T00:00:00.000Z", 1)).toBeTruthy();
});
