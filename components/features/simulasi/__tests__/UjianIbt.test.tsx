import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { kunciModul1, paksaJalur } from "@/components/dev/paksa-jalur";
import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  LAMA_CONTOH_IBT,
  SET_KECIL_IBT,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import { buatJadwalIbt } from "@/lib/simulasi/jadwal-ibt";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import UjianIbt from "../UjianIbt";

// Set kecil: Reading 14 soal (120 detik) lalu 12 (60 detik); Listening 8 lalu
// 5 atau 6 soal, 10 detik per soal. Rekaman: 2, 2, 3, 5, 6 detik.
const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const jadwal = buatJadwalIbt(SET_KECIL_IBT, LAMA_CONTOH_IBT);
let play: ReturnType<typeof vi.spyOn>;

const buka = () =>
  render(
    <>
      <UjianIbt
        set={SET_KECIL_IBT}
        lama={LAMA_CONTOH_IBT}
        onSelesai={onSelesai}
        onKeluar={() => {}}
      />
      <ConfirmDialog />
    </>,
  );
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
// Next ada dua di jsdom: kepala layar (desktop) dan bawah (HP).
const tombol = (nama: string | RegExp) =>
  screen.getAllByRole<HTMLButtonElement>("button", { name: nama })[0];
const klik = (nama: string | RegExp) => fireEvent.click(tombol(nama));
const setuju = () => act(async () => klik("Selesaikan"));
const judul = () => screen.getByRole("heading", { level: 1 }).textContent;
const kolom = (no: number) =>
  screen.getByLabelText<HTMLInputElement>(new RegExp(`^Question ${no},`));
const ketik = (no: number, isi: string) =>
  fireEvent.change(kolom(no), { target: { value: isi } });
const mulai = async (mode: Mode) => {
  act(() => S().buat(SET_KECIL_IBT.id, mode));
  buka();
  await maju(0.5);
};
/** Listening yang sudah berjalan, dari cek suara. */
const dengar = async () => {
  await mulai("listening");
  klik("Mulai Listening");
  await maju(0.5);
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  onSelesai.mockReset();
  play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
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
  URL.createObjectURL = () => "blob:x";
  URL.revokeObjectURL = () => {};
  S().hydrate("ani");
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Complete the Words", () => {
  it("moves on with a full gap or Enter, and back with Backspace", async () => {
    await mulai("reading");
    expect(document.activeElement).toBe(kolom(1));
    ketik(1, "v");
    expect(document.activeElement).toBe(kolom(1));
    ketik(1, "ve");
    expect(document.activeElement).toBe(kolom(2));
    fireEvent.keyDown(kolom(2), { key: "Enter" });
    expect(document.activeElement).toBe(kolom(3));
    fireEvent.keyDown(kolom(3), { key: "Backspace" });
    expect(document.activeElement).toBe(kolom(2));
    // Kolom yang berisi: Backspace menghapus seperti biasa.
    fireEvent.keyDown(kolom(1), { key: "Backspace" });
    expect(document.activeElement).toBe(kolom(2));
    expect(S().ujian!.bagian.reading!.jawaban).toEqual({ 1: "ve" });
  });

  it("takes letters only, and turns the keyboard's help off", async () => {
    await mulai("reading");
    ketik(2, "a1 llx");
    expect(kolom(2).value).toBe("all");
    expect(kolom(2).getAttribute("aria-label")).toBe(
      'Question 2, starts with "sm", 3 letters missing',
    );
    expect(kolom(2).maxLength).toBe(3);
    expect(kolom(2).getAttribute("spellcheck")).toBe("false");
    for (const a of ["autocomplete", "autocorrect", "autocapitalize"])
      expect(kolom(2).getAttribute(a)).toMatch(/off|none/);
  });
});

describe("Reading", () => {
  it("asks before module 1 closes, then waits for module 2", async () => {
    await mulai("reading");
    expect(tombol("Back").disabled).toBe(true);
    klik("Next");
    expect(judul()).toBe("Why will the water be turned off?");
    klik(/A pipe is being replaced/);
    klik("Back");
    expect(judul()).toBe("Fill in the missing letters");
    for (let i = 0; i < 4; i++) klik("Next");
    expect(screen.queryByRole("alertdialog")).toBeNull();
    klik("Next");
    expect(screen.getByRole("alertdialog").textContent).toMatch(
      /Selesaikan modul 1\?.*13 soal belum dijawab/,
    );
    await setuju();
    expect(judul()).toBe("Modul 1 selesai");
    // Jalurnya tidak disebut, dan waktunya tidak berjalan.
    expect(document.body.textContent).not.toMatch(/mudah|sulit/i);
    await maju(300);
    klik("Mulai modul 2");
    expect(kolom(15)).toBeTruthy();
    expect(document.body.textContent).toMatch(/Module 2/);
    expect(S().ujian!.bagian.reading!.modul!.dua!.jalur).toBe("mudah");
  });

  it("closes both modules by itself when the time is up", async () => {
    await mulai("reading");
    ketik(1, "ve");
    await maju(121);
    expect(judul()).toBe("Waktu modul 1 habis");
    expect(document.body.textContent).toMatch(/1 dari 14/);
    klik("Mulai modul 2");
    await maju(61);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("starts the full test, and leads to the sound check of Listening", async () => {
    await mulai("penuh");
    expect(judul()).toBe("Fill in the missing letters");
    await maju(121);
    klik("Mulai modul 2");
    await maju(61);
    expect(judul()).toBe("Waktu Reading habis");
    klik("Mulai Listening");
    expect(judul()).toBe("Cek suara dulu");
    expect(S().ujian!.bagian.listening).toBeUndefined();
  });
});

describe("Listening", () => {
  it("locks the answers and Next until the audio has ended", async () => {
    await dengar();
    const a = () => tombol(/left it on your desk/);
    expect(a().disabled).toBe(true);
    expect(tombol("Next").disabled).toBe(true);
    expect(screen.queryByText("0:10")).toBeNull();
    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    await maju(2);
    expect(a().disabled).toBe(false);
    fireEvent.click(a());
    expect(S().ujian!.bagian.listening!.jawaban[1]).toBe(0);
    klik("Next");
    expect(screen.getByRole("group", { name: "Question 2" })).toBeTruthy();
    expect(tombol("Next").disabled).toBe(true);
  });

  it("moves on by itself after the time for one question", async () => {
    await dengar();
    await maju(2 + 10);
    expect(screen.getByRole("group", { name: "Question 2" })).toBeTruthy();
  });

  it("shows the questions of a recording after it, one at a time", async () => {
    await dengar();
    // Dua Choose a Response: 2 × (2 + 10) detik.
    await maju(24);
    expect(judul()).toBe("Listen to a conversation");
    expect(screen.queryByRole("button", { name: "Next" })).toBeNull();
    await maju(3);
    expect(screen.getByText("What is the problem?")).toBeTruthy();
    // Ketukan kedua dari klik ganda tidak melewati soal berikutnya.
    fireEvent.click(tombol("Next"), { detail: 1 });
    fireEvent.click(tombol("Next"), { detail: 2 });
    expect(
      screen.getByText("What will the woman do after lunch?"),
    ).toBeTruthy();
  });

  it("uses one audio element for both modules", async () => {
    await dengar();
    await maju(2 + 2 + 3 + 5 + 6 + 80);
    expect(judul()).toBe("Modul 1 selesai");
    expect(S().ujian!.bagian.listening!.ditutup).toBeNull();
    klik("Mulai modul 2");
    await maju(0.5);
    expect(screen.getByRole("group", { name: "Question 9" })).toBeTruthy();
    expect(new Set(play.mock.contexts).size).toBe(1);
  });

  it("needs one tap after a reload between the modules", async () => {
    act(() => S().buat(SET_KECIL_IBT.id, "listening"));
    act(() => S().mulai(SET_KECIL_IBT, jadwal));
    vi.setSystemTime(T + 200_000);
    buka();
    await maju(0.5);
    // Bukan "Audio terus berjalan": di sini tidak ada yang berjalan.
    expect(judul()).toBe("Modul 1 selesai");
    klik("Mulai modul 2");
    await maju(0.5);
    expect(screen.getByRole("group", { name: "Question 9" })).toBeTruthy();
  });
});

it.each(["mudah", "sulit"] as const)(
  "dev: forces the %s path whatever was answered",
  async (jalur) => {
    const set = { ...SET_KECIL_IBT };
    const lepas = paksaJalur(jalur)!;
    await mulai("reading");
    if (jalur === "mudah")
      act(() => {
        for (const [no, isi] of Object.entries(kunciModul1(set, "reading")))
          S().jawab("reading", Number(no), isi!);
      });
    await maju(121);
    await vi.dynamicImportSettled();
    klik("Mulai modul 2");
    expect(S().ujian!.bagian.reading!.modul!.dua!.jalur).toBe(jalur);
    lepas();
  },
);
