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
  LAMA_CONTOH_IELTS,
  SET_KECIL_IELTS,
} from "@/lib/simulasi/contoh/set-contoh-ielts";
import type { Versi } from "@/lib/simulasi/data";
import { buatJadwalIelts } from "@/lib/simulasi/jadwal-ielts";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import { bacaRentang, buatRentang } from "../rentangTeks";
import UjianIelts from "../UjianIelts";

const T = 1_800_000_000_000;
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const jadwal = buatJadwalIelts(SET_KECIL_IELTS, LAMA_CONTOH_IELTS);

const buka = () =>
  render(
    <>
      <UjianIelts
        set={SET_KECIL_IELTS}
        lama={LAMA_CONTOH_IELTS}
        onSelesai={onSelesai}
        onKeluar={() => {}}
      />
      <ConfirmDialog />
    </>,
  );
/** Per 250 ms, seperti jam di layar: satu act() menggabungkan semua render di
 * dalamnya. */
const maju = async (detik: number) => {
  for (let ms = detik * 1000; ms > 0; ms -= 250)
    await act(() => vi.advanceTimersByTimeAsync(Math.min(ms, 250)));
};
const klik = (nama: string | RegExp) =>
  fireEvent.click(screen.getByRole("button", { name: nama }));
const siapkan = (mode: Mode, versi: Versi = "academic") =>
  act(() => S().buat(SET_KECIL_IELTS.id, mode, versi));
/** Listening yang sudah berjalan `detik`, dibuka lagi dengan satu ketukan. */
const dengarDari = async (detik: number) => {
  siapkan("penuh");
  act(() => S().mulai(SET_KECIL_IELTS, jadwal));
  vi.setSystemTime(T + detik * 1000);
  buka();
  await maju(0.5);
  klik(/^Lanjut/);
};
const reading = async (versi?: Versi) => {
  siapkan("reading", versi);
  buka();
  await maju(0.5);
};
const kolom = (no: number) => screen.getByLabelText(`Answer ${no}`);
const judul = () => screen.getByRole("heading", { level: 1 }).textContent;
const grup = (nama: string) =>
  within(screen.getByRole("group", { name: nama }));
const teks = () => screen.getByRole("article");
const sorotan = () =>
  within(teks())
    .queryAllByRole("button", { description: /^Highlighted/ })
    .map((b) => b.textContent);
const pilih = async (kata: string) => {
  const jalan = document.createTreeWalker(teks(), NodeFilter.SHOW_TEXT);
  let n = jalan.nextNode();
  while (n && !n.textContent!.includes(kata)) n = jalan.nextNode();
  const i = n!.textContent!.indexOf(kata);
  getSelection()!.setBaseAndExtent(n!, i, n!, i + kata.length);
  await maju(0.1);
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  onSelesai.mockReset();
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
  URL.createObjectURL = () => "blob:x";
  URL.revokeObjectURL = () => {};
  Element.prototype.scrollIntoView = () => {};
  Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
  S().hydrate("ani");
});
afterEach(() => {
  cleanup();
  getSelection()?.removeAllRanges();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

// Part 1: rekaman 7–13, lalu potongan kedua 13–23, memeriksa 23–28, Part 2 28.
describe("Listening", () => {
  it("keeps typed answers and moves to the next field with Enter", async () => {
    await dengarDari(8);
    fireEvent.change(kolom(1), { target: { value: "garden" } });
    act(() => kolom(1).focus());
    fireEvent.keyDown(kolom(1), { key: "Enter" });
    expect(document.activeElement).toBe(kolom(2));
    expect(S().ujian!.bagian.listening!.jawaban[1]).toBe("garden");
    expect(
      screen.getByRole("button", { name: "Question 1, answered" }),
    ).toBeTruthy();
    for (const a of ["autocomplete", "autocorrect", "autocapitalize"])
      expect(kolom(1).getAttribute(a)).toMatch(/off|none/);
  });

  it("opens any part, and follows the audio into the next one", async () => {
    await dengarDari(8);
    klik(/^Part 3/);
    expect(judul()).toBe("Listening, Part 3");
    expect(screen.getAllByText("Playing Part 1, once only")[0]).toBeTruthy();
    // Potongan kedua Part 1 tidak menarik pelajar dari part lain.
    await maju(6);
    expect(judul()).toBe("Listening, Part 3");
    await maju(14.5);
    expect(judul()).toBe("Listening, Part 2");
  });

  it("does not take the learner away while typing", async () => {
    await dengarDari(26);
    act(() => kolom(1).focus());
    fireEvent.input(kolom(1), { target: { value: "gar" } });
    await maju(2.5);
    expect(document.activeElement).toBe(kolom(1));
    await maju(1.5);
    expect(judul()).toBe("Listening, Part 2");
  });

  it("offers Finish only after the last recording", async () => {
    const akhir = jadwal.bolehSelesai! / 1000;
    await dengarDari(akhir - 4);
    klik("Review");
    expect(screen.queryByRole("button", { name: /^Finish/ })).toBeNull();
    klik(/^Back to/);
    await maju(4.5);
    expect(judul()).toBe("Check your answers");
    klik(/^Finish/);
    await act(async () => klik("Selesaikan"));
    await maju(0.5);
    expect(screen.getByRole("heading").textContent).toBe("Listening selesai");
    klik("Mulai Reading");
    expect(judul()).toBe("Academic Reading, Part 1");
  });

  it("closes by itself when the check runs out", async () => {
    await dengarDari(jadwal.bolehSelesai! / 1000 + 18);
    await maju(3);
    expect(screen.getByRole("heading").textContent).toBe("Listening selesai");
  });
});

describe("Reading", () => {
  it("lets at most two letters be chosen, each worth a number", async () => {
    await reading();
    klik(/^Part 2/);
    klik("Question 17");
    const g = grup("Questions 17–18");
    const huruf = (nama: RegExp) =>
      g.getByRole("button", { name: nama }) as HTMLButtonElement;
    const terjawab = () =>
      screen.queryAllByRole("button", { name: /^Question 1[78], answered/ })
        .length;
    fireEvent.click(huruf(/fog/));
    expect(terjawab()).toBe(1);
    fireEvent.click(huruf(/cost/));
    expect(terjawab()).toBe(2);
    expect(huruf(/theft/).disabled).toBe(true);
    fireEvent.click(huruf(/fog/));
    expect(huruf(/theft/).disabled).toBe(false);
    expect(terjawab()).toBe(1);
  });

  it("uses the General Training texts for that version", async () => {
    await reading("umum");
    expect(judul()).toBe("General Training Reading, Part 1");
    expect(teks().textContent).toMatch(/Hartley House/);
    expect(grup("Question 1").getAllByRole("button")).toHaveLength(3);
  });

  it("highlights, adds a note, edits it, and removes it", async () => {
    await reading();
    await pilih("busy ports");
    klik("Highlight");
    expect(sorotan()).toEqual(["busy ports"]);
    await maju(1);
    fireEvent.click(within(teks()).getByText("busy ports"));
    klik("Add note");
    fireEvent.change(screen.getByLabelText("Your note"), {
      target: { value: "many ships" },
    });
    klik("Save note");
    // Dibuka ulang: sorotan dan catatannya masih ada.
    cleanup();
    act(() => S().hydrate("ani"));
    buka();
    await maju(0.5);
    fireEvent.click(within(teks()).getByText("busy ports"));
    expect(screen.getByText("many ships")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Edit note" })).toBeTruthy();
    klik("Remove highlight");
    expect(sorotan()).toEqual([]);
  });

  it("highlights words with the keyboard", async () => {
    await reading();
    const tekan = (key: string, shiftKey = false) =>
      fireEvent.keyDown(teks(), { key, shiftKey });
    act(() => teks().focus());
    tekan("ArrowRight");
    tekan("ArrowRight");
    tekan("ArrowRight", true);
    tekan("Enter");
    expect(document.activeElement?.textContent).toBe("Highlight");
    klik("Highlight");
    expect(sorotan()).toEqual(["ball that"]);
    expect(document.activeElement).toBe(teks());
  });

  it("maps a selection to the plain text and back", async () => {
    await reading("umum");
    const akar =
      teks().querySelector<HTMLElement>("[data-teks]")!.parentElement!;
    const polos = [...akar.querySelectorAll("[data-teks]")].map((k) => {
      let isi = "";
      k.querySelectorAll<HTMLElement>("[data-mulai]").forEach((p) => {
        isi = isi.padEnd(Number(p.dataset.mulai), "\n") + p.textContent;
      });
      return isi;
    });
    // Dari satu pengumuman ke pengumuman berikutnya.
    const mulai = polos[0].indexOf("Bike store");
    const akhir = polos[0].indexOf("Laundry room") + "Laundry".length;
    const range = buatRentang(akar, { teks: 0, mulai, akhir })!;
    expect(bacaRentang(akar, range, polos)).toEqual({ teks: 0, mulai, akhir });
  });

  it("warns in the last 10 minutes and closes when time is up", async () => {
    await reading();
    expect(screen.getByRole("timer").className).toMatch(/text-warn/);
    await maju(181);
    expect(onSelesai).toHaveBeenCalled();
  });
});
