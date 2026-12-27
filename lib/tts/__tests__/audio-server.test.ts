import { beforeEach, expect, it, vi } from "vitest";

import type { SessionData } from "@/lib/types/session.types";

// Audio from the server (GET /tts), kept under the voice version it speaks with.
vi.stubGlobal("caches", {
  delete: async () => true,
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
const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

const { generate } = await import("../audio");
const { useAccessStore } = await import("@/stores/useAccessStore");

// A server speaking with `v`; none = a backend from before versions.
const speaks = (v?: string) => () =>
  Promise.resolve(
    new Response(
      new ArrayBuffer(8),
      v ? { headers: { "X-TTS-Version": v } } : {},
    ),
  );
const ok = speaks();
const session = (ttsVersion?: string) =>
  useAccessStore.setState({ session: { ttsVersion } as SessionData });
const urlOf = (i = 0) => new URL(fetchMock.mock.calls[i][0], "http://x");

beforeEach(() => {
  fetchMock.mockReset();
  useAccessStore.setState({ session: null });
  Object.defineProperty(navigator, "onLine", {
    value: true,
    configurable: true,
  });
});

it("plays the server's audio, asked for with the session cookie", async () => {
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
    v: "kokoro",
  });
  expect(fetchMock.mock.calls[0][1]).toMatchObject({ credentials: "include" });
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

it("gives null when the server has no audio", async () => {
  fetchMock.mockResolvedValue(new Response("{}", { status: 503 }));
  expect(await generate("Not there.", "af_heart", 0.95)).toBeNull();
  fetchMock.mockRejectedValue(new TypeError("fetch failed"));
  expect(await generate("Not there.", "af_heart", 0.95)).toBeNull();
});

it("skips the server when offline", async () => {
  Object.defineProperty(navigator, "onLine", {
    value: false,
    configurable: true,
  });
  expect(await generate("Offline.", "af_heart", 0.95)).toBeNull();
  expect(fetchMock).not.toHaveBeenCalled();
});

it("never plays one voice from what was kept of another, tab still open", async () => {
  const S = "supertonic3-r1";
  const asked = () =>
    urlOf(fetchMock.mock.calls.length - 1).searchParams.get("v");
  session("kokoro");
  fetchMock.mockImplementation(speaks("kokoro"));
  const kokoro = await generate("Switch.", "af_heart", 0.95);

  // The server changes its voice. What was kept still plays until a line
  // brings the news, and that line isn't kept under the old version.
  fetchMock.mockImplementation(speaks(S));
  expect(await generate("Switch.", "af_heart", 0.95)).toBe(kokoro);
  await generate("News.", "af_heart", 0.95);
  expect(asked()).toBe("kokoro");
  expect(useAccessStore.getState().session?.ttsVersion).toBe(S);
  const supertonic = await generate("Switch.", "af_heart", 0.95);
  expect(supertonic).not.toBe(kokoro);
  expect(asked()).toBe(S);
  await generate("News.", "af_heart", 0.95);
  expect(asked()).toBe(S);

  // And back, slow lines too.
  fetchMock.mockImplementation(speaks("kokoro"));
  await generate("Back.", "af_heart", 0.6);
  expect(useAccessStore.getState().session?.ttsVersion).toBe("kokoro");
  expect(await generate("Switch.", "af_heart", 0.95)).toBe(kokoro);
});
