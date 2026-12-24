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
import { STORAGE_KEYS } from "@/const/storage-keys.constant";
import { SET_PENUH_IBT } from "@/lib/simulasi/contoh/set-penuh-ibt";
import {
  SET_CONTOH_IBT,
  SET_CONTOH_IELTS,
  SET_CONTOH_ITP,
  SET_CONTOH_TOEIC,
} from "@/lib/simulasi/daftar-set";
import type {
  HasilSimulasi,
  HasilTulisIbt,
  Jalur,
  NilaiTugas,
  TugasAiIbt,
} from "@/lib/simulasi/data";
import type { BagianIbt, TugasIbt } from "@/lib/simulasi/ibt.types";
import {
  kataBerlubang,
  pecahKata,
  soalDinilaiIbt,
} from "@/lib/simulasi/soal-ibt";
import type { Jawaban, Mode } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { usePenilaianStore } from "@/stores/usePenilaianStore";
import { useSimulasiStore } from "@/stores/useSimulasiStore";

const rekaman = vi.hoisted(() => ({
  bacaRekaman: vi.fn(),
  hapusRekaman: vi.fn(),
  bersihkanRekaman: vi.fn(),
  simpanRekaman: vi.fn(),
}));
vi.mock("@/lib/simulasi/rekaman", () => rekaman);

import Simulasi from "../Simulasi";

// Yang khusus iBT di luar ujian; yang sama dengan tes lain ada di
// Simulasi.test.tsx dan SimulasiIelts.test.tsx. Angkanya dari mock IbtHasil,
// IbtSatuBagian, dan IbtNilai.

const DAFTAR = {
  itp: SET_CONTOH_ITP,
  toeic: SET_CONTOH_TOEIC,
  ielts: SET_CONTOH_IELTS,
  ibt: SET_CONTOH_IBT,
};
const set = SET_PENUH_IBT;

const penilai = {
  writing: vi.fn(),
  speaking: vi.fn(),
  writingIbt: vi.fn(),
  speakingIbt: vi.fn(),
};
const maju = (detik: number) =>
  act(() => vi.advanceTimersByTimeAsync(detik * 1000));
const tombol = (nama: string | RegExp) =>
  screen.getByRole<HTMLButtonElement>("button", { name: nama });
const klik = async (nama: string | RegExp) => {
  fireEvent.click(tombol(nama));
  await maju(0.1);
};
const teks = () => document.body.textContent!.replace(/\s+/g, " ");
const baris = (nama: string) =>
  screen.getByRole("heading", { name: nama, level: 4 }).closest("li")!;

const tulis = (nilai: number, ketiga: string): HasilTulisIbt => ({
  nilai,
  kriteria: ["isi", "variasi", ketiga, "grammar"].map((id) => ({
    id,
    catatan: `Catatan ${id}.`,
  })),
  contoh: {
    kutipan: "Tell me what to do next.",
    perbaikan: "Could you let me know what I should do next?",
    potongan: [
      { teks: "Could you let me know", berubah: true },
      { teks: "what I should do next?", berubah: false },
    ],
  },
});
const NILAI: Pick<NilaiTugas, TugasAiIbt> = {
  email: { ...tulis(4, "kesopanan"), dinilai: 1 },
  discussion: { ...tulis(3, "sumbangan"), dinilai: 1 },
  "speaking-ibt": {
    soal: Array.from({ length: 11 }, (_, i) => ({
      nomor: i + 1,
      nilai: i < 7 ? 4 : 3,
    })),
    kriteria: ["pengulangan", "isi", "kelancaran", "bahasa"].map((id) => ({
      id,
      catatan: `Catatan ${id}.`,
    })),
    contoh: null,
    dinilai: 1,
  },
};

type Benar = Partial<Record<TugasIbt, [number, number]>>;
/** Jawaban dengan jumlah benar ini di modul 1 dan 2; soal tanpa skor semuanya
 * salah, jadi terlihat kalau ikut dihitung. */
const jawab = (bagian: BagianIbt, jalur: Jalur, benar: Benar): Jawaban => {
  const sisa = structuredClone(benar);
  return Object.fromEntries(
    soalDinilaiIbt(set, bagian, jalur, {}).map(
      ({ no, k, i, tugas, modul, tanpaSkor }) => {
        const ya = !tanpaSkor && (sisa[tugas]?.[modul - 1] ?? 0) > 0;
        if (ya) sisa[tugas]![modul - 1]--;
        if (k.tugas === "kata")
          return [no, ya ? pecahKata(kataBerlubang(k)[i]).hilang : "zz"];
        const { kunci } = k.soal[i];
        return [no, ya ? kunci : (kunci + 1) % k.soal[i].pilihan.length];
      },
    ),
  );
};
const URUT = Array.from({ length: 10 }, (_, i) => [
  i + 1,
  i < 8 ? "01234" : "43210",
]);
const EMAIL = "Dear Ms. Alvarez, the cover is missing.";
const DISKUSI = "Buses is better because it is cheap.";

const hasil = (
  mode: Mode = "penuh",
  {
    jalur = "sulit" as Jalur,
    writing = {
      ...Object.fromEntries(URUT),
      11: EMAIL,
      12: DISKUSI,
    } as Jawaban,
    speaking = { 1: 5, 8: 30 } as Jawaban,
  } = {},
): HasilSimulasi => {
  const semua = {
    reading: jawab("reading", jalur, {
      kata: [9, 7],
      harian: [3, 0],
      akademik: [4, 3],
    }),
    listening: jawab("listening", jalur, {
      respons: [6, 2],
      percakapan: [3, 3],
      pengumuman: [3, 0],
      kuliah: [2, 2],
    }),
    writing,
    speaking,
  };
  const ada = (b: BagianIbt) => mode === "penuh" || mode === b;
  return {
    id: `${set.id}:${mode}:1`,
    tes: "ibt",
    set: set.id,
    mode,
    mulai: 1,
    selesai: 2,
    jalur: {
      ...(ada("reading") && { reading: jalur }),
      ...(ada("listening") && { listening: jalur }),
    },
    jawaban:
      mode === "penuh" ? semua : { [mode]: semua[mode as keyof typeof semua] },
    benar: {
      ...(ada("reading") && { reading: 26 }),
      ...(ada("listening") && { listening: 21 }),
    },
  };
};
const simpan = (
  h: HasilSimulasi[],
  { id = "s2-luar-negeri", dinilai = true } = {},
) =>
  localStorage.setItem(
    STORAGE_KEYS.simulasiContoh,
    JSON.stringify({
      hasil: h,
      tujuan: { ibt: { id, isi: null, diubah: 1 } },
      nilaiAi: dinilai ? Object.fromEntries(h.map((x) => [x.id, NILAI])) : {},
    }),
  );
const buka = async (teruji = false, daftar: object = {}) => {
  render(
    <>
      <Simulasi
        daftar={{ ...DAFTAR, ...daftar }}
        owner="ani"
        simpan={STORAGE_KEYS.simulasiContoh}
        penilai={penilai}
        teruji={teruji}
      />
      <ConfirmDialog />
    </>,
  );
  await maju(0.1);
};
const bukaHasil = async (teruji = false, bagian?: RegExp) => {
  await buka(teruji);
  await klik(/^TOEFL iBT/);
  await klik(/^Set 2/);
  if (bagian) {
    await klik(/^Per bagian/);
    await klik(bagian);
  }
  await klik(/^Lihat hasil/);
};

beforeEach(async () => {
  await Promise.all(SET_CONTOH_IBT.map((s) => s.muat()));
  vi.useFakeTimers();
  vi.setSystemTime(1_800_000_000_000);
  localStorage.clear();
  window.history.replaceState(null, "");
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  usePenilaianStore.setState({ status: {} });
  penilai.writingIbt.mockReset().mockReturnValue(new Promise(() => {}));
  penilai.speakingIbt.mockReset().mockReturnValue(new Promise(() => {}));
  rekaman.bacaRekaman
    .mockReset()
    .mockResolvedValue(new Map([[1, new Blob(["a"])]]));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("front page, goal, and sets", () => {
  it("is the fourth test, and only there when it has sets", async () => {
    await buka(false, { ibt: [] });
    expect(screen.queryByText("TOEFL iBT")).toBeNull();
    cleanup();
    await buka();
    expect(
      screen
        .getAllByRole("listitem")
        .map(
          (x) => /^(TOEFL ITP|TOEIC|IELTS|TOEFL iBT)/.exec(x.textContent!)![0],
        ),
    ).toEqual(["TOEFL ITP", "TOEIC", "IELTS", "TOEFL iBT"]);
    expect(tombol(/^TOEFL iBT/).textContent).toContain(
      "Kuliah dan beasiswa luar negeri",
    );
  });

  it("asks for the goal, with the new scale and the Australian visa", async () => {
    await buka();
    await klik(/^TOEFL iBT/);
    expect(teks()).toContain(
      "Format baru sejak Januari 2026 memakai skala 1 sampai 6, bukan 0 sampai 120.",
    );
    expect(teks()).toContain(
      "Untuk visa Australia, tesnya TOEFL iBT Australia, bukan yang ini. Kamu bisa berlatih lewat IELTS.",
    );
    await klik(/^S3 luar negeri/);
    await klik("Pakai tujuan ini");
    expect(useHasilSimulasiStore.getState().tujuan.ibt).toMatchObject({
      id: "s3-luar-negeri",
    });
    expect(screen.getByText("Target 5 · S3 luar negeri")).toBeTruthy();
    expect(
      screen.getAllByText(
        "Simulasi untuk latihan. Tidak dibuat atau disetujui oleh ETS.",
      ).length,
    ).toBeGreaterThan(0);
    await klik("Mulai Set 1");
    expect(useSimulasiStore.getState().ujian).toMatchObject({
      set: "contoh-ibt",
    });
  });

  it("names the module on the front page while an exam is open", async () => {
    simpan([]);
    await buka();
    const lanjut = () =>
      screen.getByRole("region", { name: "Ujian yang belum selesai" })
        .textContent!;
    const u = {
      set: "contoh-ibt",
      mode: "penuh" as Mode,
      bagian: {
        reading: {
          mulai: Date.now(),
          terlihat: Date.now(),
          selesai: Date.now() + 300_000,
          ditutup: null as number | null,
          jawaban: {},
          modul: {
            akhir1: 14,
            tutup1: null as number | null,
            next: {},
          },
        },
      },
    };
    await act(async () => useSimulasiStore.setState({ ujian: u as never }));
    expect(lanjut()).toContain("Reading Modul 1 masih berjalan");
    expect(lanjut()).not.toContain("terjawab");
    const { reading } = u.bagian;
    const jeda = (mode: Mode) =>
      act(async () =>
        useSimulasiStore.setState({
          ujian: {
            ...u,
            mode,
            bagian: {
              reading: {
                ...reading,
                modul: { ...reading.modul, tutup1: Date.now() },
              },
            },
          } as never,
        }),
      );
    await jeda("penuh");
    expect(lanjut()).toContain("TOEFL iBT Set 1, lanjut Reading Modul 2");
    expect(lanjut()).toContain(
      "Modul 1 sudah selesai. Setelah ini Listening, Writing, dan Speaking.",
    );
    await jeda("reading");
    expect(lanjut()).toContain("Modul 1 sudah selesai. Tinggal Modul 2.");
  });

  it("shows the total on the front page only with a tested grader", async () => {
    simpan([hasil()]);
    await buka();
    expect(tombol(/^TOEFL iBT/).textContent).toContain("1 dari 3 set selesai");
    expect(tombol(/^TOEFL iBT/).textContent).not.toContain("Skor");
    cleanup();
    await buka(true);
    expect(tombol(/^TOEFL iBT/).textContent).toContain("Skor 4–4,5");
  });
});

describe("result", () => {
  /** Yang tidak boleh ada di mana pun sebelum penilainya teruji. */
  const tanpaAngkaAi = () => {
    expect(teks()).not.toMatch(
      /(Email|Discussion|Repeat|Interview) \d|0–120|Perkiraan nilai/,
    );
  };

  it("shows no AI band, total, old scale, or 0-5 score before the grader is tested", async () => {
    simpan([hasil()]);
    await bukaHasil();
    expect(screen.getByText("Skor total belum tersedia")).toBeTruthy();
    expect(teks()).toContain(
      "Target 4,5: Reading sudah tercapai, Listening belum pasti",
    );
    expect(teks()).toContain(
      "Paling cepat naik lewat Listening: 21 dari 35 benar, paling banyak salah di Academic Talk.",
    );
    expect(baris("Reading").textContent).toBe(
      "Reading26 dari 35, jalur sulit4,5–5Complete the Words 16/20 · Daily Life 3/5 · Academic 7/10",
    );
    expect(baris("Writing").textContent).toBe(
      "Writing12 soalBuild a Sentence 8/10Lihat catatan AI Writing",
    );
    expect(baris("Speaking").textContent).toBe(
      "Speaking11 soalLihat catatan AI Speaking",
    );
    tanpaAngkaAi();

    await klik(/^Lihat catatan AI ?Writing$/);
    for (const tab of ["Discussion", "Speaking", "Email"]) {
      fireEvent.click(screen.getByRole("tab", { name: tab }));
      expect(
        screen.getByRole("list", { name: "Kriteria" }).textContent,
      ).not.toMatch(/\d/);
      tanpaAngkaAi();
    }
  });

  it("follows the mock once the grader is tested", async () => {
    simpan([hasil()]);
    await bukaHasil(true);
    expect(screen.getByRole("heading", { name: "4–4,5" })).toBeTruthy();
    expect(screen.getByText("Perkiraan skor Set 2")).toBeTruthy();
    expect(teks()).toMatch(/Setara \d+–\d+ di skala lama 0–120/);
    expect(baris("Listening").textContent).toContain(
      "21 dari 35, jalur sulit4–4,5Response 8/11 · Conversation 6/8 · Announcement 3/4 · Talk 4/12",
    );
    expect(baris("Writing").textContent).toContain(
      "Build a Sentence 8/10 · Email 4/5 · Discussion 3/5",
    );
    expect(baris("Speaking").textContent).toContain(
      "Listen and Repeat 4/5 · Interview 3/5, rata-rata",
    );
  });

  it("shows one section by task and module", async () => {
    simpan([hasil("listening")]);
    await bukaHasil(false, /^Listening/);
    expect(screen.getByText("Perkiraan band Listening, Set 2")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "4–4,5" })).toBeTruthy();
    expect(baris("Choose a Response").textContent).toBe(
      "Choose a Response8 dari 11 benar73%Modul 1 6/8 · Modul 2 2/3",
    );
    expect(teks()).toContain(
      "Paling banyak salah di Academic Talk. Catat dulu garis besarnya sambil mendengarkan.",
    );
  });

  it("names the easier path", async () => {
    simpan([hasil("penuh", { jalur: "mudah" })]);
    await bukaHasil();
    expect(baris("Reading").textContent).toContain("jalur mudah");
    expect(baris("Listening").textContent).toContain("jalur mudah");
  });

  it("shows the three Writing tasks, with a review for Build a Sentence", async () => {
    simpan([hasil("writing")]);
    await bukaHasil(false, /^Writing/);
    expect(screen.getByText("Band Writing belum tersedia")).toBeTruthy();
    expect(baris("Build a Sentence").textContent).toBe(
      "Build a Sentence8 dari 10 benar80%",
    );
    expect(baris("Write an Email").textContent).toContain("7 kata");
    tanpaAngkaAi();
    await klik("Lihat pembahasan");
    expect(tombol("Yang salah, 2")).toBeTruthy();
    expect(tombol("Semua, 10")).toBeTruthy();
  });

  it("offers only the notes after a Speaking test", async () => {
    simpan([hasil("speaking")]);
    await bukaHasil(false, /^Speaking/);
    expect(screen.getByText("Band Speaking belum tersedia")).toBeTruthy();
    expect(screen.queryByText("Lihat pembahasan")).toBeNull();
    await klik("Lihat catatan AI");
    expect(screen.queryByRole("tab")).toBeNull();
    expect(screen.getByText("Isi jawaban wawancara")).toBeTruthy();
  });
});

describe("AI notes", () => {
  it("shows the criteria, the marked change, and what the student wrote", async () => {
    simpan([hasil()]);
    await bukaHasil(true);
    await klik(/^Lihat catatan AI ?Writing$/);
    expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual([
      "Email",
      "Discussion",
      "Speaking",
    ]);
    expect(
      screen.getByRole("heading", { name: "Write an Email" }),
    ).toBeTruthy();
    expect(teks()).toContain(
      "Perkiraan nilai 4 dari 5. Dinilai AI memakai rubrik resmi ETS, bukan skor resmi.",
    );
    expect(screen.getByText("Kesopanan dan format")).toBeTruthy();
    expect(screen.getByText("Could you let me know").tagName).toBe("B");
    expect(screen.getByText(EMAIL)).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Discussion" }));
    expect(screen.getByText("Sumbangan ke diskusi")).toBeTruthy();
    expect(screen.getByText(DISKUSI)).toBeTruthy();
  });
});

describe("grading status", () => {
  const galat = (message: string) => ({
    response: { status: 429, data: { errors: [{ message }] } },
  });

  it("waits, then shows the notes by itself", async () => {
    let selesai: (x: unknown) => void = () => {};
    penilai.speakingIbt.mockReturnValue(new Promise((ok) => (selesai = ok)));
    simpan([hasil()], { dinilai: false });
    await bukaHasil();
    expect(baris("Writing").textContent).toContain("Sedang dinilai AI.");
    expect(baris("Writing").textContent).toContain("Build a Sentence 8/10");
    expect(tombol(/^Lihat jawabanmu ?Writing$/)).toBeTruthy();
    await act(async () => selesai({ data: NILAI["speaking-ibt"] }));
    expect(tombol(/^Lihat catatan AI ?Speaking$/)).toBeTruthy();
  });

  it("explains a used-up quota and a failure, and tries again", async () => {
    penilai.writingIbt.mockRejectedValue(galat("ai_quota_exceeded"));
    penilai.speakingIbt.mockRejectedValue(galat("ai_failed"));
    simpan([hasil()], { dinilai: false });
    await bukaHasil();
    expect(
      within(baris("Writing")).getAllByText(/Jatah AI hari ini sudah habis/),
    ).toHaveLength(1);
    expect(baris("Speaking").textContent).toContain("Belum berhasil dinilai.");
    penilai.writingIbt.mockResolvedValue({ data: NILAI.email });
    fireEvent.click(within(baris("Writing")).getByText("Coba lagi"));
    await maju(0.1);
    expect(penilai.writingIbt).toHaveBeenCalledTimes(4);
    expect(tombol(/^Lihat catatan AI ?Writing$/)).toBeTruthy();
  });

  it("tells unanswered apart from a recording on another device", async () => {
    rekaman.bacaRekaman.mockResolvedValue(new Map());
    penilai.writingIbt.mockRejectedValue(galat("ai_failed"));
    simpan([hasil("penuh", { writing: { 11: EMAIL } })], { dinilai: false });
    await bukaHasil(true);
    expect(baris("Speaking").textContent).toContain(
      "Rekamanmu tidak ada di perangkat ini",
    );
    expect(baris("Writing").textContent).toContain(
      "Discussion: Tidak dijawab, jadi tidak ada catatan AI.",
    );
    expect(penilai.speakingIbt).not.toHaveBeenCalled();
    cleanup();
    window.history.replaceState(null, "");
    usePenilaianStore.setState({ status: {} });
    simpan([hasil("penuh", { writing: { 1: "01234" }, speaking: {} })], {
      dinilai: false,
    });
    useHasilSimulasiStore.getState().hydrate();
    await bukaHasil(true);
    expect(baris("Speaking").textContent).toContain("Tidak dijawab");
    // Build a Sentence-nya dijawab, jadi yang kosong disebut namanya.
    expect(baris("Writing").textContent).toContain(
      "Build a Sentence 1/10Email: Tidak dijawab",
    );
  });
});

describe("review", () => {
  const ke = async (letak: string) => {
    for (let i = 0; i < 110 && !screen.queryByText(letak); i++)
      fireEvent.click(screen.getByText("Berikutnya"));
    await maju(0.1);
    expect(screen.getByText(letak)).toBeTruthy();
  };
  const sorot = () =>
    [...document.querySelectorAll("mark")].map((m) => m.textContent).join("");
  const TANPA_SKOR = /Soal ini tidak dihitung di skormu/;

  it("shows each kind of question on the path that was taken", async () => {
    simpan([hasil()]);
    await bukaHasil();
    await klik("Lihat pembahasan");
    await klik("Semua, 107");

    // Complete the Words: paragraf utuh, ketikan pelajar, dan kata yang benar.
    const salah = soalDinilaiIbt(
      set,
      "reading",
      "sulit",
      hasil().jawaban.reading!,
    ).find((s) => !s.benar)!;
    if (salah.k.tugas !== "kata") throw new Error("bukan kata");
    const kata = kataBerlubang(salah.k)[salah.i];
    await ke(`Reading, Modul 1 · Soal ${salah.no}`);
    expect(sorot()).toBe(kata);
    expect(teks()).toContain(`${pecahKata(kata).tampil}zz`);
    expect(teks()).toContain(`Kenapa “${kata}”`);
    expect(screen.queryByText(TANPA_SKOR)).toBeNull();
    await ke("Reading, Modul 1 · Soal 11");
    expect(screen.getByText(TANPA_SKOR)).toBeTruthy();

    const bukti = (bagian: BagianIbt, no: number) => {
      const s = soalDinilaiIbt(set, bagian, "sulit", {}).find(
        (x) => x.no === no,
      )!;
      return "bukti" in s.k.soal[s.i]
        ? (s.k.soal[s.i] as { bukti: string }).bukti
        : "";
    };
    const rapat = (x: string) => x.replace(/\s+/g, "");
    // Daily Life, Academic, lalu keempat jenis Listening.
    for (const [bagian, modul, no] of [
      ["reading", 1, 21],
      ["reading", 2, 46],
      ["listening", 1, 1],
      ["listening", 1, 13],
      ["listening", 1, 19],
      ["listening", 2, 40],
    ] as const) {
      await ke(
        `${bagian === "reading" ? "Reading" : "Listening"}, Modul ${modul} · Soal ${no}`,
      );
      expect(rapat(sorot())).toBe(rapat(bukti(bagian, no)));
      expect(!!screen.queryByText("Dengarkan lagi")).toBe(
        bagian === "listening",
      );
    }

    await ke("Writing, Build a Sentence · Soal 9");
    expect(teks()).toContain("Have you tried turning it off and on again?");
    expect(teks()).toContain("On again and turning it off tried have you?");
    expect(teks()).toContain("Kenapa susunannya begitu");
  }, 20_000);

  it("shows the easier path instead when that was taken", async () => {
    simpan([hasil("reading", { jalur: "mudah" })]);
    await bukaHasil(false, /^Reading/);
    await klik("Lihat pembahasan");
    await klik("Semua, 50");
    await ke("Reading, Modul 2 · Soal 46");
    const s = soalDinilaiIbt(set, "reading", "mudah", {}).find(
      (x) => x.no === 46,
    )!;
    expect(s.tugas).toBe("harian");
    if (s.k.tugas === "kata") throw new Error("bukan harian");
    const soal = s.k.soal[s.i];
    if ("tanya" in soal) expect(teks()).toContain(soal.tanya);
  });
});
