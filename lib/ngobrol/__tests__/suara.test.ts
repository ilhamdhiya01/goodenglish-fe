import { describe, expect, it } from "vitest";

import { bukaSuara, keBase64, pcmKirim, pcmTerima, wav } from "../suara";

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
