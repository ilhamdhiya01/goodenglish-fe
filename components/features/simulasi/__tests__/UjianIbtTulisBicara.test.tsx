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
  LAMA_CONTOH_IBT,
  SET_KECIL_IBT,
} from "@/lib/simulasi/contoh/set-contoh-ibt";
import type { Mode } from "@/lib/simulasi/ujian";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const rekaman = vi.hoisted(() => ({
  simpanRekaman: vi.fn(),
  bersihkanRekaman: vi.fn(),
}));
vi.mock("@/lib/simulasi/rekaman", () => rekaman);

import UjianIbt from "../UjianIbt";

// Set kecil: Writing 90, 60, dan 60 detik; wawancara 10 detik.
const T = 1_800_000_000_000;
const KUNCI = "ge-simulasi-ujian-v1:ani";
const S = () => useSimulasiStore.getState();
const onSelesai = vi.fn();
const onKeluar = vi.fn();
const buka = () =>
  render(
    <>
      <UjianIbt
        set={SET_KECIL_IBT}
        lama={LAMA_CONTOH_IBT}
        onSelesai={onSelesai}
        onKeluar={onKeluar}
      />
      <ConfirmDialog />
    </>,
  );
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
// Next ada dua di jsdom: kepala layar (desktop) dan bawah (HP).
const tombol = (nama: string | RegExp) =>
  screen.getAllByRole<HTMLButtonElement>("button", { name: nama })[0];
const klik = async (nama: string | RegExp) => {
  fireEvent.click(tombol(nama));
  await maju(0);
};
const judul = () => screen.getByRole("heading", { level: 1 }).textContent;
const mulai = async (mode: Mode) => {
  act(() => S().buat(SET_KECIL_IBT.id, mode));
  buka();
  await maju(0.5);
};
const reload = async () => {
  cleanup();
  act(() => S().hydrate("ani"));
  buka();
  await maju(0.5);
};
/** Ujian penuh yang bagian-bagian ini sudah ditutup. */
const lanjutan = async (...sudah: string[]) => {
  const c = {
    mulai: T - 9,
    selesai: T - 5,
    ditutup: T - 5,
    terlihat: T,
    jawaban: {},
    modul: {
      akhir1: 14,
      tutup1: T - 8,
      dua: { jalur: "mudah", mulai: T - 7 },
      next: {},
    },
    tulis: { no: 12, mulai: T - 6, lama: [1, 1, 1] },
  };
  localStorage.setItem(
    KUNCI,
    JSON.stringify({
      set: SET_KECIL_IBT.id,
      mode: "penuh",
      bagian: Object.fromEntries(sudah.map((b) => [b, c])),
    }),
  );
  await reload();
};

// ── Mikrofon dan pemutar tiruan ─────────────────────────────────────────────
let el: HTMLAudioElement;
class Perekam {
  static isTypeSupported = () => true;
  state = "inactive";
  mimeType = "audio/mp4";
  ondataavailable: ((e: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  start() {
    this.state = "recording";
  }
  stop() {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob(["suara"]) });
    this.onstop?.();
  }
}
/** Audionya selesai. */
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
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: {
      getUserMedia: vi
        .fn()
        .mockResolvedValue({ getTracks: () => [{ stop() {} }] }),
    },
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

describe("Build a Sentence", () => {
  const kotak = (nama: string) =>
    within(screen.getByRole("group", { name: nama }));
  const pilih = (teks: string) =>
    kotak("Word choices").getByRole("button", { name: teks });
  const kalimat = () =>
    kotak("Your sentence")
      .queryAllByRole("button")
      .map((b) => b.textContent);
  const jawaban = () => S().ujian!.bagian.writing!.jawaban;

  it("moves pieces to the sentence and back", async () => {
    await mulai("writing");
    expect(screen.getByText("Where did you find that jacket?")).toBeTruthy();
    for (const p of ["I", "bought", "it"]) fireEvent.click(pilih(p));
    expect(kalimat()).toEqual(["I", "bought", "it"]);
    expect(screen.getByText("Your sentence: I bought it")).toBeTruthy();
    expect(pilih("bought").getAttribute("aria-pressed")).toBe("true");
    expect(pilih("near my office").getAttribute("aria-pressed")).toBe("false");
    expect(jawaban()).toEqual({ 1: "012" });
    // Dari kalimatnya: fokusnya kembali ke potongan asalnya.
    fireEvent.click(
      kotak("Your sentence").getByRole("button", { name: "bought, remove" }),
    );
    expect(kalimat()).toEqual(["I", "it"]);
    expect(document.activeElement).toBe(pilih("bought"));
    // Dari daftarnya
    fireEvent.click(pilih("I"));
    fireEvent.click(pilih("it"));
    expect(kalimat()).toEqual([]);
    expect(screen.getByText("Your sentence is empty")).toBeTruthy();
    expect(jawaban()).toEqual({});
  });

  it("only goes forward, also after a reload", async () => {
    await mulai("writing");
    fireEvent.click(pilih("I"));
    expect(screen.queryByRole("button", { name: "Back" })).toBeNull();
    await klik("Next");
    // Klik kedua dari klik ganda
    fireEvent.click(tombol("Next"), { detail: 2 });
    expect(screen.getByText("Question 2 of 12")).toBeTruthy();
    expect(kalimat()).toEqual([]);
    fireEvent.click(pilih("it"));
    await reload();
    expect(screen.getByText("Question 2 of 12")).toBeTruthy();
    expect(kalimat()).toEqual(["it"]);
    expect(jawaban()).toEqual({ 1: "0", 2: "0" });
  });

  it("names the unfinished sentences before closing the task", async () => {
    await mulai("writing");
    for (const p of ["I", "bought", "it", "at the market", "near my office"])
      fireEvent.click(pilih(p));
    for (let i = 0; i < 10; i++) await klik("Next");
    expect(screen.getByText("Selesaikan Build a Sentence?")).toBeTruthy();
    expect(
      screen.getByText(
        /^9 kalimat belum lengkap dan waktumu masih .+ dan waktu Write an Email langsung berjalan\.$/,
      ),
    ).toBeTruthy();
    await klik("Periksa lagi");
    expect(screen.getByText("Question 10 of 12")).toBeTruthy();
    await klik("Next");
    await klik("Selesaikan");
    expect(judul()).toBe("Write an Email");
  });
});

describe("Email and Academic Discussion", () => {
  const isi = (nama: string) =>
    screen.getByLabelText<HTMLTextAreaElement>(nama);
  const tulis = (nama: string, value: string) =>
    fireEvent.change(isi(nama), { target: { value } });
  /** Langsung di email; Build a Sentence habis waktunya. */
  const email = async () => {
    await mulai("writing");
    await maju(90);
  };

  it("start their own clock, and keep every keystroke", async () => {
    await email();
    expect(judul()).toBe("Write an Email");
    expect(screen.getByRole("timer").textContent).toBe("1:00");
    expect(screen.getByText("Ms. Alvarez")).toBeTruthy();
    expect(screen.getByText("Missing battery cover")).toBeTruthy();
    tulis("Your email", "Dear Ms. Alvarez,\n\nI found ");
    expect(screen.getAllByText("words")[0].textContent).toBe("5 words");
    await reload();
    expect(isi("Your email").value).toBe("Dear Ms. Alvarez,\n\nI found ");
    // HP: yang sudah ditulis langsung terlihat.
    expect(
      screen
        .getByRole("tab", { name: "Your answer" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    await klik("Next");
    expect(
      screen.getByText(/^Kamu menulis 5 kata dan waktumu masih/),
    ).toBeTruthy();
    await klik("Selesaikan");
    expect(judul()).toBe("Academic Discussion");
    expect(isi("Your post").value).toBe("");
    tulis("Your post", "I think");
    expect(screen.getByText(/minimum 100/).textContent).toBe(
      "2 words · minimum 100",
    );
    expect(S().ujian!.bagian.writing!.jawaban).toEqual({
      11: "Dear Ms. Alvarez,\n\nI found ",
      12: "I think",
    });
    await klik("Next");
    expect(
      screen.getByText(/2 dari minimal 100 kata.+tidak bisa dibuka lagi\.$/),
    ).toBeTruthy();
    await klik("Selesaikan");
    await maju(0.5);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("give no spelling help, but let you paste", async () => {
    await email();
    const k = isi("Your email");
    expect(k.getAttribute("spellcheck")).toBe("false");
    for (const a of ["autocorrect", "autocapitalize", "autocomplete"])
      expect(k.getAttribute(a)).toBe("off");
    expect(fireEvent.paste(k)).toBe(true);
  });

  it("drop a question about a task that ran out", async () => {
    await email();
    tulis("Your email", "Dear");
    await klik("Next");
    await maju(61);
    expect(screen.queryByText("Selesaikan Write an Email?")).toBeNull();
    expect(judul()).toBe("Academic Discussion");
  });

  it("say what goes on when leaving", async () => {
    await email();
    await klik("Keluar dari simulasi");
    expect(
      screen.getByText(
        /Write an Email masih bisa dilanjutkan dalam .+, lalu waktu tugas berikutnya langsung berjalan\.$/,
      ),
    ).toBeTruthy();
  });
});

describe("a full test", () => {
  it("rests before Writing and before Speaking", async () => {
    await lanjutan("reading", "listening");
    expect(screen.getByText("12 soal, berikutnya")).toBeTruthy();
    expect(screen.getByText("11 soal")).toBeTruthy();
    await klik("Mulai Writing");
    expect(judul()).toBe("Make an appropriate sentence.");
    await lanjutan("reading", "listening", "writing");
    await klik("Mulai Speaking");
    expect(judul()).toBe("Cek mikrofon dulu");
    expect(screen.getByText("11 soal, 8 menit")).toBeTruthy();
    expect(S().ujian!.bagian.speaking).toBeUndefined();
  });
});

describe("Speaking", () => {
  const rekamCoba = async () => {
    await klik("Rekam");
    await maju(5.3);
    await klik(/^(Mulai|Lanjutkan) Speaking/);
  };
  const masuk = async () => {
    await mulai("speaking");
    await rekamCoba();
  };
  const jawaban = () => S().ujian!.bagian.speaking!.jawaban;

  it("plays, records by itself, and has no way to go faster", async () => {
    await masuk();
    expect(judul()).toBe("Listen to the sentence");
    expect(screen.getByText("Sentence 1 of 7")).toBeTruthy();
    expect(screen.getByText(/^You are learning to welcome/)).toBeTruthy();
    // Kalimatnya tidak pernah ditulis.
    expect(document.body.textContent).not.toContain("Welcome to the museum");
    await tamat();
    expect(judul()).toBe("Repeat the sentence");
    expect(screen.getByRole("timer").textContent).toBe("0:08");
    expect(screen.getByText("Recording, stops at 0:00")).toBeTruthy();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await maju(3);
    expect(screen.getByRole("timer").textContent).toBe("0:05");
    await maju(5.3);
    expect(jawaban()).toEqual({ 1: 8 });
    expect(screen.getByText("Sentence 2 of 7")).toBeTruthy();
  });

  it("goes on to the interview, then ends by itself", async () => {
    await masuk();
    act(() => {
      for (let no = 1; no <= 7; no++) S().jawab("speaking", no, 5);
    });
    await maju(0);
    expect(judul()).toBe("The interviewer is speaking");
    expect(screen.getByText("Question 1 of 4")).toBeTruthy();
    expect(screen.getByText("Take an Interview")).toBeTruthy();
    expect(document.body.textContent).not.toContain("Thank you for joining");
    for (let i = 0; i < 4; i++) {
      await tamat();
      expect(judul()).toBe("Speak now");
      await maju(10.3);
    }
    await maju(0.5);
    expect(jawaban()).toMatchObject({ 8: 10, 11: 10 });
    expect(rekaman.simpanRekaman).toHaveBeenCalledTimes(4);
    expect(onSelesai).toHaveBeenCalled();
  });

  it("goes back to the sentence that wasn't finished, never to a recorded one", async () => {
    await masuk();
    await tamat();
    await maju(8.3);
    await tamat();
    await maju(4);
    await reload();
    expect(
      screen.getByText(/^Lanjut dari Listen and Repeat, kalimat 2\./),
    ).toBeTruthy();
    await rekamCoba();
    expect(screen.getByText("Sentence 2 of 7")).toBeTruthy();
    expect(jawaban()).toEqual({ 1: 8 });
  });

  it("keeps the first recording when another tab was faster", async () => {
    await masuk();
    await tamat();
    const u = JSON.parse(localStorage.getItem(KUNCI)!);
    u.bagian.speaking.jawaban = { 1: 4 };
    localStorage.setItem(KUNCI, JSON.stringify(u));
    await maju(8.3);
    expect(rekaman.simpanRekaman).not.toHaveBeenCalled();
    expect(jawaban()).toEqual({ 1: 4 });
    expect(screen.getByText("Sentence 2 of 7")).toBeTruthy();
  });
});
