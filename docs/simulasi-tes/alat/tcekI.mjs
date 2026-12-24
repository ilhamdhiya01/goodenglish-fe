import { register } from "node:module";
const D = "__FE__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${D}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const P = await import(D + "lib/simulasi/periksa-ielts.ts");
const all = [];
for (const n of [1, 2, 3]) {
  const g = async (b) =>
    (await import(`${D}lib/simulasi/set/ielts-${n}/${b}.ts`))[b.toUpperCase()];
  const s = {
    id: `ielts-${n}`,
    listening: [],
    readingAcademic: [],
    readingUmum: [],
  };
  for (const i of [1, 2, 3, 4]) s.listening.push(await g("l" + i));
  for (const i of [1, 2, 3]) {
    s.readingAcademic.push(await g("a" + i));
    s.readingUmum.push(await g("u" + i));
  }
  s.writingAcademic = await g("wa");
  s.writingUmum = await g("wu");
  s.speaking = await g("s");
  all.push(s);
  console.log(n, P.periksaSetIelts(s));
}
console.log("KEMBAR", P.soalKembarIelts(all));
