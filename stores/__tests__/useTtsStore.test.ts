import { describe, expect, it } from "vitest";

import { useLevelStore } from "../useLevelStore";
import { levelSpeed, speedFrom, useTtsStore } from "../useTtsStore";

describe("speedFrom", () => {
  it("maps the old four speeds onto Normal and Pelan", () => {
    expect(speedFrom(0.6)).toBe(0.6); // Pelan
    expect(speedFrom(0.78)).toBe(0.6); // Agak pelan
    expect(speedFrom(0.95)).toBe(0.95); // Normal
    expect(speedFrom(1.2)).toBe(0.95); // Cepat
  });

  it("is Normal with nothing saved", () => {
    expect(speedFrom(undefined)).toBe(0.95);
  });
});

describe("speed by level", () => {
  it("Pelan at A1 (beginner), Normal from A2 up", () => {
    expect(levelSpeed("beginner")).toBe(0.6);
    expect(["pre", "inter", "upper"].map(levelSpeed)).toEqual([
      0.95, 0.95, 0.95,
    ]);
  });

  it("follows the level until the learner picks a speed", () => {
    expect(useTtsStore.getState().chosen).toBe(false);
    useLevelStore.getState().setLevel("beginner");
    expect(useTtsStore.getState().speed).toBe(0.6);
    useLevelStore.getState().setLevel("pre");
    expect(useTtsStore.getState().speed).toBe(0.95);

    useTtsStore.getState().setSpeed(0.95);
    useLevelStore.getState().setLevel("beginner");
    expect(useTtsStore.getState().speed).toBe(0.95);
  });
});
