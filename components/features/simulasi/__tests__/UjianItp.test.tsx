import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import { LAMA_CONTOH, SET_CONTOH } from "@/lib/simulasi/contoh/set-contoh";
import { ID_CONTOH, type Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import UjianItp from "../UjianItp";

const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const onKeluar = vi.fn();
const play = vi.fn<() => Promise<void>>();

const buka = () =>
  render(
    <>
      <UjianItp
        set={SET_CONTOH}
        lama={LAMA_CONTOH}
        onSelesai={onSelesai}
        onKeluar={onKeluar}
      />
      <ConfirmDialog />
    </>,
  );
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const klik = (nama: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name: nama }));
const siapkan = (mode: Mode) => act(() => S().buat(ID_CONTOH, mode));

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  onSelesai.mockReset();
  onKeluar.mockReset();
  play.mockReset().mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("mp3")),
  );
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

describe("Listening", () => {
  it("starts the clock only after the audio is in and the learner taps", async () => {
    const ambil = vi.mocked(fetch);
    ambil.mockResolvedValueOnce(new Response("", { status: 503 }));
    siapkan("penuh");
    buka();
    await maju(1);
    const mulai = () => screen.getByRole("button", { name: "Mulai Listening" });
    expect(mulai()).toHaveProperty("disabled", true);
    klik("Coba lagi");
    await maju(1);
    expect(mulai()).toHaveProperty("disabled", false);
    expect(S().ujian!.bagian.listening).toBeUndefined();
    fireEvent.click(mulai());
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading").textContent).toBe("Part A directions");
  });

  it("asks for a tap after a reload, while the time keeps running", async () => {
    siapkan("penuh");
    act(() => S().mulai(SET_CONTOH));
    vi.setSystemTime(T + 26_000);
    buka();
    await maju(0.5);
    expect(play).not.toHaveBeenCalled();
    expect(screen.getByText("Soal 1–2")).toBeTruthy();
    klik("Lanjut ke soal 3");
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading").textContent).toMatch(/conversation/);
  });

  it("goes back to the tap screen when the browser refuses to play", async () => {
    siapkan("penuh");
    buka();
    await maju(0.5);
    play.mockRejectedValue(new DOMException("", "NotAllowedError"));
    klik("Mulai Listening");
    await maju(0.5);
    expect(screen.getByRole("heading").textContent).toBe(
      "Audio terus berjalan",
    );
  });

  it("locks a Part B question after its pause and keeps the answer", async () => {
    siapkan("penuh");
    act(() => S().mulai(SET_CONTOH));
    vi.setSystemTime(T + 32_000);
    buka();
    await maju(0.5);
    klik(/^Lanjut/);
    const soal3 = () =>
      [...screen.getByRole("group", { name: "Question 3" }).children].filter(
        (x) => x instanceof HTMLButtonElement,
      );
    fireEvent.click(soal3()[2]);
    await maju(6);
    expect(soal3().every((b) => b.disabled)).toBe(true);
    expect(soal3()[2].getAttribute("aria-pressed")).toBe("true");
  });

  it("takes a break when the time is up instead of starting Structure", async () => {
    siapkan("penuh");
    buka();
    await maju(0.5);
    klik("Mulai Listening");
    await maju(70);
    expect(screen.getByRole("heading").textContent).toBe("Listening selesai");
    expect(S().ujian!.bagian.listening!.ditutup).toBe(
      S().ujian!.bagian.listening!.selesai,
    );
    expect(S().ujian!.bagian.structure).toBeUndefined();
  });
});

describe("Structure dan Reading", () => {
  it("reopens at the first empty question", () => {
    siapkan("structure");
    act(() => {
      S().mulai(SET_CONTOH);
      S().jawab("structure", 1, 0);
    });
    buka();
    expect(screen.getByText("Question 2 of 4")).toBeTruthy();
  });

  it("asks before closing the section, then reports the end", async () => {
    siapkan("structure");
    buka();
    await maju(0.5);
    klik("rings");
    ["Next", "Next", "Next", "Next"].forEach((n) => klik(n));
    expect(screen.getByRole("alertdialog").textContent).toMatch(
      /3 soal belum dijawab dan waktumu masih \d+ detik/,
    );
    await act(async () => klik("Selesaikan"));
    await maju(0.5);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("closes an open dialog when the time runs out", async () => {
    siapkan("structure");
    buka();
    await maju(0.5);
    klik("Keluar dari simulasi");
    expect(screen.getByRole("alertdialog")).toBeTruthy();
    await maju(31);
    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(onKeluar).not.toHaveBeenCalled();
    expect(onSelesai).toHaveBeenCalled();
  });
});
