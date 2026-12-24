// susun.mjs <buta|banding|cek> <ibt-n> <nama hasil atau file> : Build a Sentence dikerjakan tanpa kunci
import { register } from "node:module";

import fs from "fs";
const D = "__FE__/",
  S = "__KERJA__/",
  B = S + "beku2/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${B}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const [, , cmd, set, a] = process.argv;
if (cmd === "cek") {
  const c = await import(B + "lib/simulasi/contoh/set-penuh-ibt.ts"),
    P = await import(B + "lib/simulasi/periksa-ibt.ts");
  const s = structuredClone(Object.values(c).find((x) => x?.listening));
  s.id = set;
  delete s.waktu;
  const sebelum = new Set(P.periksaSetIbt(s));
  s.writing = (await import(`${D}lib/simulasi/set/${set}/w.ts`)).W;
  s.speaking = (await import(`${D}lib/simulasi/set/${set}/s.ts`)).S;
  const m = P.periksaSetIbt(s).filter((x) => !sebelum.has(x));
  console.log(m.length ? m.map((x) => "- " + x).join("\n") : "BERSIH");
  process.exit();
}
const { W } = await import(`${D}lib/simulasi/set/${set}/w.ts`);
if (cmd === "buta")
  fs.writeFileSync(
    D + "docs/simulasi-tes/cek/buta/" + a,
    W.susun
      .map(
        (s) =>
          `${s.no}. ${s.tanya}\n   Potongan: ${s.acak.map((i, j) => `${"ABCDEFGH"[j]}) ${s.potongan[i]}`).join("  ")}  [akhir ${s.akhir}]`,
      )
      .join("\n\n") + "\n",
  );
else {
  let d = JSON.parse(fs.readFileSync(`${S}hasil/${a}.json`));
  d = Array.isArray(d) ? d.at(-1) : d;
  const j = JSON.parse(
    d.result
      .slice(d.result.indexOf("["), d.result.lastIndexOf("]") + 1)
      .replace(/,(\s*\])/g, "$1"),
  );
  for (const x of j) {
    const s = W.susun.find((q) => q.no === x.no),
      teks = (u) => u.map((i) => s.potongan[i]).join(" ");
    const u = [
      ...String(x.jawaban)
        .toUpperCase()
        .replace(/[^A-H]/g, ""),
    ].map((h) => s.acak["ABCDEFGH".indexOf(h)]);
    x.benar = [s.potongan.map((_, i) => i), ...(s.lain ?? [])].some(
      (b) => teks(b) === teks(u),
    );
    if (!x.benar || x.masalah)
      console.log(x.no, x.benar ? "benar" : "SALAH", teks(u), "|", x.masalah);
  }
  fs.writeFileSync(
    `${D}docs/simulasi-tes/cek/${set}-ws-susun.json`,
    JSON.stringify(j, null, 1),
  );
  console.log(`benar ${j.filter((x) => x.benar).length}/${j.length}`);
}
