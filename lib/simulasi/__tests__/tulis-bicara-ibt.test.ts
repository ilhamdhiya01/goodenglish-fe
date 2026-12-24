import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_IBT, SET_KECIL_IBT } from "../contoh/set-contoh-ibt";
import { SET_PENUH_IBT } from "../contoh/set-penuh-ibt";
import type {
  HasilSimulasi,
  NilaiBicaraIbt,
  NilaiTulisIbt,
  Tes,
} from "../data";
import { bacaData, bicaraIbtUtuh, gabungSimulasi, tulisIbtUtuh } from "../data";
import { hasilDari, skorPenuh } from "../hasil";
import type { SetIbt, SoalSusun } from "../ibt.types";
import { buatJadwalIbt, periksaAudioIbt } from "../jadwal-ibt";
import { type NilaiAiIbt, nilaiJawabanIbt, nilaiTugasIbt } from "../nilai-ibt";
import { mintaSpeakingIbt, mintaWritingIbt, tugasHasil } from "../penilaian";
import { periksaSetIbt, soalKembarIbt } from "../periksa-ibt";
import { ringkasanIbt } from "../saran-ibt";
import { BAND_AI_IBT_TERUJI, bandAiIbt } from "../skor-ibt";
import {
  bacaSusunan,
  detikUlang,
  nilaiSusun,
  soalBicaraIbt,
  waktuTulisIbt,
} from "../tulis-bicara-ibt";
import {
  bacaUjian,
  buatUjian,
  jawab,
  keadaan,
  lanjutSusun,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  sudahSelesai,
  TANPA_BATAS,
  tutupYangHabis,
  type Ujian,
} from "../ujian";
import { buatSetIbt, lamaIbt } from "./buat-set-ibt";

const T = 1_800_000_000_000;
const s = (detik: number) => T + detik * 1000;
/** Writing 90, 60, dan 60 detik. */
const set = SET_KECIL_IBT;
const mulai = (mode: Mode) => mulaiBagian(buatUjian(set.id, mode), set, T);
const reload = (u: Ujian) => bacaUjian(JSON.parse(JSON.stringify(u)));
const benar = ({ potongan }: SoalSusun) => potongan.map((_, i) => i).join("");

describe("Build a Sentence", () => {
  const soal: SoalSusun = {
    no: 1,
    tanya: "?",
    potongan: ["the coffee", "was", "good", "but", "the music", "was", "loud"],
    acak: [0, 2, 1, 3, 4, 5, 6],
    lain: [[4, 5, 6, 3, 0, 1, 2]],
    akhir: ".",
    bahas: "x",
  };
  it("is right only when the whole order is right", () => {
    expect(nilaiSusun(soal, "0123456")).toBe(true);
    expect(nilaiSusun(soal, "012345")).toBe(false);
    expect(nilaiSusun(soal, "0123465")).toBe(false);
    expect(nilaiSusun(soal, undefined)).toBe(false);
  });
  it("takes another listed order, and equal pieces in either place", () => {
    expect(nilaiSusun(soal, "4563012")).toBe(true);
    expect(nilaiSusun(soal, "0523416")).toBe(true);
    expect(nilaiSusun(soal, "4163052")).toBe(true);
  });
  it("stores only an order of different pieces", () => {
    expect(bacaSusunan("201")).toBe("201");
    for (const x of ["", "11", "7", "a", "0123456789", 12, null])
      expect(bacaSusunan(x)).toBeUndefined();
  });
});

describe("Writing clocks", () => {
  it("are 6, 7 and 10 minutes, 23 together", () => {
    const asli = { ...SET_PENUH_IBT };
    delete asli.waktu;
    expect(waktuTulisIbt(asli)).toEqual([360_000, 420_000, 600_000]);
  });

  it("start with the task, and don't pass time on", () => {
    let u = mulai("writing");
    expect(keadaan(u, s(10))).toEqual({
      status: "berjalan",
      bagian: "writing",
      tahap: 1,
      sisa: 80_000,
    });
    u = selesaikanBagian(u, "writing", s(20), null, 1);
    expect(keadaan(u, s(20))).toMatchObject({ tahap: 2, sisa: 60_000 });
    expect(reload(u)).toEqual(u);
    // Habis sendiri: tugas ketiga mulai tepat saat itu.
    u = tutupYangHabis(u, s(95));
    expect(keadaan(u, s(95))).toMatchObject({ tahap: 3, sisa: 45_000 });
    u = selesaikanBagian(u, "writing", s(100), null, 3);
    expect(sudahSelesai(u)).toBe(true);
    expect(u.bagian.writing!.ditutup).toBe(s(100));
  });

  it("go on while the app is closed", () => {
    const u = mulai("writing");
    expect(keadaan(reload(u)!, s(155))).toMatchObject({
      tahap: 3,
      sisa: 55_000,
    });
    const habis = tutupYangHabis(reload(u)!, s(9999));
    expect(habis.bagian.writing!.ditutup).toBe(s(210));
    expect(keadaan(habis, s(9999))).toEqual({ status: "selesai" });
  });

  it("aren't extended by a clock that was set back", () => {
    const u = selesaikanBagian(mulai("writing"), "writing", s(50), null, 1);
    const lagi = selesaikanBagian(u, "writing", s(10), null, 2);
    expect(lagi.bagian.writing!.selesai).toBe(s(110));
    expect(keadaan(lagi, s(10))).toMatchObject({ tahap: 3, sisa: 60_000 });
  });

  it("ignore a late confirmation for a task that is closed", () => {
    const u = selesaikanBagian(mulai("writing"), "writing", s(50), null, 1);
    expect(selesaikanBagian(u, "writing", s(51), null, 1)).toBe(u);
    expect(selesaikanBagian(u, "writing", s(51))).toBe(u);
  });
});

describe("Writing answers", () => {
  it("only go to the open question, and never back", () => {
    let u = jawab(mulai("writing"), "writing", 1, "120", s(1));
    expect(jawab(u, "writing", 2, "01", s(1))).toBe(u);
    expect(jawab(u, "writing", 11, "Dear", s(1))).toBe(u);
    u = lanjutSusun(u, 1, s(2));
    // Ditekan dua kali
    expect(lanjutSusun(u, 1, s(2))).toBe(u);
    expect(jawab(u, "writing", 1, "0", s(3))).toBe(u);
    u = jawab(u, "writing", 2, "01", s(3));
    expect(reload(u)).toEqual(u);
    expect(u.bagian.writing).toMatchObject({
      tulis: { no: 2 },
      jawaban: { 1: "120", 2: "01" },
    });
    u = jawab(u, "writing", 2, null, s(4));
    expect(u.bagian.writing!.jawaban).toEqual({ 1: "120" });
  });

  it("don't leave the tenth sentence without closing the task", () => {
    let u = mulai("writing");
    for (let no = 1; no <= 9; no++) u = lanjutSusun(u, no, s(1));
    expect(u.bagian.writing!.tulis!.no).toBe(10);
    expect(lanjutSusun(u, 10, s(2))).toBe(u);
    u = selesaikanBagian(u, "writing", s(3), null, 1);
    u = jawab(u, "writing", 11, "Dear Ms. Alvarez,\n\nI", s(4));
    expect(lanjutSusun(u, 11, s(5))).toBe(u);
    u = selesaikanBagian(u, "writing", s(6), null, 2);
    expect(jawab(u, "writing", 11, "", s(7))).toBe(u);
    u = jawab(u, "writing", 12, "I think", s(7));
    expect(reload(u)!.bagian.writing!.jawaban).toEqual({
      11: "Dear Ms. Alvarez,\n\nI",
      12: "I think",
    });
  });

  it("are dropped when broken, and the section when its clock is", () => {
    const u = mulai("writing");
    const c = u.bagian.writing!;
    const dengan = (x: object) =>
      bacaUjian({ ...u, bagian: { writing: { ...c, ...x } } });
    expect(
      dengan({ jawaban: { 1: "Dear", 2: "10", 11: 3, 12: "ok" } })!.bagian
        .writing!.jawaban,
    ).toEqual({ 2: "10", 12: "ok" });
    const tulis = c.tulis!;
    for (const x of [
      undefined,
      { ...tulis, no: 0 },
      { ...tulis, no: 13 },
      { ...tulis, lama: [1, 0, 1] },
      { ...tulis, lama: [1, 1] },
      { ...tulis, mulai: "x" },
    ])
      expect(dengan({ tulis: x })).toBeNull();
  });
});

describe("Speaking", () => {
  it("records 8, 10 or 12 seconds by the length of the sentence", () => {
    const n = (kata: number) => detikUlang(Array(kata).fill("a").join(" "));
    expect([4, 8, 9, 13, 14, 20].map(n)).toEqual([8, 8, 10, 10, 12, 12]);
  });
  it("has 7 sentences and 4 questions, numbered 1–11", () => {
    const soal = soalBicaraIbt(buatSetIbt());
    expect(soal.map((x) => x.no)).toEqual(
      Array.from({ length: 11 }, (_, i) => i + 1),
    );
    expect(soal.map((x) => x.detik)).toEqual([
      8, 8, 8, 10, 10, 12, 12, 45, 45, 45, 45,
    ]);
    expect(soal[3]).toMatchObject({ tugas: "ulang", ke: 4, dari: 7 });
    expect(soal[8]).toMatchObject({ tugas: "wawancara", ke: 2, dari: 4 });
  });
  it("has no clock of its own, and never takes a second recording", () => {
    let u = mulai("speaking");
    expect(u.bagian.speaking!.selesai).toBe(TANPA_BATAS);
    u = jawab(u, "speaking", 1, 6, s(9));
    expect(jawab(u, "speaking", 1, 8, s(30))).toBe(u);
    expect(jawab(u, "speaking", 1, null, s(30))).toBe(u);
    expect(reload(u)!.bagian.speaking!.jawaban).toEqual({ 1: 6 });
    u = selesaikanBagian(u, "speaking", s(9e6));
    expect(sudahSelesai(u)).toBe(true);
  });
});

/** Ujian penuh dengan Reading dan Listening yang sudah ditutup. */
const duaBagian = (): Ujian => {
  const c = {
    mulai: T,
    selesai: s(100),
    ditutup: s(100),
    terlihat: T,
    jawaban: {},
    modul: {
      akhir1: 14,
      tutup1: s(50),
      dua: { jalur: "mudah", mulai: s(60) },
      next: {},
    },
  };
  return bacaUjian({
    set: set.id,
    mode: "penuh",
    bagian: { reading: c, listening: c },
  })!;
};

it("goes on to Writing and Speaking, also in a test that was started before they existed", () => {
  let u = duaBagian();
  expect(keadaan(u, s(200))).toEqual({ status: "siap", bagian: "writing" });
  u = mulaiBagian(u, set, s(200));
  u = tutupYangHabis(u, s(900));
  expect(keadaan(u, s(900))).toEqual({ status: "siap", bagian: "speaking" });
  u = selesaikanBagian(mulaiBagian(u, set, s(900)), "speaking", s(950));
  expect(hasilDari(set, u)).toMatchObject({
    mode: "penuh",
    selesai: s(950),
    benar: { reading: 0, listening: 0, writing: 0 },
  });
});

// ── Skor ────────────────────────────────────────────────────────────────────

const kriteria = [{ id: "isi", catatan: "x" }];
const tulis = (nilai: number): NilaiTulisIbt => ({
  nilai,
  kriteria,
  contoh: null,
  dinilai: 1,
});
const bicara = (ulang: number, tanya: number): NilaiBicaraIbt => ({
  soal: Array.from({ length: 11 }, (_, i) => ({
    nomor: i + 1,
    nilai: i < 7 ? ulang : tanya,
  })),
  kriteria,
  contoh: null,
  dinilai: 1,
});
/** Angka di mock IbtHasil. */
const MOCK: NilaiAiIbt = {
  email: tulis(4),
  discussion: tulis(3),
  "speaking-ibt": bicara(4, 3),
};
const SUSUN_8 = Object.fromEntries(
  SET_PENUH_IBT.writing.susun.slice(0, 8).map((x) => [x.no, benar(x)]),
);
const JAWABAN = { reading: {}, listening: {}, writing: SUSUN_8, speaking: {} };
const SULIT = { reading: "sulit", listening: "sulit" } as const;

describe("bands", () => {
  it.each([
    ["writing", 20, [5.5, 6]],
    ["writing", 19, [5.5, 6]],
    ["writing", 18, [5, 5.5]],
    ["writing", 17, [4.5, 5]],
    ["writing", 15, [4, 4.5]],
    ["writing", 13, [3.5, 4]],
    ["writing", 0, [1, 1.5]],
    // Tepat 30%.
    ["writing", 6, [2.5, 3]],
    ["writing", 5, [2, 2.5]],
    ["speaking", 55, [5.5, 6]],
    ["speaking", 53, [5.5, 6]],
    ["speaking", 52, [5, 5.5]],
    ["speaking", 48, [5, 5.5]],
    ["speaking", 47, [4.5, 5]],
    ["speaking", 43, [4.5, 5]],
    ["speaking", 42, [4, 4.5]],
    ["speaking", 40, [4, 4.5]],
    ["speaking", 37, [4, 4.5]],
    ["speaking", 36, [3.5, 4]],
    ["speaking", 30, [3.5, 4]],
    ["speaking", 29, [3, 3.5]],
    ["speaking", 24, [3, 3.5]],
    ["speaking", 23, [2.5, 3]],
    ["speaking", 17, [2.5, 3]],
    ["speaking", 16, [2, 2.5]],
    ["speaking", 10, [2, 2.5]],
    ["speaking", 9, [1.5, 2]],
    ["speaking", 4, [1.5, 2]],
    ["speaking", 3, [1, 1.5]],
  ] as const)("%s %i", (bagian, nilai, band) => {
    expect(bandAiIbt(bagian, nilai)).toEqual(band);
  });
});

describe("the score", () => {
  const nilai = (mode: Mode, ai: NilaiAiIbt, teruji?: boolean) =>
    nilaiJawabanIbt(SET_PENUH_IBT, mode, JAWABAN, SULIT, 4.5, ai, teruji);

  it("isn't shown until the scorer is proven, except Build a Sentence", () => {
    expect(BAND_AI_IBT_TERUJI).toBe(false);
    const n = nilai("penuh", MOCK);
    expect(n.skor).toBeNull();
    expect(n.ai).toEqual([
      {
        bagian: "writing",
        susun: { benar: 8, jumlah: 10 },
        skor: null,
        letak: null,
      },
      { bagian: "speaking", skor: null, letak: null },
    ]);
    expect(nilaiTugasIbt(MOCK)).toEqual({
      email: null,
      discussion: null,
      ulang: null,
      wawancara: null,
    });
  });

  it("matches the result mock once it is", () => {
    const n = nilai("penuh", MOCK, true);
    expect(n.ai.map((b) => b.skor)).toEqual([
      [4, 4.5],
      [4, 4.5],
    ]);
    // Reading dan Listening kosong di jalur sulit: 3,5–4.
    expect(n.skor).toEqual([4, 4.5]);
    expect(nilaiTugasIbt(MOCK, true)).toEqual({
      email: 4,
      discussion: 3,
      ulang: 4,
      wawancara: 3,
    });
    expect(nilai("writing", MOCK, true)).toMatchObject({
      skor: [4, 4.5],
      ai: [{ letak: "dalam" }],
    });
  });

  it("waits for every task", () => {
    const { email, discussion } = MOCK;
    expect(nilai("penuh", { email, discussion }, true).skor).toBeNull();
    expect(nilai("writing", { email }, true).skor).toBeNull();
    expect(nilaiTugasIbt({}, true).wawancara).toBeNull();
  });

  it("has no advice to give from Writing or Speaking alone", () => {
    expect(ringkasanIbt(nilai("writing", {}), false, 4.5)).toEqual({
      kalimat: null,
      saran: null,
      sorot: null,
    });
  });
});

const hasil = (x: Partial<HasilSimulasi> = {}): HasilSimulasi => ({
  id: "a",
  tes: "ibt",
  set: SET_PENUH_IBT.id,
  mode: "penuh",
  jalur: SULIT,
  mulai: 1,
  selesai: 2,
  jawaban: JAWABAN,
  benar: { reading: 26, listening: 21, writing: 8 },
  ...x,
});
/** Dari sebelum Writing dan Speaking ada. */
const LAMA = hasil({
  jawaban: { reading: {}, listening: {} },
  benar: { reading: 26, listening: 21 },
});

describe("stored results", () => {
  it("give the total of the mock, only when proven", () => {
    expect(skorPenuh(hasil(), MOCK)).toBeNull();
    expect(skorPenuh(hasil(), MOCK, true)).toEqual([4, 4.5]);
  });

  it("stay readable without Writing and Speaking", () => {
    expect(bacaData({ hasil: [LAMA] }).hasil).toEqual([LAMA]);
    expect(skorPenuh(LAMA, {}, true)).toBeNull();
    expect(tugasHasil(LAMA)).toEqual([]);
    const n = nilaiJawabanIbt(
      SET_PENUH_IBT,
      "penuh",
      LAMA.jawaban,
      SULIT,
      4.5,
      {},
      true,
    );
    expect(n.ai).toEqual([]);
    expect(n.skor).toBeNull();
  });

  it("keep the iBT scores next to the IELTS ones, and drop broken ones", () => {
    const ielts = { band: 6, kriteria: [{ id: "a", band: 6, catatan: "x" }] };
    const nilaiAi = {
      a: { ...MOCK, "writing-1": { ...ielts, contoh: null, dinilai: 1 } },
      b: {
        email: { ...tulis(4), nilai: 6 },
        discussion: { ...tulis(4), dinilai: "x" },
        "speaking-ibt": { ...bicara(1, 1), soal: [] },
      },
    };
    const d = bacaData({ hasil: [], nilaiAi });
    expect(d.nilaiAi).toEqual({ a: nilaiAi.a, b: {} });
    // Yang disimpan tetap utuh, dan nilai yang lebih dulu dipakai.
    expect(
      gabungSimulasi(
        { nilaiAi: { a: { email: { ...tulis(5), dinilai: 0 } } } },
        { nilaiAi },
      ).nilaiAi,
    ).toEqual({
      ...nilaiAi,
      a: { ...nilaiAi.a, email: { ...tulis(5), dinilai: 0 } },
    });
  });

  it("know an answer of the scorer they can show", () => {
    expect(tulisIbtUtuh(tulis(0))).toBe(true);
    expect(tulisIbtUtuh(bicara(1, 1))).toBe(false);
    expect(bicaraIbtUtuh(bicara(0, 5))).toBe(true);
    expect(bicaraIbtUtuh(tulis(3))).toBe(false);
    expect(tulisIbtUtuh({ ...tulis(3), kriteria: [] })).toBe(false);
    expect(tulisIbtUtuh(null)).toBe(false);
  });
});

// ── Penilai ─────────────────────────────────────────────────────────────────

describe("requests to the scorer", () => {
  it.each<[Mode, string[]]>([
    ["penuh", ["email", "discussion", "speaking-ibt"]],
    ["writing", ["email", "discussion"]],
    ["speaking", ["speaking-ibt"]],
    ["reading", []],
  ])("in %s", (mode, tugas) => {
    expect(tugasHasil(hasil({ mode }))).toEqual(tugas);
  });
  it.each<Tes>(["itp", "toeic"])("aren't made for %s", (tes) => {
    expect(tugasHasil(hasil({ tes }))).toEqual([]);
  });

  it("send the whole email task and the whole discussion", () => {
    const h = hasil({ jawaban: { writing: { 11: "Dear", 12: "I think" } } });
    expect(mintaWritingIbt(set, h, "email")).toEqual({
      tugas: "email",
      soal: [
        "You borrowed a camera from the campus media centre for a class project. Today you noticed that the battery cover is missing.",
        "Write an email to Ms. Alvarez, who runs the centre. In your email, do the following:",
        "- Explain what you found",
        "- Say what you have already tried",
        "- Ask what you should do next",
      ].join("\n"),
      jawaban: "Dear",
    });
    const d = mintaWritingIbt(set, h, "discussion");
    expect(d).toMatchObject({ tugas: "discussion", jawaban: "I think" });
    for (const x of ["city planning", "Dr. Okafor: This", "Lena: I", "Marco: "])
      expect(d.soal).toContain(x);
    expect(mintaWritingIbt(set, LAMA, "email").jawaban).toBe("");
  });

  it("send recordings by question number, and name the lost ones", () => {
    const b = new Blob(["x"]);
    const h = hasil({ jawaban: { speaking: { 1: 5, 2: 0, 8: 40 } } });
    const minta = mintaSpeakingIbt(
      set,
      h,
      new Map([
        [1, b],
        [2, b],
      ]),
    );
    expect(minta.soal).toHaveLength(11);
    expect(minta.soal[0]).toEqual({
      jenis: "ulang",
      teks: "Welcome to the museum.",
      detik: 5,
    });
    expect(minta.soal[7]).toMatchObject({ jenis: "wawancara", detik: 0 });
    expect(minta.rekaman).toEqual([{ no: 1, isi: b }]);
    expect(minta.hilang).toEqual([8]);
  });
});

// ── Pemeriksa ───────────────────────────────────────────────────────────────

describe("the set checker", () => {
  const rusak = (ubah: (s: SetIbt) => void) => {
    const x = structuredClone(buatSetIbt());
    ubah(x);
    return periksaSetIbt(x).join("\n");
  };
  const satu = (x: SetIbt) => x.writing.susun[0];

  it("has nothing against the sample Writing and Speaking", () => {
    const x = {
      ...buatSetIbt(),
      writing: set.writing,
      speaking: set.speaking,
    };
    expect(periksaSetIbt(x)).toEqual([]);
  });

  it.each<[string, string, (s: SetIbt) => void]>([
    [
      "number of sentences",
      "9 soal, harus 10",
      (x) => void x.writing.susun.pop(),
    ],
    ["numbering", "bernomor urut", (x) => (satu(x).no = 2)],
    [
      "number of pieces",
      "3 potongan, harus 4–7",
      (x) => (satu(x).potongan.length = 3),
    ],
    [
      "display order",
      "acak harus memuat",
      (x) => (satu(x).acak = [0, 1, 2, 3, 3]),
    ],
    [
      "display order out of range",
      "acak harus memuat",
      (x) => (satu(x).acak = [0, 1, 2, 3, 9]),
    ],
    [
      "already in order",
      "sudah urut benar",
      (x) => (satu(x).acak = [0, 1, 2, 3, 4]),
    ],
    [
      "already in another right order",
      "sudah urut benar",
      (x) => (satu(x).lain = [satu(x).acak]),
    ],
    [
      "in order through equal pieces",
      "sudah urut benar",
      (x) => {
        satu(x).potongan = ["a", "b", "a", "c", "d"];
        satu(x).acak = [2, 1, 0, 3, 4];
      },
    ],
    [
      "another order that says the same",
      "kalimatnya sama",
      (x) => {
        satu(x).potongan = ["a", "b", "a", "c", "d"];
        satu(x).lain = [[2, 1, 0, 3, 4]];
      },
    ],
    [
      "broken other order",
      "urutan lain harus",
      (x) => (satu(x).lain = [[0, 1]]),
    ],
    [
      "end mark in a piece",
      "bertanda baca akhir",
      (x) => (satu(x).potongan[4] = "home."),
    ],
    [
      "email instruction",
      "Email: perintahnya",
      (x) => (x.writing.email.perintah = "Write an email."),
    ],
    [
      "empty point",
      "Email: harus 3 poin",
      (x) => (x.writing.email.poin[1] = " "),
    ],
    [
      "email length",
      "Email, situasi: 2 kata",
      (x) => (x.writing.email.situasi = "Too short."),
    ],
    [
      "post length",
      "Diskusi, Ann: 1 kata",
      (x) => (x.writing.diskusi.siswa[0].teks = "Yes."),
    ],
    [
      "names",
      "nama berbeda",
      (x) => (x.writing.diskusi.siswa[0].nama = "Dr. Lee"),
    ],
    [
      "sentence order",
      "makin panjang",
      (x) =>
        (x.speaking.ulang.soal[0].teks = x.speaking.ulang.soal[6].teks + " a"),
    ],
    [
      "sentence length",
      "Listen and Repeat 7: 25 kata",
      (x) =>
        (x.speaking.ulang.soal[6].teks = Array(25)
          .fill(0)
          .map((_, i) => `w${i}`)
          .join(" ")),
    ],
    [
      "number of questions",
      "Take an Interview: 3 soal, harus 4",
      (x) => void x.speaking.wawancara.soal.pop(),
    ],
    [
      "audio names",
      "audionya harus u1.mp3–u7.mp3",
      (x) => (x.speaking.ulang.soal[1].audio = "u1.mp3"),
    ],
  ])("rejects %s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });

  it("finds repeats inside a set and across sets", () => {
    expect(
      rusak((x) => (x.writing.susun[1].potongan = satu(x).potongan)),
    ).toContain("Kembar");
    const [a, b] = [buatSetIbt("ibt-a"), buatSetIbt("ibt-b")];
    expect(soalKembarIbt([a, b])).toEqual([]);
    b.speaking.wawancara.soal[2] = a.speaking.wawancara.soal[0];
    expect(soalKembarIbt([a, b])).toHaveLength(1);
  });

  it("needs all the audio", () => {
    const x = buatSetIbt();
    const lama = lamaIbt(x);
    delete lama["u3.mp3"];
    expect(periksaAudioIbt(x, lama).join()).toContain("u3.mp3");
    expect(() => buatJadwalIbt(set, LAMA_CONTOH_IBT)).not.toThrow();
  });
});
