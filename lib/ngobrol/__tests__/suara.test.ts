import { describe, expect, it } from "vitest";

import { bukaSuara, pcmKirim, pcmTerima } from "../suara";

describe("suara", () => {
  it("48 kHz dikirim sebagai 16 kHz, dan isinya tetap", () => {
    const x = Float32Array.from({ length: 960 }, (_, i) =>
      i < 480 ? 0.5 : -1,
    );
    const balik = pcmTerima(pcmKirim(x, 48_000));
    expect(balik).toHaveLength(320);
    expect(balik[0]).toBeCloseTo(0.5, 3);
    expect(balik[319]).toBeCloseTo(-1, 3);
  });

  it("44,1 kHz dan suara yang terlalu keras tidak merusak hasilnya", () => {
    const balik = pcmTerima(pcmKirim(new Float32Array(882).fill(3), 44_100));
    expect(balik).toHaveLength(320);
    expect(Math.max(...balik)).toBeCloseTo(1, 3);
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
