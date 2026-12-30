import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SessionData } from "@/lib/types/session.types";
import { useAccessStore } from "@/stores/useAccessStore";

vi.mock("@/components/features/listening/MinimalPairsTab", () => ({
  default: () => <p>isi Bunyi mirip</p>,
}));

import PronPage from "../PronPage";

const peran = (role: "admin" | "user") =>
  useAccessStore.setState({ session: { role } as SessionData });

describe("Pelafalan › Ucapkan", () => {
  beforeEach(() => {
    window.scrollTo = vi.fn() as never;
  });

  it("belum tampil untuk pelajar, juga lewat alamatnya", () => {
    peran("user");
    render(<PronPage initialSection="ucapkan" />);
    expect(screen.queryByText("Ucapkan")).toBeNull();
    expect(screen.getByText(/1 dari 7/)).toBeInTheDocument();
    expect(screen.getByRole("tab", { selected: true })).toHaveTextContent(
      "Bunyi sulit",
    );
  });

  it("admin: pilih bunyi, mulai, lalu keluar lagi", () => {
    peran("admin");
    render(<PronPage initialSection="ucapkan" />);
    expect(screen.getByText(/3 dari 8/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^s dan sh/ }));
    expect(
      screen.getByText("Mau cari kerang, malah disangka jualan."),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mulai, 6 kata" }));
    expect(
      screen.getByRole("heading", { name: "Dengar dulu bedanya" }),
    ).toHaveFocus();
    expect(screen.queryByRole("tab")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Keluar" }));
    expect(screen.getByRole("tab", { selected: true })).toHaveTextContent(
      "Ucapkan",
    );
  });
});
