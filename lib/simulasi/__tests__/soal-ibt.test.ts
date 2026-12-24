import { describe, expect, it } from "vitest";

import { KACA, nomori, PASAR } from "../contoh/set-contoh-ibt";
import { SET_PENUH_IBT } from "../contoh/set-penuh-ibt";
import {
  jalurDari,
  kataUtuh,
  kelompokIbt,
  nilaiKata,
  nomorIbt,
  pecahKata,
  potonganKata,
  soalDinilaiIbt,
} from "../soal-ibt";
import type { Jawaban } from "../ujian";

describe("Complete the Words", () => {
  // Potongan di layar IbtWords.
  it("removes the second half, and the larger half of an odd word", () => {
    expect(
      potonganKata(nomori([KACA])[0]).flatMap((p) =>
        "no" in p ? [`${p.no} ${p.tampil}|${p.hilang}`] : [],
      ),
    ).toEqual([
      "1 ha|ve",
      "2 sm|all",
      "3 th|at",
      "4 sh|ine",
      "5 cent|uries",
      "6 t|he",
      "7 Gl|ass",
      "8 n|ot",
      "9 a|nd",
      "10 har|dly",
    ]);
    expect(pecahKata("it")).toEqual({ tampil: "i", hilang: "t" });
  });
  it("shows the same text as the paragraph", () => {
    const utuh = potonganKata(KACA)
      .map((p) => ("teks" in p ? p.teks : p.tampil + p.hilang))
      .join("");
    expect(utuh).toBe(KACA.paragraf.replace(/[[\]]/g, ""));
  });
  it("keeps punctuation with its gap, and the last word with its text", () => {
    const utuh = kataUtuh(PASAR);
    const lubang = utuh.flatMap((p) => (typeof p === "string" ? [] : [p]));
    expect(lubang.map((p) => p.depan + p.tampil + "_" + p.belakang)).toEqual([
      "br_",
      "fr_",
      "br_",
      "t_",
      "squ_.",
      "fi_",
      "co_",
      "ea_,",
      "t_",
      "fo_",
    ]);
    expect(utuh.at(-1)).toMatch(/^ sells .* warm and dry\.$/);
    expect(kataUtuh({ ...PASAR, paragraf: "A “[good]” day" })[1]).toMatchObject(
      { depan: "“", belakang: "”" },
    );
    expect(
      utuh
        .map((p) =>
          typeof p === "string"
            ? p
            : p.depan + p.tampil + p.hilang + p.belakang,
        )
        .join(""),
    ).toBe(PASAR.paragraf.replace(/[[\]]/g, ""));
  });
  it("ignores case, but not spelling", () => {
    expect(nilaiKata("small", "all")).toBe(true);
    expect(nilaiKata("small", "ALL ")).toBe(true);
    expect(nilaiKata("Glass", "ass")).toBe(true);
    for (const salah of ["al", "alll", "small", "a ll", ""])
      expect(nilaiKata("small", salah)).toBe(false);
  });
});

describe("modules", () => {
  it.each(["mudah", "sulit"] as const)("number on into %s", (jalur) => {
    for (const [bagian, n] of [
      ["reading", 50],
      ["listening", 47],
    ] as const)
      expect(
        nomorIbt(kelompokIbt(SET_PENUH_IBT, bagian, jalur).map((x) => x.k)),
      ).toEqual(Array.from({ length: n }, (_, i) => i + 1));
  });

  it.each(["reading", "listening"] as const)(
    "chooses the %s path from the scored questions only, at 11 and 12",
    (bagian) => {
      const kunci = soalDinilaiIbt(SET_PENUH_IBT, bagian, undefined, {});
      const benar = (n: number): Jawaban => {
        let sisa = n;
        return Object.fromEntries(
          kunci
            // Semua soal tanpa skor dijawab benar, dan tidak ikut dihitung.
            .filter((s) => s.tanpaSkor || sisa-- > 0)
            .map(({ no, k, i }) => [
              no,
              k.tugas === "kata"
                ? pecahKata(k.paragraf.match(/(?<=\[)\w+/g)![i]).hilang
                : k.soal[i].kunci,
            ]),
        );
      };
      expect(kunci.filter((s) => !s.tanpaSkor)).toHaveLength(20);
      expect(jalurDari(SET_PENUH_IBT, bagian, benar(11))).toBe("mudah");
      expect(jalurDari(SET_PENUH_IBT, bagian, benar(12))).toBe("sulit");
      expect(jalurDari(SET_PENUH_IBT, bagian, {})).toBe("mudah");
    },
  );
});
