import { afterEach, describe, expect, it, vi } from "vitest";

import { dayOf, today } from "../storage.helper";

// Dev-only switch: ?hari=senin makes "today" the nearest Monday, so the
// weekday Rencana can be seen on a weekend. ?hari=off turns it off.
const SAT = Date.UTC(2026, 11, 5, 3); // Saturday 5 Dec 2026, 10:00 WIB
const weekday = (T: number) => new Date(T * 86_400_000).getUTCDay();
const visit = (search: string) =>
  window.history.replaceState(null, "", `/plan${search}`);

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  sessionStorage.clear();
  visit("");
});

describe("today() dev day switch", () => {
  it("without the switch: the real day", () => {
    vi.useFakeTimers({ now: SAT, toFake: ["Date"] });
    expect(today()).toBe(dayOf(SAT));
    expect(weekday(today())).toBe(6);
  });

  it("?hari=senin: the nearest Monday, and it stays after the URL changes", () => {
    vi.useFakeTimers({ now: SAT, toFake: ["Date"] });
    visit("?hari=senin");
    expect(weekday(today())).toBe(1);
    expect(today()).toBe(dayOf(SAT) + 2);
    visit("");
    expect(weekday(today())).toBe(1);
  });

  it("?hari=off turns it off", () => {
    vi.useFakeTimers({ now: SAT, toFake: ["Date"] });
    visit("?hari=rabu");
    expect(weekday(today())).toBe(3);
    visit("?hari=off");
    expect(today()).toBe(dayOf(SAT));
  });

  it("never in production", () => {
    vi.useFakeTimers({ now: SAT, toFake: ["Date"] });
    vi.stubEnv("NODE_ENV", "production");
    visit("?hari=senin");
    expect(today()).toBe(dayOf(SAT));
  });
});
