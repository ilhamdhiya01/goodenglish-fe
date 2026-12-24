import { describe, expect, it } from "vitest";

import { TUJUAN_IBT } from "@/const/simulasi-tujuan.constant";

import { kunciBahasIbt, soalBahasIbt } from "../bahas-ibt";
import { SET_PENUH_IBT } from "../contoh/set-penuh-ibt";
import { SET_IBT, tesSet } from "../daftar-set";
import {
  hasilDari,
  type HasilSimulasi,
  skorPenuh,
  tujuanAktif,
} from "../hasil";
import type { BagianIbt, TugasIbt } from "../ibt.types";
import { nilaiJawabanIbt } from "../nilai-ibt";
import { ringkasanIbt } from "../saran-ibt";
import { kataBerlubang, pecahKata, soalDinilaiIbt } from "../soal-ibt";
import { bagianTes, INFO_TES, jumlahMenit } from "../tes";
import {
  buatUjian,
  type Jawaban,
  mulaiBagian,
  selesaikanBagian,
  tutupYangHabis,
} from "../ujian";

const set = SET_PENUH_IBT;

/** Jawaban dengan jumlah benar ini di modul 1 dan 2; soal tanpa skor semuanya
 * benar. */
const jawaban = (
  bagian: BagianIbt,
  benar: Partial<Record<TugasIbt, [number, number]>>,
): Jawaban => {
  const sisa = structuredClone(benar);
  return Object.fromEntries(
    soalDinilaiIbt(set, bagian, "sulit", {}).map(
      ({ no, k, i, tugas, modul, tanpaSkor }) => {
        const ya = tanpaSkor || sisa[tugas]![modul - 1]-- > 0;
        if (k.tugas === "kata")
          return [no, ya ? pecahKata(kataBerlubang(k)[i]).hilang : "zz"];
        const { kunci } = k.soal[i];
        return [no, ya ? kunci : (kunci + 1) % 4];
      },
    ),
  );
};

// Angka di IbtHasil dan IbtSatuBagian.
const READING = jawaban("reading", {
  kata: [9, 7],
  harian: [3, 0],
  akademik: [4, 3],
});
const LISTENING = jawaban("listening", {
  respons: [6, 2],
  percakapan: [3, 3],
  pengumuman: [3, 0],
  kuliah: [2, 2],
});
const SULIT = { reading: "sulit", listening: "sulit" } as const;

describe("the result mocks", () => {
  it("gives the bands of a full test, without the unscored questions", () => {
    const n = nilaiJawabanIbt(
      set,
      "penuh",
      { reading: READING, listening: LISTENING },
      SULIT,
      4.5,
    );
    expect(n.bagian).toMatchObject([
      { bagian: "reading", jalur: "sulit", benar: 26, jumlah: 35 },
      { bagian: "listening", jalur: "sulit", benar: 21, jumlah: 35 },
    ]);
    expect(n.bagian.map((b) => b.skor)).toEqual([
      [4.5, 5],
      [4, 4.5],
    ]);
    // Band total menunggu Writing dan Speaking.
    expect(n.skor).toBeNull();
    const r = ringkasanIbt(n, true, 4.5);
    expect(r.kalimat).toBe(
      "Target 4,5: Reading sudah tercapai, Listening belum pasti",
    );
    expect(ringkasanIbt(n, true, null).kalimat).toBeNull();
    expect(r.saran!.map((p) => p.teks).join("")).toBe(
      "Paling cepat naik lewat Listening: 21 dari 35 benar, paling banyak salah di Academic Talk.",
    );
    expect(r.sorot).toBe("listening");
  });

  it("splits one section by task and module", () => {
    const n = nilaiJawabanIbt(
      set,
      "listening",
      { listening: LISTENING },
      SULIT,
      4.5,
    );
    expect(n.skor).toEqual([4, 4.5]);
    expect(n.bagian[0].letak).toBe("dalam");
    expect(
      n.bagian[0].perJenis.map(
        (j) => `${j.kelompok}, ${j.jenis} ${j.benar}/${j.jumlah}`,
      ),
    ).toEqual([
      "Choose a Response, Modul 1 6/8",
      "Conversation, Modul 1 3/4",
      "Announcement, Modul 1 3/4",
      "Academic Talk, Modul 1 2/4",
      "Choose a Response, Modul 2 2/3",
      "Conversation, Modul 2 3/4",
      "Academic Talk, Modul 2 2/8",
    ]);
    const r = ringkasanIbt(n, false, 4.5);
    expect(r.kalimat).toBe("Batas atasnya menyentuh target");
    expect(r.saran!.map((p) => p.teks).join("")).toBe(
      "Paling banyak salah di Academic Talk. Catat dulu garis besarnya sambil mendengarkan.",
    );
    expect(r.sorot).toBe("Academic Talk");
  });
});

it("has a tip for every task", () => {
  const isi = (["reading", "listening"] as const).flatMap((b) =>
    (["mudah", "sulit"] as const).flatMap((jalur) =>
      soalDinilaiIbt(set, b, jalur, {}).map((s) => ({ b, jalur, s })),
    ),
  );
  for (const { b, jalur, s } of isi) {
    // Hanya jenis ini yang salah.
    const jawab = Object.fromEntries(
      soalDinilaiIbt(set, b, jalur, {}).flatMap(({ no, k, i, tugas }) =>
        tugas === s.tugas
          ? []
          : [
              [
                no,
                k.tugas === "kata"
                  ? pecahKata(kataBerlubang(k)[i]).hilang
                  : k.soal[i].kunci,
              ],
            ],
      ),
    );
    const n = nilaiJawabanIbt(set, b, { [b]: jawab }, { [b]: jalur }, null);
    const { saran, kalimat } = ringkasanIbt(n, false, null);
    expect(kalimat).toBeNull();
    expect(saran!.at(-1)!.teks).toMatch(/^\. [A-Z].+\.$/);
  }
});

it("gives the lowest band when nothing was answered, and no advice when all is right", () => {
  const kosong = nilaiJawabanIbt(
    set,
    "reading",
    {},
    { reading: "mudah" },
    null,
  );
  expect(kosong.skor).toEqual([1, 1.5]);
  expect(kosong.bagian[0]).toMatchObject({ benar: 0, kosong: 35, jumlah: 35 });
  const penuh = jawaban("reading", {
    kata: [99, 99],
    harian: [99, 99],
    akademik: [99, 99],
  });
  const semua = nilaiJawabanIbt(set, "reading", { reading: penuh }, SULIT, 6);
  expect(semua.skor).toEqual([5.5, 6]);
  expect(ringkasanIbt(semua, false, 6).saran).toBeNull();
});

describe("the stored result", () => {
  const T = 1_800_000_000_000;
  const ujian = () => {
    let u = mulaiBagian(buatUjian(set.id, "reading"), set, T);
    u.bagian.reading!.jawaban = Object.fromEntries(
      Object.entries(READING).filter(([no]) => +no <= 35),
    );
    expect(hasilDari(set, u)).toBeNull();
    u = tutupYangHabis(u, T + 9e6);
    expect(hasilDari(set, u)).toBeNull();
    u = mulaiBagian(u, set, T + 9e6);
    return selesaikanBagian(u, "reading", T + 9.1e6, null, 2);
  };

  it("keeps the path and the number of scored answers", () => {
    const h = hasilDari(set, ujian())!;
    expect(h).toMatchObject({
      id: `contoh-ibt-2:reading:${T}`,
      tes: "ibt",
      jalur: { reading: "sulit" },
      mulai: T,
      selesai: T + 9.1e6,
      benar: { reading: 16 },
    });
    expect(h).not.toHaveProperty("versi");
    expect(skorPenuh({ ...h, mode: "penuh" })).toBeNull();
  });

  it("explains every question that was done, with the unscored ones marked", () => {
    const hasil: HasilSimulasi = hasilDari(set, ujian())!;
    const soal = soalBahasIbt(set, hasil);
    expect(soal).toHaveLength(50);
    expect(soal.filter((s) => s.tanpaSkor)).toHaveLength(15);
    expect(soal[0]).toMatchObject({
      no: 1,
      letak: "Reading, Modul 1",
      jawab: "ve",
      benar: true,
    });
    expect(kunciBahasIbt(soal[1])).toBe("“small”");
    expect(soal[45]).toMatchObject({
      no: 46,
      letak: "Reading, Modul 2",
      tugas: "akademik",
      jawab: undefined,
      benar: false,
    });
    expect(kunciBahasIbt(soal[45])).toBe("A");
  });
});

it("is in the app, with the size and time of the real test", () => {
  expect(tesSet("contoh-ibt")).toBe("ibt");
  expect(SET_IBT.map((s) => s.id)).toEqual(["ibt-1", "ibt-2", "ibt-3"]);
  expect(jumlahMenit(bagianTes("ibt"))).toBe(90);
  expect(INFO_TES.ibt.bagian.map((b) => [b.id, b.soal])).toEqual([
    ["reading", 50],
    ["listening", 47],
    ["writing", 12],
    ["speaking", 11],
  ]);
});

it("has the goals of the mock", () => {
  expect(TUJUAN_IBT.map((t) => [t.label, t.target])).toEqual([
    ["S2 luar negeri", 4.5],
    ["S3 luar negeri", 5],
    ["S2 atau S3 dalam negeri", 4],
    ["Latihan saja", null],
  ]);
  expect(
    tujuanAktif({ id: "dalam-negeri", isi: null, diubah: 1 }, TUJUAN_IBT),
  ).toEqual({ label: "S2 atau S3 dalam negeri", target: 4 });
});
