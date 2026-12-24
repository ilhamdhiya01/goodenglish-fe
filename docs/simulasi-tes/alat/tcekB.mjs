// tcekB.mjs [n..] : pemeriksa set iBT utuh dan kembar antar set
import { register } from "node:module";
const D = "__FE__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${D}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const P = await import(D + "lib/simulasi/periksa-ibt.ts");
const all = [];
for (const n of process.argv.length > 2 ? process.argv.slice(2) : [1, 2, 3]) {
  const g = async (b) =>
    (await import(`${D}lib/simulasi/set/ibt-${n}/${b}.ts`))[b.toUpperCase()];
  const s = {
    id: `ibt-${n}`,
    reading: {
      modul1: await g("r1"),
      mudah: await g("rm"),
      sulit: await g("rs"),
    },
    listening: {
      modul1: await g("d1"),
      mudah: await g("dm"),
      sulit: await g("ds"),
    },
  };
  for (const [k, b] of [
    ["writing", "w"],
    ["speaking", "s"],
  ])
    try {
      s[k] = await g(b);
    } catch {}
  all.push(s);
  console.log(n, P.periksaSetIbt(s));
}
console.log("KEMBAR", P.soalKembarIbt(all));
