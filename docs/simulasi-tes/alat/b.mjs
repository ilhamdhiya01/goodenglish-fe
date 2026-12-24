// b.mjs <cek|buta|banding|lihat> <set> <unit r1|rm|rs|d1|dm|ds> ...
//  cek | buta <dengan|tanpa> <keluar.md> [no,..] | banding <hasil> | lihat [no,..]
// r = Reading, d = Listening; 1 = modul 1, m = modul 2 mudah, s = modul 2 sulit.
import { register } from "node:module";

import fs from "fs";
const D = "__FE__/",
  S = "__KERJA__/",
  B = S + "beku/"; // salinan lib yang sudah di-commit, karena repo sedang diubah agent lain
register(
  "data:text/javascript," +
    encodeURIComponent(
      `export async function resolve(s,c,n){if(s.startsWith("@/")){return n(new URL("file://${B}"+s.slice(2)+".ts").href,c)}return n(s,c)}`,
    ),
);
const I = await import(B + "lib/simulasi/soal-ibt.ts");
const P = await import(B + "lib/simulasi/periksa-ibt.ts");
const [, , cmd, set, b, ...a] = process.argv;
const modul = (await import(`${D}lib/simulasi/set/${set}/${b}.ts`))[
  b.toUpperCase()
];
const dengar = b[0] === "d",
  bagian = dengar ? "listening" : "reading",
  nm = { 1: "modul1", m: "mudah", s: "sulit" }[b[1]];
const NAMA = {
  kata: "Complete the Words",
  harian: "Read in Daily Life",
  akademik: "Read an Academic Passage",
  respons: "Listen and Choose a Response",
  percakapan: "Conversation",
  pengumuman: "Announcement",
  kuliah: "Academic Talk",
};
const blok = (x) =>
  x
    .map((q) =>
      q.tipe === "judul"
        ? `# ${q.teks}`
        : q.tipe === "paragraf"
          ? q.teks
          : q.tipe === "isian"
            ? q.isi.map(([l, n]) => `${l}: ${n}`).join("\n")
            : q.tipe === "daftar"
              ? q.isi.map((i) => `- ${i}`).join("\n")
              : q.tipe === "tabel"
                ? [q.kolom, ...q.baris].map((r) => r.join(" | ")).join("\n")
                : `${q.oleh} (${q.jam}): ${q.teks}`,
    )
    .join("\n");
const bahan = (k) =>
  k.tugas === "harian"
    ? blok(k.teks)
    : k.tugas === "akademik"
      ? `# ${k.judul}\n${k.paragraf.join("\n\n")}`
      : k.naskah.map((n) => `${n.oleh}: ${n.teks}`).join("\n");
const saring = (l) => (l ? new Set(l.split(",").map(Number)) : null);
const cetak = (mode, pilih, kunci) => {
  const o = [];
  for (const k of modul) {
    const no = k.soal.map((s) => s.no);
    if (pilih && !no.some((n) => pilih.has(n))) continue;
    if (k.tugas === "kata") {
      if (mode === "tanpa") continue;
      o.push(
        `\n## ${NAMA.kata}, no. ${no[0]}-${no.at(-1)}. Isi huruf yang hilang; satu garis = satu huruf.`,
        I.potonganKata(k)
          .map((p) =>
            "teks" in p
              ? p.teks
              : `${p.tampil}${"_".repeat(p.hilang.length)}(${p.no}: ${p.hilang.length} huruf)`,
          )
          .join(""),
      );
      if (kunci)
        o.push(
          I.kataBerlubang(k)
            .map((x, i) => `${no[i]}=${x}`)
            .join(" "),
        );
      continue;
    }
    o.push(`\n## ${NAMA[k.tugas]}, no. ${no[0]}-${no.at(-1)}`);
    if (mode === "dengan") o.push("BAHAN:", bahan(k), "SOAL:");
    for (const s of k.soal) {
      if (pilih && !pilih.has(s.no)) continue;
      o.push(
        `${s.no}. ${s.tanya ?? (mode === "dengan" ? "Pilih tanggapan yang paling tepat untuk kalimat di atas." : "Choose the best response. (Kalimatnya hanya terdengar dan sengaja dibuang.)")}`,
      );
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
  for (const x of j) {
    const k = modul.find((q) => q.soal.some((s) => s.no === x.no));
    if (!k) {
      console.log("nomor asing", x.no);
      continue;
    }
    const i = k.soal.findIndex((s) => s.no === x.no);
    const v = String(x.jawaban).trim();
    if (k.tugas === "kata") {
      const w = I.kataBerlubang(k)[i];
      x.benar = I.nilaiKata(w, v) || v.toLowerCase() === w.toLowerCase();
    } else x.benar = "ABCD".indexOf(v[0]?.toUpperCase()) === k.soal[i].kunci;
  }
  fs.writeFileSync(
    `${D}docs/simulasi-tes/cek/${a[0]}.json`,
    JSON.stringify(j, null, 1),
  );
  const buta = a[0].includes("tanpa");
  for (const x of j)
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
  console.log(`benar ${j.filter((x) => x.benar).length}/${j.length}`);
}
if (cmd === "cek") {
  const c = await import(B + "lib/simulasi/contoh/set-penuh-ibt.ts");
  const s = structuredClone(Object.values(c).find((x) => x?.listening));
  s.id = set;
  delete s.waktu;
  s[bagian][nm] = modul;
  const nama = `${dengar ? "Listening" : "Reading"} ${{ 1: "modul 1", m: "modul 2 mudah", s: "modul 2 sulit" }[b[1]]}`;
  const m = P.periksaSetIbt(s).filter((x) => x.startsWith(nama));
  if (dengar) {
    const hit = {},
      H = { respons: "r", percakapan: "c", pengumuman: "a", kuliah: "t" },
      aw = b[1] === "1" ? "" : b[1];
    for (const k of modul) {
      hit[k.tugas] = (hit[k.tugas] ?? 0) + 1;
      const h = `${aw}${H[k.tugas]}${hit[k.tugas]}.mp3`;
      if (k.audio !== h) m.push(`nama audio ${k.audio} harus ${h}`);
      if (
        k.naskah.some(
          (n) => !["Man", "Woman", "Man 2", "Woman 2"].includes(n.oleh),
        )
      )
        m.push("nama pembicara tidak dikenal");
    }
  }
  const pg = modul.flatMap((k) => (k.tugas === "kata" ? [] : k.soal));
  const pj = pg.filter((s) =>
    s.pilihan.every(
      (p, i) => i === s.kunci || p.length < s.pilihan[s.kunci].length,
    ),
  );
  if (pj.length / pg.length > 0.4)
    m.push(
      `kunci menjadi pilihan terpanjang di ${pj.length} dari ${pg.length} soal (no. ${pj.map((s) => s.no).join(", ")}), paling banyak 40%`,
    );
  const N = m.length;
  console.log(N ? m.map((x) => "- " + x).join("\n") : "BERSIH");
}
