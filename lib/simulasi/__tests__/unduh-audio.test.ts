import { afterEach, describe, expect, it, vi } from "vitest";

import {
  kemajuanUnduh,
  teksUnduh,
  unduhAudio,
} from "@/lib/simulasi/unduh-audio";

const berkas = ["a.mp3", "b.mp3", "c.mp3"];
const ok = () => new Response("12345678");
const sinyal = () => new AbortController().signal;

afterEach(() => vi.unstubAllGlobals());

describe("unduhAudio", () => {
  it("keeps what arrived and continues from there on a retry", async () => {
    const ambil = vi.fn(async (url: string) =>
      url.endsWith("b.mp3") ? new Response("", { status: 503 }) : ok(),
    );
    vi.stubGlobal("fetch", ambil);
    const simpanan = new Map([["a.mp3", new Blob(["x"])]]);
    const maju = vi.fn();
    await expect(
      unduhAudio("s", berkas, simpanan, { sinyal: sinyal(), maju }),
    ).rejects.toThrow("b.mp3: 503");

    ambil.mockImplementation(async () => ok());
    await unduhAudio("s", berkas, simpanan, { sinyal: sinyal(), maju });
    expect([...simpanan.keys()].sort()).toEqual(berkas);
    expect(ambil.mock.calls.map(([u]) => u)).not.toContain("/simulasi/s/a.mp3");
  });

  it("does not store the sign-in page as audio", async () => {
    const masuk = Object.defineProperty(ok(), "redirected", { value: true });
    vi.stubGlobal("fetch", async () => masuk);
    const simpanan = new Map<string, Blob>();
    await expect(
      unduhAudio("s", ["a.mp3"], simpanan, { sinyal: sinyal(), maju: vi.fn() }),
    ).rejects.toThrow();
    expect(simpanan.size).toBe(0);
  });

  it("stops when the screen is left", async () => {
    vi.stubGlobal("fetch", (_: string, { signal }: RequestInit) =>
      signal!.aborted
        ? Promise.reject(signal!.reason)
        : new Promise((_r, tolak) =>
            signal!.addEventListener("abort", () => tolak(signal!.reason)),
          ),
    );
    const luar = new AbortController();
    const janji = unduhAudio("s", berkas, new Map(), {
      sinyal: luar.signal,
      maju: vi.fn(),
    });
    luar.abort();
    await expect(janji).rejects.toThrow();
  });
});

describe("kemajuanUnduh", () => {
  const lama = { "a.mp3": 10, "b.mp3": 20, "c.mp3": 10 };
  it("estimates the total from the length of the audio", () => {
    const simpanan = new Map([["a.mp3", new Blob(["x".repeat(1024 * 512)])]]);
    expect(kemajuanUnduh(berkas, simpanan, lama)).toEqual({
      masuk: 0.5,
      total: 2,
      pct: 25,
    });
    expect(kemajuanUnduh(berkas, new Map(), lama)).toMatchObject({
      total: null,
      pct: 0,
    });
  });
  it("writes the size like the mock", () => {
    expect(teksUnduh(4.12, 7.02)).toBe("4,1 dari 7 MB");
    expect(teksUnduh(0, null)).toBe("");
  });
});
