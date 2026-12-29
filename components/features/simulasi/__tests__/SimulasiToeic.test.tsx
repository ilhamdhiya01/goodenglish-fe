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
import { SET_PENUH_TOEIC } from "@/lib/simulasi/contoh/set-penuh-toeic";
import { SET_CONTOH_ITP, SET_CONTOH_TOEIC } from "@/lib/simulasi/daftar-set";
import type { HasilSimulasi } from "@/lib/simulasi/hasil";
import { semuaSoalToeic } from "@/lib/simulasi/soal-toeic";
import type { Jawaban, Mode } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useJejakStore } from "@/stores/useJejakStore";
import { useMistakeStore } from "@/stores/useMistakeStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

import Simulasi from "../Simulasi";

// Yang khusus TOEIC di luar ujian; yang sama dengan ITP ada di
// Simulasi.test.tsx.

// Tanpa server: tidak ada yang dikirim atau ditunggu.
vi.mock("@/lib/helpers/progress-sync.helper", () => ({
  queueProgress: vi.fn(),
  flushProgress: async () => {},
  refreshProgress: async () => {},
}));

const T = 1_800_000_000_000;
const KEDUANYA = {
  itp: SET_CONTOH_ITP,
  toeic: SET_CONTOH_TOEIC,
  ielts: [],
  ibt: [],
};
const HANYA_ITP = { itp: SET_CONTOH_ITP, toeic: [], ielts: [], ibt: [] };
const PENUH = SET_PENUH_TOEIC.id;

const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const tombol = (nama: string | RegExp) =>
  screen.getByRole("button", { name: nama });
const klik = async (nama: string | RegExp) => {
  fireEvent.click(tombol(nama));
  await maju(0.1);
};
const baris = (nama: string) =>
  screen.getByRole("button", { name: new RegExp(`^${nama}`) });
const klikBaris = async (nama: string) => {
  fireEvent.click(baris(nama));
  await maju(0.1);
};
const buka = async (
  simpan: string = STORAGE_KEYS.simulasiContoh,
  daftar: React.ComponentProps<typeof Simulasi>["daftar"] = KEDUANYA,
) => {
  render(
    <>
      <Simulasi daftar={daftar} owner="ani" simpan={simpan} />
      <ConfirmDialog />
    </>,
  );
  await maju(0.1);
};
const reload = async (simpan?: string) => {
  cleanup();
  window.history.replaceState(null, "");
  await buka(simpan);
};
/** Semua soal dijawab benar, kecuali yang disebut. */
const jawaban = (salah: (no: number) => boolean): HasilSimulasi["jawaban"] => {
  const isi = (dari: number, sampai: number) =>
    Object.fromEntries(
      semuaSoalToeic(SET_PENUH_TOEIC)
        .filter(({ soal }) => soal.no >= dari && soal.no <= sampai)
        .map(({ soal }) => [
          soal.no,
          salah(soal.no) ? (soal.kunci + 1) % 3 : soal.kunci,
        ]),
    ) as Jawaban;
  return { listening: isi(1, 100), reading: isi(101, 200) };
};
const hasil = (
  mode: Mode,
  salah: (no: number) => boolean,
  set = PENUH,
): HasilSimulasi => ({
  id: `${set}:${mode}:1`,
  tes: "toeic",
  set,
  mode,
  mulai: 1,
  selesai: 2,
  jawaban: jawaban(salah),
  benar: { listening: 62, reading: 54 },
});
const simpan = (target: number | null, ...h: HasilSimulasi[]) =>
  localStorage.setItem(
    STORAGE_KEYS.simulasiContoh,
    JSON.stringify({
      hasil: h,
      tujuan: {
        toeic: {
          id: target === null ? "latihan" : "kerja",
          isi: target,
          diubah: 1,
        },
      },
    }),
  );
const bukaHasil = async (mode: Mode) => {
  await buka();
  await klikBaris("TOEIC");
  await klik(/^Set 2/);
  if (mode !== "penuh") {
    await klik(/^Per bagian/);
    await klik(mode === "listening" ? /^Listening/ : /^Reading/);
  }
  await klik(/^Lihat hasil/);
};
const teks = () => document.body.textContent!.replace(/\s+/g, " ");

beforeEach(async () => {
  await Promise.all(
    [...SET_CONTOH_ITP, ...SET_CONTOH_TOEIC].map((s) => s.muat()),
  );
  vi.useFakeTimers();
  vi.setSystemTime(T);
  localStorage.clear();
  window.history.replaceState(null, "");
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("front page", () => {
  it("is a card with one test and a list with more", async () => {
    await buka(undefined, HANYA_ITP);
    expect(screen.getByRole("group", { name: "TOEFL ITP" })).toBeTruthy();
    expect(screen.queryByText("TOEIC")).toBeNull();
    cleanup();
    await buka();
    expect(baris("TOEFL ITP")).toBeTruthy();
    expect(baris("TOEIC").textContent).toContain("200 soal, 120 menit.");
    expect(baris("TOEIC").textContent).toContain("Belum dicoba");
    expect(screen.queryByText(/IELTS|iBT/)).toBeNull();
  });

  it("keeps the goals of both tests apart, next to old ITP data", async () => {
    localStorage.setItem(
      STORAGE_KEYS.simulasiContoh,
      JSON.stringify({
        hasil: [
          {
            ...hasil("penuh", () => false, "contoh-itp"),
            tes: "itp",
            jawaban: {},
            benar: { listening: 27, structure: 22, reading: 31 },
          },
        ],
        tujuan: { itp: { id: "s2-dalam-negeri", isi: null, diubah: 1 } },
      }),
    );
    await buka();
    expect(baris("TOEFL ITP").textContent).toContain("Skor 490–500");
    expect(baris("TOEIC").textContent).not.toContain("Skor");

    await klikBaris("TOEIC");
    expect(teks()).not.toMatch(/KAI/);
    // Tujuan pertamanya "isi sendiri": langsung bisa diketik.
    const terfokus = () =>
      expect(document.activeElement).toBe(
        screen.getByLabelText("Skor yang diminta"),
      );
    terfokus();
    await klik(/^Latihan saja/);
    await klik(/^Lamaran/);
    terfokus();
    const kolom = screen.getByLabelText("Skor yang diminta");
    for (const [isi, pesan] of [
      ["", "✕ Isi dulu skornya, antara 10 dan 990."],
      ["995", "✕ Skor TOEIC antara 10 dan 990."],
      ["abc", "✕ Skor TOEIC antara 10 dan 990."],
      ["603", "✕ Skor TOEIC kelipatan 5, misalnya 600 atau 605."],
    ]) {
      fireEvent.change(kolom, { target: { value: isi } });
      await klik("Pakai tujuan ini");
      expect(screen.getByRole("alert").textContent).toBe(pesan);
    }
    fireEvent.change(kolom, { target: { value: "605" } });
    await klik("Pakai target 605");
    expect(
      screen.getByText("Target 605 · Lamaran atau kenaikan jabatan"),
    ).toBeTruthy();
    expect(useJejakStore.getState().jejak.map((j) => j.label)).toEqual([
      "Simulasi tes",
      "TOEIC",
    ]);
    expect(useHasilSimulasiStore.getState().tujuan).toMatchObject({
      itp: { id: "s2-dalam-negeri" },
      toeic: { id: "kerja", isi: 605 },
    });

    await reload();
    await klikBaris("TOEFL ITP");
    expect(screen.getByText(/^Target 500/)).toBeTruthy();
  });
});

describe("result", () => {
  // 62 dan 54 benar: 465–610.
  const salah = (no: number) => no <= 38 || no >= 155;
  it.each<[number | null, string | null]>([
    [500, "Target ada di dalam rentang ini"],
    [400, "Target 400 tercapai"],
    [700, "Kurang sekitar 90 poin dari target"],
    [null, null],
  ])("says where the target %s is", async (target, kalimat) => {
    simpan(target, hasil("penuh", salah));
    await bukaHasil("penuh");
    expect(screen.getByRole("heading", { name: "465–610" })).toBeTruthy();
    if (kalimat) expect(screen.getByText(kalimat)).toBeTruthy();
    else expect(teks()).not.toMatch(/[Tt]arget/);
    // Sarannya tidak bergantung pada target.
    expect(teks()).toContain(
      "Paling cepat naik lewat Reading, terutama Part 7: 8 dari 54 benar.",
    );
    expect(teks()).toContain("ETS tidak menerbitkan tabel skor TOEIC");
  });

  it("has no advice when everything is right", async () => {
    simpan(
      500,
      hasil("penuh", () => false),
    );
    await bukaHasil("penuh");
    expect(teks()).not.toContain("Paling cepat naik");
  });

  it("compares one section with half the target", async () => {
    simpan(
      605,
      hasil("reading", (no) => no >= 166),
    );
    await bukaHasil("reading");
    expect(screen.getByText("Per part")).toBeTruthy();
    expect(screen.getByText("Patokan ada di dalam rentang ini")).toBeTruthy();
    expect(teks()).toContain("Target 605 berarti rata-rata 305 di tiap bagian");
    expect(teks()).toContain(
      "Paling banyak salah di Part 7, terutama teks ganda dan tiga.",
    );
  });
});

describe("review", () => {
  it("shows the photo, graphic, script and text of each part", async () => {
    // Satu soal salah per part.
    const salah = [1, 7, 63, 71, 101, 132, 147];
    simpan(
      500,
      hasil("penuh", (no) => salah.includes(no)),
    );
    await bukaHasil("penuh");
    await klik("Lihat pembahasan");
    expect(tombol("Yang salah, 7")).toBeTruthy();
    expect(tombol("Semua, 200")).toBeTruthy();
    const berikut = async (letak: string) => {
      await klik("Berikutnya");
      expect(screen.getByText(letak)).toBeTruthy();
    };

    expect(screen.getByText("Listening, Part 1 · Soal 1")).toBeTruthy();
    expect(
      screen.getByAltText("A man in front of a building").getAttribute("src"),
    ).toBe(`/simulasi/${PENUH}/foto-1.png`);
    expect(screen.getByText("He is carrying a box.")).toBeTruthy();
    expect(tombol("Dengarkan lagi")).toBeTruthy();
    await berikut("Listening, Part 2 · Soal 7");
    expect(screen.getByText("Where should I leave the package?")).toBeTruthy();
    expect(screen.getByText("On the front desk.")).toBeTruthy();
    await berikut("Listening, Part 3 · Soal 63");
    expect(screen.getByRole("table").textContent).toContain("Cedar");
    expect(teks()).toContain("Woman: I need a room");
    await berikut("Listening, Part 4 · Soal 71");
    expect(screen.queryByRole("table")).toBeNull();
    await berikut("Reading, Part 5 · Soal 101");
    expect(screen.queryByText("Dengarkan lagi")).toBeNull();
    await berikut("Reading, Part 6 · Soal 132");
    expect(document.querySelector("mark")!.textContent).toBe("132");
    await berikut("Reading, Part 7 · Soal 147");
    expect(screen.getByText("Lena Ford")).toBeTruthy();
    expect(
      screen.getByText("What problem does Ms. Ford mention?"),
    ).toBeTruthy();
  });

  it("plays the recording, then its question", async () => {
    const putar: string[] = [];
    const semua: HTMLAudioElement[] = [];
    vi.stubGlobal(
      "Audio",
      class {
        src = "";
        constructor() {
          semua.push(this as unknown as HTMLAudioElement);
        }
        pause() {}
        play() {
          putar.push(this.src.split("/").at(-1)!);
          return Promise.resolve();
        }
      },
    );
    simpan(
      500,
      hasil("listening", (no) => no === 63),
    );
    await bukaHasil("listening");
    await klik("Lihat pembahasan");
    await klik("Dengarkan lagi");
    act(() => semua[0].onended!(new Event("ended")));
    expect(putar).toEqual(["p3-1.mp3", "t2.mp3"]);
    vi.unstubAllGlobals();
  });
});

describe("one exam", () => {
  const mulaiReading = async () => {
    await klikBaris("TOEIC");
    await klik(/^Set 1/);
    await klik(/^Per bagian/);
    await klik(/^Reading/);
    await klik("Mulai Reading");
  };
  const tujuan = () =>
    act(() =>
      useHasilSimulasiStore.getState().pilihTujuan("toeic", "latihan", null),
    );

  it("records a wrong Part 5 answer once, also after reopening", async () => {
    useMistakeStore.setState({ items: [] });
    await buka(STORAGE_KEYS.simulasi);
    tujuan();
    await mulaiReading();
    // 101: "significantly" yang benar.
    await klik(/significance$/);
    const berjalan = localStorage.getItem(STORAGE_KEYS.simulasiUjian("ani"))!;
    await maju(61);
    expect(screen.getByText(/Perkiraan skor Reading, Set 1/)).toBeTruthy();
    const buku = () => useMistakeStore.getState().items;
    expect(buku().map((m) => [m.source, m.wrong])).toEqual([
      [
        "Simulasi",
        "The new software has significance reduced the time needed for planning.",
      ],
    ]);
    // Aplikasi mati di antara mencatat dan menghapus ujiannya.
    const [sebelum] = buku();
    localStorage.setItem(STORAGE_KEYS.simulasiUjian("ani"), berjalan);
    await reload(STORAGE_KEYS.simulasi);
    // Mencatatnya lagi akan menaikkan hitungannya, bukan menambah baris.
    expect(buku()).toEqual([sebelum]);
    expect(useHasilSimulasiStore.getState().hasil).toHaveLength(1);
  });

  it("waits on the front page and is named when another test would replace it", async () => {
    await buka();
    tujuan();
    await mulaiReading();
    await klik(/significance$/);
    await klik("Keluar dari simulasi");
    await klik("Keluar");
    const kotak = screen.getByRole("region", {
      name: "Ujian yang belum selesai",
    });
    expect(kotak.textContent).toContain("Reading masih berjalan");
    expect(kotak.textContent).toContain("TOEIC Set 1.");
    expect(kotak.textContent).toContain("1 dari 100 soal terjawab");

    await klikBaris("TOEFL ITP");
    await klik("Pakai tujuan ini");
    await klik("Mulai Set 1");
    expect(screen.getByText(/Reading di TOEIC Set 1 masih/)).toBeTruthy();
    await klik("Batal");
    expect(useSimulasiStore.getState().ujian?.set).toBe("contoh-toeic");
  });
});
