import { afterEach, describe, expect, it, vi } from "vitest";

// pickDevice remembers its answer, so each case gets a fresh module.
const device = async (nav: object) => {
  vi.resetModules();
  vi.stubGlobal("navigator", nav);
  const { pickDevice, weakDevice } = await import("../kokoro");
  return { weak: weakDevice(), device: await pickDevice() };
};
const gpu = (adapter: unknown) => ({
  requestAdapter: () => Promise.resolve(adapter),
});

afterEach(() => vi.unstubAllGlobals());

describe("pickDevice", () => {
  it("uses WebGPU only on a strong device whose GPU has an adapter", async () => {
    expect(
      await device({ deviceMemory: 8, hardwareConcurrency: 8, gpu: gpu({}) }),
    ).toEqual({ weak: false, device: "webgpu" });
  });

  it("falls back to WASM when navigator.gpu has no adapter", async () => {
    expect(
      (
        await device({
          deviceMemory: 8,
          hardwareConcurrency: 8,
          gpu: gpu(null),
        })
      ).device,
    ).toBe("wasm");
    expect((await device({ hardwareConcurrency: 8 })).device).toBe("wasm");
  });

  it("gives a weak phone the small model even with a GPU", async () => {
    expect(
      await device({ deviceMemory: 4, hardwareConcurrency: 8, gpu: gpu({}) }),
    ).toEqual({ weak: true, device: "wasm" });
    expect(
      await device({ deviceMemory: 2, hardwareConcurrency: 8, gpu: gpu({}) }),
    ).toEqual({ weak: true, device: "wasm" });
    // Safari: no deviceMemory, judged by cores.
    expect((await device({ hardwareConcurrency: 4, gpu: gpu({}) })).weak).toBe(
      true,
    );
    expect((await device({ hardwareConcurrency: 6, gpu: gpu({}) })).weak).toBe(
      false,
    );
  });
});
