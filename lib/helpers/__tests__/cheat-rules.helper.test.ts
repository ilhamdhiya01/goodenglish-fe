import { describe, expect, it } from "vitest";

import { CHEAT_SECTIONS } from "@/const/cheatsheet.constant";

import { CHEAT_RULE_IDS, ruleId, ruleOf } from "../cheat-rules.helper";

// Mirrors goodenglish-be src/common/cheat-rules.ts: the AI can only pick a
// rule listed there, and only ids known here are kept. Update both together.
const BACKEND_RULE_IDS = [
  "aturan-dasar/be-tanpa-kata-kerja",
  "aturan-dasar/jangan-be-dobel",
  "aturan-dasar/setelah-be",
  "aturan-dasar/setelah-kata-bantu",
  "aturan-dasar/v2-sendiri",
  "aturan-dasar/not-butuh-kata-bantu",
  "am-is-are/benda-jamak-they",
  "am-is-are/you-are",
  "tense/he-she-it-s",
  "tense/being-sifat",
  "tense/i-wish",
  "tense/waktu-lampau-v2",
  "tense/kata-kerja-keadaan",
  "sudah-belum/have-v3",
  "sudah-belum/yet",
  "sudah-belum/already",
  "pasif/be-ikut-waktu",
  "pasif/aktif-atau-pasif",
  "pertanyaan/preposisi-di-akhir",
  "pertanyaan/hari-jam-tanggal",
  "pertanyaan/pinjam-do",
  "pertanyaan/tanpa-kata-kerja-be",
  "pertanyaan/satu-kata-bantu",
  "pertanyaan/what-like",
  "pertanyaan/what-happened",
  "a-an-the/satu-negatif",
  "a-an-the/tunggal-butuh-a",
  "a-an-the/every-tunggal",
  "to-atau-ing/kata-kerja-to-ing",
  "to-atau-ing/used-to",
  "preposisi/tanpa-to",
  "preposisi/kendaraan",
  "preposisi-lain/bahasa-in",
  "preposisi-lain/good-at",
  "preposisi-lain/keadaan-in",
  "preposisi-lain/sifat-preposisi",
  "kata-tertukar/like-looks-like",
  "kata-tertukar/look-at",
  "kata-tertukar/see-hear-ing",
  "kata-tertukar/matter",
  "kata-tertukar/must-be",
  "waktu/anymore",
  "waktu/during-while",
  "waktu/until-now",
  "urutan-kata/s-kata-kerja-utama",
  "urutan-kata/something-sifat",
  "urutan-kata/penjelas-di-depan",
];

describe("Cheat sheet rules", () => {
  it("every rule has its own id, the same list as the backend", () => {
    expect(new Set(CHEAT_RULE_IDS).size).toBe(CHEAT_RULE_IDS.length);
    expect([...CHEAT_RULE_IDS].sort()).toEqual([...BACKEND_RULE_IDS].sort());
  });

  it("an id names its own section", () => {
    for (const id of CHEAT_RULE_IDS)
      expect(id.startsWith(ruleOf(id)!.section.id + "/")).toBe(true);
  });

  it("every row of Kesalahan umum links to a rule", () => {
    const [index] = CHEAT_SECTIONS.find((s) => s.id === "kesalahan")!.blocks;
    if (index.kind !== "table") throw new Error("Kesalahan umum: no table");
    expect(index.refs).toHaveLength(index.rows.length);
    for (const id of index.refs!) expect(ruleOf(id)).not.toBeNull();
  });

  it("finds a rule by id and refuses unknown ones", () => {
    expect(ruleOf("tense/he-she-it-s")?.rule.title).toMatch(/he \/ she \/ it/);
    expect(ruleOf("made/up")).toBeNull();
    expect(ruleOf(undefined)).toBeNull();
    expect(ruleId(" tense/he-she-it-s ")).toBe("tense/he-she-it-s");
    expect(ruleId("none")).toBeUndefined();
  });
});
