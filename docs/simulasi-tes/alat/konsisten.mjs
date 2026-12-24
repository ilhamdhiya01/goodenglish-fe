// Uji konsistensi Tahap 3b dan 4b: menilai satu berkas jawaban N kali dengan
// NilaiIeltsService atau NilaiIbtService yang asli, lalu mencetak nilainya.
//
//   node konsisten.mjs <berkas.json> [N=5]
//
// Memakai key Gemini di database lokal dan MEMANGGIL GEMINI SUNGGUHAN: N kali
// jalan = N panggilan berbayar. Kuota token tidak disentuh.
//
// Writing:  {"tugas":"task2","soal":"...","data":"...","jawaban":"..."}
//   tugas: task1-academic (butuh data) | task1-umum | task2
// Speaking: {"soal":[{"part":1,"pertanyaan":"...","detik":20,"rekaman":"a.webm"}]}
//   rekaman: lokasi file, dihitung dari letak berkas.json; hapus kalau tidak
//   dijawab.
// TOEFL iBT: tambahkan "tes":"ibt". Writing: tugas email | discussion.
//   Speaking: {"tes":"ibt","soal":[{"jenis":"ulang","teks":"...","detik":8,"rekaman":"u1.webm"}]}
//   jenis: ulang | wawancara
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const BE = "__BE__";
const [berkas, n = "5"] = process.argv.slice(2);
const kali = Number(n);
if (!berkas || !Number.isInteger(kali) || kali < 1) {
  console.error("Pakai: node konsisten.mjs <berkas.json> [N]");
  process.exit(1);
}
const lokasi = path.resolve(berkas);
const isi = JSON.parse(readFileSync(lokasi, "utf8"));

process.chdir(BE); // .env dibaca dari sini
const require = createRequire(`${BE}/package.json`);
require("dotenv").config({ quiet: true });
const host = new URL(process.env.DATABASE_URL ?? "x://kosong").hostname;
if (!["localhost", "127.0.0.1", "[::1]"].includes(host)) {
  console.error("Berhenti: DATABASE_URL bukan database lokal.");
  process.exit(1);
}

require("ts-node").register({
  transpileOnly: true,
  experimentalResolver: true, // klien Prisma mengimpor "./x.js" untuk x.ts
  project: `${BE}/tsconfig.json`,
});
const { Module } = require("@nestjs/common");
const { NestFactory } = require("@nestjs/core");
const { CommonModule } = require(`${BE}/src/common/common.module.ts`);
const { AiQuotaService } = require(`${BE}/src/modules/ai/ai-quota.service.ts`);
const { SimulasiModule } = require(
  `${BE}/src/modules/simulasi/simulasi.module.ts`,
);
const ibt = isi.tes === "ibt";
const Penilai = ibt
  ? require(`${BE}/src/modules/simulasi/nilai-ibt.service.ts`).NilaiIbtService
  : require(`${BE}/src/modules/simulasi/nilai-ielts.service.ts`)
      .NilaiIeltsService;

class SkripModule {}
Module({ imports: [CommonModule, SimulasiModule] })(SkripModule);

const app = await NestFactory.createApplicationContext(SkripModule, {
  logger: ["error", "warn"],
});
try {
  const kuota = app.get(AiQuotaService, { strict: false });
  kuota.consume = async () => {};
  kuota.refund = async () => {};
  const penilai = app.get(Penilai, { strict: false });
  // MODEL=gemini-3.5-flash-lite: menguji model lain tanpa mengubah setelan Admin.
  if (process.env.MODEL) {
    const { AiSettingsService } = require(
      `${BE}/src/modules/ai/ai-settings.service.ts`,
    );
    const setelan = app.get(AiSettingsService, { strict: false });
    const asli = setelan.active.bind(setelan);
    setelan.active = async () => {
      const aktif = await asli();
      return aktif && { ...aktif, model: process.env.MODEL };
    };
  }
  const akses = {
    tokenId: "konsisten",
    menus: ["SIMULASI"],
    aiDailyLimit: null,
  };

  const speaking = Array.isArray(isi.soal);
  const rekaman = new Map();
  if (speaking)
    isi.soal.forEach((s, i) => {
      if (!s.rekaman) return;
      const buffer = readFileSync(
        path.resolve(path.dirname(lokasi), s.rekaman),
      );
      rekaman.set(i + 1, { buffer, size: buffer.length });
    });

  // Angka yang dibandingkan. iBT: satu nilai per tugas, atau per soal dan
  // rata-rata per jenis di Speaking.
  const angka = (h) => {
    if (!ibt)
      return [...h.kriteria.map((k) => [k.id, k.band]), ["rata-rata", h.band]];
    if (!speaking) return [["nilai", h.nilai]];
    const rata = ["ulang", "wawancara"].flatMap((j) => {
      const n = h.soal
        .filter((s) => isi.soal[s.nomor - 1].jenis === j)
        .map((s) => s.nilai);
      return n.length
        ? [[`rata-rata ${j}`, n.reduce((a, b) => a + b) / n.length]]
        : [];
    });
    return [...h.soal.map((s) => [`no ${s.nomor}`, s.nilai]), ...rata];
  };
  const batas = (id) => (ibt && !id.startsWith("rata") ? 1 : 0.5);

  const hasil = [];
  for (let i = 1; i <= kali; i++) {
    const mulai = Date.now();
    try {
      const h = speaking
        ? await penilai.speaking(akses, isi, rekaman)
        : await penilai.writing(akses, isi);
      hasil.push(h);
      const nilai = angka(h)
        .map(([id, n]) => `${id} ${n}`)
        .join(" · ");
      const detik = ((Date.now() - mulai) / 1000).toFixed(1);
      console.log(`${i}. ${nilai} (${detik} d)`);
      if (i === 1) {
        h.kriteria.forEach((k) => console.log(`   ${k.id}: ${k.catatan}`));
        console.log(`   contoh: ${JSON.stringify(h.contoh)}`);
      }
    } catch (e) {
      console.log(
        `${i}. GAGAL: ${JSON.stringify(e.getResponse?.() ?? e.message)}`,
      );
    }
  }

  if (hasil.length) {
    const selisih = (v) => Math.max(...v) - Math.min(...v);
    console.log("\nSelisih terbesar:");
    let aman = hasil.length === kali;
    angka(hasil[0]).forEach(([id], i) => {
      const d = selisih(hasil.map((h) => angka(h)[i][1]));
      console.log(`  ${id}: ${d.toFixed(2)} (batas ${batas(id)})`);
      if (d > batas(id) + 1e-9) aman = false;
    });
    console.log(
      `\n${aman ? "LULUS" : "TIDAK LULUS"}: ${hasil.length} dari ${kali} berhasil.`,
    );
  }
} finally {
  await app.close();
}
