import { describe, expect, it } from "vitest";

import { SET_KECIL_IBT } from "../contoh/set-contoh-ibt";
import { SET_PENUH_IBT } from "../contoh/set-penuh-ibt";
import type {
  KelompokAkademik,
  KelompokHarian,
  KelompokKata,
  KelompokRekaman,
  KelompokRespons,
  SetIbt,
} from "../ibt.types";
import { periksaSetIbt, soalKembarIbt } from "../periksa-ibt";
import { buatSetIbt } from "./buat-set-ibt";

/** Masalah setelah satu bagian dirusak. */
const rusak = (ubah: (s: SetIbt) => void) => {
  const s = structuredClone(buatSetIbt());
  ubah(s);
  return periksaSetIbt(s).join("\n");
};
const kata = (s: SetIbt) => s.reading.modul1[0] as KelompokKata;
const harian = (s: SetIbt) => s.reading.modul1[2] as KelompokHarian;
const akademik = (s: SetIbt) => s.reading.sulit[1] as KelompokAkademik;
const respons = (s: SetIbt) => s.listening.modul1[0] as KelompokRespons;
const percakapan = (s: SetIbt) => s.listening.modul1[12] as KelompokRekaman;
const pengumuman = (s: SetIbt) => s.listening.mudah[9] as KelompokRekaman;
const kuliah = (s: SetIbt) => s.listening.sulit[5] as KelompokRekaman;

/** Paragraf yang diperiksa aturan lubangnya saja; kalimat akhirnya menambah
 * panjangnya. */
const paragraf = (isi: string) =>
  rusak(
    (s) =>
      (kata(s).paragraf = `${isi} ${"More words follow here. ".repeat(15)}`),
  );

it("accepts a well-formed set", () => {
  expect(periksaSetIbt(buatSetIbt())).toEqual([]);
});

it("accepts Daily Life as the extra unscored group", () => {
  expect(
    rusak((s) => {
      const extra = structuredClone(s.reading.mudah.slice(1));
      extra.forEach((k) => (k.tanpaSkor = true));
      s.reading.modul1.splice(5, 1);
      s.reading.modul1.splice(4, 0, ...extra);
    }),
  ).not.toMatch(/tanpa skor|berskor|harus urut read/);
});

it("rejects the sample sets, which are not for release", () => {
  expect(periksaSetIbt(SET_KECIL_IBT)).not.toEqual([]);
  expect(periksaSetIbt(SET_PENUH_IBT).join()).toContain("Waktu");
});

it("finds nothing but size, order, spread and repeats wrong in the sample sets", () => {
  const wajar =
    /^Waktu|soal, harus|kata, harus|soal berskor|soal tanpa skor|nomor soal harus|kunci [A-D]|^Kembar|dipakai lebih|terpanjang/;
  for (const set of [SET_KECIL_IBT, SET_PENUH_IBT])
    expect(periksaSetIbt(set).filter((m) => !wajar.test(m))).toEqual([]);
});

describe("counts and numbers", () => {
  it.each<[string, string, (s: SetIbt) => void]>([
    [
      "scored questions per type",
      "Reading modul 1: 0 soal berskor Complete the Words, harus 10",
      (s) => (kata(s).tanpaSkor = true),
    ],
    [
      "unscored questions per type",
      "Listening modul 1: 3 soal tanpa skor Choose a Response, harus 4",
      (s) => delete s.listening.modul1[8].tanpaSkor,
    ],
    [
      "unscored questions in module 2",
      "Reading modul 2 sulit: soal tanpa skor di luar Complete the Words harus 0",
      (s) => (akademik(s).tanpaSkor = true),
    ],
    [
      "type that doesn't belong to the path",
      "Listening modul 2 mudah: 4 soal berskor Academic Talk, harus 0",
      (s) => s.listening.mudah.push(kuliah(s)),
    ],
    [
      "questions per group",
      "Daily Life 21–21: 1 soal, harus 2–3",
      (s) => harian(s).soal.pop(),
    ],
    [
      "numbering",
      "Listening modul 2 sulit: nomor soal harus urut mulai 33",
      (s) => (kuliah(s).soal[0].no = 1),
    ],
    [
      "order of the types",
      "Listening modul 1: jenis tugasnya harus urut",
      (s) => s.listening.modul1.reverse(),
    ],
    [
      "own time",
      "Waktu",
      (s) => (s.waktu = structuredClone(SET_KECIL_IBT.waktu)),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

describe("Complete the Words", () => {
  const AWAL = "It starts here.";
  it("accepts every second word from the second sentence", () => {
    expect(
      paragraf(
        `${AWAL} We [saw] two [birds] and [then] some [more] of [them] near [the] old [stone] bridge [where] boats [stop] every [day] now.`,
      ),
    ).toBe("");
  });
  it("doesn't count one-letter words, numbers, hyphens and apostrophes", () => {
    expect(
      paragraf(
        `${AWAL} In 1920 a [man] saw [two] well-known birds, [and] then [some] more [of] Ann’s friends [near] the [old] stone [bridge] where I [stop] every [day].`,
      ),
    ).toBe("");
  });
  it("doesn't end the first sentence at a title or initial", () => {
    expect(
      paragraf(
        `Dr. A. Smith met Mrs. Lee at 9 a.m. in the U.S. office. We [saw] two [birds] and [then] some [more] of [them] near [the] old [stone] bridge [where] boats [stop] every [day] now.`,
      ),
    ).toBe("");
  });
  it.each([
    [
      "first word",
      `${AWAL} [We] saw two birds.`,
      'lubang ke-1 harus "saw", bukan "We"',
    ],
    [
      "first sentence",
      "It [starts] here. We saw.",
      "kalimat pertama harus utuh",
    ],
    ["part of a word", `${AWAL} We s[aw] two.`, "melingkupi satu kata utuh"],
    ["one letter", `${AWAL} We [a] two.`, "paling sedikit 2 huruf"],
    [
      "two answers",
      `${AWAL} We [saw/see] two.`,
      '"[saw/see]" harus satu kata utuh',
    ],
    ["too few", `${AWAL} We [saw] two.`, "1 lubang, harus 10"],
  ])("rejects a blank in the wrong place: %s", (_, isi, pesan) => {
    expect(paragraf(isi)).toContain(pesan);
  });
  it("rejects a short paragraph and a missing explanation", () => {
    expect(
      rusak((s) => {
        kata(s).paragraf = kata(s).paragraf.split(" ").slice(0, 60).join(" ");
        kata(s).soal[3].bahas = " ";
      }),
    ).toMatch(/60 kata, harus 70–100[^]*no. 4: pembahasan kosong/);
  });
});

describe("questions", () => {
  it.each<[string, string, (s: SetIbt) => void]>([
    [
      "evidence that isn't in the text",
      "no. 21: kutipan buktinya tidak ada di teksnya",
      (s) => (harian(s).soal[0].bukti = "elsewhere"),
    ],
    [
      "evidence that isn't in the script",
      "no. 1: kutipan buktinya tidak ada di naskahnya",
      (s) => (respons(s).soal[0].bukti = ""),
    ],
    [
      "distractor without a reason",
      "Reading modul 1 21: alasan salah",
      (s) => (harian(s).soal[0].kenapaSalah = ["", "", "", ""]),
    ],
    [
      "equal options",
      "Listening modul 1 1: harus empat pilihan yang berbeda",
      (s) => (respons(s).soal[0].pilihan = ["a", "a", "b", "c"]),
    ],
    [
      "one letter too often",
      "Reading modul 2 sulit: kunci B 100%, harus 0–40%",
      (s) => akademik(s).soal.forEach((q) => (q.kunci = 1)),
    ],
    [
      "a letter that is rarely the answer",
      "Listening, semua modul: kunci A 0%, harus 15–35%",
      (s) =>
        [...s.listening.modul1, ...s.listening.mudah, ...s.listening.sulit]
          .flatMap((k) => k.soal)
          .forEach((q) => {
            if (q.kunci === 0) q.kunci = 1;
          }),
    ],
    [
      "answer that is always the longest option",
      "Reading: jawaban benar adalah pilihan terpanjang di 100% soal",
      (s) =>
        [...s.reading.modul1, ...s.reading.mudah, ...s.reading.sulit].forEach(
          (k) =>
            k.tugas !== "kata" &&
            k.soal.forEach((q) => (q.pilihan[q.kunci] += " and more")),
        ),
    ],
    [
      "line numbers",
      "menyebut nomor baris",
      (s) => (akademik(s).soal[0].tanya = "What does line 4 mean?"),
    ],
    [
      "passage length",
      "Academic Passage 46–50: 10 kata, harus 175–225",
      (s) =>
        (akademik(s).paragraf = [
          akademik(s).paragraf[0].split(" ").slice(0, 10).join(" "),
        ]),
    ],
    [
      "speakers in a conversation",
      "1 pembicara, harus dua atau lebih",
      (s) => percakapan(s).naskah.pop(),
    ],
    [
      "speakers in an announcement",
      "2 pembicara, harus satu",
      (s) => pengumuman(s).naskah.push({ oleh: "Woman", teks: "Thanks." }),
    ],
    [
      "shared audio",
      "dipakai lebih dari sekali",
      (s) => (kuliah(s).audio = pengumuman(s).audio),
    ],
  ])("rejects %s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

it("finds repeats inside a set and across sets", () => {
  expect(
    rusak((s) => (kuliah(s).naskah = structuredClone(kuliah(s).naskah))),
  ).toBe("");
  expect(
    rusak(
      (s) =>
        ((s.listening.sulit[6] as KelompokRekaman).naskah = kuliah(s).naskah),
    ),
  ).toContain("Kembar");
  expect(soalKembarIbt([buatSetIbt("ibt-a"), buatSetIbt("ibt-b")])).toEqual([]);
  expect(soalKembarIbt([buatSetIbt("ibt-a"), buatSetIbt("ibt-a")])).not.toEqual(
    [],
  );
});
