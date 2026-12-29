import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { buatLangsung } from "../langsung";

class WsPalsu {
  static akhir: WsPalsu;
  onopen?: () => void;
  onmessage?: (e: { data: string }) => void;
  onclose?: (e: { code: number; reason: string }) => void;
  dikirim: { realtimeInput?: Record<string, unknown>; setup?: object }[] = [];
  close = vi.fn();
  constructor(public url: string) {
    WsPalsu.akhir = this;
  }
  send(x: string) {
    this.dikirim.push(JSON.parse(x));
  }
  terima(m: object) {
    this.onmessage?.({ data: JSON.stringify(m) });
  }
}
const sementara = (text: string) =>
  WsPalsu.akhir.terima({
    serverContent: { interimInputTranscription: { text } },
  });
const pasti = (text: string) =>
  WsPalsu.akhir.terima({ serverContent: { inputTranscription: { text } } });
const onTeks = vi.fn();
const pcm = new Int16Array(320);
const buat = (siap = true) => {
  const l = buatLangsung({ token: "auth/w", model: "tulis" }, onTeks);
  WsPalsu.akhir.onopen?.();
  if (siap) WsPalsu.akhir.terima({ setupComplete: {} });
  return l;
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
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
    expect(WsPalsu.akhir.url).toContain("access_token=auth%2Fw");
    expect(WsPalsu.akhir.dikirim[0]).toEqual({
      setup: { model: "models/tulis" },
    });
    sementara("belum ada giliran");
    const g = l.mulai("a", [pcm, pcm])!;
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
    const g = l.mulai("a", [])!;
    sementara("I am find");
    const beres = vi.fn();
    void g.selesai().then(beres);
    expect(WsPalsu.akhir.dikirim.at(-1)).toEqual({
      realtimeInput: { audioStreamEnd: true },
    });
    await vi.advanceTimersByTimeAsync(300);
    expect(beres).not.toHaveBeenCalled();
    pasti("I am fine");
    await vi.advanceTimersByTimeAsync(0);
    expect(beres).toHaveBeenCalled();
    expect(g.teks()).toBe("I am fine");

    const kosong = vi.fn();
    void l.mulai("b", [])!.selesai().then(kosong);
    await vi.advanceTimersByTimeAsync(1500);
    expect(kosong).toHaveBeenCalled();
  });

  it("sisa giliran sebelumnya di awal giliran ini dibuang", () => {
    const l = buat();
    l.mulai("a", []);
    pasti("Say more slowly, please.");
    const g = l.mulai("b", [])!;
    onTeks.mockClear();
    sementara(" slowly, please.");
    expect(g.teks()).toBe("");
    sementara(" slowly, please. Makanan");
    expect(onTeks.mock.calls).toEqual([["b", "Makanan"]]);
    pasti("Makanan favorit aku");
    expect(g.utuh()).toBe(true);

    const h = l.mulai("c", [])!;
    pasti("favorit aku nasi goreng");
    expect(h.teks()).toBe("nasi goreng");
    expect(h.utuh()).toBe(false); // dirapikan dari rekamannya
    const i = l.mulai("d", [])!;
    sementara("Goreng");
    expect(i.teks()).toBe("");
    pasti("Goreng.");
    expect(i.teks()).toBe("Goreng.");
  });

  it("belum tersambung atau putus: tidak ada teksnya", () => {
    expect(buat(false).mulai("a", [])).toBeNull();
    const l = buat();
    const g = l.mulai("a", [])!;
    sementara("I am");
    WsPalsu.akhir.onclose?.({ code: 1011, reason: "" });
    expect(g.teks()).toBe("");
    expect(l.mulai("b", [])).toBeNull();
  });
});
