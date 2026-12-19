// Read-only: dumps every level's vocabulary cards (core + the three goal
// packs) to docs/cefr-audit/data/<level>.csv for the CEFR audit.
// Run from the repo root: node docs/cefr-audit/export-levels.mjs
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "docs/cefr-audit/data");
// jiti (a dev dependency of a dev dependency) is not hoisted by pnpm.
const pnpm = path.join(root, "node_modules/.pnpm");
const jitiDir = fs.readdirSync(pnpm).find((d) => d.startsWith("jiti@"));
const { createJiti } = await import(
  path.join(pnpm, jitiDir, "node_modules/jiti/lib/jiti.mjs")
);
const jiti = createJiti(path.join(root, "x.js"), { alias: { "@": root } });

const { levelData } = await jiti.import(
  path.join(root, "lib/helpers/level-data.helper.ts"),
);
// Goal packs load lazily in the app; fill VOCAB_GOAL the same way.
const { VOCAB_GOAL } = await jiti.import(
  path.join(root, "lib/content/index.ts"),
);
for (const f of fs.readdirSync(path.join(root, "lib/content/raw/goal"))) {
  const mod = await jiti.import(path.join(root, "lib/content/raw/goal", f));
  (mod.default || mod)({ VOCAB_GOAL });
}

const LEVELS = ["beginner", "pre", "inter", "upper", "adv"];
const CEFR = {
  beginner: "A1",
  pre: "A2",
  inter: "B1",
  upper: "B2",
  adv: "C1",
};
const TUJUAN = ["harian", "kerja", "luar-negeri"];
const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

fs.mkdirSync(out, { recursive: true });
for (const lv of LEVELS) {
  const rows = [];
  const seen = new Set();
  const add = (V, paket) => {
    for (const w of Object.keys(V).sort((a, b) => +a - +b)) {
      for (const it of V[w].items || []) {
        if (!Array.isArray(it) || it.length < 4) continue; // "X vs Y" cards
        const k = `${w}|${it[0]}|${it[1]}|${it[3]}`;
        if (seen.has(k)) continue;
        seen.add(k);
        rows.push([lv, CEFR[lv], w, paket, it[0], it[1], it[3], it[4]]);
      }
    }
  };
  add(levelData(lv, []).V, "inti");
  for (const t of TUJUAN) add(levelData(lv, [], t).V, t);
  const head = "level,target_cefr,minggu,paket,tipe,en,arti,contoh";
  fs.writeFileSync(
    path.join(out, `${lv}.csv`),
    [head, ...rows.map((r) => r.map(q).join(","))].join("\n") + "\n",
  );
  const core = rows.filter((r) => r[3] === "inti").length;
  console.log(
    `${lv}: ${rows.length} (inti ${core}, paket ${rows.length - core})`,
  );
}
