import { beforeEach, describe, expect, it, vi } from "vitest";

import { buatTulisan } from "../tulisan";

/** `ms` milidetik rekaman. */
const rekam = (ms: number) => new Int16Array(ms * 16);
/** Lama isi WAV, milidetik. */
const lama = (b: Blob) => (b.size - 44) / 32;
const beres = () => new Promise((r) => setTimeout(r));

type Hasil = { text: string; final: boolean; sure?: boolean };
type Jawab = (r: Hasil | Error) => void;
let jawab: Jawab[];
const onTeks = vi.fn();
const tulis = vi.fn(
  (...[]: [Blob, boolean]) =>
    new Promise<Required<Hasil>>((ya, tidak) =>
      jawab.push((r) =>
        r instanceof Error ? tidak(r) : ya({ sure: true, ...r }),
      ),
    ),
);
const buat = () => {
  const t = buatTulisan(tulis, onTeks);
  for (let i = 0; i < 100; i++) t.suara(rekam(20)); // 2 detik sebelum bicara
  t.mulai("a", 500);
  t.suara(rekam(1000));
  return t;
};

beforeEach(() => {
  jawab = [];
  vi.clearAllMocks();
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

describe("buatTulisan", () => {
  it("jeda: teks sementara, dengan awal ucapannya; selesai: yang teliti", async () => {
    const t = buat();
    t.jeda();
    expect(tulis.mock.lastCall?.[1]).toBe(true);
    expect(lama(tulis.mock.lastCall![0])).toBe(1500);
    jawab[0]({ text: "I want by", final: false });
    await beres();
    t.suara(rekam(500));
    t.selesai();
    expect(tulis.mock.lastCall?.[1]).toBe(false);
    expect(lama(tulis.mock.lastCall![0])).toBe(2000);
    jawab[1]({ text: "I want buy", final: true });
    await beres();
    expect(onTeks.mock.calls).toEqual([
      ["a", "I want by"],
      ["a", "I want buy"],
    ]);
  });

  it("tidak pernah mengirim dua sekaligus; yang menunggu dikirim setelahnya", async () => {
    const t = buat();
    t.jeda();
    t.suara(rekam(500));
    t.jeda();
    t.jeda();
    expect(tulis).toHaveBeenCalledOnce();
    jawab[0]({ text: "satu", final: false });
    await beres();
    expect(tulis).toHaveBeenCalledTimes(2);
    t.selesai(); // draf kedua masih ditulis
    expect(tulis).toHaveBeenCalledTimes(2);
    jawab[1]({ text: "dua", final: false });
    await beres();
    expect(tulis).toHaveBeenCalledTimes(3);
    expect(tulis.mock.lastCall?.[1]).toBe(false);
  });

  it("tanpa mesin cepat, yang sudah teliti tidak ditulis dua kali", async () => {
    const t = buat();
    t.jeda();
    jawab[0]({ text: "teliti", final: true });
    await beres();
    t.selesai();
    expect(tulis).toHaveBeenCalledOnce();

    const u = buat();
    u.jeda();
    u.selesai();
    jawab[1]({ text: "teliti", final: true });
    await beres();
    expect(tulis).toHaveBeenCalledTimes(2);
  });

  it("bicara lagi setelah yang teliti: ditulis ulang sampai lengkap", async () => {
    const t = buat();
    t.jeda();
    jawab[0]({ text: "Thank you.", final: true });
    await beres();
    t.lanjut();
    t.suara(rekam(500));
    t.selesai(); // AI menjawab sebelum jeda berikutnya
    expect(lama(tulis.mock.lastCall![0])).toBe(2000);

    const u = buat();
    u.jeda();
    u.lanjut(); // selagi masih ditulis
    u.selesai();
    jawab[2]({ text: "Thank you.", final: true });
    await beres();
    expect(tulis).toHaveBeenCalledTimes(4);
  });

  it("gagal: teks sementaranya tetap, dan giliran berikutnya jalan", async () => {
    const t = buat();
    t.jeda();
    jawab[0]({ text: "satu", final: false });
    await beres();
    t.selesai();
    jawab[1](new Error("stt_busy"));
    await beres();
    expect(onTeks.mock.calls).toEqual([["a", "satu"]]);
    expect(tulis).toHaveBeenCalledTimes(2);
    t.mulai("b", 500);
    t.jeda();
    jawab[2]({ text: "dua", final: false });
    await beres();
    expect(onTeks).toHaveBeenLastCalledWith("b", "dua");
  });

  it("AI menjawab di tengah kata: awal katanya ikut giliran berikutnya", () => {
    const t = buat();
    t.selesai();
    t.suara(rekam(200));
    t.mulai("b", 700);
    t.selesai();
    expect(lama(tulis.mock.lastCall![0])).toBe(700 + 500); // potongan 1 detik ikut utuh
  });

  it("rekaman dibatasi di bawah 60 detik", () => {
    const t = buat();
    for (let i = 0; i < 70; i++) t.suara(rekam(1000));
    t.selesai();
    expect(lama(tulis.mock.lastCall![0])).toBeLessThan(60_500);
  });

  describe("dengan teks langsung", () => {
    let teks: string;
    let utuh: boolean;
    const g = {
      suara: vi.fn(),
      teks: () => teks,
      utuh: () => utuh,
      selesai: async () => {},
    };
    const l = { mulai: vi.fn(() => g), tutup: vi.fn() };
    const buatLangsung = () => {
      const t = buatTulisan(tulis, onTeks);
      t.pakai(l);
      t.mulai("a", 500);
      t.suara(rekam(1000));
      return t;
    };
    beforeEach(() => {
      teks = "I like rice.";
      utuh = true;
    });

    it("diucapkan tanpa jeda: rekamannya tidak dikirim", async () => {
      const t = buatLangsung();
      expect(g.suara).toHaveBeenCalledOnce();
      t.jeda();
      t.selesai();
      t.pakai(null);
      await t.tuntas();
      await beres();
      expect(tulis).not.toHaveBeenCalled();
      expect(l.tutup).toHaveBeenCalledOnce();
    });

    it("tidak ada yang keluar: ditulis dari rekamannya", async () => {
      teks = "";
      utuh = false;
      const t = buatLangsung();
      t.jeda();
      expect(tulis).toHaveBeenCalledOnce();
      jawab[0]({ text: "I like rice.", final: true });
      await beres();
      t.selesai();
      await t.tuntas();
      expect(tulis).toHaveBeenCalledOnce();
      expect(onTeks).toHaveBeenLastCalledWith("a", "I like rice.");
    });

    it("terpotong jeda: dirapikan, kecuali hasilnya jauh lebih pendek", async () => {
      teks = "computer say more slowly please";
      utuh = false;
      let t = buatLangsung();
      t.jeda();
      expect(tulis).not.toHaveBeenCalled();
      t.selesai();
      await beres();
      jawab[0]({ text: "Could you say more slowly, please?", final: true });
      await t.tuntas();
      expect(onTeks.mock.calls).toEqual([
        ["a", "Could you say more slowly, please?"],
      ]);

      teks = "I like fried chicken and rice. Yes, I cook every morning.";
      t = buatLangsung();
      t.selesai();
      await beres();
      jawab[1]({ text: "I like fried chicken and rice.", final: true });
      await t.tuntas();
      expect(onTeks).toHaveBeenCalledOnce();
    });

    it("teks langsung yang terlambat tidak menimpa yang sudah rapi", async () => {
      teks = "";
      utuh = false;
      const t = buatLangsung();
      t.jeda();
      jawab[0]({ text: "I like rice.", final: true });
      await beres();
      t.langsung("a", "I like");
      expect(onTeks.mock.calls).toEqual([["a", "I like rice."]]);
      t.lanjut(); // bicara lagi: yang tadi belum lengkap
      t.langsung("a", "I like rice. Yes");
      expect(onTeks).toHaveBeenLastCalledWith("a", "I like rice. Yes");
    });

    it("tulisan Whisper tidak menggantikan teks langsung", async () => {
      utuh = false;
      const t = buatLangsung();
      t.selesai();
      await beres();
      jawab[0]({ text: "I like right now.", final: true, sure: false });
      await t.tuntas();
      expect(onTeks).not.toHaveBeenCalled();
    });

    it("menyela AI: selalu dirapikan, dari sebelum kabarnya datang", async () => {
      teks = "up at";
      const t = buatTulisan(tulis, onTeks);
      t.pakai(l);
      for (let i = 0; i < 300; i++) t.suara(rekam(20)); // 6 detik
      t.mulai("a", 3000, true);
      t.suara(rekam(500));
      t.selesai();
      await beres();
      expect(lama(tulis.mock.lastCall![0])).toBe(3500);
      jawab[0]({ text: "I wake up at seven o'clock.", final: true });
      await t.tuntas();
      expect(onTeks.mock.calls).toEqual([["a", "I wake up at seven o'clock."]]);
    });
  });
});
