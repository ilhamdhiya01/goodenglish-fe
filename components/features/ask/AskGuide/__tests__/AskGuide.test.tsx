import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const { usePracticeSessionStore } =
  await import("@/stores/usePracticeSessionStore");
const { default: AskGuide } = await import("../AskGuide");

// A phone: every media query asking for a narrow screen matches.
const phone = (query: string) =>
  ({
    matches: query.includes("width <"),
    addEventListener: () => {},
    removeEventListener: () => {},
  }) as unknown as MediaQueryList;

describe("AskGuide on a phone", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", phone);
    // jsdom has no scrolling; opening a row scrolls it into view.
    Element.prototype.scrollIntoView = vi.fn();
    usePracticeSessionStore.setState((s) => ({
      sets: { ...s.sets, ask: "" },
    }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("opens a rule under its row without duplicate React keys", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<AskGuide />);
    // The first rule starts open, like this week's tense.
    expect(
      screen.getByRole("region", { name: "Pertanyaan Yes / No" }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Pertanyaan WH/ }));
    expect(
      screen.getByRole("region", { name: "Pertanyaan WH" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Pertanyaan Yes / No" }),
    ).not.toBeInTheDocument();
    const keys = error.mock.calls.filter((c) =>
      String(c[0]).includes("same key"),
    );
    expect(keys).toEqual([]);
    error.mockRestore();
  });

  it("has the Penjelasan / Jebakan tabs and the practice bar", () => {
    render(<AskGuide />);
    fireEvent.click(screen.getByRole("tab", { name: "Jebakan" }));
    expect(screen.getAllByText(/^Rumus \d · /)).toHaveLength(4);
    expect(
      screen.getByRole("button", { name: "Latihan soal · 4 rumus" }),
    ).toBeInTheDocument();
  });
});
