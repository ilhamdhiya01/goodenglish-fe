import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const gear = vi.hoisted(() => vi.fn());
vi.mock("@/lib/sound/gear", () => ({ gearClick: gear, warmGear: () => {} }));

const { default: StageOrbit } = await import("../StageOrbit");

const STAGES = [
  { n: 1, label: "Pendek", desc: "Kalimat pendek" },
  { n: 2, label: "Sedang", desc: "Kalimat sedang" },
  { n: 3, label: "Panjang & cepat", desc: "Kalimat panjang" },
];

const show = (current: number, unlocked = 2) => {
  const onPick = vi.fn();
  const onStart = vi.fn();
  render(
    <StageOrbit
      stages={STAGES}
      unlocked={unlocked}
      current={current}
      scores={{ 1: 92, 2: 64, 3: null }}
      meta="10 kalimat per set"
      onPick={onPick}
      onStart={onStart}
    />,
  );
  return { onPick, onStart };
};

describe("StageOrbit", () => {
  it("is a radio group of the stages; locked ones are marked", () => {
    show(1);
    expect(screen.getByRole("radiogroup", { name: "Tahap" })).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: /^Tahap 1 · Pendek/ }),
    ).toHaveAttribute("aria-checked", "true");
    expect(
      screen.getByRole("radio", { name: /^Tahap 3 · Panjang/ }),
    ).toHaveAttribute("aria-disabled", "true");
    expect(
      screen.getByRole("radio", { name: /^Tahap 2 · Sedang/ }),
    ).not.toHaveAttribute("aria-disabled");
  });

  it("shows the last score of each stage done", () => {
    show(1);
    expect(screen.getByText("terakhir 92%")).toBeTruthy();
    expect(screen.getAllByText("64%").length).toBeGreaterThan(0);
  });

  it("starts the chosen stage", () => {
    const { onStart } = show(2);
    fireEvent.click(screen.getByRole("button", { name: "Mulai tahap 2" }));
    expect(onStart).toHaveBeenCalledWith(2);
  });

  it("a locked stage in front can't be started and says what opens it", () => {
    const { onStart } = show(3);
    const start = screen.getByRole("button", { name: "Mulai tahap 3" });
    expect(start).toBeDisabled();
    fireEvent.click(start);
    expect(onStart).not.toHaveBeenCalled();
    expect(
      screen.getByText("Terbuka setelah akurasi ≥ 80% di tahap 2."),
    ).toBeTruthy();
  });

  it("picks with a tap, the arrows, and the arrow keys (wrapping)", () => {
    const { onPick } = show(1);
    fireEvent.click(screen.getByRole("radio", { name: /^Tahap 2/ }));
    expect(onPick).toHaveBeenLastCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Tahap berikutnya" }));
    expect(onPick).toHaveBeenLastCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Tahap sebelumnya" }));
    expect(onPick).toHaveBeenLastCalledWith(3);
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowRight" });
    expect(onPick).toHaveBeenLastCalledWith(2);
    fireEvent.keyDown(screen.getByRole("radiogroup"), { key: "ArrowLeft" });
    expect(onPick).toHaveBeenLastCalledWith(3);
  });
});

describe("StageOrbit sound", () => {
  const props = {
    stages: STAGES,
    unlocked: 3,
    scores: { 1: null, 2: null, 3: null },
    meta: "",
    onPick: () => {},
    onStart: () => {},
  };
  // A clock the test moves by hand, so the turn's frames are certain.
  let now = 0;
  let frames: FrameRequestCallback[] = [];
  const useClock = () => {
    now = 0;
    frames = [];
    vi.spyOn(performance, "now").mockImplementation(() => now);
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    vi.stubGlobal("cancelAnimationFrame", () => {});
  };
  const run = (ms: number) => {
    for (let t = 0; t < ms; t += 16) {
      now += 16;
      const due = frames;
      frames = [];
      act(() => due.forEach((cb) => cb(now)));
    }
  };
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("is silent when it appears (opening the page, switching tabs)", () => {
    useClock();
    gear.mockClear();
    render(<StageOrbit {...props} current={1} />);
    run(1000);
    expect(gear).not.toHaveBeenCalled();
  });

  it("clicks like a gear while it turns, then one heavier clack when it stops", () => {
    useClock();
    gear.mockClear();
    const { rerender } = render(<StageOrbit {...props} current={1} />);
    run(100);
    rerender(<StageOrbit {...props} current={2} />);
    run(1000);
    const teeth = gear.mock.calls.filter((c) => !c[0]).length;
    expect(teeth).toBe(8);
    expect(gear).toHaveBeenLastCalledWith(true);
    expect(gear.mock.calls.filter((c) => c[0])).toHaveLength(1);
  });
});
