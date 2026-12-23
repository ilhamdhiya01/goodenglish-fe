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
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import Simulasi from "../Simulasi";

const kontak = vi.hoisted(() => ({ WA_ADMIN: "" }));
vi.mock("@/const/kontak.constant", () => kontak);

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
const buka = async () => {
  render(
    <>
      <Simulasi daftar={SET_CONTOH_ITP} owner="ani" />
      <ConfirmDialog />
    </>,
  );
  await maju(0.1);
};
const reload = async () => {
  cleanup();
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
    STORAGE_KEYS.simulasiHasil("ani"),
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
    expect(screen.getByRole("alert").textContent).toContain("310");
    fireEvent.change(screen.getByLabelText("Skor yang diminta"), {
      target: { value: "475" },
    });
    await klik("Pakai target 475");
    expect(screen.getByText("Target 475 · Syarat kampus")).toBeTruthy();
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

  it("is recorded when its time ran out while the app was closed", async () => {
    simpan();
    await buka();
    await mulaiStructure();
    const berjalan = localStorage.getItem(STORAGE_KEYS.simulasiUjian("ani"))!;
    cleanup();
    vi.setSystemTime(T + 500_000);
    await buka();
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

  it("points to the admin when all are done, with a button only if there is a number", async () => {
    simpan(...SET_CONTOH_ITP.map((s) => lama(s.id)));
    await buka();
    await klik("Pilih set");
    expect(
      screen.getAllByText("Ketiga set sudah selesai").length,
    ).toBeGreaterThan(0);
    expect(tombol("Ulangi Set 1")).toBeTruthy();
    expect(screen.queryByRole("link")).toBeNull();
    cleanup();
    kontak.WA_ADMIN = "620000";
    await buka();
    await klik("Pilih set");
    expect(
      screen
        .getAllByRole("link", { name: "Hubungi admin" })[0]
        .getAttribute("href"),
    ).toContain("https://wa.me/620000?");
  });
});
