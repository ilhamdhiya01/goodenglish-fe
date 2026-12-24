// i.mjs <cek|buta|banding|lihat> <set> <unit l1..l4|a1..a3|u1..u3> ...
//  cek | buta <dengan|tanpa> <keluar.md> [no,..] | banding <hasil> | lihat [no,..]
import { register } from "node:module";

import fs from "fs";
const D = "__FE__/",
  S = "__KERJA__/";
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${D}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const I = await import(D + "lib/simulasi/soal-ielts.ts");
const P = await import(D + "lib/simulasi/periksa-ielts.ts");
const [, , cmd, set, b, ...a] = process.argv;
const f = `${D}lib/simulasi/set/${set}/${b}.ts`;
const part = (await import(f))[b.toUpperCase()];
const dengar = b[0] === "l",
  bagian = dengar ? "listening" : "reading",
  i = +b[1] - 1;
const blok = (x) =>
  x
    .map((b) =>
      b.tipe === "judul"
        ? `# ${b.teks}`
        : b.tipe === "paragraf"
          ? b.teks
          : b.tipe === "isian"
            ? b.isi.map(([l, n]) => `${l}: ${n}`).join("\n")
            : b.tipe === "daftar"
              ? b.isi.map((i) => `- ${i}`).join("\n")
              : b.tipe === "tabel"
                ? [b.kolom, ...b.baris].map((r) => r.join(" | ")).join("\n")
                : `${b.oleh} (${b.jam}): ${b.teks}`,
    )
    .join("\n");
const teks = (t, k) =>
  `--- Teks ${k + 1}: ${t.judul}\n` +
  t.isi
    .map(
      (x, j) =>
        (t.berhuruf ? `[${"ABCDEFGHIJ"[j]}] ` : "") +
        (typeof x === "string" ? x : blok(x)),
    )
    .join("\n\n");
const bahan = dengar
  ? part.rekaman
      .map(
        (r) =>
          `(${r.pengantar.teks})\n` +
          r.naskah.map((n) => `${n.oleh}: ${n.teks}`).join("\n"),
      )
      .join("\n\n")
  : part.teks.map(teks).join("\n\n");
const saring = (l) => (l ? new Set(l.split(",").map(Number)) : null);
const cetak = (mode, pilih, kunci) => {
  const o = [];
  if (mode === "dengan") o.push("# BAHAN", bahan);
  o.push("\n# SOAL");
  for (const k of part.kelompok) {
    const no = I.nomorKelompok(k);
    if (pilih && !no.some((n) => pilih.has(n))) continue;
    const t = dengar ? undefined : part.teks[k.teks ?? 0];
    o.push(
      `\n## Questions ${no[0]}-${no.at(-1)}${!dengar && part.teks.length > 1 ? ` (Teks ${(k.teks ?? 0) + 1})` : ""} [${k.bentuk}${k.jenis ? " " + k.jenis : ""}]`,
      I.perintahKelompok(k, bagian),
    );
    if (k.bentuk === "cocok" || k.bentuk === "denah") {
      const d = I.daftarPilihan(k, t);
      if (k.bentuk === "denah") {
        o.push(
          `Denah ${k.denah.lebar}x${k.denah.tinggi} (x ke kanan, y ke bawah${k.denah.utara ? ", utara di " + k.denah.utara : ""}):`,
        );
        k.denah.bentuk.forEach((q) =>
          o.push(
            "  " +
              (q.jenis === "jalan"
                ? `jalan path ${q.d}`
                : q.jenis === "kotak"
                  ? `kotak ${q.label ?? "(tanpa label)"} x ${q.x}-${q.x + q.lebar}, y ${q.y}-${q.y + q.tinggi}`
                  : `${q.warna} ${q.label ?? ""} pusat ${q.x},${q.y} jari ${q.rx}x${q.ry}`),
          ),
        );
        k.denah.huruf.forEach(([x, y], j) =>
          o.push(`  huruf ${"ABCDEFGH"[j]} di ${x},${y}`),
        );
      } else
        o.push(
          ...d.map((x, j) => `  ${I.tandaPilihan(k, j)}. ${x || "(paragraf)"}`),
        );
    }
    if (k.isi) {
      let n = 0;
      o.push(blok(k.isi).replace(/___/g, () => `___(${no[n++]})___`));
    }
    if (k.bentuk === "dua") {
      o.push(
        `${no.join(" dan ")}. ${k.tanya}`,
        ...k.pilihan.map(
          (x, j) =>
            `   ${kunci && k.kunci.includes(j) ? "*" : ""}${"ABCDE"[j]}) ${x}`,
        ),
      );
      continue;
    }
    for (const s of k.soal) {
      if (pilih && !pilih.has(s.no)) continue;
      const kk = kunci
        ? `   => ${k.bentuk === "isian" ? s.jawaban.join(" / ") : k.bentuk === "benar" ? I.LABEL_BENAR[k.jenis][s.kunci] : I.tandaPilihan(k, s.kunci)}`
        : "";
      if (k.bentuk === "isian" || s.tanya === "") {
        if (kunci) o.push(s.no + kk);
        continue;
      }
      o.push(`${s.no}. ${s.tanya}${k.bentuk === "pilihan" ? "" : kk}`);
      if (k.bentuk === "pilihan")
        s.pilihan.forEach((x, j) =>
          o.push(`   ${kunci && j === s.kunci ? "*" : ""}${"ABCD"[j]}) ${x}`),
        );
    }
  }
  return o.join("\n") + "\n";
};
if (cmd === "buta") {
  fs.mkdirSync(D + "docs/simulasi-tes/cek/buta", { recursive: true });
  fs.writeFileSync(
    D + "docs/simulasi-tes/cek/buta/" + a[1],
    cetak(a[0], saring(a[2])),
  );
}
if (cmd === "lihat") console.log(cetak("dengan", saring(a[0]), true));
if (cmd === "banding") {
  let d = JSON.parse(fs.readFileSync(`${S}hasil/${a[0]}.json`));
  d = Array.isArray(d) ? d.at(-1) : d;
  const t = d.result;
  const j = JSON.parse(
    t.slice(t.indexOf("["), t.lastIndexOf("]") + 1).replace(/,(\s*\])/g, "$1"),
  );
  const J = {};
  const cari = (n) => part.kelompok.find((k) => I.nomorKelompok(k).includes(n));
  for (const x of j) {
    const k = cari(x.no);
    if (!k) {
      console.log("nomor asing", x.no);
      continue;
    }
    const v = String(x.jawaban).trim();
    if (k.bentuk === "isian") {
      J[x.no] = v;
      continue;
    }
    if (k.bentuk === "benar") {
      J[x.no] = I.LABEL_BENAR[k.jenis].findIndex(
        (l) =>
          l.toLowerCase() === v.toLowerCase() ||
          (l === "Not given" && /^(ng|not given)$/i.test(v)),
      );
      continue;
    }
    const n =
      k.bentuk === "cocok" && k.jenis === "Judul"
        ? "i ii iii iv v vi vii viii ix x xi xii"
            .split(" ")
            .indexOf(v.toLowerCase().replace(/\W.*$/, ""))
        : "ABCDEFGHIJ".indexOf(v[0]?.toUpperCase());
    J[x.no] = n;
  }
  const N = Object.fromEntries(
    part.kelompok
      .flatMap((k) => I.nilaiKelompok(k, J))
      .map((x) => [x.no, x.benar]),
  );
  for (const x of j) x.benar = N[x.no];
  fs.writeFileSync(
    `${D}docs/simulasi-tes/cek/${a[0]}.json`,
    JSON.stringify(j, null, 1),
  );
  const buta = a[0].includes("tanpa");
  let ok = 0;
  for (const x of j) {
    if (x.benar) ok++;
    if (
      buta
        ? x.benar && x.keyakinan === "yakin"
        : !x.benar || x.keyakinan !== "yakin" || x.masalah
    )
      console.log(
        x.no,
        x.benar ? "benar" : "SALAH",
        JSON.stringify(x.jawaban),
        x.keyakinan,
        "|",
        x.alasan,
        "|",
        x.masalah,
      );
  }
  console.log(`benar ${ok}/${j.length}, soal ${Object.keys(N).length}`);
}
if (cmd === "cek") {
  const c = await import(D + "lib/simulasi/contoh/set-penuh-ielts.ts");
  const s = {
    ...structuredClone(Object.values(c).find((x) => x?.listening)),
    id: set,
  };
  delete s.waktu;
  const kunci = { l: "listening", a: "readingAcademic", u: "readingUmum" }[
    b[0]
  ];
  s[kunci][i] = part;
  const N = { l: "Listening", a: "Academic Reading", u: "GT Reading" }[b[0]];
  const no = I.nomorPart(part);
  const awal = { l: [1, 11, 21, 31], a: [1, 14, 27], u: [1, 15, 28] }[b[0]][i],
    akhir = { l: [10, 20, 30, 40], a: [13, 26, 40], u: [14, 27, 40] }[b[0]][i];
  const m = [];
  for (const x of P.periksaSetIelts(s)) {
    const r = new RegExp(`^${N} (?:Part (\\d)|(\\d+)–(\\d+))`).exec(x);
    if (r && (r[1] ? +r[1] === i + 1 : +r[2] >= awal && +r[3] <= akhir))
      m.push(x);
  }
  if (
    no[0] !== awal ||
    no.at(-1) !== akhir ||
    no.some((n, j) => n !== awal + j)
  )
    m.push(
      `nomor soal harus ${awal}-${akhir} berurutan, sekarang ${no.join(",")}`,
    );
  const W = (t) => t.split(/\s+/).filter((k) => /[\p{L}\d]/u.test(k)).length;
  const kata = dengar
    ? part.rekaman.reduce(
        (n, r) => n + r.naskah.reduce((q, y) => q + W(y.teks), 0),
        0,
      )
    : part.teks.reduce(
        (n, t) => n + W(I.potonganTeks(t).slice(1).join(" ")),
        0,
      );
  const [mi, ma] = {
    l1: [700, 900],
    l2: [700, 900],
    l3: [800, 1000],
    l4: [800, 1000],
    a1: [715, 800],
    a2: [770, 870],
    a3: [790, 890],
    u1: [685, 740],
    u2: [685, 740],
    u3: [795, 860],
  }[b];
  if (kata < mi || kata > ma)
    m.push(`panjangnya ${kata} kata, harus ${mi}-${ma}`);
  if (dengar)
    part.rekaman.forEach((r, j) => {
      if (
        r.audio !== `p${i + 1}-${j + 1}.mp3` ||
        r.pengantar.audio !== `pengantar-${i + 1}-${j + 1}.mp3`
      )
        m.push(`nama audio potongan ${j + 1} salah`);
      if (
        r.naskah.some(
          (n) => !["Man", "Woman", "Man 2", "Woman 2"].includes(n.oleh),
        )
      )
        m.push("nama pembicara tidak dikenal");
    });
  console.log(
    m.length ? m.map((x) => "- " + x).join("\n") : "BERSIH",
    `\n(kata ${kata})`,
  );
}
