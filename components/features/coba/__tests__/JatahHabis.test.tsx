import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { useAccessStore } from "@/stores/useAccessStore";

import JatahHabis from "../JatahHabis";

const coba = (jam: number) => {
  const iso = new Date(Date.now() + jam * 3_600_000).toISOString();
  useAccessStore.setState({
    session: {
      expiresAt: iso,
      trial: { startedAt: iso, ended: false, keptUntil: iso },
    } as never,
  });
};
const teks = (apa: "tanya" | "sesi") =>
  render(<JatahHabis apa={apa} />).container.textContent;

describe("JatahHabis", () => {
  beforeEach(() => useAccessStore.setState({ session: null }));

  it("tanpa coba gratis: hanya kabarnya", () => {
    expect(teks("tanya")).toBe(
      "Jatah pertanyaan AI hari ini sudah habis. Coba lagi besok, ya.",
    );
  });

  it("coba gratis: menyebut jatah Premium", () => {
    coba(49);
    expect(teks("sesi")).toBe(
      "Jatah sesi hari ini sudah habis. Coba lagi besok, ya. Di Premium jatahnya 2 sesi sehari. Lihat paket",
    );
  });

  it("hari terakhir: tidak menyuruh coba lagi besok", () => {
    // Berakhir 1 detik lagi: tanggal WIB-nya pasti masih hari ini.
    coba(1 / 3600);
    expect(teks("tanya")).toBe(
      "Jatah pertanyaan AI hari ini sudah habis. Di Premium jatahnya 25 pertanyaan sehari. Lihat paket",
    );
  });
});
