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
import { SET_PENUH_IELTS } from "@/lib/simulasi/contoh/set-penuh-ielts";
import {
  SET_CONTOH_IELTS,
  SET_CONTOH_ITP,
  SET_CONTOH_TOEIC,
} from "@/lib/simulasi/daftar-set";
import type {
  HasilPenilai,
  HasilSimulasi,
  TugasAi,
  Versi,
} from "@/lib/simulasi/data";
import { nilaiKelompok, partIelts } from "@/lib/simulasi/soal-ielts";
import type { Jawaban, Mode } from "@/lib/simulasi/ujian";
import { useHasilSimulasiStore } from "@/stores/useHasilSimulasiStore";
import { useJejakStore } from "@/stores/useJejakStore";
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

// Yang khusus IELTS di luar ujian; yang sama dengan tes lain ada di
// Simulasi.test.tsx.

const DAFTAR = {
  itp: SET_CONTOH_ITP,
  toeic: SET_CONTOH_TOEIC,
  ielts: SET_CONTOH_IELTS,
  ibt: [],
};
const PENUH = SET_PENUH_IELTS.id;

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

const nilai = (band: number, id: string[]): HasilPenilai => ({
  band,
  kriteria: id.map((x) => ({
    id: x,
    band: Math.floor(band * 2) / 2,
    catatan: `Catatan ${x}.`,
  })),
  contoh: {
    kutipan: "I go there.",
    perbaikan: "I went there.",
    potongan: [
      { teks: "I", berubah: false },
      { teks: "went", berubah: true },
      { teks: "there.", berubah: false },
    ],
  },
});
const NILAI: Record<TugasAi, HasilPenilai & { dinilai: number }> = {
  "writing-1": {
    ...nilai(5.5, ["task-achievement", "coherence", "lexical", "grammar"]),
    dinilai: 1,
  },
  "writing-2": {
    ...nilai(5.75, ["task-response", "coherence", "lexical", "grammar"]),
    dinilai: 1,
  },
  speaking: {
    ...nilai(6.125, ["fluency", "lexical", "grammar", "pronunciation"]),
    dinilai: 1,
  },
};

/** Jawaban benar satu bagian, kecuali nomor yang disebut. */
const jawab = (
  versi: Versi,
  bagian: "listening" | "reading",
  salah: number[],
): Jawaban =>
  Object.fromEntries(
    partIelts(SET_PENUH_IELTS, versi, bagian).flatMap((p) =>
      p.kelompok.flatMap((k) =>
        nilaiKelompok(k, {}).map(({ no }, i) => {
          const s = salah.includes(no);
          if (k.bentuk === "isian")
            return [no, s ? "wrong words here" : k.soal[i].jawaban[0]];
          if (k.bentuk === "dua")
            return [
              no,
              s
                ? [0, 1, 2, 3, 4].find((x) => !k.kunci.includes(x))
                : k.kunci[i],
            ];
          const { kunci } = k.soal[i];
          return [no, s ? (kunci + 1) % 3 : kunci];
        }),
      ),
    ),
  );
/** 29 dan 26 benar: 6,5–7 dan 6–6,5. */
const SALAH = {
  listening: [1, 2, 11, 12, 15, 19, 21, 25, 29, 30, 31],
  reading: [1, 2, 4, 7, 9, 10, 14, 15, 19, 21, 22, 27, 35, 36],
};
const hasil = (
  mode: Mode = "penuh",
  {
    versi = "academic" as Versi,
    writing = { 1: "One text.", 2: "Two text." } as Jawaban,
    speaking = { 1: 20 } as Jawaban,
    salah = SALAH,
  } = {},
): HasilSimulasi => {
  const semua = {
    listening: jawab(versi, "listening", salah.listening),
    reading: jawab(versi, "reading", salah.reading),
    writing,
    speaking,
  };
  return {
    id: `${PENUH}:${mode}:${versi}:1`,
    tes: "ielts",
    set: PENUH,
    mode,
    versi,
    mulai: 1,
    selesai: 2,
    jawaban:
      mode === "penuh" ? semua : { [mode]: semua[mode as keyof typeof semua] },
    benar: {
      listening: 40 - salah.listening.length,
      reading: 40 - salah.reading.length,
    },
  };
};
const simpan = (
  h: HasilSimulasi[],
  {
    id = "s2-luar-negeri",
    versi,
    dinilai = true,
  }: { id?: string; versi?: Versi; dinilai?: boolean } = {},
) =>
  localStorage.setItem(
    STORAGE_KEYS.simulasiContoh,
    JSON.stringify({
      hasil: h,
      tujuan: { ielts: { id, isi: null, versi, diubah: 1 } },
      nilaiAi: dinilai ? Object.fromEntries(h.map((x) => [x.id, NILAI])) : {},
    }),
  );
const buka = async (teruji = false, ai = true) => {
  render(
    <>
      <Simulasi
        daftar={DAFTAR}
        owner="ani"
        simpan={STORAGE_KEYS.simulasiContoh}
        penilai={penilai}
        teruji={teruji}
        ai={ai}
      />
      <ConfirmDialog />
    </>,
  );
  await maju(0.1);
};
const bukaHasil = async (teruji = false, bagian?: RegExp, ai = true) => {
  await buka(teruji, ai);
  await klik(/^IELTS/);
  await klik(/^Set 2/);
  if (bagian) {
    await klik(/^Per bagian/);
    await klik(bagian);
  }
  await klik(/^Lihat hasil/);
};

beforeEach(async () => {
  await Promise.all(SET_CONTOH_IELTS.map((s) => s.muat()));
  vi.useFakeTimers();
  vi.setSystemTime(1_800_000_000_000);
  localStorage.clear();
  window.history.replaceState(null, "");
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
  usePenilaianStore.setState({ status: {} });
  penilai.writing.mockReset().mockReturnValue(new Promise(() => {}));
  penilai.speaking.mockReset().mockReturnValue(new Promise(() => {}));
  rekaman.bacaRekaman
    .mockReset()
    .mockResolvedValue(new Map([[1, new Blob(["a"])]]));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("goal and sets", () => {
  it("picks the version with the goal, and lets it change only where allowed", async () => {
    await buka();
    expect(tombol(/^IELTS/).textContent).toContain(
      "4 bagian, ±2 jam 45 menit.",
    );
    await klik(/^IELTS/);
    const versi = (nama: string) => tombol(nama);
    expect(tombol(/^S2 luar negeri/).textContent).toContain(
      "LPDP 2026 · versi Academic6,5",
    );
    expect(versi("Academic").getAttribute("aria-pressed")).toBe("true");
    expect(versi("General Training").disabled).toBe(true);
    await klik(/^Pindah ke Kanada/);
    expect(versi("General Training").getAttribute("aria-pressed")).toBe("true");
    expect(versi("Academic").disabled).toBe(true);
    await klik(/^Visa kerja Australia/);
    expect(versi("Academic").getAttribute("aria-pressed")).toBe("true");
    await klik("General Training");
    await klik("Pakai tujuan ini");
    expect(useHasilSimulasiStore.getState().tujuan.ielts).toMatchObject({
      id: "visa-australia",
      versi: "umum",
    });
    expect(
      screen.getByText("Target 6 di tiap bagian · Visa kerja Australia"),
    ).toBeTruthy();
    expect(screen.getByText("General Training Reading")).toBeTruthy();
    expect(
      screen.getAllByText(
        "Simulasi untuk latihan. Tidak dibuat atau disetujui oleh British Council, IDP, atau Cambridge.",
      ).length,
    ).toBeGreaterThan(0);
    await klik("Mulai Set 1");
    expect(useSimulasiStore.getState().ujian).toMatchObject({
      set: "contoh-ielts",
      versi: "umum",
    });
  });

  it("says before the start that the clock keeps running, except in Speaking", async () => {
    simpan([]);
    await buka();
    await klik(/^IELTS/);
    const kalimat =
      "Waktu tetap berjalan walaupun kamu keluar atau aplikasinya tertutup";
    expect(screen.getByText(`${kalimat}, kecuali di Speaking.`)).toBeTruthy();
    await klik(/^Per bagian/);
    expect(teks()).toContain(`${kalimat}. `);
    await klik(/^Speaking/);
    expect(teks()).not.toContain(kalimat);
  });

  it("keeps the status of each version apart", async () => {
    simpan([hasil()], { id: "latihan", versi: "umum" });
    await buka();
    expect(tombol(/^IELTS/).textContent).toContain("Belum dicoba");
    await klik(/^IELTS/);
    expect(tombol(/^Set 2/).textContent).toContain("Belum");
    await klik(/^Set 2/);
    expect(screen.queryByRole("button", { name: /^Lihat hasil/ })).toBeNull();
    await klik(/^Ganti/);
    await klik("Academic");
    await klik("Pakai tujuan ini");
    await klik(/^Set 2/);
    expect(tombol(/^Set 2/).textContent).toContain("Selesai");
    expect(tombol(/^Lihat hasil/)).toBeTruthy();
  });

  it("shows the total on the front page only with a tested grader", async () => {
    simpan([hasil()]);
    await buka();
    expect(tombol(/^IELTS/).textContent).toContain("1 dari 3 set selesai");
    expect(tombol(/^IELTS/).textContent).not.toContain("Skor");
    cleanup();
    await buka(true);
    expect(tombol(/^IELTS/).textContent).toContain("Skor 6–6,5");
  });
});

describe("result", () => {
  it("shows no AI band or total anywhere before the grader is tested", async () => {
    simpan([hasil()]);
    await bukaHasil();
    expect(screen.getByText("Skor total belum tersedia")).toBeTruthy();
    expect(teks()).toContain(
      "Target 6,5: Listening sudah tercapai, Reading belum pasti",
    );
    expect(teks()).toContain("Paling rendah di Reading");
    expect(baris("Listening").textContent).toContain("6,5–7");
    expect(baris("Reading").textContent).toContain("True/False 8/10");
    expect(baris("Writing").textContent).toBe(
      "Writing2 tugasLihat catatan AI Writing",
    );
    expect(baris("Speaking").textContent).toBe(
      "Speaking3 bagianLihat catatan AI Speaking",
    );

    await klik(/^Lihat catatan AI ?Writing$/);
    const kriteria = () => screen.getByRole("list", { name: "Kriteria" });
    expect(kriteria().textContent).toContain(
      "Task AchievementCatatan task-achievement.",
    );
    for (const tab of ["Part 2", "Speaking"]) {
      expect(kriteria().textContent).not.toMatch(/\d/);
      expect(teks()).not.toContain("Perkiraan band");
      fireEvent.click(screen.getByRole("tab", { name: tab }));
    }
    expect(kriteria().textContent).not.toMatch(/\d/);
  });

  it("follows the mock once the grader is tested", async () => {
    simpan([hasil()]);
    await bukaHasil(true);
    expect(screen.getByRole("heading", { name: "6–6,5" })).toBeTruthy();
    expect(screen.getByText("Batas atasnya menyentuh target")).toBeTruthy();
    expect(baris("Writing").textContent).toContain(
      "5,5–6Part 1 5,5 · Part 2 6",
    );
    expect(baris("Speaking").textContent).toContain(
      "Kelancaran 6 · Kosakata 6 · Grammar 6 · Pelafalan 6",
    );
    expect(teks()).toContain(
      "Paling rendah di Writing. Mulai dari catatan AI:",
    );
    await klik(/^Lihat catatan AI ?Writing$/);
    expect(screen.getByText(/^Perkiraan band 5,5\./)).toBeTruthy();
    expect(useJejakStore.getState().jejak.map((j) => j.label)).toEqual([
      "Simulasi tes",
      "IELTS",
      "Catatan AI",
    ]);
    expect(screen.getByText("went").tagName).toBe("B");
    expect(screen.getByText("One text.")).toBeTruthy();
    fireEvent.click(screen.getByRole("tab", { name: "Part 2" }));
    expect(screen.getByText("Task Response")).toBeTruthy();
    expect(screen.getByText("Two text.")).toBeTruthy();
  });

  it("judges each section when the goal asks for it", async () => {
    simpan([hasil()], { id: "visa-australia" });
    await bukaHasil(true);
    expect(baris("Listening").textContent).toContain("Target 6 tercapai");
    expect(baris("Writing").textContent).toContain(
      "Target 6 belum pasti tercapai",
    );
    expect(screen.queryByRole("img", { name: /di skala/ })).toBeNull();
    expect(teks()).toContain(
      "Tujuan: visa kerja Australia, minimal 6 di tiap bagian. Skor total tidak dipakai.",
    );
    cleanup();
    window.history.replaceState(null, "");
    await bukaHasil();
    expect(baris("Writing").textContent).not.toContain("Target");
  });

  it("shows one section by question type, with the most mistakes", async () => {
    simpan([hasil("reading")]);
    await bukaHasil(true, /^Academic Reading/);
    expect(screen.getByText("Perkiraan band Reading, Set 2")).toBeTruthy();
    expect(teks()).toContain("Paling banyak salah di mencocokkan judul.");
    expect(baris("True/False/Not Given").textContent).toMatch(
      /True \d\/\d · False \d\/\d · Not given \d\/\d/,
    );
  });

  it("offers only the notes after a Writing test", async () => {
    simpan([hasil("writing")]);
    await bukaHasil(false, /^Academic Writing/);
    expect(screen.getByText("Band Writing belum tersedia")).toBeTruthy();
    expect(screen.queryByText("Lihat pembahasan")).toBeNull();
    await klik("Lihat catatan AI");
    expect(screen.getAllByRole("tab")).toHaveLength(2);
  });
});

describe("grading status", () => {
  const galat = (message: string) => ({
    response: { status: 429, data: { errors: [{ message }] } },
  });

  it("waits, then shows the notes by itself", async () => {
    let selesai: (x: { data: HasilPenilai }) => void = () => {};
    penilai.speaking.mockReturnValue(new Promise((ok) => (selesai = ok)));
    simpan([hasil()], { dinilai: false });
    await bukaHasil();
    expect(baris("Writing").textContent).toContain("Sedang dinilai AI.");
    // Tulisannya sudah bisa dibaca sambil menunggu.
    expect(tombol(/^Lihat jawabanmu ?Writing$/)).toBeTruthy();
    expect(baris("Speaking").textContent).toContain("Sedang dinilai AI.");
    await act(async () => selesai({ data: NILAI.speaking }));
    expect(tombol(/^Lihat catatan AI ?Speaking$/)).toBeTruthy();
  });

  it("explains a used-up quota and a failure, and tries again", async () => {
    penilai.writing.mockRejectedValue(galat("ai_quota_exceeded"));
    penilai.speaking.mockRejectedValue(galat("ai_failed"));
    simpan([hasil()], { dinilai: false });
    await bukaHasil();
    // Dua tugas dengan keadaan yang sama ditulis sekali.
    expect(
      within(baris("Writing")).getAllByText(/Jatah AI hari ini sudah habis/),
    ).toHaveLength(1);
    expect(baris("Speaking").textContent).toContain("Belum berhasil dinilai.");
    penilai.writing.mockResolvedValue({ data: NILAI["writing-1"] });
    fireEvent.click(within(baris("Writing")).getByText("Coba lagi"));
    await maju(0.1);
    expect(penilai.writing).toHaveBeenCalledTimes(4);
    expect(tombol(/^Lihat catatan AI ?Writing$/)).toBeTruthy();
  });

  it("tells unanswered apart from a recording on another device", async () => {
    rekaman.bacaRekaman.mockResolvedValue(new Map());
    penilai.writing.mockRejectedValue(galat("ai_failed"));
    simpan([hasil("penuh", { writing: { 1: "One text." } })], {
      dinilai: false,
    });
    await bukaHasil(true);
    expect(baris("Speaking").textContent).toContain(
      "Rekamanmu tidak ada di perangkat ini",
    );
    expect(teks()).toContain("Speaking belum bisa dinilai, jadi skor total");
    expect(baris("Writing").textContent).toContain(
      "Part 2: Tidak dijawab, jadi tidak ada catatan AI.",
    );
    expect(within(baris("Writing")).getAllByText(/Coba lagi/)).toHaveLength(1);
    expect(penilai.speaking).not.toHaveBeenCalled();
  });

  it("does not send an unanswered Speaking", async () => {
    simpan([hasil("penuh", { speaking: {} })], { dinilai: false });
    await bukaHasil(true);
    expect(baris("Speaking").textContent).toContain("Tidak dijawab");
    expect(teks()).toContain("Speaking tidak dijawab, jadi skor total");
    expect(penilai.speaking).not.toHaveBeenCalled();
  });
});

describe("review", () => {
  it("shows each kind of question with its answer, reason, and evidence", async () => {
    simpan([hasil()]);
    await bukaHasil();
    await klik("Lihat pembahasan");
    expect(tombol("Yang salah, 25")).toBeTruthy();
    expect(tombol("Semua, 80")).toBeTruthy();
    const ke = async (letak: string) => {
      for (let i = 0; i < 30 && !screen.queryByText(letak); i++)
        await klik("Berikutnya");
      expect(screen.getByText(letak)).toBeTruthy();
    };
    const sorot = () => document.querySelector("mark")!.textContent;

    await ke("Listening, Part 1 · Soal 1");
    expect(tombol("Dengarkan lagi")).toBeTruthy();
    expect(sorot()).toContain("The Garden Room is free");
    expect(screen.getByText("wrong words here")).toBeTruthy();
    expect(teks()).toContain("Melewati batas kata");
    expect(screen.getByText("Kenapa “Garden”")).toBeTruthy();
    await ke("Listening, Part 2 · Soal 11");
    expect(
      screen.getByRole("img", { name: /Correct answer: C$/ }),
    ).toBeTruthy();
    await ke("Listening, Part 2 · Soal 19–20");
    expect(teks()).toContain("Tidak kamu pilih.");
    expect(teks()).toContain("Kamu memilih ini.");
    await ke("Reading, Part 1 · Soal 1");
    expect(screen.queryByText("Dengarkan lagi")).toBeNull();
    expect(sorot()).toContain("had to be able to see the shore");
    await ke("Reading, Part 1 · Soal 7");
    expect(teks()).toContain("Kenapa Not given");
    expect(teks()).toContain("Teksnya tidak membahas hal ini.");
    await ke("Reading, Part 1 · Soal 9");
    expect(screen.getByText("Paragraph B")).toBeTruthy();
    expect(teks()).toMatch(/Ini jawaban soal \d+/);
  });
});

describe("without the AI menu (Basic)", () => {
  it("sends nothing, and says where the AI score is", async () => {
    simpan([hasil()], { dinilai: false });
    await bukaHasil(true, undefined, false);
    expect(penilai.writing).not.toHaveBeenCalled();
    expect(penilai.speaking).not.toHaveBeenCalled();
    expect(teks()).toContain(
      "Writing dan Speaking dinilai AI, dan itu hanya ada di Premium. Yang ada di sini skor Listening dan Reading.",
    );
    expect(baris("Listening").textContent).toContain("6,5–7");
    expect(baris("Writing").textContent).toContain(
      "Nilai dan catatan AI ada di Premium.",
    );
    expect(screen.queryByRole("button", { name: /Coba lagi/ })).toBeNull();
    // The learner's own text can still be read.
    await klik(/^Lihat jawabanmu ?Writing$/);
    expect(teks()).toContain("One text.");
    expect(teks()).not.toContain("Dinilai AI memakai");
  });

  it("keeps notes made during the free trial", async () => {
    simpan([hasil()]);
    await bukaHasil(true, undefined, false);
    expect(teks()).not.toContain("Premium");
    expect(baris("Writing").textContent).toContain("Lihat catatan AI");
  });

  it("says so before the start", async () => {
    simpan([]);
    await buka(true, false);
    await klik(/^IELTS/);
    expect(teks()).toContain("Nilai dan catatan AI-nya ada di Premium.");
    await klik(/^Per bagian/);
    await klik(/^Speaking/);
    expect(teks()).toContain(
      "Bagian ini dinilai AI, dan itu hanya ada di Premium.",
    );
    await klik(/^Academic Reading/);
    expect(teks()).toContain("Hasilnya hanya skor bagian ini");
  });
});
