// Membuat suara landing page dengan model aplikasi (Supertonic).
//
//   node --experimental-strip-types docs/landing/buat-suara.mjs           buat yang belum ada
//   node --experimental-strip-types docs/landing/buat-suara.mjs --semua   buat ulang semuanya
//
// Dijalankan dari root goodenglish-fe, Node 22.15 ke atas. Perlu container lokal
// `goodenglish-be-tts-supertonic-1` (port 8201). File yang tidak dipakai lagi
// hanya disebut, tidak dihapus. Hasilnya berbeda tiap kali dibuat, jadi dengarkan
// lagi yang baru, terutama kata pendek.

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const AKAR = process.cwd();
const KELUAR = join(AKAR, "public/landing/suara");
const TTS = "http://127.0.0.1:8201/speak";
const LAJU = 0.95; // "Normal" di aplikasi

// Supertonic membaca "live" sebagai /laɪv/. Pasangan leave butuh /lɪv/.
// "Dimas" sendirian terdengar "Demis".
const DIBACA = { live: "liv", Dimas: "Deemas" };

// Node tidak mengenal alamat "@/…" dan impor tanpa akhiran.
registerHooks({
  resolve: (alamat, konteks, lanjut) => {
    if (alamat.startsWith("@/"))
      alamat = pathToFileURL(join(AKAR, alamat.slice(2))).href;
    else if (!alamat.startsWith(".") && !alamat.startsWith("file:"))
      return lanjut(alamat, konteks);
    return lanjut(
      /\.\w+$/.test(alamat.replace(/\.constant$/, ""))
        ? alamat
        : `${alamat}.ts`,
      konteks,
    );
  },
});

const { REKAMAN, namaRekaman } = await import(
  pathToFileURL(join(AKAR, "components/features/landing/rekaman.ts")).href
);

mkdirSync(KELUAR, { recursive: true });
const semua = process.argv.includes("--semua");
const daftar = new Map(REKAMAN.map((r) => [`${namaRekaman(r)}.mp3`, r]));
let dibuat = 0;
for (const [file, { teks, suara }] of daftar) {
  if (!semua && existsSync(join(KELUAR, file))) continue;
  const r = await fetch(TTS, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      text: DIBACA[teks] ?? teks,
      voice: suara,
      speed: LAJU,
    }),
  });
  if (!r.ok) throw new Error(`${file}: ${r.status} ${await r.text()}`);
  writeFileSync(join(KELUAR, file), Buffer.from(await r.arrayBuffer()));
  dibuat++;
}
const sisa = readdirSync(KELUAR).filter((f) => !daftar.has(f));
console.log(`${daftar.size} rekaman, ${dibuat} baru dibuat.`);
if (sisa.length) console.log(`Tidak dipakai lagi: ${sisa.join(", ")}`);
