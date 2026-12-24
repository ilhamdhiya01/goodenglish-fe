import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { SET_KECIL_IBT } from "@/lib/simulasi/contoh/set-contoh-ibt";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { useUjian } from "../useUjian";

const S = () => useSimulasiStore.getState();
beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  S().hydrate("ani");
});
afterEach(() => vi.useRealTimers());

it("starts module 1 by itself in one-section mode, but not module 2", async () => {
  S().buat(SET_KECIL_IBT.id, "reading");
  const selesai = vi.fn();
  const { result } = renderHook(() =>
    useUjian("ibt", SET_KECIL_IBT, selesai, vi.fn()),
  );
  expect(result.current?.k).toMatchObject({ status: "berjalan", modul: 1 });
  // Modul 1 habis waktunya.
  await act(() => vi.advanceTimersByTimeAsync(200_000));
  expect(result.current?.k).toEqual({
    status: "siap",
    bagian: "reading",
    modul: 2,
  });
  expect(S().ujian!.bagian.reading!.modul!.tutup1).not.toBeNull();
  act(() => S().mulai(SET_KECIL_IBT));
  expect(result.current?.k).toMatchObject({ status: "berjalan", modul: 2 });
  await act(() => vi.advanceTimersByTimeAsync(70_000));
  expect(selesai).toHaveBeenCalled();
});
