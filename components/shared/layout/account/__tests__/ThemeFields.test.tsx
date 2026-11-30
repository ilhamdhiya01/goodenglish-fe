import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { THEME_KEY } from "@/lib/theme/theme";

const { ThemeFields } = await import("../ThemeFields");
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
});
