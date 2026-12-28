import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { Keadaan, Ucapan } from "@/lib/ngobrol/ngobrol.types";

import LayarObrolan from "../LayarObrolan";

const UCAPAN: Ucapan[] = [
  { id: "1", dari: "ai", teks: "Hi! What time do you wake up?", arti: "Hai!" },
  { id: "2", dari: "aku", teks: "I wake up at six." },
  { id: "3", dari: "ai", teks: "That’s early!", arti: "Pagi sekali!" },
];

const buka = (
  keadaan: Keadaan,
  props: Partial<React.ComponentProps<typeof LayarObrolan>> = {},
) => {
  const fn = {
    onBola: vi.fn(),
    onBantu: vi.fn(),
    onTeks: vi.fn(),
    onJeda: vi.fn(),
    onAkhiri: vi.fn(),
    onLanjut: vi.fn(),
    onBatal: vi.fn(),
    onUlangi: vi.fn(),
  };
  render(
    <LayarObrolan
      topik="Rutinitas pagi"
      keadaan={keadaan}
      sisaDetik={235}
      ucapan={UCAPAN}
      teks
      awalan={["I usually …"]}
      {...fn}
      {...props}
    />,
  );
  return fn;
};
const tombol = (name: string) => screen.queryByRole("button", { name });

afterEach(cleanup);

describe("LayarObrolan", () => {
  it("bola hanya bisa ditekan kalau ada gunanya", () => {
    const fn = buka("ai");
    fireEvent.click(tombol("Sela AI")!);
    expect(fn.onBola).toHaveBeenCalledOnce();
    cleanup();
    buka("aku");
    expect(tombol("Selesai bicara")).not.toBeNull();
    cleanup();
    buka("pikir");
    expect(tombol("Sela AI")).toBeNull();
    expect(tombol("Selesai bicara")).toBeNull();
  });

  it("arti hanya untuk ucapan AI terakhir, dan bisa ditutup", () => {
    buka("ai");
    expect(screen.queryByText("Pagi sekali!")).toBeNull();
    fireEvent.click(tombol("Arti")!);
    expect(screen.queryByText("Pagi sekali!")).not.toBeNull();
    expect(screen.queryByText("Hai!")).toBeNull();
    fireEvent.click(tombol("Tutup arti")!);
    expect(screen.queryByText("Pagi sekali!")).toBeNull();
  });

  it("arti selalu tampil: semua ucapan AI, tanpa tombol Arti", () => {
    buka("ai", { artiSelalu: true });
    expect(screen.queryByText("Hai!")).not.toBeNull();
    expect(screen.queryByText("Pagi sekali!")).not.toBeNull();
    expect(tombol("Arti")).toBeNull();
  });

  it.each([
    ["jeda", "Lanjut ngobrol"],
    ["putus", "Coba sekarang"],
  ] as const)("%s: hanya lanjut dan akhiri", (keadaan, lanjut) => {
    const fn = buka(keadaan);
    fireEvent.click(screen.getAllByRole("button", { name: lanjut }).at(-1)!);
    expect(fn.onLanjut).toHaveBeenCalledOnce();
    expect(tombol("Akhiri")).not.toBeNull();
    for (const x of ["Bantu aku", "Jeda", "Tutup teks", "Ulangi"])
      expect(tombol(x)).toBeNull();
  });

  it("sedang menyambung lagi: Lanjut tidak bisa ditekan dua kali", () => {
    buka("lanjut");
    expect(tombol("Lanjut ngobrol")).toHaveProperty("disabled", true);
    expect(tombol("Akhiri")).toHaveProperty("disabled", false);
  });

  it("Spasi sama dengan bola, kecuali saat fokus di tombol", () => {
    const fn = buka("ai");
    fireEvent.keyDown(tombol("Tutup teks")!, { code: "Space" });
    expect(fn.onBola).not.toHaveBeenCalled();
    fireEvent.keyDown(document.body, { code: "Space" });
    fireEvent.keyDown(document.body, { code: "Space", repeat: true });
    expect(fn.onBola).toHaveBeenCalledOnce();
    cleanup();
    const siap = buka("siap");
    fireEvent.keyDown(document.body, { code: "Space" });
    expect(siap.onBola).not.toHaveBeenCalled();
  });

  it("kontrol tanpa kegunaan tidak tampil", () => {
    buka("ai", {
      ucapan: [{ id: "1", dari: "ai", teks: "Hi!" }],
      onBantu: undefined,
      onJeda: undefined,
      onUlangi: undefined,
    });
    for (const x of ["Bantu aku", "Jeda", "Ulangi", "Arti"])
      expect(tombol(x)).toBeNull();
    expect(tombol("Akhiri")).not.toBeNull();
  });

  it("awalan kalimat hanya saat lama diam", () => {
    buka("siap");
    expect(screen.queryByText("I usually …")).toBeNull();
    cleanup();
    buka("lama");
    expect(screen.queryByText("I usually …")).not.toBeNull();
  });

  it("teks ditutup dan saat menyambungkan: tidak ada teks obrolan", () => {
    buka("ai", { teks: false });
    expect(screen.queryByText("I wake up at six.")).toBeNull();
    expect(tombol("Lihat teks")).not.toBeNull();
    cleanup();
    const fn = buka("sambung");
    expect(screen.queryByText("I wake up at six.")).toBeNull();
    fireEvent.click(tombol("Batal")!);
    expect(fn.onBatal).toHaveBeenCalledOnce();
  });
});
