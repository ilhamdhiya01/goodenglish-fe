import { afterEach, describe, expect, it, vi } from "vitest";

import {
  bukaMik,
  bukaSuara,
  keBase64,
  pcmKirim,
  pcmTerima,
  wav,
} from "../suara";

describe("suara", () => {
  it("48 kHz dikirim sebagai 16 kHz, dan isinya tetap", () => {
    const x = Float32Array.from({ length: 960 }, (_, i) =>
      i < 480 ? 0.5 : -1,
    );
    const balik = pcmTerima(keBase64(pcmKirim(x, 48_000)));
    expect(balik).toHaveLength(320);
    expect(balik[0]).toBeCloseTo(0.5, 3);
    expect(balik[319]).toBeCloseTo(-1, 3);
  });

  it("44,1 kHz dan suara yang terlalu keras tidak merusak hasilnya", () => {
    const balik = pcmTerima(
      keBase64(pcmKirim(new Float32Array(882).fill(3), 44_100)),
    );
    expect(balik).toHaveLength(320);
    expect(Math.max(...balik)).toBeCloseTo(1, 3);
  });

  it("WAV: panjangnya tertulis benar", async () => {
    const b = wav([new Int16Array(160), new Int16Array(40)]);
    const v = new DataView(await b.arrayBuffer());
    expect(b.size).toBe(444);
    expect(v.getUint32(4, true)).toBe(436);
    expect(v.getUint32(24, true)).toBe(16_000);
    expect(v.getUint32(40, true)).toBe(400);
  });

  it("browser tanpa mikrofon atau AudioWorklet", async () => {
    await expect(
      bukaSuara(
        () => {},
        () => {},
      ),
    ).rejects.toMatchObject({
      jenis: "browser",
    });
  });
});

describe("mikrofon yang dipakai", () => {
  afterEach(() => vi.unstubAllGlobals());

  /** `bawaan` = yang dibuka browser kalau tidak diminta. */
  const pakai = async (bawaan: string, semua: string[]) => {
    const stream = (label: string) => ({
      getAudioTracks: () => [{ label }],
      getTracks: () => [{ stop: vi.fn() }],
    });
    vi.stubGlobal("navigator", {
      mediaDevices: {
        getUserMedia: async (c: { audio: { deviceId?: { exact: string } } }) =>
          stream(c.audio.deviceId?.exact ?? bawaan),
        enumerateDevices: async () =>
          semua.map((label) => ({
            kind: "audioinput",
            label,
            deviceId: label,
          })),
      },
    });
    return (await bukaMik()).getAudioTracks()[0].label;
  };

  it("earphone Bluetooth diganti mikrofon laptop, di Chrome dan Safari", async () => {
    const chrome = "MacBook Air Microphone (Built-in)";
    expect(
      await pakai("soundcore R50i NC (Bluetooth)", ["x (Bluetooth)", chrome]),
    ).toBe(chrome);
    const safari = "MacBook Air Microphone";
    expect(
      await pakai("soundcore R50i NC", ["soundcore R50i NC", safari]),
    ).toBe(safari);
  });

  it("mikrofon USB dan HP tidak diganti", async () => {
    const usb = "Yeti Stereo Microphone (046d:0ab7)";
    expect(await pakai(usb, [usb, "MacBook Air Microphone (Built-in)"])).toBe(
      usb,
    );
    expect(await pakai("iPhone Microphone", ["iPhone Microphone"])).toBe(
      "iPhone Microphone",
    );
  });
});
