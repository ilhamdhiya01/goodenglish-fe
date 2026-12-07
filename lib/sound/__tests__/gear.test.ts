import { afterEach, describe, expect, it, vi } from "vitest";

// A fake Web Audio that counts the sounds started.
const started: string[] = [];
class FakeNode {
  connect(n: unknown) {
    return n;
  }
}
class FakeParam {
  value = 0;
  setValueAtTime() {}
  exponentialRampToValueAtTime() {}
}
class FakeCtx {
  currentTime = 0;
  sampleRate = 8000;
  state = "running";
  destination = new FakeNode();
  resume() {}
  createBuffer(_c: number, len: number) {
    return { getChannelData: () => new Float32Array(len) };
  }
  createBufferSource() {
    return Object.assign(new FakeNode(), {
      buffer: null,
      playbackRate: new FakeParam(),
      start: () => started.push("click"),
      stop() {},
    });
  }
  createBiquadFilter() {
    return Object.assign(new FakeNode(), {
      type: "",
      frequency: new FakeParam(),
      Q: new FakeParam(),
    });
  }
  createGain() {
    return Object.assign(new FakeNode(), { gain: new FakeParam() });
  }
  createOscillator() {
    return Object.assign(new FakeNode(), {
      type: "",
      frequency: new FakeParam(),
      start: () => started.push("thunk"),
      stop() {},
    });
  }
}

afterEach(() => {
  started.length = 0;
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("gear sound", () => {
  it("does nothing where the browser has no Web Audio", async () => {
    vi.stubGlobal("AudioContext", undefined);
    const { gearClick } = await import("../gear");
    expect(() => gearClick()).not.toThrow();
  });

  it("a tooth is a short metal click with a small thunk under it", async () => {
    vi.stubGlobal("AudioContext", FakeCtx);
    const { gearClick } = await import("../gear");
    gearClick();
    gearClick(true);
    expect(started).toEqual(["click", "thunk", "click", "thunk"]);
  });

  it("warmGear readies Web Audio ahead (no sound, no resume); a click reuses it", async () => {
    let made = 0;
    let resumed = 0;
    class Counted extends FakeCtx {
      state = "suspended";
      constructor() {
        super();
        made++;
      }
      resume() {
        resumed++;
      }
    }
    vi.stubGlobal("AudioContext", Counted);
    const { gearClick, warmGear } = await import("../gear");
    warmGear();
    warmGear();
    expect(made).toBe(1);
    expect(resumed).toBe(0);
    expect(started).toEqual([]);
    gearClick();
    expect(made).toBe(1);
    expect(resumed).toBe(1);
    expect(started).toEqual(["click", "thunk"]);
  });
});
