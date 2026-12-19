// Angoff cut scores from a filled rating sheet (form-<level>.csv).
// Each panelist column P1..Pn holds, per question, the chance (0–100, or
// 0–1) that a learner who JUST reaches the level's CEFR target answers it
// right. Empty columns are skipped. Prints each panelist's cut, the panel
// cut (mean) with its spread, per section, next to the app's current rule
// (EXAM_PASS_TOTAL 75%, EXAM_PASS_SECTION 60%).
// Run: node docs/cefr-audit/kalibrasi/hitung-angoff.mjs docs/cefr-audit/kalibrasi/form-inter.csv
import fs from "node:fs";

const file = process.argv[2];
if (!file) throw new Error("usage: hitung-angoff.mjs <form-level.csv>");

// Minimal CSV reader for the sheets this kit writes (quoted fields).
const parse = (s) =>
  s
    .trim()
    .split("\n")
    .map((line) => {
      const out = [];
      let cur = "",
        q = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (q && c === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (c === '"') q = !q;
        else if (c === "," && !q) {
          out.push(cur);
          cur = "";
        } else cur += c;
      }
      out.push(cur);
      return out;
    });

const [head, ...rows] = parse(fs.readFileSync(file, "utf8"));
const section = head.indexOf("bagian");
const panel = head
  .map((h, i) => [h, i])
  .filter(([h, i]) => /^P\d+$/.test(h) && rows.some((r) => r[i] !== ""));
if (!panel.length) throw new Error("belum ada kolom panelis yang terisi");

const val = (x) => {
  const n = Number(String(x).replace(",", "."));
  if (Number.isNaN(n) || x === "") return null;
  return n > 1 ? n / 100 : n;
};
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const sd = (a) => Math.sqrt(mean(a.map((x) => (x - mean(a)) ** 2)));
const pct = (x) => `${(x * 100).toFixed(1)}%`;

const cutsFor = (rs) =>
  panel.map(([h, i]) => {
    const v = rs.map((r) => val(r[i]));
    if (v.some((x) => x === null))
      throw new Error(`${h}: ada soal yang belum dinilai`);
    return { h, cut: mean(v) };
  });

const report = (label, rs, rule) => {
  const cuts = cutsFor(rs);
  const c = cuts.map((x) => x.cut);
  console.log(
    `${label.padEnd(10)} soal ${String(rs.length).padStart(2)} | batas panel ${pct(mean(c))} ` +
      `(sebaran ±${pct(sd(c))}, ${pct(Math.min(...c))}–${pct(Math.max(...c))}) | aturan sekarang ${rule}`,
  );
  return cuts;
};

console.log(`${file} — ${panel.length} panelis\n`);
const all = report("TOTAL", rows, "75%");
for (const s of ["vocab", "grammar", "listening"]) {
  const rs = rows.filter((r) => r[section] === s);
  if (rs.length) report(s, rs, "60%");
}
console.log(
  "\nPer panelis (total): " + all.map((x) => `${x.h} ${pct(x.cut)}`).join(", "),
);
