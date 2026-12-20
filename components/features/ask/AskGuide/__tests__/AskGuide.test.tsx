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
    usePracticeSessionStore.setState((s) => ({
      sets: { ...s.sets, ask: "" },
    }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("opens a rule under its row without duplicate React keys", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<AskGuide />);
    fireEvent.click(
      screen.getByRole("button", { name: /Pertanyaan Yes \/ No/ }),
    );
    expect(
      screen.getByRole("region", { name: "Pertanyaan Yes / No" }),
    ).toBeInTheDocument();
    const keys = error.mock.calls.filter((c) =>
      String(c[0]).includes("same key"),
    );
    expect(keys).toEqual([]);
    error.mockRestore();
  });
});
