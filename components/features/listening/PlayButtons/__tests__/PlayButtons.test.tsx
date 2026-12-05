import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// The voice's state is driven by the test.
const h = vi.hoisted(() => ({
  phase: "idle" as "idle" | "preparing" | "playing",
  listeners: new Set<() => void>(),
  stop: vi.fn(),
}));
const set = (p: typeof h.phase) =>
  act(() => {
    h.phase = p;
    h.listeners.forEach((l) => l());
  });
vi.mock("@/lib/helpers/speech.helper", () => ({
  subscribeSpeaking: (l: () => void) => {
    h.listeners.add(l);
    return () => h.listeners.delete(l);
  },
  speakingText: () => (h.phase === "playing" ? "x" : null),
  preparingText: () => (h.phase === "preparing" ? "x" : null),
  stopSpeaking: h.stop,
}));

const { default: PlayButtons } = await import("../PlayButtons");

describe("PlayButtons", () => {
  const onPlay = vi.fn();
  const onSlow = vi.fn();
  beforeEach(() => {
    h.phase = "idle";
    h.listeners.clear();
    h.stop.mockClear();
    onPlay.mockClear();
    onSlow.mockClear();
  });
  const show = (plays = 1) =>
    render(<PlayButtons plays={plays} onPlay={onPlay} onSlow={onSlow} />);

  it("Putar becomes Jeda while its sound plays, and pressing it stops", () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: "Putar lagi" }));
    expect(onPlay).toHaveBeenCalledTimes(1);
    set("playing");
    const jeda = screen.getByRole("button", { name: "Jeda" });
    // The other button keeps its own label.
    expect(screen.getByRole("button", { name: "Pelan" })).toBeTruthy();
    fireEvent.click(jeda);
    expect(h.stop).toHaveBeenCalled();
    expect(onPlay).toHaveBeenCalledTimes(1);
    set("idle");
    expect(screen.getByRole("button", { name: "Putar lagi" })).toBeTruthy();
  });

  it("Pelan becomes Jeda when it is the one playing", () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: "Pelan" }));
    set("playing");
    expect(screen.getByRole("button", { name: "Jeda" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Putar lagi" })).toBeTruthy();
  });

  it("keeps its label, a little faded, while the sound is prepared", () => {
    show(0);
    fireEvent.click(screen.getByRole("button", { name: "Putar" }));
    set("preparing");
    const b = screen.getByRole("button", { name: "Putar" });
    expect(b.getAttribute("aria-busy")).toBe("true");
  });

  it("a sound started elsewhere doesn't turn these into Jeda", () => {
    show();
    set("playing");
    expect(screen.queryByRole("button", { name: "Jeda" })).toBeNull();
  });
});
