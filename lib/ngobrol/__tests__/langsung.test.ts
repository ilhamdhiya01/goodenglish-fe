import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { buatLangsung } from "../langsung";

class WsPalsu {
  static akhir: WsPalsu;
  static jumlah = 0;
  onopen?: () => void;
  onmessage?: (e: { data: string }) => void;
  onclose?: (e: { code: number; reason: string }) => void;
  dikirim: { realtimeInput?: Record<string, unknown>; setup?: object }[] = [];
  close = vi.fn();
  constructor(public url: string) {
    WsPalsu.akhir = this;
    WsPalsu.jumlah++;
  }
  send(x: string) {
    this.dikirim.push(JSON.parse(x));
  }
  terima(m: object) {
    this.onmessage?.({ data: JSON.stringify(m) });
  }
}
/** Diterima sambungan `ws`, bawaannya yang terakhir dibuka. */
const sementara = (text: string, ws = WsPalsu.akhir) =>
  ws.terima({ serverContent: { interimInputTranscription: { text } } });
const pasti = (text: string, ws = WsPalsu.akhir) =>
  ws.terima({ serverContent: { inputTranscription: { text } } });
const siap = (ws = WsPalsu.akhir) => {
  ws.onopen?.();
  ws.terima({ setupComplete: {} });
};
const onTeks = vi.fn();
const pcm = new Int16Array(320);
const buat = () => buatLangsung({ token: "auth/w", model: "tulis" }, onTeks);

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  WsPalsu.jumlah = 0;
  vi.stubGlobal("WebSocket", WsPalsu);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("buatLangsung", () => {
  it("teksnya muncul selagi bicara, potongan demi potongan", () => {
    const l = buat();
    siap();
    expect(WsPalsu.akhir.url).toContain("access_token=auth%2Fw");
    expect(WsPalsu.akhir.dikirim[0]).toEqual({
      setup: { model: "models/tulis" },
    });
    const g = l.mulai("a", [pcm, pcm]);
    g.suara(pcm);
    expect(WsPalsu.akhir.dikirim).toHaveLength(5); // sunyi dan awal ucapannya ikut
    sementara(" I like");
    sementara(" I like");
    sementara(" I like rise");
    pasti(" I like rice.");
    expect(g.utuh()).toBe(true);
    sementara("Yes");
    expect(g.utuh()).toBe(false);
    pasti(" Yes, I do.");
    expect(onTeks.mock.calls.map((c) => c[1])).toEqual([
      "I like",
      "I like rise",
      "I like rice.",
      "I like rice. Yes",
      "I like rice. Yes, I do.",
    ]);
    expect(g.teks()).toBe("I like rice. Yes, I do.");
  });

  it("selesai: menunggu teks pastinya, tidak lebih dari 1,5 detik", async () => {
    const l = buat();
    siap();
    const ws = WsPalsu.akhir;
    const g = l.mulai("a", []);
    sementara("I am find");
    const beres = vi.fn();
    void g.selesai().then(beres);
    expect(ws.dikirim.at(-1)).toEqual({
      realtimeInput: { audioStreamEnd: true },
    });
    await vi.advanceTimersByTimeAsync(300);
    expect(beres).not.toHaveBeenCalled();
    pasti("I am fine", ws);
    await vi.advanceTimersByTimeAsync(0);
    expect(beres).toHaveBeenCalled();
    expect(ws.close).toHaveBeenCalled();
    expect(g.teks()).toBe("I am fine");

    siap();
    const kosong = vi.fn();
    void l.mulai("b", []).selesai().then(kosong);
    await vi.advanceTimersByTimeAsync(1400);
    expect(kosong).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(100);
    expect(kosong).toHaveBeenCalled();
  });

  it("tiap giliran sambungan sendiri, dibuka setelah yang lama ditutup", async () => {
    const l = buat();
    siap();
    const satu = WsPalsu.akhir;
    const a = l.mulai("a", []);
    sementara("Say more");
    const beres = a.selesai();
    expect(WsPalsu.jumlah).toBe(1);
    pasti("Say more.", satu);
    await beres;
    expect(satu.close).toHaveBeenCalled();
    expect(WsPalsu.jumlah).toBe(2); // selagi AI menjawab
    l.mulai("b", []);
    expect(WsPalsu.jumlah).toBe(2);
  });

  it("bicara lagi sebelum yang lama ditutup: yang telat tetap masuk gilirannya", async () => {
    const l = buat();
    siap();
    const satu = WsPalsu.akhir;
    const a = l.mulai("a", []);
    sementara("Say more");
    const beresA = a.selesai();
    const b = l.mulai("b", []);
    siap();
    sementara("Makanan");
    onTeks.mockClear();
    pasti("Say more slowly.", satu);
    expect(onTeks.mock.calls).toEqual([["a", "Say more slowly."]]);
    expect(b.teks()).toBe("Makanan");
    await beresA;
    expect(WsPalsu.jumlah).toBe(2); // b masih memakai satu
    const beresB = b.selesai();
    await vi.advanceTimersByTimeAsync(1500);
    await beresB;
    expect(WsPalsu.jumlah).toBe(3);
    l.tutup();
    expect(WsPalsu.akhir.close).toHaveBeenCalled();
  });

  it("belum tersambung: suaranya menyusul setelah tersambung", () => {
    const g = buat().mulai("a", [pcm]);
    g.suara(pcm);
    expect(WsPalsu.akhir.dikirim).toHaveLength(0);
    siap();
    expect(WsPalsu.akhir.dikirim).toHaveLength(4);
  });

  it("putus: teksnya tidak dipakai, dan giliran berikutnya menyambung lagi", async () => {
    const l = buat();
    WsPalsu.akhir.onclose?.({ code: 1011, reason: "" }); // selagi menganggur
    const g = l.mulai("a", []);
    expect(WsPalsu.jumlah).toBe(2);
    siap();
    sementara("I am");
    WsPalsu.akhir.onclose?.({ code: 1011, reason: "" });
    expect(g.teks()).toBe("");
    const beres = vi.fn();
    void g.selesai().then(beres);
    await vi.advanceTimersByTimeAsync(0);
    expect(beres).toHaveBeenCalled(); // langsung ditulis dari rekamannya
  });
});
