import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConfirmDialog from "@/components/ui/confirm-dialog";
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { SET_CONTOH_ITP } from "@/lib/simulasi/daftar-set";
import type { HasilSimulasi } from "@/lib/simulasi/hasil";
import type { Mode } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useJejakStore } from "@/stores/useJejakStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import Simulasi from "../Simulasi";

const kontak = vi.hoisted(() => ({ WA_ADMIN: "" }));
vi.mock("@/const/kontak.constant", () => kontak);
// Tanpa server: tidak ada yang dikirim atau ditunggu.
vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
  flushProgress: async () => {},
  refreshProgress: async () => {},
}));

const T = 1_800_000_000_000;
const hasil = () => useHasilSimulasiStore.getState().hasil;
const ujian = () => useSimulasiStore.getState().ujian;
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const tombol = (nama: string | RegExp) =>
  screen.getByRole("button", { name: nama });
const klik = async (nama: string | RegExp) => {
  fireEvent.click(tombol(nama));
  await maju(0.1);
};
const buka = async (kunci: string = STORAGE_KEYS.simulasiContoh) => {
  render(
    <>
      <Simulasi
        daftar={{ itp: SET_CONTOH_ITP, toeic: [], ielts: [], ibt: [] }}
        owner="ani"
        simpan={kunci}
      />
      <ConfirmDialog />
    </>,
  );
  await maju(0.1);
};
const reload = async () => {
  cleanup();
  // Reload sungguhan mengganti performance.timeOrigin.
  window.history.replaceState(null, "");
  await buka();
};
const lama = (
  set: string,
  mode: Mode = "penuh",
  benar: HasilSimulasi["benar"] = { listening: 27, structure: 22, reading: 31 },
): HasilSimulasi => ({
  id: `${set}:${mode}:1`,
  tes: "itp",
  set,
  mode,
  mulai: 1,
  selesai: 2,
  jawaban: {},
  benar,
});
const simpan = (...h: HasilSimulasi[]) =>
  localStorage.setItem(
    STORAGE_KEYS.simulasiContoh,
    JSON.stringify({
      hasil: h,
      tujuan: { itp: { id: "s2-dalam-negeri", isi: null, diubah: 1 } },
    }),
  );
const mulaiStructure = async () => {
  await klik("Mulai");
  await klik(/^Per bagian/);
  await klik(/^Structure & /);
  await klik("Mulai Structure");
};

beforeEach(async () => {
  // Dimuat lebih dulu: import() tidak ikut jam palsu.
  await Promise.all(SET_CONTOH_ITP.map((s) => s.muat()));
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  window.history.replaceState(null, "", "/");
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  kontak.WA_ADMIN = "";
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("tujuan", () => {
  it("is asked once, checks an own number, then goes to the sets", async () => {
    await buka();
    await klik("Mulai");
    expect(screen.getByText(/30 benar di Listening, 24 di/)).toBeTruthy();
    expect(screen.getByText(/situs resminya/)).toBeTruthy();
    await klik(/^Syarat kampus/);
    fireEvent.change(screen.getByLabelText("Skor yang diminta"), {
      target: { value: "900" },
    });
    await klik("Pakai tujuan ini");
    expect(screen.getByRole("alert").textContent).toBe(
      "✕ Skor TOEFL ITP antara 310 dan 677.",
    );
    fireEvent.change(screen.getByLabelText("Skor yang diminta"), {
      target: { value: "475" },
    });
    await klik("Pakai target 475");
    expect(screen.getByText("Target 475 · Syarat kampus")).toBeTruthy();
    expect(
      screen.getByText(
        "Waktu tetap berjalan walaupun kamu keluar atau aplikasinya tertutup.",
      ),
    ).toBeTruthy();
    await reload();
    await klik("Mulai");
    expect(screen.getByText("Target 475 · Syarat kampus")).toBeTruthy();
  });
});

describe("one exam", () => {
  it("is recorded once and its review opens again later", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    await klik(/rings/);
    await maju(31);
    expect(screen.getByText(/Perkiraan skor Structure, Set 1/)).toBeTruthy();
    expect(hasil()).toHaveLength(1);
    expect(hasil()[0]).toMatchObject({
      jawaban: { structure: { 1: 0 } },
      benar: { structure: 1 },
    });
    expect(ujian()).toBeNull();
    await reload();
    expect(hasil()).toHaveLength(1);

    // Bagiannya saja, jadi setnya tetap "Belum".
    await klik("Mulai");
    expect(tombol(/^Set 1/).textContent).toContain("Belum");
    await klik(/^Per bagian/);
    await klik(/^Structure & /);
    await klik(/^Lihat hasil/);
    await klik("Lihat pembahasan");
    expect(tombol("Yang salah, 3")).toBeTruthy();
    await klik("Berikutnya");
    expect(screen.getByText("Written Expression · Soal 3 · Tidak dijawab"));
    expect(screen.getByText("Seharusnya:", { exact: false }).textContent).toBe(
      "Seharusnya: fly",
    );
  });

  it.each([
    [STORAGE_KEYS.simulasi, ["Simulasi"]],
    [STORAGE_KEYS.simulasiContoh, []],
  ])("sends wrong Structure answers to the mistakes book: %s", async (k, x) => {
    useMistakeStore.setState({ items: [] });
    await buka(k);
    // Tanpa tujuan: pilih dulu.
    if (k === STORAGE_KEYS.simulasi)
      act(() =>
        useHasilSimulasiStore.getState().pilihTujuan("itp", "bumn", null),
      );
    else {
      cleanup();
      simpan();
      await reload();
    }
    await mulaiStructure();
    await klik(/^.?ringing$/);
    await maju(31);
    expect(useMistakeStore.getState().items.map((m) => m.source)).toEqual(x);
  });

  it("is recorded when its time ran out while the app was closed", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    const berjalan = localStorage.getItem(STORAGE_KEYS.simulasiUjian("ani"))!;
    vi.setSystemTime(T + 500_000);
    await reload();
    expect(hasil()).toHaveLength(1);
    expect(screen.getByText(/Perkiraan skor Structure/)).toBeTruthy();
    // Aplikasi mati di antara mencatat dan menghapus ujiannya.
    localStorage.setItem(STORAGE_KEYS.simulasiUjian("ani"), berjalan);
    await reload();
    expect(hasil()).toHaveLength(1);
  });

  it("waits on the front page, and is not replaced without asking", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    await klik("Keluar dari simulasi");
    await klik("Keluar");
    expect(screen.getByText("Structure masih berjalan")).toBeTruthy();
    const { bagian } = ujian()!;

    await klik("Mulai");
    await klik("Mulai Set 1");
    expect(screen.getByText(/Structure di Set 1 masih berjalan/)).toBeTruthy();
    await klik("Batal");
    expect(ujian()).toMatchObject({
      mode: "structure",
      bagian: { structure: { mulai: bagian.structure!.mulai } },
    });
    await klik("Mulai Set 1");
    await klik("Mulai yang baru");
    expect(ujian()).toMatchObject({ mode: "penuh", bagian: {} });
    // Belum ada bagian yang dimulai: keluar tidak meninggalkan apa-apa.
    await klik("Keluar dari simulasi");
    expect(ujian()).toBeNull();
    expect(screen.queryByText("Lanjutkan")).toBeNull();
  });

  it("goes to the result when time runs out on the front page", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    await klik("Keluar dari simulasi");
    await klik("Keluar");
    await maju(31);
    expect(screen.getByText(/Perkiraan skor Structure/)).toBeTruthy();
    expect(hasil()).toHaveLength(1);
  });
});

describe("sets", () => {
  it("opens on the first set not done and labels scores as estimates", async () => {
    simpan(lama("contoh-itp"));
    await buka();
    expect(screen.getByText("Skor 490–500")).toBeTruthy();
    await klik("Pilih set");
    expect(tombol(/^Set 2/).getAttribute("aria-pressed")).toBe("true");
    expect(tombol(/^Set 1 *Perkiraan skor/)).toBeTruthy();
    expect(screen.queryByText("Ketiga set sudah selesai")).toBeNull();
  });

  it("marks a full exam after one of its sections as a repeat", async () => {
    simpan(lama("contoh-itp", "structure", { structure: 9 }), {
      ...lama("contoh-itp"),
      mulai: 5,
    });
    await buka();
    await klik("Pilih set");
    expect(tombol(/^Set 1/).textContent).toContain("Ulangan");
  });

  it("shows the correct answers and names both ends of the score scale", async () => {
    // Dua benar belum menaikkan skor dari yang terendah.
    simpan({
      ...lama("contoh-itp"),
      jawaban: { listening: { 1: 0, 2: 0, 3: 0 }, structure: { 1: 0 } },
    });
    await buka();
    await klik("Pilih set");
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    expect(screen.getByRole("heading", { name: "310" })).toBeTruthy();
    expect(screen.getByText(/^\d+ dari 13 benar$/)).toBeTruthy();
    expect(screen.getByText("310 terendah")).toBeTruthy();
    expect(screen.getByText("677 tertinggi")).toBeTruthy();
  });

  it("points to the admin when all are done, with a button only if there is a number", async () => {
    simpan(...SET_CONTOH_ITP.map((s) => lama(s.id)));
    await buka();
    await klik("Pilih set");
    expect(
      screen.getAllByText("Ketiga set sudah selesai").length,
    ).toBeGreaterThan(0);
    expect(tombol("Ulangi Set 1")).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
    kontak.WA_ADMIN = "620000";
    await reload();
    await klik("Pilih set");
    expect(
      screen
        .getAllByRole("link", { name: "Hubungi admin" })[0]
        .getAttribute("href"),
    ).toContain("https://wa.me/620000?");
  });
});

describe("browser back", () => {
  const mundur = async () => {
    window.history.back();
    await maju(0.1);
  };
  const jejak = () => useJejakStore.getState().jejak.map((j) => j.label);

  it("walks through the screens, with the trail for the top bar", async () => {
    simpan(lama("contoh-itp"));
    await buka();
    expect(jejak()).toEqual([]);
    await klik("Pilih set");
    expect(jejak()).toEqual(["Simulasi tes", "TOEFL ITP"]);
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    expect(jejak()).toEqual(["Simulasi tes", "TOEFL ITP", "Hasil"]);
    await klik("Lihat pembahasan");
    expect(jejak()).toEqual(["Simulasi tes", "TOEFL ITP", "Pembahasan"]);
    await mundur();
    expect(tombol("Lihat pembahasan")).toBeTruthy();
    await mundur();
    expect(screen.getByText("Pilih set")).toBeTruthy();
    await mundur();
    expect(screen.getByText("Skor 490–500")).toBeTruthy();
    expect(jejak()).toEqual([]);
    cleanup();
  });

  it("goes back from the trail, and reopens the screen after another menu", async () => {
    simpan(lama("contoh-itp"));
    await buka();
    await klik("Pilih set");
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    cleanup();
    expect(jejak()).toEqual([]);
    await buka();
    expect(tombol("Lihat pembahasan")).toBeTruthy();
    await reload();
    expect(screen.queryByText("Lihat pembahasan")).toBeNull();
    await klik("Pilih set");
    act(() => useJejakStore.getState().jejak[0].onClick!());
    expect(screen.getByText("Skor 490–500")).toBeTruthy();
  });

  it("asks first during an exam and keeps the answers", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    await klik(/rings/);
    await mundur();
    expect(screen.getByText("Keluar dari simulasi?")).toBeTruthy();
    await klik("Lanjut mengerjakan");
    expect(screen.getByRole("timer")).toBeTruthy();
    await mundur();
    await klik("Keluar");
    expect(screen.getByText("Structure masih berjalan")).toBeTruthy();
    expect(ujian()!.bagian.structure!.jawaban).toEqual({ 1: 0 });
  });
});

it("makes the page behind an exam inert, but not the dialogs", async () => {
  simpan();
  await buka();
  await mulaiStructure();
  const mati = () => document.querySelectorAll("[inert]");
  expect(mati()).toHaveLength(1);
  expect(mati()[0].contains(screen.getByRole("timer"))).toBe(false);
  expect(document.activeElement?.tagName).toBe("MAIN");
  await klik("Keluar dari simulasi");
  expect(mati()[0].contains(screen.getByRole("alertdialog"))).toBe(false);
  await klik("Keluar");
  expect(mati()).toHaveLength(0);
  expect(document.activeElement?.hasAttribute("data-simulasi")).toBe(true);
});

describe("address", () => {
  const ITP = "/simulasi/toefl-itp";
  const alamat = () => window.location.pathname;
  const pergi = async (cara: "back" | "forward") => {
    window.history[cara]();
    await maju(0.1);
  };
  const bukaDi = async (ke: string) => {
    window.history.pushState(null, "", ke);
    await buka();
  };
  /** Reload yang riwayat browsernya tetap ada, seperti di browser. */
  const muatUlang = async () => {
    cleanup();
    vi.spyOn(performance, "timeOrigin", "get").mockReturnValue(Math.random());
    await buka();
  };
  const pilihSet = () => screen.queryByRole("heading", { name: "Pilih set" });
  afterEach(() => vi.restoreAllMocks());

  it("follows the screen, back and forward", async () => {
    simpan(lama("contoh-itp"));
    await bukaDi("/simulasi");
    expect(alamat()).toBe("/simulasi");
    await klik("Pilih set");
    expect(alamat()).toBe(ITP);
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    await klik("Lihat pembahasan");
    expect(alamat()).toBe(ITP);
    await pergi("back");
    await pergi("back");
    expect(alamat()).toBe(ITP);
    expect(pilihSet()).toBeTruthy();
    await pergi("back");
    expect(alamat()).toBe("/simulasi");
    expect(screen.getByText("Skor 490–500")).toBeTruthy();
    await pergi("forward");
    expect(alamat()).toBe(ITP);
    expect(pilihSet()).toBeTruthy();
  });

  it("stays put outside the menu", async () => {
    simpan();
    await bukaDi("/dev/simulasi?tes=itp");
    await klik("Mulai");
    expect(alamat() + window.location.search).toBe("/dev/simulasi?tes=itp");
    await muatUlang();
    expect(pilihSet()).toBeNull();
  });

  it("opens the goal first, then the sets, and leads to the list", async () => {
    await bukaDi(ITP);
    expect(screen.getByText("TOEFL ITP untuk apa?")).toBeTruthy();
    expect(tombol("Pakai tujuan ini")).toBeTruthy();
    cleanup();
    simpan();
    await bukaDi(ITP);
    expect(pilihSet()).toBeTruthy();
    act(() => useJejakStore.getState().jejak[0].onClick!());
    expect(alamat()).toBe("/simulasi");
    expect(tombol("Mulai")).toBeTruthy();
  });

  it("keeps the screen after a reload", async () => {
    simpan(lama("contoh-itp"));
    await bukaDi("/simulasi");
    await klik("Pilih set");
    await muatUlang();
    expect(pilihSet()).toBeTruthy();
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    await muatUlang();
    expect(tombol("Lihat pembahasan")).toBeTruthy();
    expect(alamat()).toBe(ITP);
    await pergi("back");
    expect(pilihSet()).toBeTruthy();
    await pergi("forward");
    expect(tombol("Lihat pembahasan")).toBeTruthy();
    // Hasilnya hilang, misalnya dibuka dengan akun lain: ke tesnya.
    simpan();
    await muatUlang();
    expect(pilihSet()).toBeTruthy();
    expect(alamat()).toBe(ITP);
  });

  it("gives an exam none of its own, running or finished", async () => {
    simpan();
    await bukaDi("/simulasi");
    await mulaiStructure();
    expect(alamat()).toBe("/simulasi");
    await pergi("back");
    expect(screen.getByText("Keluar dari simulasi?")).toBeTruthy();
    await klik("Lanjut mengerjakan");
    expect(alamat()).toBe("/simulasi");
    await muatUlang();
    expect(alamat()).toBe("/simulasi");
    expect(screen.queryByRole("timer")).toBeNull();
    await klik("Lanjutkan");
    expect(screen.getByRole("timer")).toBeTruthy();
    await maju(31);
    expect(screen.getByText(/Perkiraan skor Structure/)).toBeTruthy();
    expect(alamat()).toBe(ITP);
    await pergi("back");
    expect(screen.queryByRole("timer")).toBeNull();
  });

  it("follows the menu and its tab while inside", async () => {
    simpan(lama("contoh-itp"));
    await bukaDi("/simulasi");
    await klik("Pilih set");
    await klik(/^Set 1/);
    await klik(/^Lihat hasil/);
    // Next menangani klik tautannya dan menulis alamatnya sendiri.
    const tautan = async (ke: string) => {
      const a = document.createElement("a");
      a.href = ke;
      a.onclick = (e) => {
        e.preventDefault();
        window.history.pushState(null, "", ke);
      };
      document.body.append(a);
      fireEvent.click(a);
      a.remove();
      await maju(0.1);
    };
    await tautan(ITP);
    expect(pilihSet()).toBeTruthy();
    await tautan("/simulasi");
    expect(screen.getByText("Skor 490–500")).toBeTruthy();
    await pergi("back");
    expect(pilihSet()).toBeTruthy();
  });
});
