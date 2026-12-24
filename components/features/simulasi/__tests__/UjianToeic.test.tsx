import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  LAMA_CONTOH_TOEIC,
  SET_KECIL_TOEIC,
} from "@/lib/simulasi/contoh/set-contoh-toeic";
import { buatJadwalToeic } from "@/lib/simulasi/jadwal-toeic";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import UjianToeic from "../UjianToeic";

const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const play = vi.fn<() => Promise<void>>();
const jadwal = buatJadwalToeic(SET_KECIL_TOEIC, LAMA_CONTOH_TOEIC);

const buka = () =>
  render(
    <>
      <UjianToeic
        set={SET_KECIL_TOEIC}
        lama={LAMA_CONTOH_TOEIC}
        onSelesai={onSelesai}
        onKeluar={() => {}}
      />
      <ConfirmDialog />
    </>,
  );
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const tombol = (nama: string | RegExp) =>
  screen.getByRole("button", { name: nama });
const klik = (nama: string | RegExp) => fireEvent.click(tombol(nama));
const siapkan = (mode: Mode) => act(() => S().buat(SET_KECIL_TOEIC.id, mode));
/** Listening yang sudah berjalan `detik`, dibuka lagi dengan satu ketukan. */
const dengarDari = async (detik: number) => {
  siapkan("penuh");
  act(() => S().mulai(SET_KECIL_TOEIC, jadwal));
  vi.setSystemTime(T + detik * 1000);
  buka();
  await maju(0.5);
  klik(/^Lanjut/);
};
const soal = (no: number) =>
  within(screen.getByRole("group", { name: `Question ${no}` }));
const reading = async () => {
  siapkan("reading");
  buka();
  await maju(0.5);
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  onSelesai.mockReset();
  play.mockReset().mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("isi")),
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
  it("waits for the photo too before the clock can start", async () => {
    vi.mocked(fetch).mockImplementation(async (url) =>
      String(url).endsWith(".png")
        ? new Response("", { status: 503 })
        : new Response("mp3"),
    );
    siapkan("penuh");
    buka();
    await maju(1);
    expect(tombol("Mulai Listening")).toHaveProperty("disabled", true);
    vi.mocked(fetch).mockImplementation(async () => new Response("png"));
    klik("Coba lagi");
    await maju(1);
    klik("Mulai Listening");
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading").textContent).toBe("Part 1 directions");
  });

  it("shows only letters in Part 1 and 2, never the statements", async () => {
    await dengarDari(3);
    expect(
      soal(1)
        .getAllByRole("button")
        .map((b) => b.textContent),
    ).toEqual(["A", "B", "C", "D"]);
    expect(screen.getByRole("img", { name: /man/ })).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/carrying a box/);
    fireEvent.click(soal(1).getByRole("button", { name: "C" }));
    expect(S().ujian!.bagian.listening!.jawaban[1]).toBe(2);
    await maju(9.5);
    expect(soal(2).getAllByRole("button")).toHaveLength(3);
    expect(document.body.textContent).not.toMatch(/package|front desk/);
  });

  it("lets the learner read ahead, then follows the spoken question", async () => {
    // Rekaman Part 3: detik 22–27, soal 3 mulai 27, soal 4 mulai 37.
    await dengarDari(23);
    const aktif = () => screen.getByRole("tab", { selected: true }).textContent;
    expect(aktif()).toBe("3");
    fireEvent.click(screen.getByRole("tab", { name: "5" }));
    expect(aktif()).toBe("5");
    fireEvent.click(soal(5).getByRole("button", { name: /Friday/ }));
    await maju(4);
    expect(aktif()).toBe("3");
    act(() =>
      soal(3)
        .getByRole("button", { name: /Hiring/ })
        .focus(),
    );
    await maju(10);
    expect(aktif()).toBe("4");
    // Soal 3 terkunci, fokusnya ikut ke soal 4, jawaban soal 5 tetap ada.
    expect(
      soal(3)
        .getAllByRole("button")
        .every((b) => (b as HTMLButtonElement).disabled),
    ).toBe(true);
    expect(document.activeElement?.getAttribute("aria-label")).toBe(
      "Question 4",
    );
    expect(screen.getByRole("tab", { name: /^5.*answered/ })).toBeTruthy();
  });

  it("takes a break before Reading", async () => {
    await dengarDari(95);
    await maju(5);
    expect(screen.getByRole("heading").textContent).toBe("Listening selesai");
    klik("Mulai Reading");
    expect(screen.getAllByText("Question 101 of 113")[0]).toBeTruthy();
  });
});

describe("Reading", () => {
  it("reopens at the first empty question", () => {
    siapkan("reading");
    act(() => {
      S().mulai(SET_KECIL_TOEIC);
      S().jawab("reading", 101, 0);
    });
    buka();
    expect(tombol("Back")).toHaveProperty("disabled", false);
    expect(document.body.textContent).toMatch(/All forms must be returned/);
  });

  it("highlights the blank of the open question", async () => {
    await reading();
    klik("Next");
    klik("Next");
    const sorot = () => document.querySelector("mark")?.textContent;
    expect(sorot()).toBe("103");
    klik("Next");
    expect(sorot()).toBe("104");
    expect(screen.getByRole("heading").textContent).toMatch(/sentence/);
  });

  it("hides the time and keeps it hidden on Review", async () => {
    await reading();
    klik(/Hide time/);
    expect(screen.queryByText(/^\d+:\d\d$/)).toBeNull();
    klik("Review");
    klik("Show time");
    expect(tombol(/^\d+:\d\d.*Hide time/)).toBeTruthy();
  });

  it("filters on Review and opens a tapped number", async () => {
    await reading();
    klik(/significantly/);
    klik("Next");
    klik("Mark item for review");
    klik("Review");
    const nomor = () =>
      screen
        .getAllByRole("button", { name: /^Question \d+/ })
        .map((b) => b.getAttribute("aria-label"));
    expect(nomor()).toHaveLength(13);
    klik("Marked");
    expect(nomor()).toEqual(["Question 102, marked"]);
    klik("Unanswered");
    expect(nomor()).toHaveLength(12);
    klik("Question 110");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(
      /Ms. Park/,
    );
    expect(screen.getByRole("group", { name: "Text 2 of 2" })).toBeTruthy();
  });

  it("goes from the last Next to Review and asks before closing", async () => {
    await reading();
    klik("Review");
    klik("Question 113");
    klik("Next");
    expect(screen.getByRole("alertdialog").textContent).toMatch(
      /13 soal belum dijawab dan waktumu masih 1 menit/,
    );
    await act(async () => klik("Periksa lagi"));
    expect(tombol("Back to question 113")).toBeTruthy();
    expect(onSelesai).not.toHaveBeenCalled();
    klik(/^Finish/);
    await act(async () => klik("Selesaikan"));
    await maju(0.5);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("closes by itself when the time is up", async () => {
    await reading();
    await maju(61);
    expect(onSelesai).toHaveBeenCalled();
  });
});
