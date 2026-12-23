import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import {
  GRAFIK_CONTOH,
  LAMA_CONTOH_IELTS,
  SET_KECIL_IELTS,
} from "@/lib/simulasi/contoh/set-contoh-ielts";
import type { Versi } from "@/lib/simulasi/data";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const rekaman = vi.hoisted(() => ({
  simpanRekaman: vi.fn(),
  bersihkanRekaman: vi.fn(),
}));
vi.mock("@/lib/simulasi/rekaman", () => rekaman);

import GrafikIelts from "../GrafikIelts";
import UjianIelts from "../UjianIelts";

const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const onKeluar = vi.fn();
const buka = () =>
  render(
    <>
      <UjianIelts
        set={SET_KECIL_IELTS}
        lama={LAMA_CONTOH_IELTS}
        onSelesai={onSelesai}
        onKeluar={onKeluar}
      />
      <ConfirmDialog />
    </>,
  );
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const tombol = (nama: string | RegExp) =>
  screen.getAllByRole<HTMLButtonElement>("button", { name: nama })[0];
const klik = async (nama: string | RegExp) => {
  fireEvent.click(tombol(nama));
  await maju(0);
};
const judul = () => screen.getByRole("heading", { level: 1 }).textContent;
const mulai = async (mode: Mode, versi: Versi = "academic") => {
  act(() => S().buat(SET_KECIL_IELTS.id, mode, versi));
  buka();
  await maju(0.5);
};

// ── Mikrofon dan pemutar tiruan ─────────────────────────────────────────────
let el: HTMLAudioElement;
class Perekam {
  static isTypeSupported = () => true;
  static opsi: object | undefined;
  state = "inactive";
  mimeType = "audio/mp4";
  ondataavailable: ((e: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  constructor(_: unknown, opsi?: object) {
    Perekam.opsi = opsi;
  }
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob(["suara"]) });
    this.onstop?.();
  }
}
let mikrofon: ReturnType<typeof vi.fn>;
/** Audio penguji selesai. */
const tamat = async () => {
  await act(async () => void el.dispatchEvent(new Event("ended")));
  await maju(0);
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  onSelesai.mockReset();
  onKeluar.mockReset();
  rekaman.simpanRekaman.mockReset().mockResolvedValue(true);
  rekaman.bersihkanRekaman.mockReset();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (
    this: HTMLMediaElement,
  ) {
    el = this as HTMLAudioElement;
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.spyOn(console, "warn").mockReturnValue();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response("isi")),
  );
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  vi.stubGlobal("MediaRecorder", Perekam);
  mikrofon = vi.fn().mockResolvedValue({ getTracks: () => [{ stop() {} }] });
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia: mikrofon },
  });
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

describe("Writing", () => {
  const tulis = (no: number, value: string) =>
    fireEvent.change(screen.getByLabelText(`Your answer, Part ${no}`), {
      target: { value },
    });

  it("counts words, moves between tasks, and keeps every keystroke", async () => {
    await mulai("writing");
    expect(judul()).toBe("Academic Writing, Part 1");
    expect(screen.getByRole("img", { name: /^Line graph/ })).toBeTruthy();
    tulis(1, "The chart shows two lines.");
    expect(screen.getByText(/words · minimum 150/).textContent).toMatch(/^5 /);
    await klik("Part 2");
    expect(judul()).toBe("Academic Writing, Part 2");
    tulis(2, "I agree. ");
    // Reload tepat setelah ketikan terakhir
    cleanup();
    act(() => S().hydrate("ani"));
    buka();
    await maju(0.5);
    expect(judul()).toBe("Academic Writing, Part 2");
    expect(S().ujian!.bagian.writing!.jawaban).toEqual({
      1: "The chart shows two lines.",
      2: "I agree. ",
    });
  });

  it("opens the task first on a part that is still empty", async () => {
    await mulai("writing");
    const tab = (nama: string) => screen.getByRole("tab", { name: nama });
    const terbuka = (nama: string) => tab(nama).getAttribute("aria-selected");
    fireEvent.click(tab("Your answer"));
    tulis(1, "One.");
    await klik("Part 2");
    expect(terbuka("Task")).toBe("true");
    // Yang sudah ditulis tetap di jawabannya.
    fireEvent.click(tab("Your answer"));
    await klik("Part 1");
    expect(terbuka("Your answer")).toBe("true");
  });

  it("gives no spelling help, as in the real test", async () => {
    await mulai("writing");
    const k = screen.getByLabelText("Your answer, Part 1");
    expect(k.getAttribute("spellcheck")).toBe("false");
    for (const a of ["autocorrect", "autocapitalize", "autocomplete"])
      expect(k.getAttribute(a)).toBe("off");
  });

  it("shows the letter in General Training", async () => {
    await mulai("writing", "umum");
    expect(screen.getByText("describe the item")).toBeTruthy();
    expect(screen.getByText("Dear Mr. Hollis,")).toBeTruthy();
  });

  it("names the word counts before finishing", async () => {
    await mulai("writing");
    tulis(1, "One two three");
    await klik(/^Finish/);
    expect(
      screen.getByText(/Part 1: 3 dari minimal 150 kata. Part 2: 0 dari/),
    ).toBeTruthy();
    await klik("Selesaikan");
    expect(onSelesai).toHaveBeenCalled();
  });

  it("keeps the last text when the time is up, then goes on to Speaking", async () => {
    act(() => {
      S().buat(SET_KECIL_IELTS.id, "penuh", "academic");
      const c = { mulai: T - 9, selesai: T - 5, ditutup: T - 5, terlihat: T };
      const u = S().ujian!;
      const tutup = { ...c, jawaban: {} };
      localStorage.setItem(
        "ge-simulasi-ujian-v1:ani",
        JSON.stringify({ ...u, bagian: { listening: tutup, reading: tutup } }),
      );
      S().hydrate("ani");
      S().mulai(SET_KECIL_IELTS);
    });
    buka();
    await maju(0.5);
    tulis(1, "Last words");
    await maju(180);
    expect(judul()).toBe("Waktu Writing habis");
    // "Section" hanya istilah ITP.
    expect(document.body.textContent).not.toContain("Section");
    expect(screen.getByText("1 dari 2 tugas")).toBeTruthy();
    expect(screen.getByText("Speaking, 3 bagian, 11–14 menit")).toBeTruthy();
    expect(S().ujian!.bagian.writing!.jawaban).toEqual({ 1: "Last words" });
    await klik("Mulai Speaking");
    expect(judul()).toBe("Cek mikrofon dulu");
  });
});

describe("Speaking", () => {
  /** Cek mikrofon sampai pertanyaan pertama. */
  const masuk = async () => {
    await mulai("speaking");
    await klik("Rekam");
    await maju(5.3);
    await klik(/^(Mulai|Lanjutkan) Speaking/);
  };
  const jawaban = () => S().ujian!.bagian.speaking!.jawaban;

  it("starts only after the microphone was allowed", async () => {
    await mulai("speaking");
    expect(tombol("Mulai Speaking").disabled).toBe(true);
    expect(S().ujian!.bagian).toEqual({});
    await klik("Rekam");
    await maju(5.3);
    expect(screen.getByText("Mikrofon sudah diizinkan")).toBeTruthy();
    expect(tombol("Putar").disabled).toBe(false);
    expect(tombol("Mulai Speaking").disabled).toBe(false);
  });

  it("records by itself after each question, and stops at the limit", async () => {
    await masuk();
    expect(judul()).toBe("The examiner is speaking");
    expect(screen.getByText("Question 1 of 9")).toBeTruthy();
    await tamat();
    expect(judul()).toBe("Answer now");
    expect(screen.getByText("Recording, stops at 0:10")).toBeTruthy();
    expect(Perekam.opsi).toMatchObject({ audioBitsPerSecond: 32_000 });
    await maju(10.3);
    expect(jawaban()).toEqual({ 1: 10 });
    expect(rekaman.simpanRekaman).toHaveBeenCalledWith(
      "ani",
      `contoh-ielts:speaking:${S().ujian!.bagian.speaking!.mulai}`,
      1,
      expect.any(Blob),
    );
    expect(screen.getByText("Question 2 of 9")).toBeTruthy();
    // Lebih cepat
    await tamat();
    await maju(3);
    await klik("Next question");
    expect(jawaban()).toEqual({ 1: 10, 2: 3 });
  });

  it("goes back to the question that wasn't finished after a reload", async () => {
    await masuk();
    await tamat();
    await maju(4);
    await klik("Next question");
    await tamat();
    await maju(4);
    cleanup();
    act(() => S().hydrate("ani"));
    buka();
    await maju(0.5);
    expect(judul()).toBe("Lanjutkan Speaking");
    expect(screen.getByText(/^Lanjut dari Part 1, pertanyaan 2/)).toBeTruthy();
    await klik("Rekam");
    await maju(5.3);
    await klik("Lanjutkan Speaking");
    expect(screen.getByText("Question 2 of 9")).toBeTruthy();
    expect(jawaban()).toEqual({ 1: 4 });
  });

  it("gives time and notes before Part 2, then ends after the last question", async () => {
    await mulai("speaking");
    await klik("Rekam");
    await maju(5.3);
    await klik("Mulai Speaking");
    act(() => {
      for (let no = 1; no <= 9; no++) S().jawab("speaking", no, 5);
    });
    await maju(0);
    expect(screen.getByText(/^Listen to the instructions/)).toBeTruthy();
    await tamat();
    expect(judul()).toMatch(/^Describe a place/);
    fireEvent.change(screen.getByLabelText("Your notes"), {
      target: { value: "harbour\n\nmarket" },
    });
    await maju(5);
    expect(screen.getByLabelText("Time to prepare").textContent).toBe("0:05");
    // Mulai sendiri setelah waktunya habis
    await maju(5.5);
    expect(screen.getByText("harbour · market")).toBeTruthy();
    await maju(2);
    await klik("Stop recording");
    expect(jawaban()[10]).toBeGreaterThan(0);
    expect(screen.getByText("Question 1 of 4")).toBeTruthy();
    act(() => {
      for (let no = 11; no <= 13; no++) S().jawab("speaking", no, 5);
    });
    await tamat();
    await maju(2);
    await klik("Finish Speaking");
    await maju(0.5);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("asks before leaving, without a running clock", async () => {
    await masuk();
    await klik("Keluar dari simulasi");
    expect(screen.getByText(/diulang saat Speaking dilanjutkan/)).toBeTruthy();
    await klik("Keluar");
    expect(onKeluar).toHaveBeenCalled();
  });

  it("warns when the recording can't be stored on the device", async () => {
    rekaman.simpanRekaman.mockResolvedValue(false);
    await masuk();
    await tamat();
    await maju(2);
    await klik("Next question");
    expect(screen.getByText(/Jangan tutup halaman ini/)).toBeTruthy();
    expect(jawaban()).toEqual({ 1: 2 });
  });

  it.each([
    ["NotAllowedError", "Mikrofon ditolak"],
    ["NotFoundError", "Mikrofon tidak ditemukan"],
    ["NotReadableError", "Mikrofon tidak bisa dipakai"],
  ])("has a way out at the check: %s", async (nama, teks) => {
    mikrofon.mockRejectedValue(Object.assign(new Error(), { name: nama }));
    await mulai("speaking");
    await klik("Rekam");
    expect(screen.getByText(teks)).toBeTruthy();
    expect(tombol("Mulai Speaking").disabled).toBe(true);
    await klik("Kembali");
    expect(onKeluar).toHaveBeenCalled();
  });

  it("asks the question again after the microphone failed halfway", async () => {
    await masuk();
    mikrofon.mockRejectedValueOnce(
      Object.assign(new Error(), { name: "NotFoundError" }),
    );
    await tamat();
    expect(judul()).toBe("Mikrofon tidak ditemukan");
    await klik("Coba lagi");
    expect(judul()).toBe("The examiner is speaking");
    await tamat();
    expect(judul()).toBe("Answer now");
  });

  it("can be skipped in a full test", async () => {
    mikrofon.mockRejectedValue(
      Object.assign(new Error(), { name: "NotAllowedError" }),
    );
    const c = { mulai: T - 9, selesai: T - 5, ditutup: T - 5, terlihat: T };
    const tutup = { ...c, jawaban: {} };
    localStorage.setItem(
      "ge-simulasi-ujian-v1:ani",
      JSON.stringify({
        set: SET_KECIL_IELTS.id,
        mode: "penuh",
        versi: "academic",
        bagian: { listening: tutup, reading: tutup, writing: tutup },
      }),
    );
    act(() => S().hydrate("ani"));
    buka();
    await maju(0.5);
    await klik("Mulai Speaking");
    await klik("Rekam");
    await klik("Lewati Speaking");
    expect(screen.getByText(/Speaking tidak akan dinilai/)).toBeTruthy();
    fireEvent.click(
      screen.getAllByRole("button", { name: "Lewati Speaking" }).at(-1)!,
    );
    await maju(0.5);
    expect(onSelesai).toHaveBeenCalled();
    expect(jawaban()).toEqual({});
  });
});

describe("charts", () => {
  it.each(Object.entries(GRAFIK_CONTOH))(
    "%s: every number is there for screen readers",
    (jenis, { grafik }) => {
      const { container } = render(<GrafikIelts grafik={grafik} />);
      const sel = [...container.querySelectorAll("td")].map((x) =>
        Number(x.textContent!.replace(/[%,]/g, "")),
      );
      expect(sel).toEqual(
        grafik.kategori.flatMap((_, i) => grafik.seri.map((s) => s.nilai[i])),
      );
      expect(!!screen.queryByRole("img")).toBe(jenis !== "tabel");
      expect(container.innerHTML).not.toContain("NaN");
    },
  );
});
