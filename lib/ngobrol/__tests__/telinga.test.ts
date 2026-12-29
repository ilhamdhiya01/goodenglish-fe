import { describe, expect, it } from "vitest";

import { buatTelinga } from "../telinga";

/** `ms` milidetik suara sekeras `keras`, per potongan 20 ms. */
const beri = (t: ReturnType<typeof buatTelinga>, keras: number, ms: number) => {
  const tanda = [];
  for (let i = 0; i < ms / 20; i++) {
    const x = t.dengar(keras, 20);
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

  it("ulang: giliran lama tidak ikut terbawa", () => {
    const t = buatTelinga(1000);
    beri(t, 0.1, 200);
    t.ulang();
    expect(beri(t, 0.002, 3000)).toEqual([]);
  });
});
