import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

const { useLevelStore } = await import("@/stores/useLevelStore");
const { PRACTICE, SET_LEVEL } = await import("@/const/practice-sets.constant");
const { default: BankPractice } = await import("../BankPractice");

const condSets = PRACTICE.cond.sets.map((s) => s[0]);

describe("BankPractice set levels", () => {
  beforeEach(() => useLevelStore.setState({ level: "inter" }));

  it("labels every set with its CEFR level", () => {
    render(<BankPractice topic="cond" />);
    // cond1 A2, cond2–3 B1, cond4–5 B2.
    expect(screen.getAllByText("A2")).toHaveLength(1);
    expect(screen.getAllByText("B1")).toHaveLength(2);
    expect(screen.getAllByText("B2")).toHaveLength(2);
  });

  it('marks only the learner\'s level "Untuk levelmu", locking nothing', () => {
    render(<BankPractice topic="cond" />);
    const mine = condSets.filter((id) => SET_LEVEL[id] === "inter");
    expect(screen.getAllByText("Untuk levelmu")).toHaveLength(mine.length);
    for (const b of screen.getAllByRole("button", { pressed: false }))
      expect(b).not.toBeDisabled();
  });

  it("follows a change of level", () => {
    useLevelStore.setState({ level: "upper" });
    render(<BankPractice topic="cond" />);
    const mine = condSets.filter((id) => SET_LEVEL[id] === "upper");
    expect(screen.getAllByText("Untuk levelmu")).toHaveLength(mine.length);
  });
});
