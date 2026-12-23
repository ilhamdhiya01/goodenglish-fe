import { describe, expect, it } from "vitest";

import { mergeProgressDoc } from "@/lib/helpers/progress-merge.helper";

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
