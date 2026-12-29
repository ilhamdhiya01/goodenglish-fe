import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  akhiriNgobrol,
  bantuNgobrol,
  jedaNgobrol,
  lanjutNgobrol,
  mulaiNgobrol,
  tulisNgobrol,
} from "@/services/ngobrol.service";

import type { Ucapan } from "../ngobrol.types";
import { type KendaliObrolan, mulaiObrolan } from "../obrolan";
import { bukaSuara, GagalMik } from "../suara";

vi.mock("@/services/ngobrol.service", () => ({
  mulaiNgobrol: vi.fn(),
  akhiriNgobrol: vi.fn(),
  bantuNgobrol: vi.fn(),
  jedaNgobrol: vi.fn(),
  lanjutNgobrol: vi.fn(),
  tulisNgobrol: vi.fn(),
}));
vi.mock("../suara", async (asli) => ({
  ...(await asli<typeof import("../suara")>()),
  bukaSuara: vi.fn(),
}));

class WsPalsu {
  static akhir: WsPalsu;
  static jumlah = 0;
  static semua: WsPalsu[] = [];
  onopen?: () => void;
  onmessage?: (e: { data: ArrayBuffer }) => void;
  onclose?: (e: { code: number; reason: string }) => void;
  dikirim: { realtimeInput?: Record<string, unknown>; setup?: object }[] = [];
  ditutup = false;
  constructor(public url: string) {
    WsPalsu.akhir = this;
    WsPalsu.jumlah++;
    WsPalsu.semua.push(this);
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
let mik: (x: Float32Array, laju: number, putar: number) => void;
let habisDiputar: () => void;

const kabar = {
  keadaan: vi.fn(),
  ucapan: vi.fn<(u: Ucapan[]) => void>(),
  sisa: vi.fn(),
  menutup: vi.fn(),
  selesai: vi.fn(),
  gagal: vi.fn(),
  gagalMik: vi.fn(),
  sisaLanjut: vi.fn(),
};
let jalan: KendaliObrolan[] = [];
const mulai = (tunggu: 1 | 3 = 1) => {
  const o = mulaiObrolan({ topik: "makanan", level: "pre", tunggu }, kabar);
  jalan.push(o);
  return o;
};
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
/** Pelajar bersuara (atau diam) selama `ms`. `putar`: suara AI dari pengeras
 * suara. */
const bicara = (ms: number, keras = 0.2, putar = 0) => {
  for (let i = 0; i < ms / 20; i++)
    mik(new Float32Array(320).fill(keras), 16_000, putar);
};
const kini = () => kabar.keadaan.mock.lastCall?.[0];

/** Sampai AI menyapa. */
const tersambung = async (tunggu?: 1 | 3) => {
  const o = mulai(tunggu);
  await beres();
  const ws = WsPalsu.akhir;
  ws.onopen?.();
  ws.terima({ setupComplete: {} });
  ws.terima(suaraAi("Hi! "));
  return { o, ws };
};

/** AI selesai bicara dan suaranya habis diputar: giliran pelajar. */
const giliranku = (ws: WsPalsu) => {
  ws.terima({ serverContent: { turnComplete: true } });
  diam();
};
const isyarat = (ws: WsPalsu) =>
  ws.dikirim.map((x) => x.realtimeInput?.text).filter(Boolean) as string[];
const izinLagi = (remainingSec: number) =>
  vi.mocked(lanjutNgobrol).mockResolvedValue({
    data: { id: "s1", token: "auth/y", model: "gemini-4-live", remainingSec },
  } as Awaited<ReturnType<typeof lanjutNgobrol>>);
/** Sambungan baru sampai AI bicara lagi. */
const tersambungLagi = async () => {
  await beres();
  const ws = WsPalsu.akhir;
  ws.onopen?.();
  ws.terima({ setupComplete: {} });
  ws.terima(suaraAi("Let's go on."));
  return ws;
};

beforeEach(() => {
  WsPalsu.jumlah = 0;
  izinLagi(200);
  vi.mocked(jedaNgobrol).mockResolvedValue({
    data: { usedSec: 10, remainingSec: 290, resumesLeft: 1 },
  } as Awaited<ReturnType<typeof jedaNgobrol>>);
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
    data: { text: draf ? "I am find" : "I am fine", final: !draf, sure: true },
    message: "",
  }));
  vi.mocked(akhiriNgobrol).mockResolvedValue({
    data: { usedSec: 42, remainingSec: 258 },
  } as Awaited<ReturnType<typeof akhiriNgobrol>>);
});
afterEach(async () => {
  await Promise.all(jalan.map((o) => o.batal()));
  jalan = [];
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

  it("teks pelajar muncul selagi ia bicara, dan sambungannya ikut ditutup", async () => {
    vi.mocked(mulaiNgobrol).mockResolvedValue({
      data: {
        id: "s1",
        token: "auth/x",
        model: "gemini-4-live",
        words: { token: "auth/w", model: "tulis" },
        remainingSec: 300,
      },
    } as Awaited<ReturnType<typeof mulaiNgobrol>>);
    const semula = WsPalsu.semua.length;
    const { o, ws: akhir } = await tersambung();
    const tulis = WsPalsu.semua[semula];
    expect(tulis.url).toContain("auth%2Fw");
    tulis.terima({ setupComplete: {} });
    giliranku(akhir);
    expect(tulis.dikirim).toHaveLength(0); // suara AI tidak ikut ditulis
    bicara(500);
    expect(tulis.dikirim.length).toBeGreaterThan(20);
    tulis.terima({
      serverContent: { interimInputTranscription: { text: " I am" } },
    });
    expect(kini()).toBe("aku");
    expect(kabar.ucapan.mock.lastCall?.[0].at(-1)).toMatchObject({
      dari: "aku",
      teks: "I am",
    });
    tulis.terima({
      serverContent: { inputTranscription: { text: " I am fine." } },
    });
    bicara(1100, 0);
    akhir.terima(suaraAi("Great!"));
    o.jeda();
    await vi.advanceTimersByTimeAsync(500); // mungkin masih ada potongan lagi
    expect(tulisNgobrol).not.toHaveBeenCalled();
    expect(tulis.ditutup).toBe(true);
    expect(jedaNgobrol).toHaveBeenCalledWith(
      "s1",
      expect.arrayContaining([{ role: "user", text: "I am fine." }]),
    );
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
    bicara(900, 0);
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

  it("kabar disela terlambat: ucapannya tetap ditulis dari awal", async () => {
    const { ws } = await tersambung();
    const lama = () =>
      (vi.mocked(tulisNgobrol).mock.lastCall![1].size - 44) / 32;
    bicara(2000, 0.001, 0.1);
    bicara(200);
    await vi.advanceTimersByTimeAsync(2400);
    bicara(2400);
    ws.terima({ serverContent: { interrupted: true } });
    ws.terima(suaraAi("Sure."));
    await beres();
    expect(lama()).toBeGreaterThanOrEqual(2900); // sejak mulai bicara, dan 0,5 detik sebelumnya
    expect(lama()).toBeLessThan(3100);
  });

  /** Suara asli (bukan sunyi) yang dikirim ke Google, dalam milidetik. */
  const didengar = (ws: WsPalsu) =>
    ws.dikirim.filter((x) => {
      const a = x.realtimeInput?.audio as { data: string } | undefined;
      return a && /[^A=]/.test(a.data);
    }).length * 20;

  it("suara AI dari pengeras suara tidak dikira ucapan pelajar", async () => {
    const { ws } = await tersambung();
    bicara(3000, 0.05, 0.1);
    expect(didengar(ws)).toBe(0);
    expect(kini()).toBe("ai");
    giliranku(ws);
    bicara(200, 0.05); // gemanya sampai sedikit setelah AI selesai
    bicara(300, 0.001);
    expect(kini()).toBe("siap");
    expect(didengar(ws)).toBe(0);
    bicara(300);
    expect(kini()).toBe("aku");
    expect(didengar(ws)).toBeGreaterThanOrEqual(300);
  });

  it("menyela lewat pengeras suara tetap terdengar, dari awal katanya", async () => {
    const { ws } = await tersambung();
    bicara(4000, 0.01, 0.1);
    expect(didengar(ws)).toBe(0);
    bicara(400, 0.15, 0.1);
    expect(didengar(ws)).toBeGreaterThanOrEqual(700);
  });

  it("suara pelan di sekitar tidak menahan giliran AI", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(500);
    bicara(700, 0.007);
    const n = didengar(ws);
    bicara(2000, 0.007);
    expect(didengar(ws)).toBeLessThanOrEqual(n + 100);
  });

  it("tidak dijawab walaupun ada ucapannya: disambung lagi, tidak berputar-putar", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "I am fine.", final: true, sure: true },
      message: "",
    });
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(500);
    bicara(1100, 0);
    await beres();
    expect(kini()).toBe("pikir");
    // Bunyi di sekitar tiap 3 detik mengulang "berpikir".
    for (let i = 0; i < 4 && kini() !== "putus"; i++) {
      await vi.advanceTimersByTimeAsync(2_500);
      if (kini() === "putus") break;
      bicara(100);
      bicara(1100, 0);
      await vi.advanceTimersByTimeAsync(500);
    }
    expect(kini()).toBe("putus");
    expect(isyarat(await tersambungLagi())[0]).toMatch(
      /Learner: I am fine\.\n.*The learner spoke last and you have not answered yet/,
    );
  });

  it("berhenti di tengah kalimat: AI menunggu lebih lama, tapi tidak selamanya", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "I like it because", final: true, sure: true },
      message: "",
    });
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(500);
    bicara(900, 0);
    await beres();
    const n = ws.dikirim.length;
    bicara(2000, 0);
    expect(ws.dikirim).toHaveLength(n); // Google belum menghitung diamnya
    expect(kini()).toBe("aku");
    bicara(200); // lanjut bicara: terkirim dari awal katanya
    expect(ws.dikirim.length).toBeGreaterThan(n + 10);
    // Sunyi sebelumnya tidak ikut: Google mengira gilirannya selesai.
    expect(ws.dikirim.length).toBeLessThan(n + 16);
    bicara(900, 0);
    await beres();
    await vi.advanceTimersByTimeAsync(3_000);
    bicara(300, 0);
    expect(kini()).toBe("pikir");
  });

  it("kalimat yang tidak dilanjutkan, tunggu 3 detik: tidak dianggap macet", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "I like it because", final: true, sure: true },
      message: "",
    });
    const { ws } = await tersambung(3);
    giliranku(ws);
    bicara(500);
    bicara(900, 0);
    await beres();
    await vi.advanceTimersByTimeAsync(2_900);
    bicara(20, 0);
    await vi.advanceTimersByTimeAsync(200);
    bicara(2_400, 0);
    expect(kini()).toBe("pikir");
    await vi.advanceTimersByTimeAsync(3_300);
    expect(kini()).toBe("pikir");
  });

  it("bunyi yang bukan ucapan tidak meninggalkan gelembung kosong", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "", final: true, sure: true },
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

  it("bola saat bicara: selesai; bukan ucapan: kembali ke giliranmu", async () => {
    vi.mocked(tulisNgobrol).mockResolvedValue({
      data: { text: "", final: true, sure: true },
      message: "",
    });
    const { o, ws } = await tersambung();
    ws.terima({ serverContent: { turnComplete: true } });
    diam();
    bicara(200);
    o.bola();
    expect(ws.dikirim.at(-1)).toEqual({
      realtimeInput: { audioStreamEnd: true },
    });
    expect(kini()).toBe("pikir");
    bicara(200); // suara sekitar setelah bola ditekan
    expect(kini()).toBe("pikir");
    await vi.advanceTimersByTimeAsync(8_300);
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
    expect(akhiriNgobrol).toHaveBeenCalledExactlyOnceWith(
      "s1",
      expect.any(Array),
    );
    expect(kabar.selesai).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        detik: 42,
        giliran: 1,
        sebab: "akhiri",
      }),
    );
  });

  it("selesai: teks terakhir ditunggu dulu, supaya catatannya dari yang teliti", async () => {
    const { o, ws } = await tersambung();
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(29_000);
    ws.terima(suaraAi("What do you eat?"));
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(5_000); // cukup lama untuk dicatat
    bicara(600);
    let tulis!: (teks: string) => void;
    vi.mocked(tulisNgobrol).mockImplementation(
      () =>
        new Promise((r) => {
          tulis = (text) =>
            r({ data: { text, final: true, sure: true }, message: "" });
        }),
    );
    o.akhiri();
    await beres();
    expect(kabar.menutup).toHaveBeenCalledOnce();
    expect(akhiriNgobrol).not.toHaveBeenCalled();
    tulis("I eat rice.");
    await beres();
    const isi = [
      { role: "ai", text: "Hi!" },
      { role: "ai", text: "What do you eat?" },
      { role: "user", text: "I eat rice." },
    ];
    expect(akhiriNgobrol).toHaveBeenCalledExactlyOnceWith("s1", isi);
    expect(kabar.selesai).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ giliran: 1, isi }),
    );
  });

  it("halaman ditutup saat menunggu: dikirim saat itu juga, satu kali", async () => {
    const { o, ws } = await tersambung();
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(29_000);
    ws.terima(suaraAi("And you?"));
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(5_000);
    bicara(600);
    vi.mocked(tulisNgobrol).mockReturnValue(new Promise(() => {}));
    o.akhiri();
    await beres();
    expect(akhiriNgobrol).not.toHaveBeenCalled();
    void o.batal();
    expect(akhiriNgobrol).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(8_000);
    expect(akhiriNgobrol).toHaveBeenCalledOnce();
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
    await vi.advanceTimersByTimeAsync(20_000);
    expect(kabar.selesai.mock.lastCall?.[0].sebab).toBe("waktu");
    void o;
  });

  it("dijeda: mikrofon mati dan waktu berhenti; lanjut dengan isi obrolannya", async () => {
    const { o, ws } = await tersambung();
    ws.terima(suaraAi("How are you?"));
    giliranku(ws);
    bicara(300);
    bicara(500, 0);
    await vi.advanceTimersByTimeAsync(10_000);
    o.jeda();
    expect(kini()).toBe("jeda");
    expect(ws.ditutup).toBe(true);
    expect(alat.tutup).toHaveBeenCalledOnce();
    expect(jedaNgobrol).toHaveBeenCalledExactlyOnceWith(
      "s1",
      expect.any(Array),
    );
    const sisa = kabar.sisa.mock.lastCall;
    await vi.advanceTimersByTimeAsync(300_000);
    expect(kabar.sisa.mock.lastCall).toEqual(sisa);
    expect(kabar.selesai).not.toHaveBeenCalled();

    o.bola();
    o.lanjut();
    expect(kini()).toBe("lanjut");
    const baru = await tersambungLagi();
    expect(baru.url).toContain("auth%2Fy");
    expect(lanjutNgobrol).toHaveBeenCalledExactlyOnceWith("s1", {
      wait: 1,
      lostSec: 300,
    });
    expect(isyarat(baru)[0]).toContain(
      "paused the talk and is back. The talk so far:\nYou: Hi! How are you?\nLearner: I am fine\nGo on",
    );
    expect(kini()).toBe("ai");
    expect(kabar.ucapan.mock.lastCall?.[0]).toHaveLength(3);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(kabar.sisa).toHaveBeenLastCalledWith(190);
  });

  it("dijeda saat AI bicara: AI diminta mengulang kalimatnya yang terpotong", async () => {
    const { o, ws } = await tersambung();
    ws.terima(suaraAi("I'm Gemini, an AI"));
    o.jeda();
    o.lanjut();
    expect(isyarat(await tersambungLagi())[0]).toMatch(
      /no new topic\. Your last line was cut off/,
    );
  });

  it("dijeda tepat setelah bicara: teks ucapan terakhir ditunggu dulu", async () => {
    const { o, ws } = await tersambung();
    giliranku(ws);
    bicara(500);
    let tulis: (text: string) => void = () => {};
    vi.mocked(tulisNgobrol).mockReturnValueOnce(
      new Promise((r) => {
        tulis = (text) =>
          r({ data: { text, final: true, sure: true }, message: "" });
      }),
    );
    o.jeda();
    o.lanjut();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(WsPalsu.akhir).toBe(ws);
    tulis("What is your name?");
    expect(isyarat(await tersambungLagi())[0]).toMatch(
      /Learner: What is your name\?\n.*answer that now/,
    );
  });

  it("dijeda terlalu lama: selesai; mikrofon hilang: tetap dijeda", async () => {
    const { o } = await tersambung();
    o.jeda();
    vi.mocked(bukaSuara).mockRejectedValueOnce(new GagalMik("tanpa-mik"));
    o.lanjut();
    await beres();
    expect(kini()).toBe("jeda");
    expect(kabar.gagalMik).toHaveBeenCalledOnce();
    expect(lanjutNgobrol).not.toHaveBeenCalled();
    vi.mocked(lanjutNgobrol).mockRejectedValue(
      new Error("ngobrol_pause_expired"),
    );
    o.lanjut();
    await beres();
    expect(kabar.selesai.mock.lastCall?.[0].sebab).toBe("jeda");
  });

  it("putus: langsung disambung lagi, waktunya berhenti", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(5_000);
    ws.onclose?.({ code: 1006, reason: "" });
    expect(kini()).toBe("putus");
    expect(alat.tutup).not.toHaveBeenCalled(); // mikrofonnya tetap terbuka
    const baru = await tersambungLagi();
    expect(isyarat(baru)[0]).toContain("connection dropped");
    expect(kini()).toBe("ai");
    expect(jedaNgobrol).not.toHaveBeenCalled();
  });

  it("jaringan hilang: dicoba terus, dan saat ditekan; menyerah setelah satu menit", async () => {
    const { o } = await tersambung();
    vi.mocked(lanjutNgobrol).mockRejectedValue(new Error("Network Error"));
    vi.mocked(akhiriNgobrol).mockRejectedValue(new Error("Network Error"));
    await vi.advanceTimersByTimeAsync(20_000);
    window.dispatchEvent(new Event("offline"));
    await vi.advanceTimersByTimeAsync(5_000);
    expect(kini()).toBe("putus");
    const kali = vi.mocked(lanjutNgobrol).mock.calls.length;
    expect(kali).toBeGreaterThan(1);
    o.lanjut();
    await beres();
    expect(lanjutNgobrol).toHaveBeenCalledTimes(kali + 1);
    await vi.advanceTimersByTimeAsync(50_000);
    expect(kabar.selesai).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(20_000);
    // Server juga tidak terjawab: lamanya dari jam di sini.
    expect(kabar.selesai).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        detik: 20,
        giliran: 0,
        sebab: "putus",
      }),
    );
  });

  it("sambungan baru yang gagal dicoba lagi, satu sambungan saja", async () => {
    const { o, ws } = await tersambung();
    ws.onclose?.({ code: 1006, reason: "" });
    await beres();
    expect(WsPalsu.jumlah).toBe(2);
    o.lanjut();
    await beres();
    expect(WsPalsu.jumlah).toBe(2);
    WsPalsu.akhir.onclose?.({ code: 1011, reason: "" });
    await vi.advanceTimersByTimeAsync(2_100);
    expect(WsPalsu.jumlah).toBe(3);
    await tersambungLagi();
    expect(kini()).toBe("ai");
  });

  it("lama diam: ditawari bantuan, lalu dijeda sendiri", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    for (let i = 0; i < 29; i++) {
      bicara(20, 0.001);
      await vi.advanceTimersByTimeAsync(1_000);
      expect(kini()).toBe(i < 10 ? "siap" : "lama");
    }
    await vi.advanceTimersByTimeAsync(1_500);
    expect(kini()).toBe("jeda-otomatis");
    expect(jedaNgobrol).toHaveBeenCalledOnce();
  });

  it("mikrofon mati, dan tempat ramai", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(20, 0);
    await vi.advanceTimersByTimeAsync(8_300);
    expect(kini()).toBe("bisu");
    bicara(20, 0.001);
    expect(kini()).toBe("siap");
    bicara(200);
    expect(kini()).toBe("aku");
    await vi.advanceTimersByTimeAsync(15_300);
    expect(kini()).toBe("ramai");
  });

  it("Ulangi: suara yang sama diputar lagi, mikrofonnya tidak dikirim", async () => {
    const { o, ws } = await tersambung();
    ws.terima(suaraAi("How are you?"));
    alat.putar.mockClear();
    o.ulangi(); // masih bicara: dari awal
    expect(alat.putar).toHaveBeenCalledTimes(2);
    expect(kini()).toBe("ai");
    giliranku(ws);

    o.ulangi();
    expect(alat.putar).toHaveBeenCalledTimes(4);
    expect(kini()).toBe("ulang");
    const n = ws.dikirim.length;
    bicara(300);
    expect(ws.dikirim).toHaveLength(n);
    diam();
    expect(kini()).toBe("siap");
    o.ulangi();
    o.bola();
    expect(kini()).toBe("siap");

    bicara(300);
    ws.terima(suaraAi("Great!"));
    giliranku(ws);
    alat.putar.mockClear();
    o.ulangi(); // hanya giliran yang terakhir
    expect(alat.putar).toHaveBeenCalledOnce();
  });

  it("Bantu aku: ucapan AI yang sudah lengkap, lalu AI mengulang pertanyaannya", async () => {
    const { o, ws } = await tersambung();
    const lengkap = () => kabar.ucapan.mock.lastCall?.[0][0].lengkap;
    expect(lengkap()).toBeFalsy();
    ws.terima({ serverContent: { generationComplete: true } });
    expect(lengkap()).toBe(true);
    vi.mocked(bantuNgobrol).mockResolvedValue({
      data: {
        meaning: "Hai!",
        question: { en: "Hi!", id: "Hai!" },
        starts: [{ en: "I …", id: "Saya …" }],
      },
      message: "",
    });
    await expect(o.bantuan("Hi!")).resolves.toEqual({
      arti: "Hai!",
      tanya: { en: "Hi!", id: "Hai!" },
      mulai: [{ en: "I …", id: "Saya …" }],
    });
    expect(bantuNgobrol).toHaveBeenCalledWith("s1", "Hi!");
    giliranku(ws);
    bicara(300);
    o.jeda(true);
    await beres();
    expect(kabar.sisaLanjut).toHaveBeenCalledWith(1);
    o.lanjut();
    const awal = isyarat(await tersambungLagi())[0];
    expect(awal).toContain("to get help");
    expect(awal).toMatch(/then ask your last question again\.\]$/);
  });

  it("tiap 45 detik AI diingatkan isi obrolannya, hanya saat pelajar bicara", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(300);
    await vi.advanceTimersByTimeAsync(10_000);
    expect(isyarat(ws)).toHaveLength(1);
    bicara(1100, 0);
    await beres();
    ws.terima(suaraAi("Great!"));
    await vi.advanceTimersByTimeAsync(40_000);
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(isyarat(ws)).toHaveLength(1);
    bicara(300);
    await vi.advanceTimersByTimeAsync(1_000);
    expect(isyarat(ws)).toHaveLength(2);
    expect(isyarat(ws)[1]).toContain(
      "do not answer it. The talk so far:\nYou: Hi!\nLearner: I am fine\nYou: Great!\nKeep",
    );
  });

  it("menjelang habis: AI bertanya sekali lagi, lalu pamit dan selesai", async () => {
    const { ws } = await tersambung();
    await vi.advanceTimersByTimeAsync(256_000);
    expect(isyarat(ws)).toHaveLength(1); // AI masih bicara
    giliranku(ws);
    await vi.advanceTimersByTimeAsync(300);
    expect(isyarat(ws)).toHaveLength(1); // saat sunyi AI bisa ikut menjawab
    bicara(300);
    await vi.advanceTimersByTimeAsync(300);
    expect(isyarat(ws).at(-1)).toMatch(/one last short question/);
    ws.terima(suaraAi("Last question: tea or coffee?"));
    expect(kini()).toBe("akhir");
    ws.terima(suaraAi(" Tell me!"));
    expect(kini()).toBe("akhir");
    giliranku(ws);
    expect(kini()).toBe("siap");
    bicara(300);
    ws.terima(suaraAi("Nice. Goodbye!"));
    expect(kini()).toBe("ai");
    giliranku(ws);
    await beres();
    expect(kabar.selesai.mock.lastCall?.[0]).toMatchObject({
      giliran: 2,
      sebab: "waktu",
    });
    expect(isyarat(ws)).toHaveLength(2);
  });

  it("waktu habis saat bicara tidak memotong: AI menjawab dan pamit", async () => {
    const { ws } = await tersambung();
    giliranku(ws);
    bicara(300);
    await vi.advanceTimersByTimeAsync(305_000);
    expect(isyarat(ws).at(-1)).toMatch(/^\[Time is up/);
    expect(kabar.selesai).not.toHaveBeenCalled();
    ws.terima(suaraAi("Great. Bye!"));
    giliranku(ws);
    await beres();
    expect(kabar.selesai.mock.lastCall?.[0].sebab).toBe("waktu");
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
    expect(akhiriNgobrol).toHaveBeenCalledWith("s1", []);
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
    expect(akhiriNgobrol).toHaveBeenCalledWith("s9", []);
    expect(kabar.selesai).not.toHaveBeenCalled();
    expect(kabar.gagal).not.toHaveBeenCalled();
  });
});
