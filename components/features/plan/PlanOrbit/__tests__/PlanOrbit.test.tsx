import { fireEvent, render, screen } from "@testing-library/react";
import React, { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import type { HasilHari, StatusLangkah } from "@/lib/rencana/evaluasi";

import PlanOrbit from "../PlanOrbit";

const step = (
  id: StatusLangkah["id"],
  judul: string,
  extra: Partial<StatusLangkah> = {},
): StatusLangkah => ({
  id,
  judul,
  isi: `Isi ${judul}`,
  tautan: `/${id}`,
  selesai: false,
  progres: null,
  bolehLewati: false,
  ...extra,
});

const ulang = step("ulang", "Ulang", { selesai: true });
const kata = step("kata", "Kata", { progres: { n: 2, dari: 6 } });
const masuk = step("masuk", "Masuk", {
  alternatif: {
    judul: "Tidak ada bahan? Satu audio Menyimak",
    tautan: "/listening",
  },
});
const hari = {
  langkah: [ulang, kata, masuk],
  berikutnya: kata,
  selesai: 1,
  jumlah: 3,
} as unknown as HasilHari;

const Orbit = (p: {
  onOpen?: (l: StatusLangkah) => void;
  pakai?: React.ReactNode;
  h?: HasilHari;
}) => {
  const [cur, setCur] = useState<StatusLangkah["id"] | null>(null);
  return (
    <PlanOrbit
      hari={p.h ?? hari}
      current={cur}
      onPick={setCur}
      pakai={p.pakai}
      onOpen={p.onOpen ?? (() => {})}
      onSkip={() => {}}
    />
  );
};

describe("PlanOrbit", () => {
  it("puts the next step in front, with its progress and Buka", () => {
    const onOpen = vi.fn();
    render(<Orbit onOpen={onOpen} />);
    const group = screen.getByRole("radiogroup", { name: "Langkah hari ini" });
    expect(group).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Kata · 2/6" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("radio", { name: "Ulang, selesai" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Buka" }));
    expect(onOpen).toHaveBeenCalledWith(kata);
  });

  it("the arrows turn to another step; a done step says Selesai", () => {
    render(<Orbit />);
    fireEvent.click(screen.getByRole("button", { name: "Langkah berikutnya" }));
    expect(screen.getByRole("radio", { name: "Masuk" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("link", {
        name: "Tidak ada bahan? Satu audio Menyimak →",
      }),
    ).toHaveAttribute("href", "/listening");
    fireEvent.click(screen.getByRole("radio", { name: "Ulang, selesai" }));
    expect(screen.getByText("Selesai")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buka" })).toBeNull();
  });

  it("the sentence step shows its form in place of Buka", () => {
    const pakai = step("pakai", "Pakai", { aksi: "pakai_kalimat" });
    const h = {
      langkah: [ulang, kata, pakai],
      berikutnya: kata,
    } as unknown as HasilHari;
    render(<Orbit h={h} pakai={<div>Formulir kalimat</div>} />);
    expect(screen.queryByText("Formulir kalimat")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Pakai" }));
    expect(screen.getByText("Formulir kalimat")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buka" })).toBeNull();
  });

  it("the ‹ › buttons are chevron icons, named by their label", () => {
    render(<Orbit />);
    for (const name of ["Langkah sebelumnya", "Langkah berikutnya"]) {
      const b = screen.getByRole("button", { name });
      expect(b.querySelector("svg")).not.toBeNull();
      expect(b.textContent).toBe("");
    }
  });
});
