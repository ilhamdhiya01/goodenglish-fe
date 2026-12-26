import fs from "node:fs";

import { describe, expect, it } from "vitest";

import { LANGKAH as LANGKAH_APLIKASI } from "@/const/rencana.config";
import { VOCAB_SCEN } from "@/lib/content";
import { flatten, levelData } from "@/lib/helpers/level-data.helper";
import {
  SET_IBT,
  SET_IELTS,
  SET_ITP,
  SET_TOEIC,
} from "@/lib/simulasi/daftar-set";
import { INFO_TES } from "@/lib/simulasi/tes";
import { GRAMMAR_SUBS } from "@/lib/types/grammar.types";

import { fakta, LANGKAH, LEVEL, SIMULASI, TUJUAN } from "../data";

// Angka dan contoh di landing page dicocokkan dengan isi aplikasi. Kalau tes ini
// gagal, isi aplikasinya berubah: perbarui tulisannya di landing page.

const ID_LEVEL = ["beginner", "pre", "inter", "upper", "adv"] as const;
const levels = ID_LEVEL.map((id) => levelData(id, []));

const SOAL_GRAMMAR = fs
  .readdirSync("lib/content/practice")
  .map((f) => JSON.parse(fs.readFileSync(`lib/content/practice/${f}`, "utf8")))
  .reduce((n, bank) => n + Object.values(bank).flat().length, 0);
const SET = [...SET_ITP, ...SET_TOEIC, ...SET_IELTS, ...SET_IBT];
const SOAL_SIMULASI =
  3 *
  Object.values(INFO_TES)
    .flatMap((t) => t.bagian)
    .reduce((n, b) => n + b.soal, 0);

const judul = [...fakta(true), ...fakta(false)].map((f) => f.judul);

describe("angka di landing page", () => {
  it("31 situasi, semuanya bisa dipakai Main peran", () => {
    expect(judul).toContain("31 situasi");
    expect(VOCAB_SCEN.filter((s) => s.roleplay)).toHaveLength(31);
  });

  it("6.500-an kosakata", () => {
    const n = levels.reduce((a, l) => a + flatten(l.V).length, 0);
    expect(judul).toContain("6.500-an kosakata");
    expect(Math.floor(n / 100)).toBe(65);
  });

  it("21 topik dan 2.450-an soal grammar", () => {
    expect(GRAMMAR_SUBS).toHaveLength(21);
    expect(judul).toContain("2.450-an soal");
    expect(Math.floor(SOAL_GRAMMAR / 10)).toBe(245);
  });

  it("4.000-an soal, dari grammar dan 12 simulasi", () => {
    expect(judul).toEqual(
      expect.arrayContaining(["4.000-an soal", "12 simulasi tes"]),
    );
    expect(SET).toHaveLength(12);
    expect(Math.floor((SOAL_GRAMMAR + SOAL_SIMULASI) / 1000)).toBe(4);
  });

  it("44 minggu, per level", () => {
    expect(judul).toContain("44 minggu");
    expect(LEVEL.map((l) => l.minggu)).toEqual(
      levels.map((l) => l.plan.length),
    );
    expect(LEVEL.reduce((n, l) => n + l.minggu, 0)).toBe(44);
  });
});

describe("contoh dari aplikasi", () => {
  it.each(TUJUAN.flatMap((t) => t.situasi).map((s) => [s.judul, s] as const))(
    "situasi %s",
    (nama, s) => {
      const asli = VOCAB_SCEN.find((x) => x.title === nama);
      expect(asli?.where).toBe(s.tempat);
      expect(LEVEL[ID_LEVEL.indexOf(asli!.level as "pre")].nama).toBe(s.level);
      expect(asli?.roleplay?.steps.map((l: { id: string }) => l.id)).toEqual(
        s.misi,
      );
      // Baris pelajar di Interview dipendekkan supaya muat di gelembungnya.
      if (nama.startsWith("Interview")) return;
      const [en, id] = [1, 2].map((i) =>
        asli?.lines.map((l: string[]) => l[i]).join("\n"),
      );
      for (const b of s.baris) {
        expect(en).toContain(b.en);
        expect(id?.toLowerCase()).toContain(b.id.toLowerCase());
      }
    },
  );

  it("langkah harian dan lama belajarnya", () => {
    const harian = LANGKAH_APLIKASI.filter((l) => l.id !== "tes");
    expect(LANGKAH.map((l) => l.nama)).toEqual(harian.map((l) => l.judul));
    expect(LANGKAH.map((l) => l.menit)).toEqual(
      harian.map((l) => Math.min(...l.durasi)),
    );
  });

  it("lama tiap bagian dan jumlah soal simulasi", () => {
    expect(SIMULASI).toHaveLength(4);
    for (const s of SIMULASI) {
      const asli = Object.values(INFO_TES).find((t) => t.nama === s.tes);
      expect(s.bagian.map((b) => b[1])).toEqual(
        asli?.bagian.map((b) => b.menit),
      );
      // IELTS tidak dihitung per soal: Writing dan Speaking berupa tugas.
      const soal = asli!.bagian.reduce((n, b) => n + b.soal, 0);
      expect(s.soal).toBe(s.tes === "IELTS" ? "4 bagian" : `${soal} soal`);
      s.bagian.forEach(([nama], i) =>
        expect(asli?.bagian[i].nama).toContain(nama),
      );
    }
  });
});
