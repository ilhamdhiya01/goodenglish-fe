import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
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
    judul: "Tidak ada bahan? Satu set Dikte",
    tautan: "/listening/dikte",
  },
});
const hari = {
  langkah: [ulang, kata, masuk],
  berikutnya: kata,
  selesai: 1,
  jumlah: 3,
} as unknown as HasilHari;

describe("PlanOrbit", () => {
  it("puts the next step in front, with its progress and Buka", () => {
    const onOpen = vi.fn();
    render(<PlanOrbit hari={hari} onOpen={onOpen} onSkip={() => {}} />);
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
    render(<PlanOrbit hari={hari} onOpen={() => {}} onSkip={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: "Langkah berikutnya" }));
    expect(screen.getByRole("radio", { name: "Masuk" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(
      screen.getByRole("link", { name: "Tidak ada bahan? Satu set Dikte →" }),
    ).toHaveAttribute("href", "/listening/dikte");
    fireEvent.click(screen.getByRole("radio", { name: "Ulang, selesai" }));
    expect(screen.getByText("Selesai")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Buka" })).toBeNull();
  });
});
