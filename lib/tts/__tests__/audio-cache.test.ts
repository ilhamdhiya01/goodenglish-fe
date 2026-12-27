import { expect, it, vi } from "vitest";

// Minimal Cache Storage and AudioContext, enough for storeAudio/readStored.
const store = new Map<string, Response>();
const dropped: string[] = [];
vi.stubGlobal("caches", {
  delete: async (name: string) => dropped.push(name),
  open: async () => ({
    match: async (u: string) => store.get(u)?.clone(),
    put: async (u: string, r: Response) => void store.set(u, r),
    keys: async () => [...store.keys()].map((url) => ({ url })),
    delete: async (k: { url: string }) => store.delete(k.url),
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
}
vi.stubGlobal(
  "AudioContext",
  class {
    createBuffer = (_c: number, n: number, rate: number) =>
      new FakeBuffer(n, rate);
  },
);

const { readStored, storeAudio } = await import("../audio");

it("keeps audio for a later visit and drops the oldest past the cap", async () => {
  const buf = new FakeBuffer(3, 24000);
  buf.data.set([0, 0.5, -1]);
  await storeAudio("af_heart|0.95|hello", buf as unknown as AudioBuffer);
  const back = (await readStored(
    "af_heart|0.95|hello",
  )) as unknown as FakeBuffer;
  expect(back.sampleRate).toBe(24000);
  expect([...back.data].map((v) => Math.round(v * 100) / 100)).toEqual([
    0, 0.5, -1,
  ]);
  expect(await readStored("af_heart|0.95|other")).toBeNull();

  for (let i = 0; i < 400; i++)
    await storeAudio("v|1|" + i, buf as unknown as AudioBuffer);
  expect(store.size).toBe(400);
  expect(await readStored("af_heart|0.95|hello")).toBeNull();
});

it("clears what the app kept before: audio without a version, the device's model", () => {
  expect(dropped).toEqual(["tts-audio-v1", "transformers-cache"]);
});
