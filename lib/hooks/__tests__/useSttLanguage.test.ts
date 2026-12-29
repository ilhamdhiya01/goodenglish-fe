import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { load, setProgressSnapshot } from "@/lib/helpers/storage.helper";

import { useSttLanguage } from "../useSttLanguage";

vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));

afterEach(() => {
  localStorage.clear();
  setProgressSnapshot({});
});

describe("useSttLanguage", () => {
  it("defaults to EN and remembers the choice with the token", () => {
    const { result } = renderHook(() => useSttLanguage());
    expect(result.current[0]).toBe("en");
    act(() => result.current[1]("id"));
    expect(result.current[0]).toBe("id");
    expect(load(STORAGE_KEYS.pengaturan, {})).toMatchObject({ mikrofon: "id" });
    const again = renderHook(() => useSttLanguage());
    expect(again.result.current[0]).toBe("id");
  });

  it("ignores junk", () => {
    setProgressSnapshot({ pengaturan: { mikrofon: "fr" } });
    expect(renderHook(() => useSttLanguage()).result.current[0]).toBe("en");
  });
});
