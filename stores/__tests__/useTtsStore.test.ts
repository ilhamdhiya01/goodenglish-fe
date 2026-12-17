import { describe, expect, it } from "vitest";

import { speedFrom } from "../useTtsStore";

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
