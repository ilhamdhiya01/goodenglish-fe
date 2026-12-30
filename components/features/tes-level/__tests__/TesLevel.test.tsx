import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../landing/font", () => ({ gabarito: { variable: "" } }));

import { hasilTersimpan, KUNCI } from "../hasilTersimpan";
import { type Jawaban, soalBerikut } from "../mesin";
import { bacaTes, BANKU, useTes } from "../simpan";
import { SOAL } from "../soal";
import TesLevel from "../TesLevel";

const tombol = (name: string | RegExp) => screen.getByRole("button", { name });
const klik = (name: string | RegExp) => fireEvent.click(tombol(name));

/** Soal yang sedang tampil, dicari dari pertanyaan dan pilihannya. */
const soalKini = () => {
  const pilihan = screen
    .getAllByRole("radio")
    .map((r) => r.closest("label")!.textContent!);
  return SOAL.find(
    (s) =>
      s.pilihan.length === pilihan.length &&
      s.pilihan.every((p) => pilihan.includes(p)),
  )!;
};

/** Jawab satu soal; `ke` = nomor di `pilihan`, 0 yang benar. */
const jawab = (ke = 0) => {
  const s = soalKini();
  fireEvent.click(screen.getByRole("radio", { name: s.pilihan[ke] }));
  klik("Lanjut");
  return s;
};

const simpan = (isi: unknown) =>
  localStorage.setItem(KUNCI, JSON.stringify(isi));

const tesSampai = (n: number, pilih = 0) => {
  const jawaban: Jawaban[] = [];
  while (jawaban.length < n)
    jawaban.push({ id: soalBerikut(SOAL, jawaban)!.id, pilih });
  return { jawaban, pernah: jawaban.map((j) => j.id), bisu: false };
};

describe("TesLevel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    useTes.setState({ jawaban: [], pernah: [], bisu: false });
    window.scrollTo = vi.fn() as never;
    HTMLMediaElement.prototype.play = vi.fn(async () => {});
    HTMLMediaElement.prototype.pause = vi.fn();
    HTMLMediaElement.prototype.load = vi.fn();
    HTMLDialogElement.prototype.showModal = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.open = true;
    });
    HTMLDialogElement.prototype.close = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.open = false;
    });
  });
  afterEach(() => vi.useRealTimers());

  it("20 soal sampai hasil, lalu tersimpan dan bisa dibuka lagi", () => {
    const { unmount } = render(<TesLevel />);
    fireEvent.click(screen.getAllByRole("button", { name: "Mulai tes" })[0]);
    const pernah = new Set<string>();
    for (let n = 1; n <= 20; n++) {
      expect(
        screen.getByText(new RegExp(`^Soal ${n} dari 20`)),
      ).toBeInTheDocument();
      pernah.add(jawab().id);
    }
    expect(pernah.size).toBe(20);
    act(() => vi.advanceTimersByTime(800));

    expect(
      screen.getByRole("heading", { level: 1, name: /B2–C1/ }),
    ).toHaveFocus();
    expect(screen.getByText(/Kamu benar 20 dari 20\./)).toBeInTheDocument();
    // Bicara dan menulis tidak dites, dan ditulis begitu.
    expect(screen.getAllByText("belum dites")).toHaveLength(2);
    expect(hasilTersimpan()).toEqual({ jelas: true, bawah: 3, atas: 4 });

    unmount();
    render(<TesLevel />);
    expect(screen.getByText("B2–C1")).toBeInTheDocument();
    klik("Lihat hasilnya");
    klik("Tes lagi, soalnya beda");
    expect(screen.getByText(/^Soal 1 dari 20/)).toBeInTheDocument();
    expect(pernah.has(soalKini().id)).toBe(false);
  });

  it("semua keliru: tidak diberi level, dan pembahasannya lengkap", () => {
    simpan(tesSampai(20, 1));
    render(<TesLevel />);
    klik("Lihat hasilnya");
    expect(
      screen.getByRole("heading", { level: 1, name: /belum kelihatan/ }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Kirim ke teman")).toBeNull();
    expect(screen.getByText("17 lagi yang keliru")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Mulai dari A1, yuk." }),
    ).toBeInTheDocument();
  });

  it("tes yang ditinggal bisa dilanjutkan, atau diulang dari awal", () => {
    simpan(tesSampai(7));
    render(<TesLevel />);
    fireEvent.click(
      screen.getAllByRole("button", { name: "Lanjut dari soal 8" })[0],
    );
    expect(screen.getByText("Soal 8 dari 20")).toBeInTheDocument();

    klik("Keluar dari tes");
    const dialog = screen.getByRole("dialog", { name: "Berhenti dulu?" });
    fireEvent.click(
      within(dialog).getByRole("button", { name: "Berhenti dulu" }),
    );
    klik("Mulai dari awal");
    expect(screen.getByText("Soal 1 dari 20")).toBeInTheDocument();
    expect(bacaTes().jawaban).toEqual([]);
  });

  it("dilewati = tidak tahu; ketukan dobel tidak ikut melewati", () => {
    render(<TesLevel />);
    fireEvent.click(screen.getAllByRole("button", { name: "Mulai tes" })[0]);
    klik("Belum tahu, lewati");
    expect(useTes.getState().jawaban).toEqual([]);
    vi.advanceTimersByTime(600);
    klik("Belum tahu, lewati");
    expect(useTes.getState().jawaban).toMatchObject([{ pilih: null }]);
    klik("Belum tahu, lewati");
    expect(useTes.getState().jawaban).toHaveLength(1);
  });

  it("suara: diputar paling banyak dua kali", () => {
    simpan(tesSampai(2));
    const { container } = render(<TesLevel />);
    fireEvent.click(screen.getAllByRole("button", { name: /Lanjut dari/ })[0]);
    const audio = container.querySelector("audio")!;
    expect(audio).toHaveAttribute(
      "src",
      `/landing/tes-level/${soalKini().id}.mp3`,
    );
    for (const sisa of ["Bisa diputar sekali lagi.", "Sudah diputar 2 kali."]) {
      klik("Putar suaranya");
      fireEvent.playing(audio);
      expect(screen.getByText("Dengarkan…")).toBeInTheDocument();
      fireEvent.ended(audio);
      expect(screen.getByText(sisa)).toBeInTheDocument();
    }
    expect(screen.queryByRole("button", { name: "Putar suaranya" })).toBeNull();
  });

  it("suaranya gagal: coba lagi, atau ganti semuanya dengan bacaan", () => {
    simpan(tesSampai(2));
    const { container } = render(<TesLevel />);
    fireEvent.click(screen.getAllByRole("button", { name: /Lanjut dari/ })[0]);
    fireEvent.error(container.querySelector("audio")!);
    expect(screen.getByText(/Suaranya nggak bisa diputar/)).toBeInTheDocument();
    klik("Coba lagi");
    expect(HTMLMediaElement.prototype.load).toHaveBeenCalled();
    fireEvent.error(container.querySelector("audio")!);

    klik("Ganti dengan soal bacaan");
    expect(
      screen.getByText("Oke, soal suaranya diganti bacaan semua."),
    ).toBeInTheDocument();
    expect(soalKini().bagian).toBe("r");
    // Soal nomor 3 belum dihitung, dan sisanya tanpa suara.
    for (let n = 3; n <= 20; n++) expect(jawab().bagian).not.toBe("d");
  });

  it("isi penyimpanan yang rusak diabaikan", () => {
    localStorage.setItem(KUNCI, "{rusak");
    expect(bacaTes().jawaban).toEqual([]);
    expect(hasilTersimpan()).toBeNull();
    const [{ id }] = SOAL;
    simpan({
      jawaban: [
        { id: "tidak-ada", pilih: 0 },
        { id, pilih: 9 },
        { id, pilih: null },
      ],
      pernah: ["tidak-ada", id],
    });
    expect(bacaTes()).toEqual({
      jawaban: [{ id, pilih: null }],
      pernah: [id],
      bisu: false,
    });
    expect(BANKU.has(id)).toBe(true);
  });
});
