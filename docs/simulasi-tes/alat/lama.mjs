import { register } from "node:module";
const D = "__FE__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${D}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const n = process.argv[2],
  m = async (u) => await import(`${D}lib/simulasi/set/ibt-${n}/${u}.ts`);
const J = await import(D + "lib/simulasi/jadwal-ibt.ts"),
  { LAMA } = await m("lama");
const set = {
  id: "ibt-" + n,
  listening: {
    modul1: (await m("d1")).D1,
    mudah: (await m("dm")).DM,
    sulit: (await m("ds")).DS,
  },
};
for (const k in set.listening)
  console.log(
    k,
    (J.lamaModulIbt(set, set.listening[k], LAMA) / 60000).toFixed(1),
    "menit",
  );
