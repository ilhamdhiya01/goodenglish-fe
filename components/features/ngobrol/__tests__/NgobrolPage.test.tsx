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

import { aturPengaturan, pengaturan } from "@/lib/helpers/pengaturan.helper";
import { setProgressSnapshot } from "@/lib/helpers/storage.helper";
import type {
  CatatanNgobrol,
  KoreksiNgobrol,
  RiwayatNgobrol,
} from "@/lib/ngobrol/ngobrol.types";
import { type HasilObrolan, mulaiObrolan } from "@/lib/ngobrol/obrolan";
import {
  akhiriNgobrol,
  ambilKoreksiNgobrol,
  catatanNgobrol,
  getJatahNgobrol,
  getRiwayatNgobrol,
  hapusKoreksiNgobrol,
  hapusNgobrol,
} from "@/services/ngobrol.service";
import { useAccessStore } from "@/stores/useAccessStore";
import { useConfirmStore } from "@/stores/useConfirmStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { useNgobrolStore } from "@/stores/useNgobrolStore";

import NgobrolPage from "../NgobrolPage";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/services/ngobrol.service", () => ({
  getJatahNgobrol: vi.fn(),
  getRiwayatNgobrol: vi.fn(),
  akhiriNgobrol: vi.fn(),
  catatanNgobrol: vi.fn(),
  hapusKoreksiNgobrol: vi.fn(),
  hapusNgobrol: vi.fn(),
  ambilKoreksiNgobrol: vi.fn(),
}));
vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
}));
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
  ulangi: vi.fn(),
  bantuan: vi.fn(),
  lanjut: vi.fn(),
  akhiri: vi.fn(),
  batal: vi.fn(),
};
const BANTUAN = {
  arti: "Pagi sekali! Kamu sarapan apa?",
  tanya: { en: "What do you eat?", id: "Kamu makan apa?" },
  mulai: [{ en: "I usually have …", id: "Saya biasanya makan …" }],
};
/** Obrolan berjalan, AI baru selesai bertanya. */
const ditanya = async () => {
  aturPengaturan({ ngobrolCara: true });
  buka(0, 3);
  await tekan("Mulai ngobrol");
  act(() => {
    mesin()[1].keadaan("siap");
    mesin()[1].ucapan([
      { id: "0", dari: "ai", teks: "Early! What do you eat?", lengkap: true },
    ]);
  });
};
const tekan = async (name: string | RegExp) =>
  fireEvent.click((await screen.findAllByRole("button", { name }))[0]);
const hasil = (x: object = {}): HasilObrolan => ({
  id: "s1",
  detik: 65,
  giliran: 4,
  isi: [{ role: "user", text: "I am wake up at six." }],
  sebab: "akhiri",
  ...x,
});
const KOREKSI: KoreksiNgobrol = {
  id: 0,
  original: "I am wake up at six.",
  corrected: "I wake up at six.",
  explanation: "Tidak perlu “am”.",
  category: "am-is-are",
  times: 2,
};
const jawabCatatan = (notes: CatatanNgobrol["notes"], removed: number[] = []) =>
  vi.mocked(catatanNgobrol).mockResolvedValue({
    message: "",
    data: { notes, removed, transcript: hasil().isi },
  } as Awaited<ReturnType<typeof catatanNgobrol>>);
const jawabRiwayat = (...x: Partial<RiwayatNgobrol>[]) =>
  vi.mocked(getRiwayatNgobrol).mockResolvedValue({
    data: x.map((r) => ({
      id: "s1",
      topic: "makanan",
      level: "pre",
      startedAt: new Date().toISOString(),
      usedSec: 65,
      turns: 4,
      corrections: 1,
      fresh: false,
      ...r,
    })),
  } as Awaited<ReturnType<typeof getRiwayatNgobrol>>);
const NOTES = {
  summary: "Kamu menceritakan pagimu.",
  corrections: [KOREKSI],
  natural: null,
};
const buku = () =>
  useMistakeStore.getState().items.map((m) => [m.source, m.wrong, m.count]);
/** Yang diterima mesin obrolannya saat terakhir dimulai. */
const mesin = () => vi.mocked(mulaiObrolan).mock.lastCall!;

beforeEach(() => {
  setProgressSnapshot({});
  vi.mocked(mulaiObrolan).mockReturnValue(kendali);
  kendali.batal.mockResolvedValue(undefined);
  kendali.bantuan.mockResolvedValue(BANTUAN);
  jawabRiwayat();
  jawabCatatan(NOTES);
  vi.mocked(ambilKoreksiNgobrol).mockResolvedValue({
    message: "",
    data: [KOREKSI],
  } as Awaited<ReturnType<typeof ambilKoreksiNgobrol>>);
});
afterEach(() => {
  cleanup();
  localStorage.clear();
  useMistakeStore.getState().hydrate();
  useAccessStore.setState({ session: null });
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

  it("coba gratis: jatahnya untuk seluruh masa coba, lalu diarahkan ke paket", async () => {
    useAccessStore.setState({
      session: { trial: {} } as ReturnType<
        typeof useAccessStore.getState
      >["session"],
    });
    buka(0, 1);
    expect(
      (await screen.findAllByText(/^Sisa 1 obrolan selama coba gratis/)).length,
    ).toBeGreaterThan(0);
    cleanup();
    buka(1, 1);
    await screen.findByText("Jatah coba gratismu sudah terpakai");
    screen.getByText(/3 obrolan seminggu/);
    expect(screen.getByRole("link", { name: "Lihat paket" })).toHaveAttribute(
      "href",
      "/coba",
    );
    expect(screen.queryByText(/Senin/)).toBeNull();
  });

  it("riwayat: obrolan dihapus setelah ditanya; kalau gagal, tetap ada", async () => {
    const jawab = (ok: boolean) =>
      act(async () => useConfirmStore.getState().settle(ok));
    jawabRiwayat({}, { id: "s2", topic: "rutinitas" });
    buka(0, 3);
    fireEvent.click(await screen.findByRole("button", { name: /^Riwayat/ }));
    const tombol = () => screen.queryAllByRole("button", { name: /^Hapus/ });
    expect(tombol()).toHaveLength(2);
    fireEvent.click(tombol()[0]);
    await jawab(false);
    expect(hapusNgobrol).not.toHaveBeenCalled();
    vi.mocked(hapusNgobrol).mockRejectedValueOnce(new Error("x"));
    fireEvent.click(tombol()[0]);
    await jawab(true);
    expect(tombol()).toHaveLength(2);
    fireEvent.click(tombol()[0]);
    await jawab(true);
    expect(hapusNgobrol).toHaveBeenLastCalledWith("s1");
    await vi.waitFor(() => expect(tombol()).toHaveLength(1));
    fireEvent.click(tombol()[0]);
    await jawab(true);
    await screen.findByText("Belum ada obrolan.");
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
    aturPengaturan({ ngobrolCara: true });
    buka(0, 3);
    await tekan("Mulai ngobrol");
    await act(async () => mesin()[1].selesai(hasil({ detik: 12, giliran: 1 })));
    await screen.findByText(/Jatahmu tidak berkurang/);
    expect(getJatahNgobrol).toHaveBeenCalledTimes(2);
    expect(catatanNgobrol).not.toHaveBeenCalled();
    await tekan("Ngobrol lagi");
    await screen.findAllByRole("button", { name: "Mulai ngobrol" });
  });

  it("selesai: catatannya disusun, tampil, dan koreksinya masuk Buku kesalahanku", async () => {
    aturPengaturan({ ngobrolCara: true });
    buka(0, 3);
    await tekan("Mulai ngobrol");
    act(() => mesin()[1].menutup({ detik: 62, giliran: 4 }));
    screen.getByText(/Catatanmu sedang disusun/);
    jawabRiwayat({ fresh: true });
    await act(async () => mesin()[1].selesai(hasil()));
    await screen.findByText(NOTES.summary);
    screen.getByText("1 bagian perlu dibetulkan");
    screen.getByText(/Ini muncul 2 kali/);
    // Dikirim lagi, untuk berjaga kalau tadi internetnya mati.
    expect(akhiriNgobrol).toHaveBeenCalledExactlyOnceWith("s1", hasil().isi);
    await vi.waitFor(() =>
      expect(buku()).toEqual([["Ngobrol Live", KOREKSI.original, 1]]),
    );
    await tekan("Aku tidak bilang begitu");
    await vi.waitFor(() => expect(buku()).toEqual([]));
    expect(hapusKoreksiNgobrol).toHaveBeenLastCalledWith("s1", [0]);
    await tekan("Urungkan");
    await vi.waitFor(() => expect(buku()).toHaveLength(1));
    expect(hapusKoreksiNgobrol).toHaveBeenLastCalledWith("s1", []);
  });

  it("“Aku tidak bilang begitu” gagal tersimpan: koreksinya kembali", async () => {
    vi.mocked(hapusKoreksiNgobrol).mockRejectedValueOnce(new Error("x"));
    jawabRiwayat({});
    buka(0, 3);
    fireEvent.click(await screen.findByRole("button", { name: /^Riwayat/ }));
    fireEvent.click(screen.getByRole("button", { name: /1 koreksi/ }));
    await tekan("Aku tidak bilang begitu");
    await screen.findByRole("button", { name: "Aku tidak bilang begitu" });
  });

  it("catatannya gagal: transkripnya tetap ada, bisa dicoba lagi", async () => {
    jawabCatatan(null);
    jawabRiwayat({ corrections: null });
    buka(0, 3);
    fireEvent.click(await screen.findByRole("button", { name: /^Riwayat/ }));
    fireEvent.click(screen.getByRole("button", { name: /Belum ada catatan/ }));
    await screen.findByText("Catatannya belum jadi");
    screen.getByRole("button", { name: "Lihat transkrip (1 baris)" });
    expect(akhiriNgobrol).not.toHaveBeenCalled();
    jawabCatatan(NOTES);
    await tekan("Coba lagi");
    await screen.findByText(NOTES.summary);
    // Kembalinya ke riwayat, lalu ke halaman depan.
    fireEvent.click(
      screen.getAllByRole("button", { name: /Riwayat ngobrol|Kembali/ })[0],
    );
    await screen.findByRole("button", { name: /Belum ada catatan/ });
  });

  it("gagal mulai: layar penyebabnya, lalu bisa dicoba lagi", async () => {
    aturPengaturan({ ngobrolCara: true });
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
    aturPengaturan({ ngobrolCara: true });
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

  it("Arti: diambil saat diminta, satu kali saja", async () => {
    await ditanya();
    expect(kendali.bantuan).not.toHaveBeenCalled();
    await tekan("Arti");
    await screen.findByText(BANTUAN.arti);
    await tekan("Tutup arti");
    expect(screen.queryByText(BANTUAN.arti)).toBeNull();
    await tekan("Arti");
    await screen.findByText(BANTUAN.arti);
    expect(kendali.bantuan).toHaveBeenCalledExactlyOnceWith(
      "Early! What do you eat?",
    );
    await tekan("Ulangi");
    expect(kendali.ulangi).toHaveBeenCalledOnce();
  });

  it("pengaturan “dan artinya”: arti tampil tanpa diminta", async () => {
    useNgobrolStore.getState().ubah({ tunggu: 2, teks: "arti" });
    await ditanya();
    await screen.findByText(BANTUAN.arti);
    useNgobrolStore.getState().ubah({ tunggu: 2, teks: "inggris" });
  });

  it("lama diam: awalan jawabannya muncul", async () => {
    await ditanya();
    act(() => mesin()[1].keadaan("lama"));
    await screen.findByText("I usually have …");
  });

  it("Bantu aku: dijeda, isinya untuk pertanyaan terakhir, lalu lanjut", async () => {
    await ditanya();
    await tekan("Bantu aku");
    expect(kendali.jeda).toHaveBeenCalledExactlyOnceWith(true);
    act(() => mesin()[1].keadaan("jeda"));
    await screen.findByText("Saya biasanya makan …");
    screen.getByText("Kamu makan apa?");
    // Yang di lembarnya, bukan di layar obrolan di belakangnya.
    fireEvent.click(
      screen.getAllByRole("button", { name: "Lanjut ngobrol" }).at(-1)!,
    );
    expect(kendali.lanjut).toHaveBeenCalledOnce();
    expect(screen.queryByText("Kamu makan apa?")).toBeNull();
  });

  it("Bantu aku gagal dimuat: pertanyaannya tetap terbaca, bisa dicoba lagi", async () => {
    kendali.bantuan.mockRejectedValue(new Error("ai_failed"));
    await ditanya();
    await tekan("Bantu aku");
    await screen.findByText("Bantuannya belum bisa dimuat.", undefined, {
      timeout: 3_000,
    });
    expect(screen.getAllByText("Early! What do you eat?")).toHaveLength(2);
    kendali.bantuan.mockResolvedValue(BANTUAN);
    await tekan("Coba lagi");
    await screen.findByText("Saya biasanya makan …");
  });

  it("jeda terakhir diberi tahu", async () => {
    await ditanya();
    act(() => {
      mesin()[1].keadaan("jeda");
      mesin()[1].sisaLanjut(2);
    });
    expect(screen.queryByText(/Ini jeda terakhir/)).toBeNull();
    act(() => mesin()[1].sisaLanjut(1));
    screen.getByText(/Ini jeda terakhir/);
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
    aturPengaturan({ ngobrolCara: true });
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
    aturPengaturan({ ngobrolCara: true });
    buka(0, 3);
    await tekan("Mulai ngobrol");
    cleanup();
    expect(kendali.batal).toHaveBeenCalledOnce();
  });

  it("pengaturan disimpan di token", async () => {
    buka(0, 3);
    fireEvent.click(await screen.findByRole("button", { name: /^Pengaturan/ }));
    fireEvent.click(screen.getByRole("button", { name: "3 detik" }));
    expect(pengaturan().ngobrol).toEqual({ tunggu: 3, teks: "inggris" });
    expect(screen.queryByText(/AI menunggu 3 detik/)).not.toBeNull();
  });
});
