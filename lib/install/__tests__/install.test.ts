import { describe, expect, it } from "vitest";

import { installWay, isIos, isIpad, nudgeDue } from "../install";

const IPHONE =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const IPAD_AS_MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15";

describe("installWay", () => {
  it("is nothing once installed", () => {
    expect(installWay({ canInstall: true, ios: true, installed: true })).toBe(
      null,
    );
  });
  it("prefers the browser's own install, else the iPhone steps", () => {
    expect(installWay({ canInstall: true, ios: false, installed: false })).toBe(
      "prompt",
    );
    expect(installWay({ canInstall: false, ios: true, installed: false })).toBe(
      "ios",
    );
    expect(
      installWay({ canInstall: false, ios: false, installed: false }),
    ).toBe(null);
  });
});

describe("isIos / isIpad", () => {
  it("knows an iPhone, and an iPad that says it is a Mac", () => {
    expect(isIos(IPHONE, "iPhone", 5)).toBe(true);
    expect(isIpad(IPHONE, "iPhone", 5)).toBe(false);
    expect(isIos(IPAD_AS_MAC, "MacIntel", 5)).toBe(true);
    expect(isIpad(IPAD_AS_MAC, "MacIntel", 5)).toBe(true);
  });
  it("leaves a real Mac out", () => {
    expect(isIos(IPAD_AS_MAC, "MacIntel", 0)).toBe(false);
  });
});

describe("nudgeDue", () => {
  it("waits for the second day", () => {
    expect(nudgeDue({}, 100)).toBe(false);
    expect(nudgeDue({ first: 100 }, 100)).toBe(false);
    expect(nudgeDue({ first: 100 }, 101)).toBe(true);
  });
  it("stays away a week after Nanti saja", () => {
    expect(nudgeDue({ first: 90, later: 100 }, 106)).toBe(false);
    expect(nudgeDue({ first: 90, later: 100 }, 107)).toBe(true);
  });
});
