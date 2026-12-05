import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/hooks/useSpeaking", () => ({
  useSpeaking: (t?: string) => t === "Say sheep again.",
}));

const { default: WordPair } = await import("../WordPair");

const show = (picked: string | null) => {
  const onPick = vi.fn();
  const onHear = vi.fn();
  render(
    <WordPair
      words={["ship", "sheep"]}
      answer="sheep"
      picked={picked}
      sayText={(w) => `Say ${w} again.`}
      onPick={onPick}
      onHear={onHear}
    />,
  );
  return { onPick, onHear };
};

describe("WordPair", () => {
  it("two word buttons named by their word; the letters that differ are marked", () => {
    const { onPick } = show(null);
    const ship = screen.getByRole("button", { name: "ship" });
    expect(ship).toHaveAttribute("data-word", "ship");
    expect(ship.querySelector("u")?.textContent).toBe("i");
    expect(
      screen.getByRole("button", { name: "sheep" }).querySelector("u")
        ?.textContent,
    ).toBe("ee");
    fireEvent.click(ship);
    expect(onPick).toHaveBeenCalledWith("ship");
  });

  it("after a wrong pick: the answer is right, the pick wrong; a tap replays the word", () => {
    const { onPick, onHear } = show("ship");
    expect(screen.getByRole("button", { name: "sheep" })).toHaveAttribute(
      "data-state",
      "right",
    );
    expect(screen.getByRole("button", { name: "ship" })).toHaveAttribute(
      "data-state",
      "wrong",
    );
    fireEvent.click(screen.getByRole("button", { name: "ship" }));
    expect(onHear).toHaveBeenCalledWith("ship");
    expect(onPick).not.toHaveBeenCalled();
  });

  it("the side being played is lit", () => {
    show("sheep");
    expect(screen.getByRole("button", { name: "sheep" })).toHaveAttribute(
      "data-speaking",
      "true",
    );
    expect(screen.getByRole("button", { name: "ship" })).toHaveAttribute(
      "data-state",
      "idle",
    );
  });
});
