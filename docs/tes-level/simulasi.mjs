// Menguji pemilihan soal dan perhitungan rentang dengan orang buatan.
//
//   node --experimental-strip-types docs/tes-level/simulasi.mjs
//
// Dijalankan dari root goodenglish-fe, beberapa detik saja. Yang diuji hanya
// hitungannya. Tingkat soal aslinya baru ketahuan setelah dikerjakan orang.

import { join } from "node:path";
import { pathToFileURL } from "node:url";

const ambil = (f) =>
  import(
    pathToFileURL(join(process.cwd(), "components/features/tes-level", f)).href
  );
const { SOAL } = await ambil("soal.ts");
const { BATAS, hitungRentang, LEVEL, namaRentang, soalBerikut, sulit } =
  await ambil("mesin.ts");

// Angka acak yang sama tiap kali dijalankan.
let benih = 1;
const acak = () => {
  benih = (benih + 0x6d2b79f5) | 0;
  let t = Math.imul(benih ^ (benih >>> 15), 1 | benih);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normal = () =>
  Math.sqrt(-2 * Math.log(1 - acak())) * Math.cos(2 * Math.PI * acak());

/** Perkiraan sebaran pengunjung, A1 sampai C1. */
const SEBARAN = [0.2, 0.3, 0.27, 0.17, 0.06];
const persen = (a, b) => `${((100 * a) / b).toFixed(1)}%`;

/**
 * sd     seberapa jauh tingkat asli tiap soal meleset dari perkiraan
 * geser  semua soal lebih susah (+) atau lebih gampang (-)
 * tebak  peluang menebak benar di soal bacaan dan suara
 * lewat  bagian soal yang dilewati waktu tidak tahu
 * ulang  berapa tes sebelumnya di browser yang sama
 */
const uji = (
  nama,
  { sd = 0.8, geser = 0, tebak = 0.25, lewat = 0, ulang = 0, asal = false },
  orang = 1500,
) => {
  let memuat = 0;
  let jauh = 0;
  let kabur = 0;
  const hasil = {};
  for (let i = 0; i < orang; i++) {
    const asli = new Map(
      SOAL.map((s) => [s.id, sulit(s.level) + geser + sd * normal()]),
    );
    let r = acak();
    let level = 0;
    while (level < 4 && r > SEBARAN[level]) r -= SEBARAN[level++];
    const mampu = BATAS[level] + acak() * (BATAS[level + 1] - BATAS[level]);
    const pernah = new Set();
    let h;
    for (let u = 0; u <= ulang; u++) {
      const jawaban = [];
      while (jawaban.length < 20) {
        const s = soalBerikut(SOAL, jawaban, pernah, acak);
        const tahu =
          !asal && acak() < 1 / (1 + Math.exp(asli.get(s.id) - mampu));
        const untung = acak() < (s.bagian === "b" ? 0.25 : tebak);
        const pilih = tahu ? 0 : acak() < lewat ? null : untung ? 0 : 1;
        jawaban.push({ id: s.id, pilih });
      }
      jawaban.forEach((j) => pernah.add(j.id));
      h = hitungRentang(SOAL, jawaban);
    }
    const n = h.jelas ? namaRentang(h) : "belum kelihatan";
    hasil[n] = (hasil[n] ?? 0) + 1;
    if (!h.jelas) kabur++;
    else if (level >= h.bawah && level <= h.atas) memuat++;
    else if (h.bawah - level >= 2 || level - h.atas >= 2) jauh++;
  }
  const isi = asal
    ? Object.entries(hasil)
        .map(([n, x]) => `${n} ${persen(x, orang)}`)
        .join(", ")
    : `memuat level aslinya ${persen(memuat, orang - kabur)}, meleset 2 level ${persen(jauh, orang - kabur)}, belum kelihatan ${persen(kabur, orang)}`;
  console.log(`${nama}: ${isi}`);
};

console.log(`${SOAL.length} soal, ${LEVEL.join(" ")}`);
uji("Tingkat soal tepat", { sd: 0 });
uji("Tingkat soal meleset acak 0,8", {});
uji("Tingkat soal meleset acak 1,2", { sd: 1.2 });
uji("Semua soal lebih susah 0,7", { geser: 0.7 });
uji("Semua soal lebih gampang 0,7", { geser: -0.7 });
uji("Bacaan dan suara gampang ditebak (45%)", { tebak: 0.45 });
uji("Separuh yang nggak tahu dilewati", { lewat: 0.5 });
uji("Semua yang nggak tahu dilewati", { lewat: 1 });
uji("Tes kedua di browser yang sama", { ulang: 1 });
uji("Tes ketiga di browser yang sama", { ulang: 2 });
uji("Menebak asal", { asal: true }, 3000);
uji("Menebak asal, bacaan dan suara 45%", { asal: true, tebak: 0.45 }, 3000);
