import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/stt.service", () => ({ compareWord: vi.fn() }));
vi.mock("@/lib/helpers/speech.helper", async (asli) => ({
  ...(await asli<object>()),
  speak: vi.fn(),
  speakAll: vi.fn(),
  releaseSpeech: vi.fn(),
}));

import { speakAll } from "@/lib/helpers/speech.helper";
import { compareWord } from "@/services/stt.service";

import { BUNYI } from "../data";
import Latihan from "../Latihan";

const cek = vi.mocked(compareWord);

class PerekamPalsu {
  static isTypeSupported = () => true;
  static isi = "abc";
  state = "inactive";
  mimeType = "audio/webm";
  ondataavailable: ((e: { data: Blob }) => void) | null = null;
  onstop: (() => void) | null = null;
  start = () => {
    this.state = "recording";
  };
  stop = () => {
    this.state = "inactive";
    this.ondataavailable?.({ data: new Blob([PerekamPalsu.isi]) });
    this.onstop?.();
  };
}

const matikan = vi.fn();
let mikrofon: ReturnType<typeof vi.fn>;
const gagalMik = (name: string) =>
  mikrofon.mockRejectedValueOnce(Object.assign(new Error("x"), { name }));

const tombol = (name: string | RegExp) => screen.getByRole("button", { name });
const klik = async (name: string | RegExp) => {
  await act(async () => fireEvent.click(tombol(name)));
};
const kabar = () => screen.getByRole("status").textContent;
/** Kata yang sedang diminta, dan pasangannya. */
const kini = () => {
  const teks = screen.getByTitle(/^Dengar /).title.replace("Dengar ", "");
  const [a, b] = BUNYI[0].pasangan.find((p) => p.some((k) => k.teks === teks))!;
  return a.teks === teks ? { kata: a, mirip: b } : { kata: b, mirip: a };
};
/** Rekam satu ucapan; server menjawab `heard` (atau gagal dengan kode itu). */
const ucapkan = async (
  heard: string | Error,
  mulai: string | RegExp = "Bicara",
) => {
  if (heard instanceof Error) cek.mockRejectedValueOnce(heard);
  else cek.mockResolvedValueOnce({ data: { heard } });
  await klik(mulai);
  expect(kabar()).toBe("Ayo, Gegi mendengarkan.");
  await klik("Selesai");
  expect(kabar()).toBe("Sebentar, dicek dulu.");
  await act(async () => vi.advanceTimersByTime(500));
};

const onKeluar = vi.fn();
const onBunyiMirip = vi.fn();
const mulai = async () => {
  render(
    <Latihan
      bunyi={BUNYI[0]}
      onKeluar={onKeluar}
      onBunyiMirip={onBunyiMirip}
    />,
  );
  await klik("Aku mau coba");
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "warn").mockImplementation(() => {});
  PerekamPalsu.isi = "abc";
  mikrofon = vi.fn().mockResolvedValue({
    getTracks: () => [{ stop: matikan }],
  });
  vi.stubGlobal("MediaRecorder", PerekamPalsu);
  Object.defineProperty(navigator, "mediaDevices", {
    configurable: true,
    value: { getUserMedia: mikrofon },
  });
  vi.clearAllMocks();
  cek.mockReset();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Latihan Ucapkan", () => {
  it("mikrofon baru diminta setelah tombol Bicara ditekan", async () => {
    await mulai();
    expect(mikrofon).not.toHaveBeenCalled();
    expect(kabar()).toBe("Ucapkan kata ini");
    await klik("Bicara");
    expect(mikrofon).toHaveBeenCalledTimes(1);
  });

  it("kata yang pas: gambarnya tetap, lalu lanjut ke kata berikutnya", async () => {
    await mulai();
    const { kata, mirip } = kini();
    await ucapkan(kata.teks);
    expect(cek).toHaveBeenCalledWith(
      expect.any(Blob),
      "ucapan.webm",
      kata.teks,
      mirip.teks,
    );
    expect(matikan).toHaveBeenCalled();
    expect(kabar()).toBe("Pas, kedengaran jelas.");
    expect(document.querySelector("[data-gambar]")).toHaveAttribute(
      "data-gambar",
      kata.teks,
    );
    expect(tombol("Lanjut")).toHaveFocus();
    await klik("Lanjut");
    expect(kini().kata.teks).toBe(mirip.teks);
    expect(screen.getAllByText("2 dari 6")).not.toHaveLength(0);
  });

  it("ketukar: gambar kata yang terdengar, cara mulut, dan coba lagi", async () => {
    await mulai();
    const { kata, mirip } = kini();
    await ucapkan(mirip.teks);
    expect(kabar()).toBe(
      `Yang kedengaran malah ${mirip.teks}, artinya ${mirip.arti}.`,
    );
    expect(document.querySelector("[data-gambar]")).toHaveAttribute(
      "data-gambar",
      mirip.teks,
    );
    BUNYI[0].cara.forEach((c) =>
      expect(screen.getByText(c.tip)).toBeInTheDocument(),
    );
    await klik("Dengar bedanya");
    expect(speakAll).toHaveBeenCalledWith([kata.teks, mirip.teks]);
    await ucapkan(kata.teks, "Coba lagi");
    expect(kabar()).toBe("Pas, kedengaran jelas.");
  });

  it("tiga kali ketukar: Lanjut jadi pilihan utamanya", async () => {
    await mulai();
    const { mirip } = kini();
    await ucapkan(mirip.teks);
    await ucapkan(mirip.teks, "Coba lagi");
    expect(tombol("Coba lagi")).toHaveFocus();
    await ucapkan(mirip.teks, "Coba lagi");
    expect(kabar()).toBe("Bunyi ini memang susah. Lanjut dulu juga boleh.");
    expect(tombol("Lanjut")).toHaveFocus();
    expect(tombol("Coba lagi")).toBeEnabled();
    // Kata berikutnya mulai dari nol lagi.
    await klik("Lanjut");
    await ucapkan(kini().mirip.teks);
    expect(kabar()).toMatch(/^Yang kedengaran malah/);
  });

  it("tidak dikenali: bukan salah, dan tetap bisa dilewati", async () => {
    await mulai();
    await ucapkan("");
    expect(kabar()).toBe("Katanya belum jelas.");
    expect(screen.getByText(/nggak dihitung salah/)).toBeInTheDocument();
    await klik("Lewati");
    expect(kabar()).toBe("Ucapkan kata ini");
  });

  it.each([
    ["stt_no_speech", "Suaramu belum kedengaran.", /Dekatkan HP/],
    ["stt_rate_limited", "Ucapanmu belum sempat dicek.", /lagi ramai/],
    ["stt_unavailable", "Ucapanmu belum sempat dicek.", /nggak bisa dipakai/],
    ["Network Error", "Ucapanmu belum sempat dicek.", /Koneksinya putus/],
    ["apa saja", "Ucapanmu belum sempat dicek.", /nggak beres/],
  ])("server menjawab %s", async (kode, judul, teks) => {
    await mulai();
    await ucapkan(new Error(kode));
    expect(kabar()).toBe(judul);
    expect(screen.getByText(teks)).toBeInTheDocument();
    await ucapkan(kini().kata.teks, "Coba lagi");
    expect(kabar()).toBe("Pas, kedengaran jelas.");
  });

  it("rekaman kosong: suaranya belum kedengaran, tanpa ke server", async () => {
    await mulai();
    PerekamPalsu.isi = "";
    await klik("Bicara");
    await klik("Selesai");
    await act(async () => vi.advanceTimersByTime(500));
    expect(kabar()).toBe("Suaramu belum kedengaran.");
    expect(cek).not.toHaveBeenCalled();
  });

  it("berhenti sendiri kalau Selesai tidak ditekan", async () => {
    await mulai();
    cek.mockResolvedValueOnce({ data: { heard: kini().kata.teks } });
    await klik("Bicara");
    await act(async () => vi.advanceTimersByTime(4300));
    expect(kabar()).toBe("Pas, kedengaran jelas.");
  });

  it("mikrofon ditolak: cara mengizinkan, coba lagi, atau Bunyi mirip", async () => {
    await mulai();
    gagalMik("NotAllowedError");
    await klik("Bicara");
    expect(kabar()).toBe("Mikrofonnya belum diizinkan.");
    expect(screen.getByText(/izinkan mikrofonnya/)).toBeInTheDocument();
    await klik("Coba lagi");
    expect(kabar()).toBe("Ayo, Gegi mendengarkan.");
    await klik("Selesai");
    gagalMik("NotAllowedError");
    await act(async () => vi.advanceTimersByTime(500));
    await klik("Coba lagi");
    await klik("Buka Bunyi mirip");
    expect(onBunyiMirip).toHaveBeenCalled();
  });

  it("tanpa mikrofon, dan browser yang tidak bisa merekam", async () => {
    await mulai();
    gagalMik("NotFoundError");
    await klik("Bicara");
    expect(kabar()).toBe("Mikrofonnya nggak ketemu.");
    vi.stubGlobal("MediaRecorder", undefined);
    await klik("Coba lagi");
    expect(kabar()).toBe("Browser ini belum bisa merekam.");
    expect(screen.queryByRole("button", { name: "Coba lagi" })).toBeNull();
    await klik("Buka Bunyi mirip");
    expect(onBunyiMirip).toHaveBeenCalled();
  });

  it("daftar akhir tanpa skor; yang ketukar saja yang diulang", async () => {
    await mulai();
    const teks: string[] = [];
    const catat = () => {
      teks.push(kini().kata.teks);
      return kini();
    };
    // 1 langsung pas ("Sekali lagi" yang meleset tidak menurunkannya)
    let k = catat();
    await ucapkan(k.kata.teks);
    await ucapkan(k.mirip.teks, "Sekali lagi");
    await klik("Lewati");
    // 2 ketukar, lalu dilewati
    k = catat();
    await ucapkan(k.mirip.teks);
    await klik("Lewati");
    // 3 pas setelah diulang
    k = catat();
    await ucapkan(k.mirip.teks);
    await ucapkan(k.kata.teks, "Coba lagi");
    await klik("Lanjut");
    // 4 "Menurutku sudah benar"
    k = catat();
    await ucapkan(k.mirip.teks);
    await klik("Menurutku sudah benar");
    // 5 tidak jelas
    catat();
    await ucapkan("");
    await klik("Lewati");
    // 6 dilewati karena servernya tidak menjawab
    catat();
    await ucapkan(new Error("Network Error"));
    await klik("Lewati");

    expect(
      screen.getByRole("heading", { name: "1 kata masih ketukar" }),
    ).toHaveFocus();
    const baris = screen.getAllByRole("listitem");
    const ket = [
      "Langsung pas",
      /^Masih kedengaran/,
      "Pas setelah diulang",
      "Menurutmu sudah benar",
      "Belum jelas",
      "Dilewati",
    ];
    ket.forEach((t, i) => {
      expect(within(baris[i]).getByText(teks[i])).toBeInTheDocument();
      expect(within(baris[i]).getByText(t)).toBeInTheDocument();
    });
    expect(document.body.textContent).not.toMatch(/%|skor|nilai/i);

    await klik("Ulangi 1 kata");
    expect(kini().kata.teks).toBe(teks[1]);
    await ucapkan(teks[1]);
    await klik("Lihat hasil");
    expect(
      screen.getByRole("heading", { name: "Nggak ada yang ketukar" }),
    ).toBeInTheDocument();
    await klik("Pilih bunyi lain");
    expect(onKeluar).toHaveBeenCalled();
  });

  it("semua dilewati: tidak dibilang benar semua", async () => {
    await mulai();
    for (let i = 0; i < 6; i++) {
      await ucapkan("");
      await klik("Lewati");
    }
    expect(
      screen.getByRole("heading", { name: "Belum ada yang kedengaran pas" }),
    ).toBeInTheDocument();
  });
});
