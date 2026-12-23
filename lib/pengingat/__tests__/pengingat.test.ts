import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SessionData } from "@/lib/types/session.types";
import { deletePengingat, putPengingat } from "@/services/pengingat.service";
import { usePengingatStore } from "@/stores/usePengingatStore";

import {
  daftarPengingat,
  lepasPengingat,
  sinkronPengingat,
  tawarDue,
} from "../pengingat";

vi.mock("@/services/pengingat.service", () => ({
  putPengingat: vi.fn(async () => {}),
  deletePengingat: vi.fn(async () => {}),
}));

const keys = { p256dh: "BNc", auth: "tBH" };
const unsubscribe = vi.fn(async () => true);
const sub = {
  toJSON: () => ({ endpoint: "https://fcm.googleapis.com/x", keys }),
  unsubscribe,
};
const pushManager = {
  subscribe: vi.fn(async () => sub),
  getSubscription: vi.fn(async () => sub),
};
const session = { tokenId: "t1", pushKey: "BKey" } as SessionData;
const saved = (hour = 19) => ({
  endpoint: "https://fcm.googleapis.com/x",
  keys,
  hour,
});

beforeEach(() => {
  vi.clearAllMocks();
  const reg = { pushManager };
  vi.stubGlobal("PushManager", class {});
  vi.stubGlobal("Notification", { permission: "granted" });
  Object.defineProperty(navigator, "serviceWorker", {
    configurable: true,
    value: { getRegistration: async () => reg, ready: Promise.resolve(reg) },
  });
  usePengingatStore.setState({ saved: { tokenId: "t1", jam: 19 } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(navigator, "serviceWorker");
});

describe("pengingat", () => {
  it("subscribes with the server's key and saves the hour", async () => {
    await daftarPengingat("BKey", 7);
    expect(pushManager.subscribe).toHaveBeenCalledWith({
      userVisibleOnly: true,
      applicationServerKey: "BKey",
    });
    expect(putPengingat).toHaveBeenCalledWith(saved(7));
  });

  it("a subscription made with an older key is replaced", async () => {
    pushManager.subscribe.mockRejectedValueOnce(new Error("InvalidState"));
    await daftarPengingat("BNew", 19);
    expect(unsubscribe).toHaveBeenCalledOnce();
    expect(putPengingat).toHaveBeenCalledWith(saved());
  });

  it("turned off: gone from the server and the browser", async () => {
    await lepasPengingat();
    expect(deletePengingat).toHaveBeenCalledOnce();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });

  it("every start sends it again, for this token only", async () => {
    await sinkronPengingat(session);
    expect(putPengingat).toHaveBeenCalledWith(saved());

    vi.mocked(putPengingat).mockClear();
    await sinkronPengingat({ ...session, tokenId: "t2" });
    await sinkronPengingat({ ...session, pushKey: "" });
    vi.stubGlobal("Notification", { permission: "denied" });
    await sinkronPengingat(session);
    usePengingatStore.setState({ saved: { tokenId: "t1" } });
    vi.stubGlobal("Notification", { permission: "granted" });
    await sinkronPengingat(session);
    expect(putPengingat).not.toHaveBeenCalled();
  });

  it("the offer comes back a week after Nanti saja", () => {
    expect(tawarDue({}, 100)).toBe(true);
    expect(tawarDue({ nanti: 100 }, 106)).toBe(false);
    expect(tawarDue({ nanti: 100 }, 107)).toBe(true);
  });
});
