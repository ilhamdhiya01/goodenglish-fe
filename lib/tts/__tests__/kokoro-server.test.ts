import { beforeEach, expect, it, vi } from "vitest";

// Audio from the server first (GET /tts); the model only when it has none.
vi.stubGlobal("caches", {
  open: async () => ({
    match: async () => undefined,
    put: async () => {},
    keys: async () => [],
    delete: async () => true,
  }),
});
class FakeBuffer {
  data: Float32Array;
  constructor(
    n: number,
    public sampleRate: number,
  ) {
    this.data = new Float32Array(n);
  }
  getChannelData = () => this.data;
  copyToChannel = (d: Float32Array) => this.data.set(d);
}
const RATE = 24000;
vi.stubGlobal(
  "AudioContext",
  class {
    createBuffer = (_c: number, n: number, rate: number) =>
      new FakeBuffer(n, rate);
    // One second of a tone, whatever the bytes.
    decodeAudioData = async () => {
      const b = new FakeBuffer(RATE, RATE);
      b.data.forEach((_, i) => (b.data[i] = Math.sin(i / 10) * 0.3));
      return b;
    };
  },
);
// Counts model loads: the worker is only made when the model is needed.
let workers = 0;
vi.stubGlobal(
  "Worker",
  class {
    constructor() {
      workers++;
    }
    postMessage() {}
  },
);

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

const { generate } = await import("../kokoro");

const ok = () => Promise.resolve(new Response(new ArrayBuffer(8)));
const urlOf = (i = 0) => new URL(fetchMock.mock.calls[i][0], "http://x");

beforeEach(() => {
  fetchMock.mockReset();
  workers = 0;
  Object.defineProperty(navigator, "onLine", {
    value: true,
    configurable: true,
  });
});

it("plays the server's audio without loading the model, with the session cookie", async () => {
  fetchMock.mockImplementation(ok);
  const buf = (await generate(
    "We want it.",
    "am_michael",
    0.95,
  )) as unknown as FakeBuffer;
  expect(buf.data.length).toBe(RATE);
  const u = urlOf();
  expect(u.pathname.endsWith("/tts")).toBe(true);
  expect(Object.fromEntries(u.searchParams)).toEqual({
    text: "We want it.",
    voice: "am_michael",
    speed: "0.95",
  });
  expect(fetchMock.mock.calls[0][1]).toMatchObject({ credentials: "include" });
  expect(workers).toBe(0);
  // Kept: the same line again asks nobody.
  await generate("We want it.", "am_michael", 0.95);
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

it("reads with the woman's voice unless told otherwise", async () => {
  fetchMock.mockImplementation(ok);
  await generate("Default voice.");
  expect(urlOf().searchParams.get("voice")).toBe("af_heart");
});

it("asks for a slow line at the clean pace and stretches it here", async () => {
  fetchMock.mockImplementation(ok);
  const buf = (await generate(
    "Slowly now.",
    "af_heart",
    0.6,
  )) as unknown as FakeBuffer;
  expect(urlOf().searchParams.get("speed")).toBe("0.8");
  // 0.8 / 0.6: a third longer.
  expect(buf.data.length / RATE).toBeCloseTo(0.8 / 0.6, 1);
});

it("gives null without the model when the server has no audio", async () => {
  fetchMock.mockResolvedValue(new Response("{}", { status: 503 }));
  expect(await generate("Not there.", "af_heart", 0.95, false)).toBeNull();
  fetchMock.mockRejectedValue(new TypeError("fetch failed"));
  expect(await generate("Not there.", "af_heart", 0.95, false)).toBeNull();
  expect(workers).toBe(0);
});

it("skips the server when offline", async () => {
  Object.defineProperty(navigator, "onLine", {
    value: false,
    configurable: true,
  });
  expect(await generate("Offline.", "af_heart", 0.95, false)).toBeNull();
  expect(fetchMock).not.toHaveBeenCalled();
});
