import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Catatan } from "@/lib/ngobrol/ngobrol.types";

import CatatanObrolan from "../CatatanObrolan";

const CATATAN: Catatan = {
  ringkas: "Bagus.",
  koreksi: [
    {
      id: "a",
      salah: "I am wake.",
      benar: "I wake.",
      alasan: "Tanpa am.",
      kali: 2,
    },
    {
      id: "b",
      salah: "to office",
      benar: "to the office",
      alasan: "Pakai the.",
      kali: 1,
    },
  ],
  natural: null,
};

const buka = (props: Partial<React.ComponentProps<typeof CatatanObrolan>>) => {
  const onHapus = vi.fn();
  render(
    <CatatanObrolan
      topik="rutinitas"
      level="pre"
      detik={260}
      giliran={9}
      sisa={2}
      status="jadi"
      catatan={CATATAN}
      transkrip={[{ id: "1", dari: "aku", teks: "I am wake." }]}
      dihapus={[]}
      onHapus={onHapus}
      onCoba={vi.fn()}
      onLagi={vi.fn()}
      onSelesai={vi.fn()}
      {...props}
    />,
  );
  return onHapus;
};

afterEach(cleanup);

describe("CatatanObrolan", () => {
  it("koreksi bisa dihapus dan diurungkan", () => {
    const onHapus = buka({});
    expect(screen.queryByText(/Ini muncul 2 kali/)).not.toBeNull();
    fireEvent.click(screen.getAllByText("Aku tidak bilang begitu")[1]);
    expect(onHapus).toHaveBeenCalledWith("b", true);
    cleanup();
    const urung = buka({ dihapus: ["b"] });
    expect(screen.queryByText("Pakai the.")).toBeNull();
    fireEvent.click(screen.getByText("Urungkan"));
    expect(urung).toHaveBeenCalledWith("b", false);
  });

  it("menandai kata yang salah, yang kurang, dan yang dibetulkan", () => {
    const [a, b] = CATATAN.koreksi;
    buka({ catatan: { ...CATATAN, koreksi: [{ ...a, fatal: true }, b] } });
    const isi = (tag: string) =>
      [...document.querySelectorAll(tag)].map((x) => x.textContent);
    expect(isi("del")).toEqual(["am"]);
    expect(isi("ins")).toEqual(["the"]);
    screen.getByText("(kurang kata)");
    // Hanya yang fatal yang diberi tanda.
    screen.getByText("Bisa bikin salah paham");
  });

  it("menyebut levelnya dan berapa kalimat yang perlu dibetulkan", () => {
    buka({});
    screen.getByText("Level A2");
    screen.getByText("2 kalimat perlu dibetulkan");
    cleanup();
    buka({ dihapus: ["b"] });
    screen.getByText("1 kalimat perlu dibetulkan");
    cleanup();
    buka({ dihapus: ["a", "b"] });
    expect(screen.queryByText(/perlu dibetulkan/)).toBeNull();
  });

  it("tanpa koreksi dikatakan jelas", () => {
    buka({ catatan: { ...CATATAN, koreksi: [] } });
    expect(screen.queryByText(/Tidak ada yang perlu dikoreksi/)).not.toBeNull();
    expect(screen.queryByText("Latih yang ini dulu")).toBeNull();
    expect(screen.queryByText(/Buku kesalahanku/)).toBeNull();
  });

  it("obrolan singkat: menyebut jatahnya terpakai atau tidak", () => {
    buka({ status: "singkat", detik: 20 });
    expect(screen.queryByText(/Jatahmu tidak berkurang/)).not.toBeNull();
    cleanup();
    buka({ status: "singkat", detik: 30 });
    expect(screen.queryByText(/memakai satu jatah/)).not.toBeNull();
    cleanup();
    buka({ status: "singkat", detik: 30, sisa: null });
    expect(screen.queryByText(/jatah/i)).toBeNull();
  });

  it("transkrip tetap bisa dibaca saat catatannya gagal", () => {
    buka({ status: "gagal", catatan: undefined });
    fireEvent.click(screen.getByText("Lihat transkrip (1 baris)"));
    expect(screen.queryByText("I am wake.")).not.toBeNull();
  });
});
