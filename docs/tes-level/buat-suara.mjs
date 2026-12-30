// Merekam naskah soal dengar tes level dengan model aplikasi (Supertonic).
//
//   node --experimental-strip-types docs/tes-level/buat-suara.mjs           buat yang belum ada
//   node --experimental-strip-types docs/tes-level/buat-suara.mjs --semua   buat ulang semuanya
//
// Dijalankan dari root goodenglish-fe. Perlu container lokal
// `goodenglish-be-tts-supertonic-1` (port 8201), yang ffmpeg-nya dipakai untuk
// menyambung percakapan jadi satu file. Hasilnya berbeda tiap kali dibuat, jadi
// dengarkan lagi yang baru.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const KELUAR = join(process.cwd(), "public/landing/tes-level");
const TTS = "http://127.0.0.1:8201/speak";
const WADAH = "goodenglish-be-tts-supertonic-1";
const JEDA = 0.45; // detik, antara dua orang yang bicara
/** Makin tinggi levelnya, makin dekat ke kecepatan orang bicara. */
const LAJU = [0.9, 0.9, 0.95, 1, 1];
/** Soal yang orang pertamanya pria. Yang kedua selalu suara satunya. */
const PRIA = new Set(
  "a1-d3 a1-d4 a2-d2 a2-d4 a2-d6 b1-d1 b1-d4 b1-d6 b2-d1 b2-d2 b2-d5 c1-d1 c1-d3".split(
    " ",
  ),
);

const { SOAL } = await import(
  pathToFileURL(join(process.cwd(), "components/features/tes-level/soal.ts"))
    .href
);

const ucapkan = async (text, pria, speed) => {
  const r = await fetch(TTS, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      text,
      voice: pria ? "am_michael" : "af_heart",
      speed,
    }),
  });
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  return Buffer.from(await r.arrayBuffer());
};

/** Semua baris jadi satu mp3 yang kecil, supaya ringan di kuota HP. */
const sambung = (baris) => {
  const di = (i) => `/tmp/tes-level-${i}.mp3`;
  baris.forEach((input, i) =>
    execFileSync(
      "docker",
      ["exec", "-i", WADAH, "sh", "-c", `cat > ${di(i)}`],
      {
        input,
      },
    ),
  );
  const saring =
    baris
      .map((_, i) =>
        i < baris.length - 1
          ? `[${i}:a]apad=pad_dur=${JEDA}[s${i}];`
          : `[${i}:a]anull[s${i}];`,
      )
      .join("") +
    baris.map((_, i) => `[s${i}]`).join("") +
    `concat=n=${baris.length}:v=0:a=1,aresample=44100,asetnsamples=1152:p=0`;
  return execFileSync(
    "docker",
    [
      ...["exec", WADAH, "ffmpeg", "-v", "error"],
      ...baris.flatMap((_, i) => ["-i", di(i)]),
      ...["-filter_complex", saring, "-ac", "1", "-b:a", "64k"],
      ...["-map_metadata", "-1", "-f", "mp3", "pipe:1"],
    ],
    { maxBuffer: 16e6 },
  );
};

mkdirSync(KELUAR, { recursive: true });
const semua = process.argv.includes("--semua");
const dengar = SOAL.filter((s) => s.benda.jenis === "suara");
let dibuat = 0;
for (const s of dengar) {
  const file = join(KELUAR, `${s.id}.mp3`);
  if (!semua && existsSync(file)) continue;
  const baris = [];
  for (const [i, teks] of s.benda.naskah.entries())
    baris.push(
      await ucapkan(teks, PRIA.has(s.id) !== (i % 2 === 1), LAJU[s.level]),
    );
  writeFileSync(file, sambung(baris));
  dibuat++;
}
const dipakai = new Set(dengar.map((s) => `${s.id}.mp3`));
const sisa = readdirSync(KELUAR).filter((f) => !dipakai.has(f));
console.log(`${dengar.length} rekaman, ${dibuat} baru dibuat.`);
if (sisa.length) console.log(`Tidak dipakai lagi: ${sisa.join(", ")}`);
