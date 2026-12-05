import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import PlayPulse, { PulseOrb } from "../PlayPulse";

const rings = (c: HTMLElement) => c.querySelectorAll("[data-ring]");
const marks = (c: HTMLElement) => c.querySelectorAll("[data-mark]");

describe("PlayPulse", () => {
  it("idle: a button named by its label, four dots, no rings", () => {
    const onClick = vi.fn();
    const { container } = render(
      <PlayPulse playing={false} label="Putar" onClick={onClick} />,
    );
    const b = screen.getByRole("button", { name: "Putar" });
    expect(b).toHaveAttribute("data-state", "idle");
    expect(marks(container)).toHaveLength(4);
    expect(rings(container)).toHaveLength(0);
    fireEvent.click(b);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("playing: two rings pulse out and the four marks move", () => {
    const { container } = render(
      <PlayPulse playing label="Putar lagi" onClick={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "Putar lagi" })).toHaveAttribute(
      "data-state",
      "playing",
    );
    expect(rings(container)).toHaveLength(2);
    expect(marks(container)).toHaveLength(4);
  });

  it("preparing: marked so it fades and blinks", () => {
    render(
      <PlayPulse playing={false} preparing label="Putar" onClick={() => {}} />,
    );
    expect(screen.getByRole("button", { name: "Putar" })).toHaveAttribute(
      "data-state",
      "preparing",
    );
  });
});

describe("PulseOrb", () => {
  it("is decoration only: hidden from screen readers, not a button", () => {
    const { container } = render(<PulseOrb size={88} playing />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(rings(container)).toHaveLength(2);
  });
});
