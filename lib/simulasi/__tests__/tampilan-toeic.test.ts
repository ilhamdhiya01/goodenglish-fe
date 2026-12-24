import { describe, expect, it } from "vitest";

import {
  LAMA_CONTOH_TOEIC,
  SET_KECIL_TOEIC,
} from "@/lib/simulasi/contoh/set-contoh-toeic";
import { buatJadwalToeic } from "@/lib/simulasi/jadwal-toeic";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import { sesudahJeda, soalBerikut } from "@/lib/simulasi/tampilan-itp";
import {
  berkasListening,
  namaGrafik,
  nomoriRumpang,
  pecahRumpang,
  tandaiBukti,
} from "@/lib/simulasi/tampilan-toeic";
import type { Blok } from "@/lib/simulasi/toeic.types";

const jadwal = buatJadwalToeic(SET_KECIL_TOEIC, LAMA_CONTOH_TOEIC);

describe("Listening", () => {
  it("downloads the photo with the audio, and only what is still needed", () => {
    const semua = berkasListening(SET_KECIL_TOEIC, jadwal, 0);
    expect(semua).toContain("foto-1.png");
    expect(new Set(semua).size).toBe(semua.length);
    // Soal 1 selesai di detik ke-10 (2 + 3 + 5).
    expect(berkasListening(SET_KECIL_TOEIC, jadwal, 9_999)).toContain(
      "foto-1.png",
    );
    expect(berkasListening(SET_KECIL_TOEIC, jadwal, 10_000)[0]).toBe(
      "petunjuk-2.mp3",
    );
    expect(berkasListening(SET_KECIL_TOEIC, jadwal, 10_000)).not.toContain(
      "foto-1.png",
    );
  });

  it("names what follows each pause", () => {
    const jeda = jadwal.langkah.filter((l) => l.jenis === "jeda");
    expect(jeda.map((l) => sesudahJeda(jadwal, l))).toEqual([
      "Next part",
      "Next part",
      "Next question",
      "Next question",
      "Next part",
      "Next question",
      "Next question",
      "Section ends",
    ]);
    expect(soalBerikut(jadwal, 23_000)).toBe(3);
  });

  it("names only the graphic", () => {
    expect(namaGrafik("conversation and price list")).toBe("price list");
    expect(namaGrafik("talk and membership table")).toBe("membership table");
  });
});

describe("nomoriRumpang", () => {
  it("numbers the blanks in reading order in every kind of block", () => {
    const teks: Blok[] = [
      { tipe: "judul", teks: "___ Sale" },
      { tipe: "isian", isi: [["To", "___ staff"]] },
      { tipe: "daftar", isi: ["a", "b ___"] },
      { tipe: "tabel", kolom: ["x"], baris: [["___"]] },
      { tipe: "pesan", oleh: "Ann", jam: "9:00", teks: "___!" },
    ];
    const hasil = nomoriRumpang(teks, [131, 132, 133, 134, 135]);
    expect(
      isiBlok(hasil).flatMap((t) => pecahRumpang(t).flatMap((p) => p.no ?? [])),
    ).toEqual([131, 132, 133, 134, 135]);
  });

  it("splits the text around its blanks", () => {
    expect(pecahRumpang("weeks ___131___ it. ___132___")).toEqual([
      { teks: "weeks ", no: null },
      { teks: "131", no: 131 },
      { teks: " it. ", no: null },
      { teks: "132", no: 132 },
    ]);
  });
});

describe("tandaiBukti", () => {
  const teks: Blok[] = [
    { tipe: "judul", teks: "Pool hours" },
    {
      tipe: "tabel",
      kolom: ["Day", "Open"],
      baris: [["Monday", "7 a.m. to 9 p.m."]],
    },
    { tipe: "paragraf", teks: "Bring your student card." },
  ];
  it("marks a quote inside one block", () => {
    expect(tandaiBukti(teks, "your student card")[2]).toEqual({
      tipe: "paragraf",
      teks: "Bring ⟦your student card⟧.",
    });
  });
  it("marks a table row across its cells", () => {
    expect(tandaiBukti(teks, "Monday 7 a.m.")[1]).toMatchObject({
      baris: [["⟦Monday⟧", "⟦7 a.m.⟧ to 9 p.m."]],
    });
  });
  it("leaves the text alone when the quote is not there", () => {
    expect(tandaiBukti(teks, "Sunday")).toEqual(teks);
  });
});
