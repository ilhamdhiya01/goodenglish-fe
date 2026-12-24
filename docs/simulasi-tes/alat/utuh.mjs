// utuh.mjs [n..] : pemeriksa set, audio, dan soal kembar untuk set iBT yang sudah lengkap
import { register } from "node:module";

import fs from "fs";
const D = "__FE__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){const p=s.startsWith("@/")?"file://${D}"+s.slice(2)+".ts":s.startsWith("./")&&c.parentURL.includes("/set/")?new URL(s+".ts",c.parentURL).href:s;return n(p,c)}`,
    ),
);
const P = await import(D + "lib/simulasi/periksa-ibt.ts"),
  J = await import(D + "lib/simulasi/jadwal-ibt.ts"),
  semua = [];
for (const n of process.argv.slice(2)) {
  const { set, lama } = await import(`${D}lib/simulasi/set/ibt-${n}/index.ts`);
  semua.push(set);
  console.log(
    "ibt-" + n,
    P.periksaSetIbt(set),
    J.periksaAudioIbt(set, lama),
    "tanpa file:",
    Object.keys(lama).filter(
      (f) => !fs.existsSync(`${D}public/simulasi/ibt-${n}/${f}`),
    ),
  );
  for (const k in set.listening)
    console.log(
      "  ",
      k,
      (J.lamaModulIbt(set, set.listening[k], lama) / 60000).toFixed(1),
      "menit",
    );
}
console.log("kembar", P.soalKembarIbt(semua));
