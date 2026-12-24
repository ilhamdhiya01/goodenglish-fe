import { describe, expect, it } from "vitest";

import type { NilaiAi } from "../data";
import { letakPatokan } from "../nilai";
import type { NilaiAiUjian, NilaiIelts } from "../nilai-ielts";
import { type Potong, ringkasanIelts, salahTerbanyak } from "../saran-ielts";
import { skorTotalIelts } from "../skor-ielts";
import type { Rentang } from "../skor-itp";

const teks = (p: Potong | null) => p?.map((x) => x.teks).join("") ?? null;
const jenis = (
  kelompok: string,
  jenis: string,
  benar: number,
  jumlah = 10,
) => ({
  kelompok,
  jenis,
  benar,
  jumlah,
});
const catatan = (band: number, isi: string): NilaiAi => ({
  band,
  dinilai: 1,
  kriteria: [
    { id: "lexical", band: band + 1, catatan: "Lain." },
    { id: "coherence", band, catatan: isi },
  ],
  contoh: null,
});
const AI: NilaiAiUjian = {
  "writing-1": catatan(5.5, "Kalimat belum tersambung."),
  "writing-2": catatan(6, "Lain."),
  speaking: catatan(6, "Sering berhenti."),
};

const nilai = (
  [listening, reading, writing, speaking]: (Rentang | null)[],
  target: number | null = null,
): NilaiIelts => {
  const letak = (s: Rentang | null) =>
    s && target !== null ? letakPatokan(target, s) : null;
  const semua = [listening, reading, writing, speaking];
  return {
    bagian: [
      {
        bagian: "listening",
        benar: 29,
        jumlah: 40,
        kosong: 0,
        perJenis: [jenis("Isian", "Formulir", 9), jenis("Isian", "Catatan", 5)],
        skor: listening!,
        letak: letak(listening),
      },
      {
        bagian: "reading",
        benar: 26,
        jumlah: 40,
        kosong: 0,
        perJenis: [
          jenis("Mencocokkan", "Judul", 3, 7),
          jenis("Mencocokkan", "Informasi", 6, 9),
        ],
        skor: reading!,
        letak: letak(reading),
      },
    ],
    ai: [
      { bagian: "writing", skor: writing, letak: letak(writing) },
      { bagian: "speaking", skor: speaking, letak: letak(speaking) },
    ],
    skor: semua.every((x) => x) ? skorTotalIelts(semua as Rentang[]) : null,
  };
};
const MOCK: Rentang[] = [
  [6.5, 7],
  [6, 6.5],
  [5.5, 6],
  [6, 6.5],
];
const TANPA_AI = [MOCK[0], MOCK[1], null, null];

describe("the full test", () => {
  it("starts from the lowest AI note when that section is lowest", () => {
    const r = ringkasanIelts(nilai(MOCK), true, { target: 6.5 }, AI);
    expect(r.kalimat).toBe("Batas atasnya menyentuh target");
    expect(teks(r.saran)).toBe(
      "Paling rendah di Writing. Mulai dari catatan AI: kalimat belum tersambung.",
    );
    expect(r.sorot).toEqual(["writing"]);
  });

  it("uses only Listening and Reading while the other bands are missing", () => {
    const r = ringkasanIelts(nilai(TANPA_AI), true, { target: 6.5 }, AI);
    expect(r.kalimat).toBe(
      "Target 6,5: Listening sudah tercapai, Reading belum pasti",
    );
    expect(teks(r.saran)).toBe(
      "Paling rendah di Reading, terutama mencocokkan judul: 3 dari 7 benar.",
    );
  });

  it("names what holds a target in every section back", () => {
    const tujuan = { target: 6, tiapBagian: true };
    const penuh = ringkasanIelts(nilai(MOCK, 6), true, tujuan, AI);
    expect(penuh.kalimat).toBe("Satu bagian belum pasti mencapai target");
    expect(teks(penuh.saran)).toBe(
      "Yang menahan targetmu Writing. Bagian lain sudah cukup.",
    );
    const separuh = ringkasanIelts(nilai(TANPA_AI, 6), true, tujuan, AI);
    expect(separuh.kalimat).toBe(
      "Target 6: Listening dan Reading sudah tercapai",
    );
    expect(separuh.saran).toBeNull();
  });

  it("says nothing about a target without one", () => {
    const r = ringkasanIelts(nilai(MOCK), true, { target: null }, AI);
    expect(r.kalimat).toBeNull();
    expect(r.saran).not.toBeNull();
  });
});

describe("the most mistakes", () => {
  it("picks the group first, then the type inside it", () => {
    // Judul 4 salah, Informasi 3; Isian 5 dalam satu jenis.
    const perJenis = [
      jenis("Isian", "Kalimat", 5),
      jenis("Mencocokkan", "Judul", 3, 7),
      jenis("Mencocokkan", "Informasi", 6, 9),
    ];
    expect(salahTerbanyak({ perJenis })).toMatchObject({ jenis: "Judul" });
  });

  it("is null when everything is right", () => {
    expect(
      salahTerbanyak({ perJenis: [jenis("Isian", "Kalimat", 10)] }),
    ).toBeNull();
  });
});
