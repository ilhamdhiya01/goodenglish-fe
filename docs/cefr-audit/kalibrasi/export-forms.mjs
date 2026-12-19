// Read-only: builds one fixed end-of-level exam form per level with the
// app's own exam engine (examQuestions, fixed seed) and writes an Angoff
// rating sheet per level to docs/cefr-audit/kalibrasi/form-<level>.csv.
// Offline there are no daily "Dengar & jawab" items, so the listening part
// is 10 dictation lines (in the app, up to 4 of them are listen questions).
// Run from the repo root: node docs/cefr-audit/kalibrasi/export-forms.mjs
import fs from "node:fs";
import path from "node:path";

const SEED = 2026; // keep fixed: the panel rates this exact form
const PANEL = 10; // empty rating columns P1..P10

const root = process.cwd();
const out = path.join(root, "docs/cefr-audit/kalibrasi");
const pnpm = path.join(root, "node_modules/.pnpm");
const jitiDir = fs.readdirSync(pnpm).find((d) => d.startsWith("jiti@"));
const { createJiti } = await import(
  path.join(pnpm, jitiDir, "node_modules/jiti/lib/jiti.mjs")
);
const jiti = createJiti(path.join(root, "x.js"), { alias: { "@": root } });
const imp = (p) => jiti.import(path.join(root, p));

const { levelData } = await imp("lib/helpers/level-data.helper.ts");
const { examQuestions } = await imp("lib/helpers/test-engine.helper.ts");
const { PRACTICE, loadBank } = await imp("const/practice-sets.constant.ts");
const { bankGen } = await imp("lib/helpers/bank-practice.helper.ts");
const { LEVEL_CEFR } = await imp("const/levels.constant.ts");
await (await imp("lib/content/index.ts")).loadExId();

const gens = {};
for (const t of Object.keys(PRACTICE))
  gens[t] = bankGen((await loadBank(t)).default);

// The CEFR scale each section is read against (CEFR Companion Volume
// 2020; quotes as in reports/Standar level CEFR GoodEnglish.md).
const DESC = {
  vocab: {
    scale: "Vocabulary range (CV hlm. 131)",
    A1: "basic vocabulary repertoire … related to particular concrete situations",
    A2: "sufficient vocabulary to conduct routine everyday transactions",
    B1: "good range of vocabulary related to familiar topics",
    B2: "range of vocabulary for their field and most general topics (parafrase)",
  },
  grammar: {
    scale: "Grammatical accuracy (CV hlm. 132)",
    A1: "control of a specific repertoire",
    A2: "control of a specific repertoire",
    B1: "control of a specific repertoire; prominence of mistakes",
    B2: "prominence of mistakes; degree of control",
  },
  listening: {
    scale: "Overall oral comprehension (CV hlm. 48)",
    A1: "very slow and carefully articulated, with long pauses",
    A2: "frasa sehari-hari, provided people articulate clearly and slowly",
    B1: "main points of clear standard language … on familiar matters",
    B2: "extended discourse and complex lines of argument",
  },
};

const text = (q) => {
  if (q.section === "vocab")
    return [q.prompt, (q.options || []).join(" / "), q.answer];
  if (q.section === "grammar")
    return [
      `${q.q.prompt}${q.q.promptId ? ` (${q.q.promptId})` : ""}`,
      q.stage === "mc" ? q.q.opts.join(" / ") : `tahap ${q.stage}`,
      q.q.ans,
    ];
  if (q.kind === "dictation")
    return [
      `Dikte (${q.sentence.words} kata, ${q.sentence.source})`,
      "",
      q.sentence.text,
    ];
  return [q.question.question, (q.question.options || []).join(" / "), ""];
};
const csv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

for (const level of ["beginner", "pre", "inter", "upper", "adv"]) {
  const cefr = LEVEL_CEFR[level];
  const qs = examQuestions({
    data: levelData(level, []),
    level,
    gens,
    items: [],
    seed: SEED,
  });
  const head = [
    "no",
    "bagian",
    "tipe",
    "soal",
    "pilihan",
    "kunci",
    "set",
    "skala_cefr",
    "deskriptor_" + cefr,
    ...Array.from({ length: PANEL }, (_, i) => `P${i + 1}`),
  ];
  const rows = qs.map((q, i) => {
    const [soal, pilihan, kunci] = text(q);
    const d = DESC[q.section];
    return [
      i + 1,
      q.section,
      q.kind === "grammar" ? `grammar-${q.stage}` : q.kind,
      soal,
      pilihan,
      kunci,
      q.set ?? "",
      d.scale,
      d[cefr],
      ...Array(PANEL).fill(""),
    ];
  });
  fs.writeFileSync(
    path.join(out, `form-${level}.csv`),
    [head, ...rows].map((r) => r.map(csv).join(",")).join("\n") + "\n",
  );
  const by = (s) => qs.filter((q) => q.section === s).length;
  console.log(
    `${level} (${cefr}): ${qs.length} soal — kosakata ${by("vocab")}, grammar ${by("grammar")}, menyimak ${by("listening")}`,
  );
}
