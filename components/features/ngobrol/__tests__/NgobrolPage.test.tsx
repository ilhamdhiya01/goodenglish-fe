import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { mulaiObrolan } from "@/lib/ngobrol/obrolan";
import { getJatahNgobrol } from "@/services/ngobrol.service";
import { useConfirmStore } from "@/stores/useConfirmStore";

import NgobrolPage from "../NgobrolPage";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/services/ngobrol.service", () => ({ getJatahNgobrol: vi.fn() }));
vi.mock("@/lib/ngobrol/obrolan", () => ({ mulaiObrolan: vi.fn() }));

const buka = (used: number, limit: number | null) => {
  vi.mocked(getJatahNgobrol).mockResolvedValue({
    data: { used, limit, maxSec: 300 },
  } as Awaited<ReturnType<typeof getJatahNgobrol>>);
  render(
    <QueryClientProvider client={new QueryClient()}>
      <NgobrolPage />
    </QueryClientProvider>,
  );
};

const kendali = {
  bola: vi.fn(),
  jeda: vi.fn(),
  lanjut: vi.fn(),
  akhiri: vi.fn(),
  batal: vi.fn(),
};
const tekan = async (name: string | RegExp) =>
  fireEvent.click((await screen.findAllByRole("button", { name }))[0]);
/** Yang diterima mesin obrolannya saat terakhir dimulai. */
const mesin = () => vi.mocked(mulaiObrolan).mock.lastCall!;

beforeEach(() => {
  vi.mocked(mulaiObrolan).mockReturnValue(kendali);
  kendali.batal.mockResolvedValue(undefined);
});
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});

describe("NgobrolPage", () => {
  it("sisa jatah dari server; tanpa batas tidak ditulis", async () => {
    buka(1, 3);
    expect(
      (await screen.findAllByText(/^Sisa 2 obrolan minggu ini/)).length,
    ).toBeGreaterThan(0);
    cleanup();
    buka(9, null);
    expect(
      (await screen.findAllByText("Maksimal 5 menit per obrolan")).length,
    ).toBeGreaterThan(0);
  });

  it("jatah habis, juga kalau batasnya diturunkan di bawah yang terpakai", async () => {
    buka(3, 1);
    await screen.findByText("Jatah minggu ini sudah habis");
    cleanup();
    buka(0, 0);
    await screen.findByText("Kamu belum punya jatah ngobrol");
  });

  it("cara ngobrol hanya pertama kali; berikutnya langsung mulai", async () => {
    buka(0, 3);
    await tekan("Mulai ngobrol");
    expect(mulaiObrolan).not.toHaveBeenCalled();
    await tekan("Izinkan mikrofon");
    expect(mesin()[0]).toMatchObject({ tunggu: 2 });
    await tekan("Batal");
    expect(kendali.batal).toHaveBeenCalledOnce();
    await tekan("Mulai ngobrol");
    expect(mulaiObrolan).toHaveBeenCalledTimes(2);
  });

  it("selesai: obrolan singkat bilang jatahnya tidak berkurang, lalu jatahnya diambil lagi", async () => {
    localStorage.setItem(STORAGE_KEYS.ngobrolCara, "1");
    buka(0, 3);
    await tekan("Mulai ngobrol");
    await act(async () =>
      mesin()[1].selesai({ detik: 12, giliran: 1, sebab: "akhiri" }),
    );
    await screen.findByText(/Jatahmu tidak berkurang/);
    expect(getJatahNgobrol).toHaveBeenCalledTimes(2);
    await tekan("Ngobrol lagi");
    await tekan("Mulai ngobrol");
    await act(async () =>
      mesin()[1].selesai({ detik: 65, giliran: 4, sebab: "akhiri" }),
    );
    expect(screen.queryByText(/masih singkat/)).toBeNull();
    await screen.findAllByRole("button", { name: "Mulai ngobrol" });
  });

  it("gagal mulai: layar penyebabnya, lalu bisa dicoba lagi", async () => {
    localStorage.setItem(STORAGE_KEYS.ngobrolCara, "1");
    buka(0, 3);
    await tekan("Mulai ngobrol");
    await act(async () => mesin()[1].gagal({ jenis: "ditolak" }));
    await screen.findByText("Mikrofon belum diizinkan");
    cleanup();

    buka(0, 3);
    await tekan("Mulai ngobrol");
    await act(async () => mesin()[1].gagal({ kode: "Network Error" }));
    await screen.findByText("Belum bisa tersambung");
    await tekan("Coba lagi");
    expect(mulaiObrolan).toHaveBeenCalledTimes(3);
  });

  it("Akhiri menjeda dulu; batal = lanjut, kecuali memang sedang dijeda", async () => {
    localStorage.setItem(STORAGE_KEYS.ngobrolCara, "1");
    buka(0, 3);
    await tekan("Mulai ngobrol");
    const jawab = (ok: boolean) =>
      act(async () => useConfirmStore.getState().settle(ok));
    act(() => mesin()[1].keadaan("siap"));
    await tekan("Akhiri");
    expect(kendali.jeda).toHaveBeenCalledOnce();
    await jawab(false);
    expect(kendali.lanjut).toHaveBeenCalledOnce();
    act(() => mesin()[1].keadaan("jeda"));
    await tekan("Akhiri");
    await jawab(false);
    expect(kendali.jeda).toHaveBeenCalledOnce();
    expect(kendali.lanjut).toHaveBeenCalledOnce();
    await tekan("Akhiri");
    await jawab(true);
    expect(kendali.akhiri).toHaveBeenCalledOnce();
  });

  it("layar tetap menyala selama ngobrol; di HP dijeda saat halamannya ditinggal", async () => {
    const release = vi.fn();
    const request = vi.fn(async () => ({ release }));
    vi.stubGlobal("navigator", { ...navigator, wakeLock: { request } });
    vi.stubGlobal("matchMedia", (q: string) => ({
      matches: q === "(pointer: coarse)",
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    localStorage.setItem(STORAGE_KEYS.ngobrolCara, "1");
    buka(0, 3);
    await tekan("Mulai ngobrol");
    await act(async () => mesin()[1].keadaan("siap"));
    expect(request).toHaveBeenCalledOnce();
    const sembunyi = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    sembunyi.mockRestore();
    expect(kendali.jeda).toHaveBeenCalledOnce();
    await act(async () => mesin()[1].keadaan("jeda"));
    expect(release).toHaveBeenCalledOnce();
    vi.unstubAllGlobals();
  });

  it("meninggalkan halaman menutup obrolannya", async () => {
    localStorage.setItem(STORAGE_KEYS.ngobrolCara, "1");
    buka(0, 3);
    await tekan("Mulai ngobrol");
    cleanup();
    expect(kendali.batal).toHaveBeenCalledOnce();
  });

  it("pengaturan disimpan di perangkat", async () => {
    buka(0, 3);
    fireEvent.click(await screen.findByRole("button", { name: /^Pengaturan/ }));
    fireEvent.click(screen.getByRole("button", { name: "3 detik" }));
    expect(
      JSON.parse(localStorage.getItem(STORAGE_KEYS.ngobrol) ?? "{}"),
    ).toEqual({ tunggu: 3, teks: "inggris" });
    expect(screen.queryByText(/AI menunggu 3 detik/)).not.toBeNull();
  });
});
