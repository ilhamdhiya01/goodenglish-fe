import { beforeEach, describe, expect, it, vi } from "vitest";

const load = async () => (await import("../usePageTabsStore")).usePageTabsStore;

beforeEach(() => {
  vi.resetModules();
  sessionStorage.clear();
});

describe("usePageTabsStore", () => {
  it("adds one tab per menu, keeping the last page seen in it", async () => {
    const s = (await load()).getState();
    s.visit("plan", "/plan");
    s.visit("reading", "/reading");
    s.visit("reading", "/reading/abc");
    s.visit("plan", "/plan");
    expect((await load()).getState().tabs).toEqual([
      { id: "plan", path: "/plan" },
      { id: "reading", path: "/reading/abc" },
    ]);
  });

  it("closing a tab names the neighbour to show instead; the last one stays", async () => {
    const store = await load();
    const s = store.getState();
    s.visit("plan", "/plan");
    s.visit("vocab", "/vocab");
    s.visit("grammar", "/grammar/bedo");
    expect(s.close("grammar")).toBe("/vocab");
    expect(store.getState().close("plan")).toBe("/vocab");
    expect(store.getState().tabs.map((t) => t.id)).toEqual(["vocab"]);
    expect(store.getState().close("vocab")).toBeNull();
    expect(store.getState().tabs).toHaveLength(1);
  });

  it("is remembered for this browser session only", async () => {
    let store = await load();
    store.getState().visit("plan", "/plan");
    store.getState().visit("vocab", "/vocab");
    vi.resetModules();
    store = await load();
    expect(store.getState().tabs.map((t) => t.id)).toEqual(["plan", "vocab"]);
    expect(localStorage.getItem("ge-tabs-v1")).toBeNull();
  });
});
