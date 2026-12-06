import { beforeEach, describe, expect, it, vi } from "vitest";

const load = async () => (await import("../useShellStore")).useShellStore;

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
});

describe("useShellStore", () => {
  it("opens the sidebar and the right panel on Hari ini by default", async () => {
    const s = (await load()).getState();
    expect(s.sideOpen).toBe(true);
    expect(s.rightOpen).toBe(true);
    expect(s.rightTab).toBe("today");
  });

  it("remembers a closed sidebar and right panel on this device", async () => {
    let store = await load();
    store.getState().setSideOpen(false);
    store.getState().setRightOpen(false);
    vi.resetModules();
    store = await load();
    expect(store.getState().sideOpen).toBe(false);
    expect(store.getState().rightOpen).toBe(false);
  });

  it("opening a tab opens the panel on it, also the tablet overlay", async () => {
    const store = await load();
    store.getState().setRightOpen(false);
    expect(store.getState().overlayOpen).toBe(false);
    store.getState().showTab("ai");
    expect(store.getState().rightOpen).toBe(true);
    expect(store.getState().overlayOpen).toBe(true);
    expect(store.getState().rightTab).toBe("ai");
  });

  it("does not remember the tablet overlay", async () => {
    let store = await load();
    store.getState().setOverlayOpen(true);
    vi.resetModules();
    store = await load();
    expect(store.getState().overlayOpen).toBe(false);
  });

  it("ignores a broken saved value", async () => {
    localStorage.setItem("ge-shell-v1", "{oops");
    const s = (await load()).getState();
    expect(s.sideOpen).toBe(true);
    expect(s.rightOpen).toBe(true);
  });
});
