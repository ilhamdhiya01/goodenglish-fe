import { describe, expect, it } from "vitest";

import { buatTelinga } from "../telinga";

/** `ms` milidetik suara sekeras `keras`, per potongan 20 ms. */
const beri = (
  t: ReturnType<typeof buatTelinga>,
  keras: number,
  ms: number,
  gema = 0,
  tahan = false,
) => {
  const tanda = [];
  for (let i = 0; i < ms / 20; i++) {
    const x = t.dengar(keras, 20, gema, tahan);
    if (x) tanda.push(x);
  }
  return tanda;
};

describe("buatTelinga", () => {
  it("mulai saat ada suara, selesai setelah diam selama yang dipilih", () => {
    const t = buatTelinga(2000);
    expect(beri(t, 0.002, 1000)).toEqual([]);
    expect(beri(t, 0.1, 1500)).toEqual(["mulai"]);
    expect(beri(t, 0.002, 1900)).toEqual(["jeda"]);
    expect(beri(t, 0.1, 500)).toEqual(["lanjut"]); // jeda di tengah kalimat
    expect(beri(t, 0.002, 2100)).toEqual(["jeda", "selesai"]);
    expect(beri(t, 0.1, 200)).toEqual(["mulai"]); // lanjut bicara
  });

  it("bunyi sesaat dan suara latar yang tetap bukan ucapan", () => {
    const t = buatTelinga(1000);
    expect(beri(t, 0.2, 40)).toEqual([]);
    expect(beri(t, 0.007, 5000)).toEqual([]);
  });

  it("orang lain di dekat HP tidak dihitung, yang pelan setelah lama tetap terdengar", () => {
    const t = buatTelinga(2000);
    beri(t, 0.2, 1000);
    expect(beri(t, 0.03, 3000)).toEqual(["jeda", "selesai"]);
    beri(t, 0.002, 60_000);
    expect(beri(t, 0.03, 200)).toEqual(["mulai"]);
  });

  it("gema suara AI bukan ucapan, dan tidak dianggap suara latar", () => {
    const t = buatTelinga(2000);
    expect(beri(t, 0.05, 5000, 0.1)).toEqual([]);
    expect(beri(t, 0.04, 100)).toEqual(["mulai"]);
  });

  it("ditahan: diamnya belum dihitung", () => {
    const t = buatTelinga(2000);
    beri(t, 0.1, 500);
    expect(beri(t, 0.002, 1000)).toEqual(["jeda"]);
    expect(beri(t, 0.002, 3000, 0, true)).toEqual([]);
    expect(beri(t, 0.002, 1100)).toEqual(["selesai"]);
  });

  it("ulang: giliran lama tidak ikut terbawa", () => {
    const t = buatTelinga(1000);
    beri(t, 0.1, 200);
    t.ulang();
    expect(beri(t, 0.002, 3000)).toEqual([]);
  });
});
