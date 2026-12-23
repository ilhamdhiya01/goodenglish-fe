import { describe, expect, it } from "vitest";

import { SET_KECIL_IELTS } from "../contoh/set-contoh-ielts";
import { SET_PENUH_IELTS } from "../contoh/set-penuh-ielts";
import type {
  KelompokBenar,
  KelompokCocok,
  KelompokDenah,
  KelompokDua,
  KelompokIsian,
  KelompokPilihan,
  SetIelts,
} from "../ielts.types";
import { periksaSetIelts, soalKembarIelts } from "../periksa-ielts";
import { buatSetIelts } from "./buat-set-ielts";

/** Masalah setelah satu bagian dirusak. */
const rusak = (ubah: (s: SetIelts) => void) => {
  const s = structuredClone(buatSetIelts());
  ubah(s);
  return periksaSetIelts(s).join("\n");
};
const denah = (s: SetIelts) => s.listening[1].kelompok[0] as KelompokDenah;
const dua = (s: SetIelts) => s.listening[1].kelompok[2] as KelompokDua;
const daftar = (s: SetIelts) => s.listening[2].kelompok[0] as KelompokCocok;
const judul = (s: SetIelts) =>
  s.readingAcademic[0].kelompok[0] as KelompokCocok;
const benar = (s: SetIelts) =>
  s.readingAcademic[0].kelompok[1] as KelompokBenar;
const isian = (s: SetIelts) =>
  s.readingAcademic[0].kelompok[2] as KelompokIsian;
const informasi = (s: SetIelts) =>
  s.readingAcademic[1].kelompok[0] as KelompokCocok;
const pilihan = (s: SetIelts) =>
  s.readingAcademic[2].kelompok[0] as KelompokPilihan;

it("accepts a well-formed set", () => {
  expect(periksaSetIelts(buatSetIelts())).toEqual([]);
});

it("rejects the sample sets, which are not for release", () => {
  expect(periksaSetIelts(SET_KECIL_IELTS)).not.toEqual([]);
  expect(periksaSetIelts(SET_PENUH_IELTS).join()).toContain("Waktu");
});

it("finds nothing but size, order, range and repeats wrong in the sample sets", () => {
  const wajar =
    /^Waktu|soal, harus|part, harus|kata, harus|bentuk soal|^Kembar|dipakai lebih|teks, harus/;
  expect(
    periksaSetIelts(SET_KECIL_IELTS).filter((m) => !wajar.test(m)),
  ).toEqual([]);
});

describe("counts and numbers", () => {
  it.each<[string, string, (s: SetIelts) => void]>([
    ["part count", "Listening: 3 part, harus 4", (s) => s.listening.pop()],
    [
      "questions per listening part",
      "Listening Part 4: 9 soal, harus 10",
      (s) => (s.listening[3].kelompok[0] as KelompokIsian).soal.pop(),
    ],
    [
      "numbering",
      "Academic Reading: nomor soal tidak urut",
      (s) => (benar(s).soal[0].no = 99),
    ],
    [
      "questions per reading part",
      "Academic Reading Part 1: 12 soal, harus 13–14",
      (s) => benar(s).soal.pop(),
    ],
    [
      "recordings per part",
      "Listening Part 1: 1 potong rekaman, harus 2",
      (s) => s.listening[0].rekaman.pop(),
    ],
    [
      "gap in the recording's questions",
      "Listening Part 1: nomor di potongan rekamannya",
      (s) => (s.listening[0].rekaman[1].nomor = [7, 10]),
    ],
    [
      "speakers in a monologue",
      "Listening Part 2: 2 pembicara, harus satu",
      (s) => (s.listening[1].rekaman[0].naskah[0].oleh = "Woman"),
    ],
    [
      "shared audio",
      "Audio p1-1.mp3: dipakai lebih dari sekali",
      (s) => (s.listening[3].rekaman[0].audio = "p1-1.mp3"),
    ],
    [
      "too few words",
      "kata, harus 2150–2750",
      (s) => (s.readingAcademic[2].teks[0].isi.length = 5),
    ],
    [
      "too many words for GT",
      "kata, harus 2150–2375",
      (s) => s.readingUmum[2].teks[0].isi.push("more ".repeat(300)),
    ],
    [
      "GT texts",
      "GT Reading Part 2: 1 teks, harus 2",
      (s) => s.readingUmum[1].teks.pop(),
    ],
    [
      "a text nobody asks about",
      "GT Reading Part 1: teks 2 tidak ditanyakan",
      (s) => (s.readingUmum[0].kelompok[2].teks = 0),
    ],
    [
      "contoh times",
      "Waktu",
      (s) =>
        (s.waktu = { reading: 1, writing: 1, baca: 1, periksa: 1, akhir: 1 }),
    ],
    [
      "question types",
      "Listening: 2 bentuk soal, paling sedikit 4",
      (s) =>
        s.listening.forEach((p) => {
          p.kelompok = p.kelompok.filter(
            (k) => k.bentuk === "isian" || k.bentuk === "pilihan",
          );
          p.kelompok.forEach((k) => {
            if (k.bentuk === "isian") k.jenis = "Catatan";
          });
        }),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

describe("typed answers", () => {
  const ubahKunci = (...jawaban: string[]) =>
    rusak((s) => (isian(s).soal[0].jawaban = jawaban));
  it("must fit the word limit, also the variants", () => {
    expect(ubahKunci("itemxa11", "the itemxa11")).toContain(
      '"the itemxa11" melewati batas katanya',
    );
  });
  it("must be written in the text, as a whole word, whatever the case", () => {
    expect(ubahKunci("banana")).toContain('"banana" tidak tertulis');
    expect(ubahKunci("itemxa1")).toContain("tidak ada di kutipan buktinya");
    expect(ubahKunci("itemx")).toContain('"itemx" tidak tertulis');
    expect(ubahKunci("ItemXA11")).toBe("");
  });
  it("need one gap each", () => {
    expect(rusak((s) => isian(s).isi.pop())).toContain("2 ___, harus 3");
  });
  it("leave the word limit to the data", () => {
    expect(
      rusak((s) => (isian(s).perintah = "Write ONE WORD ONLY.")),
    ).toContain("batas kata tidak ditulis di perintah");
  });
  it("name only a unit that is printed at the gap", () => {
    const satuan = (teks: string) =>
      rusak((s) => {
        isian(s).soal[0].tercetak = { sebelum: "£" };
        isian(s).isi[0] = { tipe: "paragraf", teks };
      });
    expect(satuan("Cost: £ ___")).toBe("");
    expect(satuan("Cost: ___")).toContain("tidak tercetak");
  });
});

describe("matching and plans", () => {
  it.each<[string, string, (s: SetIelts) => void]>([
    [
      "key outside the list",
      "ada kunci di luar daftar",
      (s) => (daftar(s).soal[0].kunci = 20),
    ],
    [
      "key used twice",
      "satu pilihan menjadi kunci dua kali",
      (s) => (daftar(s).soal[0].kunci = 1),
    ],
    [
      "no more headings than paragraphs",
      "7 judul, harus lebih banyak dari 7",
      (s) => {
        judul(s).pilihan = (judul(s).pilihan as string[]).slice(0, 7);
        judul(s).kenapaSalah.pop();
      },
    ],
    [
      "evidence from another paragraph",
      "tidak ada di paragraf yang dimaksud",
      (s) => (judul(s).soal[0].bukti = judul(s).soal[1].bukti),
    ],
    [
      "paragraph letters without letters in the text",
      "teksnya harus berhuruf",
      (s) => (s.readingAcademic[1].teks[0].berhuruf = false),
    ],
    [
      "an option without a reason",
      "alasan salah harus ada",
      (s) => (informasi(s).kenapaSalah[6] = ""),
    ],
    [
      "a range that doesn't match the list",
      "perintahnya menyebut sampai D, daftarnya sampai G",
      (s) => (daftar(s).perintah = "Choose A–D."),
    ],
    [
      "as many letters as questions",
      "4 huruf di denah, harus lebih banyak",
      (s) => denah(s).denah.huruf.pop(),
    ],
    [
      "a letter outside the plan",
      "keluar dari gambarnya",
      (s) => (denah(s).denah.huruf[0] = [900, 10]),
    ],
    [
      "letters on top of each other",
      "bertumpuk",
      (s) => (denah(s).denah.huruf[0] = [90, 200]),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
  it("allows a key twice when the instructions do", () => {
    const m = rusak((s) => {
      const k = informasi(s);
      k.soal[1] = { ...k.soal[1], kunci: 0, bukti: k.soal[0].bukti };
      k.kenapaSalah[1] = "Bukan.";
    });
    expect(m).toBe("");
  });
});

describe("other questions", () => {
  it.each<[string, string, (s: SetIelts) => void]>([
    [
      "all three verdicts",
      "Not given harus muncul semuanya",
      (s) => (benar(s).soal[2].kunci = 0),
    ],
    [
      "evidence for a verdict",
      "kutipan buktinya tidak ada",
      (s) => (benar(s).soal[0].bukti = ""),
    ],
    [
      "a quote that isn't in the text",
      "kutipan buktinya tidak ada",
      (s) => (pilihan(s).soal[0].bukti = "Never said."),
    ],
    [
      "a quote from the other recording",
      "Listening 6–10 no. 6: kutipan buktinya tidak ada",
      (s) => {
        const [a, b] = s.listening[0].kelompok as [
          KelompokIsian,
          KelompokPilihan,
        ];
        b.soal[0].bukti = a.soal[0].bukti;
      },
    ],
    [
      "a distractor without a reason",
      "alasan salah harus ada",
      (s) => (pilihan(s).soal[0].kenapaSalah[1] = ""),
    ],
    [
      "four options in Listening",
      "harus tiga pilihan",
      (s) =>
        ((s.listening[0].kelompok[1] as KelompokPilihan).soal[0].pilihan = [
          "a",
          "b",
          "c",
          "d",
        ]),
    ],
    [
      "the same key twice",
      "harus dua kunci yang berbeda",
      (s) => (dua(s).kunci = [1, 1]),
    ],
    [
      "missing explanation",
      "pembahasan kosong",
      (s) => (benar(s).soal[0].bahas = ""),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

it("finds repeats inside a set and between sets", () => {
  expect(
    rusak((s) => (benar(s).soal[1].tanya = benar(s).soal[0].tanya)),
  ).toContain("Kembar");
  const [a, b] = [buatSetIelts("a"), buatSetIelts("b")];
  expect(soalKembarIelts([a, b])).toEqual([]);
  b.readingUmum[2].teks = a.readingUmum[2].teks;
  b.listening[0].rekaman[0].naskah = a.listening[0].rekaman[0].naskah;
  expect(soalKembarIelts([a, b])).toHaveLength(2);
});

describe("Writing", () => {
  const grafik = (s: SetIelts) => s.writingAcademic.task1.grafik;
  it.each<[string, string, (s: SetIelts) => void]>([
    [
      "a missing number",
      "Train punya 2 angka, harus 3",
      (s) => grafik(s).seri[0].nilai.pop(),
    ],
    [
      "a number that isn't one",
      "bukan bilangan positif",
      (s) => (grafik(s).seri[1].nilai[0] = NaN),
    ],
    ["over 100%", "melewati 100%", (s) => (grafik(s).seri[1].nilai[0] = 101)],
    [
      "a pie that isn't 100%",
      "berjumlah 95, harus 100",
      (s) => (grafik(s).jenis = "lingkaran"),
    ],
    [
      "one name twice",
      "nama kembar di grafiknya",
      (s) => (grafik(s).seri[1].nama = "Train"),
    ],
    ["no unit", "satuan grafik kosong", (s) => (grafik(s).satuan = "")],
    [
      "too many lines",
      "6 seri, harus 1–4",
      (s) =>
        grafik(s).seri.push(
          ...structuredClone(
            [1, 2, 3, 4].map((n) => ({ nama: `N${n}`, nilai: [1, 2, 3] })),
          ),
        ),
    ],
    [
      "a long name",
      "paling panjang 30 huruf",
      (s) => (grafik(s).kategori[0] = "x".repeat(31)),
    ],
    [
      "a task longer than the server takes",
      "Academic Writing Task 2: soalnya lebih dari 3000 huruf",
      (s) => (s.writingAcademic.task2.pernyataan = "x".repeat(3000)),
    ],
    [
      "two bullet points",
      "GT Writing Task 1: 2 poin, harus 3",
      (s) => s.writingUmum.task1.poin.pop(),
    ],
    [
      "a letter without an opening",
      "sapaan harus",
      (s) => (s.writingUmum.task1.sapaan = "Hello"),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

describe("Speaking", () => {
  it.each<[string, string, (s: SetIelts) => void]>([
    ["two topics", "harus 3 topik", (s) => s.speaking.part1.pop()],
    [
      "two questions in a topic",
      "harus 3 topik",
      (s) => s.speaking.part1[1].soal.pop(),
    ],
    [
      "two points on the card",
      "Speaking Part 2: 2 poin, harus 3–4",
      (s) => s.speaking.part2.kartu.poin.pop(),
    ],
    [
      "a card without its last line",
      "kartu belum lengkap",
      (s) => (s.speaking.part2.kartu.akhir = "Explain why."),
    ],
    [
      "three questions in Part 3",
      "Speaking Part 3: 3 pertanyaan, harus 4–5",
      (s) => s.speaking.part3.splice(3),
    ],
    [
      "a question without audio",
      "tanpa teks atau audio",
      (s) => (s.speaking.part3[0].audio = ""),
    ],
    [
      "one recording for two questions",
      "s1-1.mp3: dipakai lebih dari sekali",
      (s) => (s.speaking.part3[0].audio = "s1-1.mp3"),
    ],
  ])("%s", (_, pesan, ubah) => {
    expect(rusak(ubah)).toContain(pesan);
  });
});

it("finds the same essay, letter, card or examiner question in two sets", () => {
  const [a, b] = [buatSetIelts("a"), buatSetIelts("b")];
  b.writingUmum.task2 = a.writingAcademic.task2;
  b.writingUmum.task1 = a.writingUmum.task1;
  b.speaking.part2 = a.speaking.part2;
  b.speaking.part3[0] = a.speaking.part3[4];
  expect(soalKembarIelts([a, b])).toHaveLength(4);
});
