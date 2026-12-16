import { beforeEach, describe, expect, it, vi } from "vitest";

// The helper keeps per-load state, so each case gets a fresh module.
const load = async () => {
  vi.resetModules();
  return import("../web-vitals.helper");
};
const nav = (o: object = {}) =>
  ({ hardwareConcurrency: 8, ...o }) as unknown as Navigator;

beforeEach(() => {
  window.history.replaceState(null, "", "/Vocab");
});

describe("web vitals", () => {
  it("keeps the latest value per known metric, for the page the load began on", async () => {
    const { recordVital, vitalsPayload } = await load();
    expect(vitalsPayload(nav())).toBeNull();
    recordVital({ name: "CLS", value: 0.02 });
    recordVital({ name: "CLS", value: 0.08 });
    recordVital({ name: "FID", value: 12 });
    window.history.replaceState(null, "", "/plan");
    recordVital({ name: "LCP", value: 99_999 });
    expect(
      vitalsPayload(
        nav({ deviceMemory: 4, connection: { effectiveType: "3g" } }),
      ),
    ).toEqual({
      path: "/vocab",
      memory: 4,
      cores: 8,
      net: "3g",
      metrics: [
        { name: "CLS", value: 0.08 },
        { name: "LCP", value: 60_000 },
      ],
    });
  });

  it("leaves out a connection type the BE doesn't know", async () => {
    const { recordVital, vitalsPayload } = await load();
    recordVital({ name: "TTFB", value: 80 });
    expect(
      vitalsPayload(nav({ connection: { effectiveType: "wifi" } }))?.net,
    ).toBeUndefined();
  });

  it("sends each metric once per load", async () => {
    const beacon = vi.fn(() => true);
    Object.defineProperty(navigator, "sendBeacon", {
      value: beacon,
      configurable: true,
    });
    const { flushVitals, recordVital } = await load();
    recordVital({ name: "LCP", value: 1800 });
    flushVitals();
    flushVitals();
    recordVital({ name: "LCP", value: 2500 });
    recordVital({ name: "INP", value: 120 });
    flushVitals();
    expect(beacon).toHaveBeenCalledTimes(2);
    const sentBody = async (i: number) =>
      JSON.parse(
        await (beacon.mock.calls[i] as unknown as [string, Blob])[1].text(),
      );
    expect((await sentBody(0)).metrics).toEqual([{ name: "LCP", value: 1800 }]);
    expect((await sentBody(1)).metrics).toEqual([{ name: "INP", value: 120 }]);
    expect((beacon.mock.calls[0] as unknown as [string])[0]).toMatch(
      /\/vitals$/,
    );
  });
});
