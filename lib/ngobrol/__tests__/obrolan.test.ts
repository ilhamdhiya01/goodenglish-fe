import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  akhiriNgobrol,
  mulaiNgobrol,
  tulisNgobrol,
} from "@/services/ngobrol.service";

import type { Ucapan } from "../ngobrol.types";
import { mulaiObrolan } from "../obrolan";
import { bukaSuara, GagalMik } from "../suara";

vi.mock("@/services/ngobrol.service", () => ({
  mulaiNgobrol: vi.fn(),
  akhiriNgobrol: vi.fn(),
  tulisNgobrol: vi.fn(),
}));
vi.mock("../suara", async (asli) => ({
  ...(await asli<typeof import("../suara")>()),
  bukaSuara: vi.fn(),
}));

class WsPalsu {
  static akhir: WsPalsu;
  onopen?: () => void;
  onmessage?: (e: { data: ArrayBuffer }) => void;
  onclose?: (e: { code: number; reason: string }) => void;
  dikirim: { realtimeInput?: Record<string, unknown>; setup?: object }[] = [];
  ditutup = false;
  constructor(public url: string) {
    WsPalsu.akhir = this;
  }
  send(x: string) {
    this.dikirim.push(JSON.parse(x));
  }
  close() {
    this.ditutup = true;
  }
  terima(m: object) {
    this.onmessage?.({
      data: new TextEncoder().encode(JSON.stringify(m)).buffer,
    });
  }
}

const alat = {
  putar: vi.fn(() => void (bunyi = true)),
  hentikan: vi.fn(() => void (bunyi = false)),
  berbunyi: () => bunyi,
  tutup: vi.fn(),
};
let bunyi = false;
let mik: (x: Float32Array, laju: number) => void;
let habisDiputar: () => void;

const kabar = {
  keadaan: vi.fn(),
  ucapan: vi.fn<(u: Ucapan[]) => void>(),
  sisa: vi.fn(),
  selesai: vi.fn(),
  gagal: vi.fn(),
};
const mulai = () =>
  mulaiObrolan({ topik: "makanan", level: "pre", tunggu: 1 }, kabar);
const beres = () => vi.advanceTimersByTimeAsync(0);
const suaraAi = (text?: string) => ({
  serverContent: {
    outputTranscription: text ? { text } : undefined,
    modelTurn: { parts: [{ inlineData: { data: "AAAA" } }] },
  },
});
const diam = () => {
  bunyi = false;
  habisDiputar();
};
/** Pelajar bersuara (atau diam) selama `ms`. */
const bicara = (ms: number, keras = 0.2) => {
  for (let i = 0; i < ms / 20; i++)
    mik(new Float32Array(320).fill(keras), 16_000);
};
const kini = () => kabar.keadaan.mock.lastCall?.[0];

/** Sampai AI menyapa. */
const tersambung = async () => {
  const o = mulai();
  await beres();
  const ws = WsPalsu.akhir;
  ws.onopen?.();
  ws.terima({ setupComplete: {} });
  ws.terima(suaraAi("Hi! "));
  return { o, ws };
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("WebSocket", WsPalsu);
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.mocked(bukaSuara).mockImplementation(async (onMik, onHabis) => {
    mik = onMik;
    habisDiputar = onHabis;
    return alat;
  });
  vi.mocked(mulaiNgobrol).mockResolvedValue({
    data: {
      id: "s1",
      token: "auth/x",
      model: "gemini-4-live",
      remainingSec: 300,
    },
  } as Awaited<ReturnType<typeof mulaiNgobrol>>);
  vi.mocked(tulisNgobrol).mockImplementation(async (_id, _audio, draf) => ({
    data: { text: draf ? "I am find" : "I am fine", final: !draf },
    message: "",
  }));
  vi.mocked(akhiriNgobrol).mockResolvedValue({
    data: { usedSec: 42, remainingSec: 258 },
  } as Awaited<ReturnType<typeof akhiriNgobrol>>);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  bunyi = false;
});

describe("mulaiObrolan", () => {
  it("menyambung, AI menyapa, lalu giliran bergantian", async () => {
    const { ws } = await tersambung();
    expect(ws.url).toContain("access_token=auth%2Fx");
    expect(ws.dikirim[0]).toEqual({ setup: { model: "models/gemini-4-live" } });
    expect(ws.dikirim[1].realtimeInput?.text).toMatch(/Greet them/);
    expect(kini()).toBe("ai");

    ws.terima(suaraAi("How are you?"));
    ws.terima({ serverContent: { turnComplete: true } });
    expect(kini()).toBe("ai"); // suaranya masih diputar
    diam();
    expect(kini()).toBe("siap");
    bicara(500);
    expect(kini()).toBe("aku");
    expect(ws.dikirim.at(-1)?.realtimeInput?.audio).toMatchObject({
      mimeType: "audio/pcm;rate=16000",
    });
    bicara(1100, 0);
    expect(kini()).toBe("pikir");
    await beres();
    const teks = () => kabar.ucapan.mock.lastCall?.[0].map((u) => u.teks);
    expect(teks()).toEqual(["Hi! How are you?", "I am find"]);
    ws.terima(suaraAi("Great!"));
    expect(kini()).toBe("ai");
    await beres();
    expect(teks()).toEqual(["Hi! How are you?", "I am fine", "Great!"]);
    ws.terima(suaraAi(" Why?"));
    expect(teks()?.at(-1)).toBe("Great! Why?");
  });

  it("suara mikrofon tidak dikirim sebelum AI menyapa", async () => {
    mulai();
    await beres();
    WsPalsu.akhir.terima({ setupComplete: {} });
    bicara(200);
    expect(WsPalsu.akhir.dikirim).toHaveLength(1);
  });

  it("menyela dengan bicara, dan dengan bola", async () => {
    const { o, ws } = await tersambung();
    ws.terima({ serverContent: { interrupted: true } });
    expect(alat.hentikan).toHaveBeenCalled();
    expect(kini()).toBe("aku");

    ws.terima(suaraAi("Oh, "));
    o.bola();
    expect(kini()).toBe("siap");
    alat.putar.mockClear();
    ws.terima(suaraAi("sisa yang dibuang")); // masih giliran yang disela
    expect(alat.putar).not.toHaveBeenCalled();
    expect(kini()).toBe("siap");
    ws.terima({ serverContent: { turnComplete: true } });
    ws.terima(suaraAi("Next?"));
    expect(kini()).toBe("ai");
    expect(kabar.ucapan.mock.lastCall?.[0].at(-1)?.teks).toBe("Next?");
  });

  it("ucapan yang menyela ditulis di antara dua ucapan AI", async () => {
    const { ws } = await tersambung();
    bicara(300);
    ws.terima({ serverContent: { interrupted: true } });
    bicara(100);
    bicara(500, 0);
    await beres();
    expect(tulisNgobrol).toHaveBeenCalledOnce();
    ws.terima(suaraAi("Sure."));
    await beres();
    expect(
      kabar.ucapan.mock.lastCall?.[0].map((u) => [u.dari, u.teks]),
    ).toEqual([
      ["ai", "Hi! "],
      ["aku", "I am fine"],
      ["ai", "Sure."],
    ]);
  });

  it("bunyi yang bukan ucapan tidak meninggalkan gelembung kosong", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "", final: true },
      message: "",
    });
    const { ws } = await tersambung();
    ws.terima({ serverContent: { turnComplete: true } });
    diam();
    bicara(200);
    bicara(500, 0);
    await beres();
    expect(kabar.ucapan.mock.lastCall?.[0]).toHaveLength(1);
  });

  it("bola saat bicara: selesai; tidak dijawab: kembali ke giliranmu", async () => {
    const { o, ws } = await tersambung();
    ws.terima({ serverContent: { turnComplete: true } });
    diam();
    bicara(200);
    o.bola();
    expect(ws.dikirim.at(-1)).toEqual({
      realtimeInput: { audioStreamEnd: true },
    });
    expect(kini()).toBe("pikir");
    await vi.advanceTimersByTimeAsync(8_100);
    bicara(20, 0);
    expect(kini()).toBe("siap");
  });

  it("akhiri: mikrofon dilepas, lamanya dari server", async () => {
    const { o, ws } = await tersambung();
    ws.terima({ serverContent: { interrupted: true } });
    ws.terima(suaraAi("Nice."));
    o.akhiri();
    o.akhiri();
    await beres();
    expect(alat.tutup).toHaveBeenCalledOnce();
    expect(ws.ditutup).toBe(true);
    expect(akhiriNgobrol).toHaveBeenCalledExactlyOnceWith("s1");
    expect(kabar.selesai).toHaveBeenCalledExactlyOnceWith({
      detik: 42,
      giliran: 1,
      sebab: "akhiri",
    });
  });

  it("waktu baru jalan setelah AI menyapa, dan habis dengan sendirinya", async () => {
    const o = mulai();
    await beres();
    await vi.advanceTimersByTimeAsync(5_000);
    expect(kabar.sisa).toHaveBeenLastCalledWith(300);
    WsPalsu.akhir.terima(suaraAi("Hi!"));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(kabar.sisa).toHaveBeenLastCalledWith(240);
    await vi.advanceTimersByTimeAsync(241_000);
    expect(kabar.selesai).not.toHaveBeenCalled(); // AI masih bicara
    await vi.advanceTimersByTimeAsync(10_000);
    expect(kabar.selesai.mock.lastCall?.[0].sebab).toBe("waktu");
    void o;
  });

  it("putus di tengah: selesai; server tidak terjawab: jam di sini", async () => {
    const { ws } = await tersambung();
    vi.mocked(akhiriNgobrol).mockRejectedValue(new Error("Network Error"));
    await vi.advanceTimersByTimeAsync(20_000);
    ws.onclose?.({ code: 1006, reason: "" });
    await beres();
    expect(kabar.selesai).toHaveBeenCalledWith({
      detik: 20,
      giliran: 0,
      sebab: "putus",
    });
  });

  it("gagal mulai: mikrofon, jatah, dan sambungan yang tidak kunjung jadi", async () => {
    vi.mocked(bukaSuara).mockRejectedValueOnce(new GagalMik("ditolak"));
    mulai();
    await beres();
    expect(kabar.gagal).toHaveBeenLastCalledWith({ jenis: "ditolak" });
    expect(mulaiNgobrol).not.toHaveBeenCalled();

    vi.mocked(mulaiNgobrol).mockRejectedValueOnce(
      new Error("ngobrol_quota_exceeded"),
    );
    mulai();
    await beres();
    expect(kabar.gagal).toHaveBeenLastCalledWith({
      kode: "ngobrol_quota_exceeded",
    });
    expect(alat.tutup).toHaveBeenCalledOnce();

    mulai();
    await vi.advanceTimersByTimeAsync(15_100);
    expect(kabar.gagal).toHaveBeenLastCalledWith({ kode: "" });
    expect(akhiriNgobrol).toHaveBeenCalledWith("s1");
  });

  it("dibatalkan sebelum izinnya datang: mikrofon dan sesinya tetap ditutup", async () => {
    let beri: (x: unknown) => void = () => {};
    vi.mocked(mulaiNgobrol).mockReturnValueOnce(
      new Promise((r) => (beri = r as typeof beri)),
    );
    const o = mulai();
    await beres();
    await o.batal();
    expect(alat.tutup).toHaveBeenCalledOnce();
    beri({ data: { id: "s9" } });
    await beres();
    expect(akhiriNgobrol).toHaveBeenCalledWith("s9");
    expect(kabar.selesai).not.toHaveBeenCalled();
    expect(kabar.gagal).not.toHaveBeenCalled();
  });
});
