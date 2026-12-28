import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { getJatahNgobrol } from "@/services/ngobrol.service";

import NgobrolPage from "../NgobrolPage";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/services/ngobrol.service", () => ({ getJatahNgobrol: vi.fn() }));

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

afterEach(() => {
  cleanup();
  localStorage.clear();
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
