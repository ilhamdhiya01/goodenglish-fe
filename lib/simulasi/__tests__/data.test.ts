import { describe, expect, it } from "vitest";

import { mergeProgressDoc } from "@/lib/helpers/progress-merge.helper";

import { bacaData } from "../data";

const h = (id: string, x: object = {}) => ({ id, tes: "itp", ...x });
const t = (id: string, diubah: number) => ({ id, isi: null, diubah });
const gabung = (sini: unknown, server: unknown, dasar?: unknown) =>
  mergeProgressDoc("simulasi", dasar, sini, server, 0);

describe("two devices", () => {
  it("keep every result, and per test the goal changed last", () => {
    const sini = { hasil: [h("a"), h("b")], tujuan: { itp: t("bumn", 5) } };
    const server = { hasil: [h("a"), h("c")], tujuan: { itp: t("s2", 3) } };
    expect(gabung(sini, server)).toEqual({
      hasil: [h("a"), h("c"), h("b")],
      tujuan: { itp: t("bumn", 5) },
    });
    expect(gabung(server, sini)).toEqual({
      hasil: [h("a"), h("b"), h("c")],
      tujuan: { itp: t("bumn", 5) },
    });
  });

  it("never lose a result one side doesn't have, also with a base", () => {
    const dasar = { hasil: [h("a")], tujuan: {} };
    expect(gabung({ hasil: [], tujuan: {} }, dasar, dasar)).toEqual(dasar);
  });

  it("keep what a newer version wrote", () => {
    const server = {
      v: 2,
      baru: { x: 1 },
      hasil: [h("z", { tes: "ielts", band: 7 })],
      tujuan: { ielts: { target: 7 } },
    };
    expect(gabung({ hasil: [h("a")], tujuan: {} }, server)).toEqual({
      ...server,
      hasil: [...server.hasil, h("a")],
    });
    expect(gabung(server, { hasil: [h("a")], tujuan: {} })).toMatchObject({
      v: 2,
      baru: { x: 1 },
      tujuan: { ielts: { target: 7 } },
    });
  });

  it("take the other side when one has nothing or is broken", () => {
    const ada = { hasil: [h("a")], tujuan: {} };
    expect(gabung(null, ada)).toEqual(ada);
    expect(gabung(ada, null)).toEqual(ada);
    expect(gabung({ hasil: "x", tujuan: [] }, ada)).toEqual(ada);
  });
});

describe("AI scores on two devices", () => {
  const n = (dinilai: number, band = 6) => ({
    band,
    kriteria: [{ id: "grammar", band, catatan: "x" }],
    contoh: null,
    dinilai,
  });
  const dok = (nilaiAi?: object) => ({
    hasil: [h("a")],
    tujuan: {},
    ...(nilaiAi && { nilaiAi }),
  });

  it("join per result and per task; the first score of a task stays", () => {
    const sini = dok({ a: { "writing-1": n(5), speaking: n(9, 7) } });
    const server = dok({
      a: { "writing-2": n(6), speaking: n(3, 5) },
      b: { speaking: n(1) },
    });
    const hasil = {
      a: { "writing-1": n(5), "writing-2": n(6), speaking: n(3, 5) },
      b: { speaking: n(1) },
    };
    expect(gabung(sini, server)).toEqual({ ...dok(), nilaiAi: hasil });
    expect(gabung(server, sini)).toEqual({ ...dok(), nilaiAi: hasil });
  });
  it("survive a device that has none, and never touch the result", () => {
    const ada = dok({ a: { speaking: n(1) } });
    expect(gabung(dok(), ada)).toEqual(ada);
    expect(gabung(ada, dok())).toEqual(ada);
    expect(gabung(dok(), dok())).toEqual(dok());
  });
  it("lose to nothing when broken", () => {
    const rusak = dok({ a: { speaking: "x" }, b: 3 });
    const ada = dok({ a: { speaking: n(1) } });
    expect(gabung(rusak, ada)).toEqual(ada);
    expect(gabung(ada, rusak)).toEqual(ada);
    expect(bacaData(rusak).nilaiAi).toEqual({ a: {} });
  });
});

it("needs the path of every iBT section, and keeps the old tests as they are", () => {
  const utuh = (id: string, x: object = {}) =>
    h(id, {
      set: "s",
      mode: "penuh",
      mulai: 1,
      selesai: 2,
      jawaban: {},
      benar: {},
      ...x,
    });
  const ibt = (id: string, jalur?: unknown) =>
    utuh(id, {
      tes: "ibt",
      jawaban: { reading: { 1: "ve" }, listening: {} },
      ...(jalur !== undefined && { jalur }),
    });
  const lama = [
    utuh("a"),
    utuh("b", { tes: "toeic" }),
    utuh("c", { tes: "ielts", versi: "umum" }),
  ];
  const { hasil } = bacaData({
    hasil: [
      ...lama,
      ibt("d", { reading: "mudah", listening: "sulit" }),
      ibt("e"),
      ibt("f", { reading: "mudah" }),
      ibt("g", { reading: "mudah", listening: "lain" }),
    ],
    tujuan: {},
  });
  expect(hasil.map((x) => x.id)).toEqual(["a", "b", "c", "d"]);
  expect(hasil.slice(0, 3)).toEqual(lama);
});
