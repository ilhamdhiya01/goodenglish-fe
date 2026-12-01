import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { THEME_KEY } from "@/lib/theme/theme";

const { ThemeDialog, ThemeFields } = await import("../ThemeFields");
const { useThemeStore } = await import("@/stores/useThemeStore");

describe("ThemeFields", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    useThemeStore.setState({ pref: "terang" });
  });

  it("offers the four choices with the current one checked", () => {
    render(<ThemeFields />);
    for (const name of [
      "Terang",
      "Gelap",
      "Retro",
      "Buku tulis",
      "Ikuti sistem",
    ])
      expect(screen.getByRole("radio", { name })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Terang" })).toBeChecked();
  });

  it("switches the whole app at once and remembers it", () => {
    render(<ThemeFields />);
    fireEvent.click(screen.getByRole("radio", { name: "Gelap" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("gelap");
    expect(localStorage.getItem(THEME_KEY)).toBe("gelap");
    expect(screen.getByRole("radio", { name: "Gelap" })).toBeChecked();
  });

  it("the dialog has only a close button: a choice applies at once", () => {
    const onClose = vi.fn();
    render(<ThemeDialog onClose={onClose} />);
    fireEvent.click(screen.getByRole("radio", { name: "Retro" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("retro");
    expect(screen.queryByRole("button", { name: "Selesai" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tutup" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(document.documentElement.getAttribute("data-theme")).toBe("retro");
  });
});
