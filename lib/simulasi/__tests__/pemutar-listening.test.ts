import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  buatPemutar,
  type KeadaanPemutar,
  selaraskan,
} from "@/lib/simulasi/pemutar-listening";

const p = (ubah: Partial<KeadaanPemutar> = {}): KeadaanPemutar => ({
  audio: "a1.mp3",
  detik: 5,
  lama: 20,
  jalan: true,
  tamat: false,
  ...ubah,
});
const harus = (audio: string | null, detik: number) => ({ audio, detik });
const BIAR = { jenis: "biarkan" };

describe("selaraskan", () => {
  it("leaves a player that keeps up alone", () => {
    expect(selaraskan(harus("a1.mp3", 5.8), p())).toEqual(BIAR);
  });

  it("catches up after the tab slept, and goes back if it ran ahead", () => {
    expect(selaraskan(harus("a1.mp3", 12), p())).toEqual({
      jenis: "putar",
      muat: null,
      detik: 12,
    });
    expect(selaraskan(harus("a1.mp3", 2), p())).toMatchObject({ detik: 2 });
  });

  it("resumes a player that was paused from outside", () => {
    expect(selaraskan(harus("a1.mp3", 5.2), p({ jalan: false }))).toEqual({
      jenis: "putar",
      muat: null,
      detik: 5,
    });
  });

  it("starts the next file from its beginning, or in the middle", () => {
    const diam = p({ jalan: false, tamat: true, detik: 20 });
    expect(selaraskan(harus("q1.mp3", 0.4), diam)).toEqual({
      jenis: "putar",
      muat: "q1.mp3",
      detik: 0,
    });
    expect(selaraskan(harus("q1.mp3", 3), diam)).toMatchObject({ detik: 3 });
  });

  it("lets the last words finish, but not more than that", () => {
    const ekor = p({ detik: 19.4 });
    expect(selaraskan(harus("q1.mp3", 0.2), ekor)).toEqual(BIAR);
    expect(selaraskan(harus(null, 0.2), ekor)).toEqual(BIAR);
    expect(selaraskan(harus("q1.mp3", 0.2), p())).toMatchObject({
      muat: "q1.mp3",
    });
    expect(selaraskan(harus(null, 1), p())).toEqual({ jenis: "hentikan" });
  });

  it("stays silent during a pause", () => {
    expect(selaraskan(harus(null, 3), p({ jalan: false }))).toEqual(BIAR);
  });

  it("does not replay a finished file that is shorter than planned", () => {
    const tamat = p({ jalan: false, tamat: true, detik: 20 });
    expect(selaraskan(harus("a1.mp3", 21.5), tamat)).toEqual(BIAR);
    // Jam perangkat dimundurkan.
    expect(selaraskan(harus("a1.mp3", 4), tamat)).toMatchObject({ detik: 4 });
  });

  it("does not treat an unknown length as the end of the file", () => {
    expect(
      selaraskan(harus("q1.mp3", 0), p({ lama: NaN, detik: 0 })),
    ).toMatchObject({ muat: "q1.mp3" });
  });
});

describe("buatPemutar", () => {
  const play = vi.fn<() => Promise<void>>();
  beforeEach(() => {
    play.mockReset().mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  });
  afterEach(() => vi.restoreAllMocks());

  it("opens with silence when the tap lands in a pause", () => {
    const pemutar = buatPemutar((b) => `blob:${b}`, vi.fn());
    pemutar.buka(harus(null, 4));
    expect(play).toHaveBeenCalledTimes(1);
    expect(pemutar.el.src).toMatch(/^data:audio\/wav/);
    pemutar.sinkron(harus("q1.mp3", 0));
    expect(pemutar.el.src).toBe("blob:q1.mp3");
  });

  it("enters the file at the scheduled second", () => {
    const pemutar = buatPemutar((b) => `blob:${b}`, vi.fn());
    pemutar.buka(harus("a1.mp3", 7.5));
    expect(pemutar.el.src).toBe("blob:a1.mp3");
    expect(pemutar.el.currentTime).toBe(7.5);
  });

  it("reports only a refusal that needs a tap", async () => {
    const ditolak = vi.fn();
    const pemutar = buatPemutar((b) => `blob:${b}`, ditolak);
    play.mockRejectedValueOnce(new DOMException("", "AbortError"));
    pemutar.buka(harus("a1.mp3", 0));
    await Promise.resolve();
    expect(ditolak).not.toHaveBeenCalled();
    play.mockRejectedValueOnce(new DOMException("", "NotAllowedError"));
    pemutar.buka(harus("a1.mp3", 0));
    await vi.waitFor(() => expect(ditolak).toHaveBeenCalledTimes(1));
  });
});
