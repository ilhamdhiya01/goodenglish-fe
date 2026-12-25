import { describe, expect, it } from "vitest";

import { nextSrs } from "@/lib/helpers/srs.helper";
import { judgeTyped } from "@/lib/helpers/typed-answer.helper";

import { KARTU } from "../data";
import {
  CONTOH,
  GILIRAN,
  jadwal,
  nilai,
  nilaiKata,
  periksa,
  tandai,
} from "../periksa";

const [pesan, harga] = GILIRAN;

describe("periksa", () => {
  it.each([
    [pesan, "I want two lattes.", "I want two lattes."],
    [pesan, "can i get 2 lattes please", "Can I get 2 lattes please?"],
    [pesan, "Two lattes, please!", "Two lattes, please."],
    [harga, "how much is it", "How much is it?"],
    [harga, "What's the total?", "What's the total?"],
  ])("menerima kalimat yang benar: %#", (g, teks, benar) => {
    expect(periksa(g, teks)).toEqual({ benar });
  });

  it.each([
    [pesan, "I want two latte.", "I want two lattes."],
    [pesan, "I am want two latte", "I want two lattes."],
    [pesan, "want 2 latte", "I want 2 lattes."],
    [pesan, "I want order latte two", "I want to order two lattes."],
    [pesan, "I like two lattes", "I'd like two lattes."],
    [harga, "How much it is?", "How much is it?"],
    [harga, "how many is it", "How much is it?"],
    [harga, "How much price?", "How much is it?"],
    [harga, "what the total", "What's the total?"],
  ])("membetulkan dan memberi alasan: %#", (g, teks, benar) => {
    const p = periksa(g, teks);
    expect(p).toMatchObject({ benar, salah: teks });
    expect(p?.kenapa).toBeTruthy();
  });

  it("tidak menilai kalimat yang tidak dikenali", () => {
    expect(periksa(pesan, "Where is the toilet?")).toBeNull();
    expect(periksa(pesan, "I want two teas")).toBeNull();
    expect(periksa(harga, "xyz")).toBeNull();
  });

  it("setiap pilihan siap pakai dikenali, satu salah dan satu benar", () => {
    for (const g of GILIRAN) {
      const [salah, benar] = g.pilih.map((p) => periksa(g, p));
      expect(salah?.salah).toBeTruthy();
      expect(benar).not.toBeNull();
      expect(benar?.salah).toBeUndefined();
    }
  });

  it("contoh cadangannya sama dengan hasil pemeriksa", () => {
    expect(periksa(pesan, CONTOH.salah)).toEqual({
      salah: CONTOH.salah,
      benar: CONTOH.benar,
      kenapa: CONTOH.kenapa,
    });
  });
});

describe("tandai", () => {
  const beda = (salah: string, benar: string) =>
    tandai(salah, benar)
      .filter((p) => p.beda)
      .map((p) => p.teks);

  it("menandai kata yang salah saja", () => {
    expect(tandai("I want two latte.", "I want two lattes.")).toEqual([
      { teks: "I want two", beda: false },
      { teks: "latte.", beda: true },
    ]);
  });

  it("menandai urutan yang terbalik dan kata yang kurang", () => {
    expect(beda("How much it is?", "How much is it?")).toHaveLength(1);
    expect(beda("How much total?", "How much is the total?")).toEqual([
      "total?",
    ]);
  });

  it("kalimatnya tetap utuh", () => {
    expect(
      tandai("I am want two latte", "I want two lattes.")
        .map((p) => p.teks)
        .join(" "),
    ).toBe("I am want two latte");
  });
});

describe("nilai", () => {
  it.each([
    ["I want two lattes", "ok"],
    ["Can I get two lattes, please?", "ok"],
    ["I want two lates.", "near"],
    ["I want two latte", "bad"],
    ["hello", "bad"],
  ])("%s: %s", (jawaban, hasil) => {
    expect(nilai(CONTOH, jawaban)).toBe(hasil);
  });
});

describe("nilaiKata", () => {
  it.each(KARTU.map((k) => [k.kata, k.arti]))(
    "menilai %s sama dengan Ulang di aplikasi",
    (kata, arti) => {
      for (const jawaban of [
        kata,
        ` ${kata.toUpperCase()}. `,
        kata.replace(/ /g, ""),
        kata.replace(/ /g, "-"),
        kata.slice(1),
        `${kata}s`,
        kata.slice(2),
        `to ${kata}`,
        "go",
        arti,
      ])
        expect(nilaiKata(kata, jawaban), jawaban).toBe(
          judgeTyped(kata, jawaban, arti),
        );
    },
  );
});

describe("jadwal", () => {
  it("jaraknya sama dengan Ulang di aplikasi", () => {
    const hari = jadwal("ok").map((j) => j.hari);
    let kartu = { st: 0, due: 0 } as Parameters<typeof nextSrs>[0];
    let kini = 1;
    for (const h of hari.slice(1)) {
      expect(h).toBe(kini);
      const berikut = nextSrs(kartu, "good", kini);
      kartu = berikut;
      kini += berikut.gap;
    }
    expect(jadwal("ok").at(-1)?.label).toBe("Dikuasai");
  });

  it("jawaban salah mengulang dari awal, hampir betul tidak", () => {
    expect(jadwal("bad")[1]).toEqual({
      hari: 1,
      betul: false,
      label: "Masih salah",
    });
    expect(jadwal("bad")[2].hari).toBe(2);
    expect(jadwal("near")[1].label).toBe("Hampir betul");
  });

  it("sebelum dijawab, yang tampil perjalanan yang lancar", () => {
    expect(jadwal(null)).toEqual(jadwal("ok"));
  });
});
