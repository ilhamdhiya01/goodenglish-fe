import { describe, expect, it } from "vitest";

import { LAMA_CONTOH, SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import { buatJadwal } from "@/lib/simulasi/jadwal-itp";
import type { Bacaan } from "@/lib/simulasi/simulasi.types";
import {
  jam,
  kabarSisa,
  kosongPertama,
  lamaKasar,
  lamaTepat,
  pecahKalimat,
  rentangNomor,
  sesudahJeda,
  soalBerikut,
  sorotKata,
} from "@/lib/simulasi/tampilan-itp";

const jadwal = buatJadwal(SET_CONTOH, LAMA_CONTOH);

describe("waktu", () => {
  it("counts whole seconds, rounded up", () => {
    expect(jam(41 * 60_000 + 7_400)).toBe("41:08");
    expect(jam(-5)).toBe("0:00");
    expect(lamaTepat(872_000)).toBe("14 menit 32 detik");
    expect(lamaTepat(120_000)).toBe("2 menit");
    expect(lamaKasar(399_000)).toBe("6 menit");
    expect(lamaKasar(40_000)).toBe("40 detik");
  });
  it("tells the screen reader only at 10, 5 and 1 minute", () => {
    const kabar = Array.from({ length: 15 * 60 }, (_, i) =>
      kabarSisa((15 * 60 - i) * 1000),
    ).filter((k, i, semua) => k !== semua[i - 1]);
    expect(kabar).toEqual([
      "",
      "10 minutes left",
      "5 minutes left",
      "1 minute left",
    ]);
  });
});

describe("nomor", () => {
  it("joins neighbours", () => {
    expect(rentangNomor([13, 14, 15, 18])).toBe("13–15, 18");
    expect(rentangNomor([7])).toBe("7");
  });
  it("opens the first empty question, or the last when none is", () => {
    expect(kosongPertama([1, 2, 3], { 1: 0, 3: 1 })).toBe(1);
    expect(kosongPertama([1, 2], { 1: 0, 2: 0 })).toBe(1);
  });
});

describe("listening", () => {
  it("names the question to continue from", () => {
    expect(soalBerikut(jadwal, 0)).toBe(1);
    // Percakapan panjang sedang diputar, belum ada yang ditanyakan.
    expect(soalBerikut(jadwal, 26_000)).toBe(3);
    expect(soalBerikut(jadwal, 65_000)).toBeNull();
  });
  it("says what follows each pause", () => {
    const jeda = jadwal.langkah.filter((l) => l.jenis === "jeda");
    expect(jeda.map((l) => sesudahJeda(jadwal, l))).toEqual([
      "Next question",
      "Next part",
      "Next question",
      "Next part",
      "Next question",
      "Section ends",
    ]);
  });
});

it("splits a Written Expression sentence into its four parts", () => {
  expect(pecahKalimat("[Old] clock [in] the hall [is] very [slow].")).toEqual([
    { teks: "Old", pilihan: 0 },
    { teks: " clock ", pilihan: null },
    { teks: "in", pilihan: 1 },
    { teks: " the hall ", pilihan: null },
    { teks: "is", pilihan: 2 },
    { teks: " very ", pilihan: null },
    { teks: "slow", pilihan: 3 },
    { teks: ".", pilihan: null },
  ]);
});

describe("sorotKata", () => {
  const bacaan: Bacaan = {
    paragraf: [
      ["The root can brace", "a tree on the shore."],
      ["Shore birds brace for", "wind; others move as", "a well-kept group."],
    ],
    soal: [],
  };
  const teks = (tanya: string) => {
    const s = sorotKata(bacaan, tanya);
    return (
      s && [
        s.paragraf,
        bacaan.paragraf[s.paragraf].join(" ").slice(s.mulai, s.akhir),
      ]
    );
  };
  it("finds the word from its line on, not an earlier one", () => {
    expect(teks('The word "brace" in line 1 is closest to')).toEqual([
      0,
      "brace",
    ]);
    expect(teks("The word “brace” in line 3 is closest to")).toEqual([
      1,
      "brace",
    ]);
    expect(sorotKata(bacaan, 'The word "brace" in line 3')?.mulai).toBe(12);
  });
  it("finds a phrase that runs over two lines", () => {
    expect(teks('The phrase "for wind" in line 3 refers to')).toEqual([
      1,
      "for wind",
    ]);
  });
  it("matches whole words only", () => {
    expect(teks('The word "well" in line 5')).toBeNull();
    expect(teks('The word "or" in line 1')).toBeNull();
  });
  it("ignores questions without a quoted word", () => {
    expect(teks("What is the passage about?")).toBeNull();
    expect(teks('What does the author mean by "a tree"?')).toBeNull();
  });
});
