import { beforeEach, describe, expect, it, vi } from "vitest";

const queueProgress = vi.fn();
vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress,
  configureProgressSync: vi.fn(),
  queueReplay: vi.fn(),
  startProgressSync: vi.fn(),
}));

const { aturPengaturan, pengaturan } = await import("../pengaturan.helper");
const { setProgressSnapshot } = await import("../storage.helper");

beforeEach(() => {
  localStorage.clear();
  queueProgress.mockClear();
  setProgressSnapshot({});
});

describe("pengaturan", () => {
  it("saves one setting to the token and keeps the others", () => {
    setProgressSnapshot({ pengaturan: { suara: 0.6, mikrofon: "id" } });
    aturPengaturan({ jawab: "type" });
    expect(queueProgress).toHaveBeenCalledWith("pengaturan", {
      suara: 0.6,
      mikrofon: "id",
      jawab: "type",
    });
    expect(localStorage.length).toBe(0);
  });

  it("uses what this browser had until the token has its own", () => {
    localStorage.setItem("vocab-tts-v1", JSON.stringify({ speed: 0.6 }));
    localStorage.setItem("ge-stt-lang-v1", "id");
    localStorage.setItem("ge-proof-input", "type");
    localStorage.setItem("ge-ngobrol-v1", JSON.stringify({ tunggu: 3 }));
    localStorage.setItem("ge-ngobrol-cara-v1", "1");
    const lama = {
      suara: 0.6,
      mikrofon: "id",
      jawab: "type",
      ngobrol: { tunggu: 3 },
      ngobrolCara: true,
    };
    expect(pengaturan()).toEqual(lama);
    // Reading saves nothing; the first change carries the rest along.
    expect(queueProgress).not.toHaveBeenCalled();
    aturPengaturan({ suara: 0.95 });
    expect(queueProgress).toHaveBeenCalledWith("pengaturan", {
      ...lama,
      suara: 0.95,
    });
    expect(pengaturan().suara).toBe(0.95);
  });

  it("survives junk and a storage that throws", () => {
    localStorage.setItem("vocab-tts-v1", "{");
    expect(pengaturan().suara).toBeUndefined();
    const get = vi
      .spyOn(Storage.prototype, "getItem")
      .mockImplementation(() => {
        throw new Error("blocked");
      });
    expect(pengaturan().mikrofon).toBeUndefined();
    get.mockRestore();
  });

  it("the stores take over what the token brings", async () => {
    const { applyProgress } = await import("../progress-hydrate.helper");
    const { useTtsStore } = await import("@/stores/useTtsStore");
    const { useNgobrolStore } = await import("@/stores/useNgobrolStore");
    applyProgress({
      level: "inter",
      pengaturan: { suara: 0.6, ngobrol: { tunggu: 3, teks: "arti" } },
    });
    expect(useTtsStore.getState()).toMatchObject({ speed: 0.6, chosen: true });
    expect(useNgobrolStore.getState().pengaturan).toEqual({
      tunggu: 3,
      teks: "arti",
    });
  });
});
