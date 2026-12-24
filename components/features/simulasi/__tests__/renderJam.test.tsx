import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import React, { Profiler } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { LAMA_CONTOH, SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import {
  LAMA_CONTOH_IBT,
  SET_KECIL_IBT,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import {
  LAMA_CONTOH_IELTS,
  SET_KECIL_IELTS,
} from "@/lib/simulasi/contoh/set-contoh-ielts";
import {
  LAMA_CONTOH_TOEIC,
  SET_KECIL_TOEIC,
} from "@/lib/simulasi/contoh/set-contoh-toeic";
import { SET_CONTOH_ITP } from "@/lib/simulasi/daftar-set";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import Simulasi from "../Simulasi";
import UjianIbt from "../UjianIbt";
import UjianIelts from "../UjianIelts";
import UjianItp from "../UjianItp";
import UjianToeic from "../UjianToeic";

// Layar yang didiamkan hanya boleh digambar ulang saat angkanya berganti.
const [tombolLanjut, tombolKeluar] = vi.hoisted(() => [vi.fn(), vi.fn()]);
vi.mock("@/components/ui/icon-button", async (asli) => {
  const { default: IconButton } =
    await asli<typeof import("@/components/ui/icon-button")>();
  return {
    default: (p: React.ComponentProps<typeof IconButton>) => {
      if (p["aria-label"] === "Keluar dari simulasi") tombolKeluar();
      return <IconButton {...p} />;
    },
  };
});
vi.mock("@/components/ui/button", async (asli) => {
  const { default: Button } =
    await asli<typeof import("@/components/ui/button")>();
  return {
    default: (p: React.ComponentProps<typeof Button>) => {
      if (p.children === "Lanjutkan") tombolLanjut();
      return <Button {...p} />;
    },
  };
});

const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const gambar = vi.fn();
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
/** Per detak jam: satu act() menggabungkan semua render di dalamnya. */
const diam = async (detik: number) => {
  for (let i = 0; i < detik * 4; i++) await maju(0.25);
};
const umum = { onSelesai: () => {}, onKeluar: () => {} };
const buka = async (layar: React.ReactNode) => {
  const r = render(
    <Profiler id="ujian" onRender={gambar}>
      {layar}
    </Profiler>,
  );
  await maju(0.5);
  return r;
};
const itp = <UjianItp set={SET_CONTOH} lama={LAMA_CONTOH} {...umum} />;

beforeEach(async () => {
  // Dimuat lebih dulu: import() tidak ikut jam palsu.
  await Promise.all(SET_CONTOH_ITP.map((s) => s.muat()));
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("isi")),
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  window.scrollTo = () => {};
  URL.createObjectURL = () => "blob:x";
  URL.revokeObjectURL = () => {};
  Element.prototype.scrollIntoView = () => {};
  S().hydrate("ani");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("an idle exam screen", () => {
  it.each([
    ["ITP Reading", SET_CONTOH.id, "reading", itp],
    [
      "TOEIC Reading",
      SET_KECIL_TOEIC.id,
      "reading",
      <UjianToeic
        key="toeic"
        set={SET_KECIL_TOEIC}
        lama={LAMA_CONTOH_TOEIC}
        {...umum}
      />,
    ],
    ...(["reading", "writing"] as const).map(
      (bagian) =>
        [
          `IELTS ${bagian}`,
          SET_KECIL_IELTS.id,
          bagian,
          <UjianIelts
            key="ielts"
            set={SET_KECIL_IELTS}
            lama={LAMA_CONTOH_IELTS}
            {...umum}
          />,
        ] as const,
    ),
    ...(["reading", "writing"] as const).map(
      (bagian) =>
        [
          `iBT ${bagian}`,
          SET_KECIL_IBT.id,
          bagian,
          <UjianIbt
            key="ibt"
            set={SET_KECIL_IBT}
            lama={LAMA_CONTOH_IBT}
            {...umum}
          />,
        ] as const,
    ),
  ] as const)(
    "%s only redraws its timer, once a second",
    async (_, set, bagian, layar) => {
      act(() => S().buat(set, bagian, "academic"));
      await buka(layar);
      // Simpanan pertama setelah mulai masih menggambar ulang sekali.
      await diam(1);
      const waktu = () =>
        document.querySelector("[data-simulasi] header")!.textContent;
      const awal = waktu();
      gambar.mockClear();
      tombolKeluar.mockClear();
      await diam(10);
      expect(waktu()).not.toBe(awal);
      expect(gambar.mock.calls.length).toBeGreaterThanOrEqual(10);
      expect(gambar.mock.calls.length).toBeLessThanOrEqual(11);
      expect(tombolKeluar).not.toHaveBeenCalled();
    },
  );

  // Di browser detaknya tidak bersamaan dengan jam, jadi dihitung sendiri.
  it("isn't drawn again by the once-a-second save", async () => {
    act(() => S().buat(SET_CONTOH.id, "structure"));
    await buka(itp);
    gambar.mockClear();
    vi.setSystemTime(Date.now() + 100);
    act(() => S().detak());
    expect(S().ujian!.bagian.structure!.terlihat).toBe(Date.now());
    expect(gambar).not.toHaveBeenCalled();
  });

  it("still shows what another tab saved", async () => {
    act(() => S().buat(SET_CONTOH.id, "structure"));
    await buka(itp);
    const kunci = STORAGE_KEYS.simulasiUjian("ani");
    const u = JSON.parse(localStorage.getItem(kunci)!);
    u.bagian.structure.jawaban = { 1: 2 };
    localStorage.setItem(kunci, JSON.stringify(u));
    await maju(1);
    expect(
      screen.getAllByRole("button", { pressed: true }).length,
    ).toBeGreaterThan(0);
  });

  it("knows how long Listening was left without a reload", async () => {
    act(() => S().buat(SET_CONTOH.id, "listening"));
    const { unmount } = await buka(itp);
    fireEvent.click(screen.getByRole("button", { name: "Mulai Listening" }));
    await maju(10);
    unmount();
    await maju(12);
    await buka(itp);
    expect(screen.getByText(/Kamu keluar selama 1[23] detik/)).toBeTruthy();
  });
});

describe("the unfinished exam on the front page", () => {
  it("only redraws its time", async () => {
    act(() => S().buat(SET_CONTOH.id, "structure"));
    act(() => S().mulai(SET_CONTOH));
    await buka(
      <Simulasi
        daftar={{ itp: SET_CONTOH_ITP, toeic: [], ielts: [], ibt: [] }}
        owner="ani"
        simpan={STORAGE_KEYS.simulasiContoh}
      />,
    );
    const sisa = () => screen.getByText(/Sisa .* detik/).textContent;
    const awal = sisa();
    tombolLanjut.mockClear();
    gambar.mockClear();
    await diam(10);
    expect(sisa()).not.toBe(awal);
    expect(gambar.mock.calls.length).toBeLessThanOrEqual(11);
    expect(tombolLanjut).not.toHaveBeenCalled();
  });
});
