import { describe, expect, it } from "vitest";

import {
  alasanBahas,
  alasanKetikan,
  letakBukti,
  letakBuktiNaskah,
  soalBahasIelts,
} from "../bahas-ielts";
import { SET_KECIL_IELTS } from "../contoh/set-contoh-ielts";
import type { HasilSimulasi, Versi } from "../data";
import type { PotonganDengar } from "../ielts.types";
import { teksPolos } from "../soal-ielts";
import { buatSetIelts } from "./buat-set-ielts";

const hasil = (
  versi: Versi,
  jawaban: HasilSimulasi["jawaban"] = {},
): HasilSimulasi => ({
  id: "x",
  tes: "ielts",
  set: SET_KECIL_IELTS.id,
  mode: "penuh",
  versi,
  mulai: 1,
  selesai: 2,
  jawaban,
  benar: {},
});

describe.each<Versi>(["academic", "umum"])("the %s questions", (versi) => {
  const set = buatSetIelts();
  const semua = soalBahasIelts(set, hasil(versi));

  it("cover all 80 numbers, with the source each one is about", () => {
    expect(semua.flatMap((s) => s.nomor)).toHaveLength(80);
    for (const s of semua) {
      expect(!!s.rekaman).toBe(s.bagian === "listening");
      expect(!!s.teks).toBe(s.bagian === "reading");
    }
  });

  it("find every piece of evidence in the text", () => {
    for (const s of semua.filter((x) => x.teks)) {
      const { bukti } = alasanBahas(s);
      const letak = letakBukti(s, s.teks!);
      expect(letak.length, `soal ${s.nomor}`).toBe(bukti.length);
      const polos = teksPolos(s.teks!);
      expect(letak.map((l) => polos.slice(l.mulai, l.akhir)).sort()).toEqual(
        [...bukti].sort(),
      );
    }
  });
});

it("counts each number of a pair on its own", () => {
  const cari = (jawaban: HasilSimulasi["jawaban"]) =>
    soalBahasIelts(SET_KECIL_IELTS, hasil("academic", jawaban)).find(
      (s) => s.k.bentuk === "dua",
    )!;
  const { k, nomor, bagian } = cari({});
  if (k.bentuk !== "dua") throw new Error("bukan pilih dua");
  expect(cari({}).salah).toBe(2);
  const satu = cari({ [bagian]: { [nomor[1]]: k.kunci[0] } });
  expect(satu.salah).toBe(1);
  expect(satu.jawab).toEqual([undefined, k.kunci[0]]);
});

it("marks quotes in the script line that has them", () => {
  const naskah: PotonganDengar["naskah"] = [
    { oleh: "Man", teks: "It is free." },
    { oleh: "Woman", teks: "Then I will come. It is free." },
  ];
  expect(letakBuktiNaskah(naskah, ["I will come"])).toEqual([
    [],
    [{ mulai: 5, akhir: 16 }],
  ]);
});

it("tells a word limit apart from a wrong word", () => {
  const k = soalBahasIelts(SET_KECIL_IELTS, hasil("academic")).find(
    (s) => s.k.bentuk === "isian",
  )!.k;
  if (k.bentuk !== "isian") throw new Error("bukan isian");
  expect(alasanKetikan(k, "salah")).toMatch(/Salah eja/);
  expect(alasanKetikan(k, "red green blue black white")).toMatch(
    /^Melewati batas/,
  );
});
