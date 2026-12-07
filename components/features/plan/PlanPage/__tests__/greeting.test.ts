import { describe, expect, it } from "vitest";

import { greeting } from "../PlanPage";

describe("greeting", () => {
  it.each([
    [6, "Selamat pagi"],
    [10, "Selamat pagi"],
    [11, "Selamat siang"],
    [14, "Selamat siang"],
    [15, "Selamat sore"],
    [17, "Selamat sore"],
    [18, "Selamat malam"],
    [23, "Selamat malam"],
  ])("%i:00 → %s", (h, want) => expect(greeting(h)).toBe(want));
});
