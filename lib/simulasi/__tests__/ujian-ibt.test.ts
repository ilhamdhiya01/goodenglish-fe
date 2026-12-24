import { describe, expect, it } from "vitest";

import { LAMA_CONTOH_IBT, SET_KECIL_IBT } from "../contoh/set-contoh-ibt";
import { SET_PENUH_IBT } from "../contoh/set-penuh-ibt";
import { posisiListening, soalTerlewat } from "../jadwal";
import { buatJadwalIbt } from "../jadwal-ibt";
import {
  bacaUjian,
  buatUjian,
  type CatatanBagian,
  detak,
  idHasil,
  jawab,
  keadaan,
  lanjutSoal,
  type Mode,
  mulaiBagian,
  selesaikanBagian,
  sudahSelesai,
  tutupYangHabis,
  type Ujian,
} from "../ujian";

const T = 1_800_000_000_000;
const s = (detik: number) => T + detik * 1000;
const set = SET_KECIL_IBT;
const jadwal = buatJadwalIbt(set, LAMA_CONTOH_IBT);
const mulai = (mode: Mode) =>
  mulaiBagian(buatUjian(set.id, mode), set, T, jadwal);
const reload = (u: Ujian) => bacaUjian(JSON.parse(JSON.stringify(u)));

/** Kunci delapan lubang pertama paragraf kaca: tepat batas jalur sulit di set
 * ini (8 dari 12 soal berskor). */
const HURUF = ["ve", "all", "at", "ine", "uries", "he", "ass", "ot"];
const isiKata = (u: Ujian, n: number, detik = 1) =>
  HURUF.slice(0, n).reduce(
    (x, h, i) => jawab(x, "reading", i + 1, h, s(detik)),
    u,
  );

it("runs Reading, then Listening, each with two modules", () => {
  let u = mulai("penuh");
  expect(keadaan(u, T)).toEqual({
    status: "berjalan",
    bagian: "reading",
    modul: 1,
    sisa: 120_000,
  });
  u = selesaikanBagian(u, "reading", s(50), null, 1);
  expect(keadaan(u, s(50))).toEqual({
    status: "siap",
    bagian: "reading",
    modul: 2,
  });
  u = mulaiBagian(u, set, s(300));
  expect(keadaan(u, s(310))).toEqual({
    status: "berjalan",
    bagian: "reading",
    modul: 2,
    sisa: 50_000,
  });
  u = selesaikanBagian(u, "reading", s(320), null, 2);
  expect(keadaan(u, s(320))).toEqual({ status: "siap", bagian: "listening" });
  expect(idHasil(u)).toBe(`contoh-ibt:penuh:${T}`);
  expect(reload(u)).toEqual(u);
});

it("uses the real Reading times", () => {
  const asli = { ...SET_PENUH_IBT };
  delete asli.waktu;
  let u = mulaiBagian(buatUjian(asli.id, "reading"), asli, T);
  expect(keadaan(u, T)).toMatchObject({ sisa: 21 * 60_000 });
  u = mulaiBagian(tutupYangHabis(u, s(9999)), asli, s(9999));
  expect(keadaan(u, s(9999))).toMatchObject({ modul: 2, sisa: 9 * 60_000 });
});

describe("Reading modules", () => {
  it.each([
    [7, "mudah"],
    [8, "sulit"],
  ] as const)("%i right leads to %s", (n, jalur) => {
    let u = isiKata(mulai("reading"), n);
    // Soal tanpa skor (akademik di modul 1) tidak menambah hitungan.
    u = jawab(u, "reading", 13, 0, s(2));
    u = selesaikanBagian(u, "reading", s(3), null, 1);
    u = mulaiBagian(u, set, s(4));
    expect(u.bagian.reading!.modul!.dua).toEqual({ jalur, mulai: s(4) });
  });

  it("goes back and forth inside a module, never to the other", () => {
    let u = isiKata(mulai("reading"), 8);
    u = jawab(u, "reading", 1, "x", s(5));
    u = jawab(u, "reading", 1, "VE", s(6));
    // Modul 2 belum terbuka.
    expect(jawab(u, "reading", 15, "a", s(6))).toBe(u);
    u = selesaikanBagian(u, "reading", s(7), null, 1);
    // Di antara kedua modul tidak ada yang bisa diubah.
    for (const no of [1, 15])
      expect(jawab(u, "reading", no, "a", s(8))).toBe(u);
    expect(selesaikanBagian(u, "reading", s(8), null, 1)).toBe(u);
    u = mulaiBagian(u, set, s(9));
    expect(jawab(u, "reading", 1, "a", s(10))).toBe(u);
    u = jawab(u, "reading", 15, "w", s(10));
    expect(u.bagian.reading!.jawaban).toMatchObject({ 1: "VE", 15: "w" });
  });

  it("keeps module 2 waiting when module 1 ran out while the app was closed", () => {
    const lama = isiKata(mulai("reading"), 8);
    const u = tutupYangHabis(reload(lama)!, s(90_000));
    expect(u.bagian.reading!.modul!.tutup1).toBe(s(120));
    expect(u.bagian.reading!.ditutup).toBeNull();
    // Juga setelah jam perangkat dimundurkan.
    expect(keadaan(reload(u)!, s(10))).toMatchObject({
      status: "siap",
      modul: 2,
    });
    expect(jawab(u, "reading", 9, "nd", s(10))).toBe(u);
    expect(detak(u, s(90_001))).toBe(u);
    const dua = mulaiBagian(u, set, s(90_010));
    expect(dua.bagian.reading!.modul!.dua!.jalur).toBe("sulit");
    expect(keadaan(dua, s(90_010))).toMatchObject({ sisa: 60_000 });
    expect(sudahSelesai(tutupYangHabis(dua, s(90_070)))).toBe(true);
  });

  it("survives a clock that was set back before module 2", () => {
    const tutup = tutupYangHabis(mulai("reading"), s(200));
    const u = mulaiBagian(tutup, set, s(-3000));
    expect(reload(u)).toEqual(u);
    expect(keadaan(u, s(-3000))).toMatchObject({ modul: 2, sisa: 60_000 });
  });

  it("doesn't let a late confirmation for module 1 close module 2", () => {
    let u = selesaikanBagian(mulai("reading"), "reading", s(1), null, 1);
    u = mulaiBagian(u, set, s(2));
    expect(selesaikanBagian(u, "reading", s(3), null, 1)).toBe(u);
    expect(selesaikanBagian(u, "reading", s(3))).toBe(u);
    expect(
      selesaikanBagian(u, "reading", s(3), null, 2).bagian.reading!.ditutup,
    ).toBe(s(3));
  });

  it("never changes a path that was chosen", () => {
    let u = selesaikanBagian(mulai("reading"), "reading", s(1), null, 1);
    u = mulaiBagian(u, set, s(2));
    expect(mulaiBagian(u, set, s(3))).toBe(u);
    expect(reload(u)!.bagian.reading!.modul!.dua!.jalur).toBe("mudah");
  });
});

describe("Listening", () => {
  const audio = (u: Ujian, now: number) => {
    const c = u.bagian.listening!;
    const p = posisiListening(jadwal(c), now - c.mulai)!;
    return { di: p.langkah.audio ?? p.langkah.no, detik: p.detik };
  };

  it("needs its schedule", () => {
    const u = buatUjian(set.id, "listening");
    expect(mulaiBagian(u, set, T)).toBe(u);
    expect(keadaan(mulai("listening"), T)).toMatchObject({ sisa: 98_000 });
  });

  it("only takes an answer while that question's clock runs", () => {
    const u = mulai("listening");
    expect(jawab(u, "listening", 1, 0, s(1), jadwal)).toBe(u); // audio
    expect(jawab(u, "listening", 2, 0, s(3), jadwal)).toBe(u); // berikutnya
    const b = jawab(u, "listening", 1, 0, s(3), jadwal);
    expect(b.bagian.listening!.jawaban).toEqual({ 1: 0 });
    expect(jawab(b, "listening", 1, 1, s(12), jadwal)).toBe(b); // lewat
    expect(jawab(u, "listening", 1, 0, s(3))).toBe(u);
  });

  it("moves on with Next, and can't return or skip audio", () => {
    let u = mulai("listening");
    expect(lanjutSoal(u, 1, s(1), jadwal)).toBe(u);
    u = lanjutSoal(jawab(u, "listening", 1, 0, s(4), jadwal), 1, s(5), jadwal);
    expect(audio(u, s(5))).toEqual({ di: "r2.mp3", detik: 0 });
    expect(keadaan(u, s(5))).toMatchObject({ sisa: 86_000 });
    // Diketuk dua kali, atau dari layar yang ketinggalan.
    expect(lanjutSoal(u, 1, s(5.2), jadwal)).toBe(u);
    expect(lanjutSoal(u, 2, s(5.2), jadwal)).toBe(u);
    expect(jawab(u, "listening", 1, 2, s(5.2), jadwal)).toBe(u);
  });

  it("goes on by itself when the clock runs out", () => {
    const u = mulai("listening");
    expect(audio(u, s(11.5))).toEqual({ di: 1, detik: 9.5 });
    expect(audio(u, s(12))).toEqual({ di: "r2.mp3", detik: 0 });
  });

  it("continues at the right place after a reload", () => {
    let u = lanjutSoal(mulai("listening"), 1, s(5), jadwal); // r2: 5–7
    u = reload(lanjutSoal(u, 2, s(9), jadwal))!; // c1: 9–12, soal 3: 12–22
    expect(audio(u, s(11))).toEqual({ di: "c1.mp3", detik: 2 });
    expect(audio(u, s(20))).toEqual({ di: 3, detik: 8 });
    // Soal yang lewat selama aplikasi ditutup dihitung tidak dijawab.
    const c = u.bagian.listening!;
    expect(soalTerlewat(jadwal(c), c.jawaban, 13_000, 33_000)).toEqual([3, 4]);
    expect(jawab(u, "listening", 3, 1, s(33), jadwal)).toBe(u);
  });

  it("closes the module at Next on its last question", () => {
    let u = mulai("listening");
    let t = 0;
    for (const [no, tunggu] of [2, 2, 3, 0, 5, 0, 6, 0].entries()) {
      t += tunggu + 1;
      u = lanjutSoal(u, no + 1, s(t), jadwal);
    }
    expect(t).toBe(26);
    expect(u.bagian.listening!.modul!.tutup1).toBe(s(26));
    expect(keadaan(u, s(26))).toEqual({
      status: "siap",
      bagian: "listening",
      modul: 2,
    });
    // Istirahat antar modul tidak memakan waktu modul 2.
    u = mulaiBagian(reload(u)!, set, s(500), jadwal);
    expect(audio(u, s(501))).toEqual({ di: "r3.mp3", detik: 1 });
    expect(keadaan(u, s(500))).toMatchObject({ modul: 2, sisa: 60_000 });
    u = jawab(u, "listening", 9, 1, s(503), jadwal);
    u = lanjutSoal(u, 9, s(504), jadwal);
    expect(audio(reload(u)!, s(506))).toEqual({ di: "c2.mp3", detik: 2 });
    expect(jawab(u, "listening", 8, 1, s(506), jadwal)).toBe(u);
    expect(u.bagian.listening!.jawaban).toEqual({ 9: 1 });
    expect(keadaan(u, s(9999))).toEqual({ status: "selesai" });
  });

  it("chooses the hard path from the scored questions", () => {
    // Berskor: 1, 3–8. Lima benar; soal 2 tanpa skor.
    const kunci: Record<number, 0 | 1 | 2 | 3> = { 1: 0, 3: 1, 4: 2, 5: 3 };
    const main = (isi: Record<number, 0 | 1 | 2 | 3>) => {
      let u = mulai("listening");
      const { jendela } = jadwal(u.bagian.listening!);
      for (const [no, j] of Object.entries(isi))
        u = jawab(u, "listening", +no, j, T + jendela[+no]!.mulai, jadwal);
      return mulaiBagian(u, set, s(100), jadwal).bagian.listening!.modul!.dua!
        .jalur;
    };
    expect(main({ ...kunci, 2: 1 })).toBe("mudah");
    expect(main({ ...kunci, 6: 0 })).toBe("sulit");
  });

  it("can't be ended early", () => {
    const u = mulai("listening");
    expect(selesaikanBagian(u, "listening", s(97), jadwal, 1)).toBe(u);
  });
});

describe("reading a stored test", () => {
  const rusak = (ubah: (c: CatatanBagian) => void) => {
    let u = selesaikanBagian(mulai("reading"), "reading", s(1), null, 1);
    u = structuredClone(mulaiBagian(u, set, s(2)));
    ubah(u.bagian.reading!);
    return reload(u);
  };
  it("rejects modules that can't be right", () => {
    expect(rusak(() => {})).not.toBeNull();
    expect(rusak((c) => delete c.modul)).toBeNull();
    expect(rusak((c) => (c.modul!.tutup1 = null))).toBeNull();
    expect(rusak((c) => (c.modul!.dua!.jalur = "lain" as "mudah"))).toBeNull();
    expect(
      rusak((c) => {
        delete c.modul!.dua;
        c.ditutup = s(3);
      }),
    ).toBeNull();
  });
  it("doesn't add modules to the other tests", () => {
    const c = { mulai: T, selesai: s(9), ditutup: null, terlihat: T };
    const itp = {
      set: "contoh-itp",
      mode: "reading",
      bagian: { reading: { ...c, jawaban: { 1: 2 } } },
    };
    expect(bacaUjian(itp)).toEqual(itp);
  });
  it("keeps options 0–3 and letters, and drops the rest", () => {
    let u = mulai("reading");
    u = jawab(u, "reading", 11, 4, s(1));
    u = jawab(u, "reading", 12, 3, s(1));
    u = jawab(u, "reading", 1, "  ", s(1));
    expect(u.bagian.reading!.jawaban).toEqual({ 12: 3 });
    expect(jawab(u, "reading", 12, null, s(2)).bagian.reading!.jawaban).toEqual(
      {},
    );
  });
});
