import type { SetItp } from "@/lib/simulasi/simulasi.types";

// Pemeriksaan struktur satu set ITP (RENCANA.md bagian 6 nomor 1). Hasilnya
// daftar masalah; set hanya boleh rilis kalau daftarnya kosong. Keberadaan
// file audio diperiksa saat audionya dibuat (Tahap 1d).

/** Jumlah soal tiap rekaman, urut seperti tes asli. */
const REKAMAN = [
  ...Array.from({ length: 30 }, () => ["A", 1] as const),
  ["B", 4],
  ["B", 3],
  ["C", 4],
  ["C", 5],
  ["C", 4],
] as const;
const JUMLAH_RUMPANG = 15;
const JUMLAH_STRUCTURE = 40;
const JUMLAH_READING = 50;
/** Tes resmi sekitar 320–390 kata per bacaan. */
const KATA_BACAAN = [300, 400] as const;
/** Lebih panjang dari ini barisnya harus digulir di desktop. */
const KARAKTER_BARIS = 60;

const polos = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, " ")
    .trim();

const kembar = (xs: string[]) => xs.filter((x, i) => xs.indexOf(x) !== i);

const teksBacaan = (paragraf: string[][]) => paragraf.flat().join(" ");

const BARIS = /\blines?\s+(\d+)/i;

export const periksaSetItp = (set: SetItp): string[] => {
  const masalah: string[] = [];
  const cek = (benar: boolean, pesan: string) => {
    if (!benar) masalah.push(pesan);
  };

  cek(!set.waktu, "Waktu: set rilis harus memakai waktu asli");

  // Listening: 30 + 2 + 3 rekaman, 50 soal
  const bentuk = set.listening.map((r) => `${r.part}${r.soal.length}`);
  const harus = REKAMAN.map(([part, n]) => `${part}${n}`);
  cek(
    bentuk.join() === harus.join(),
    "Listening: susunan rekaman harus A 30×1, B 4+3, C 4+5+4",
  );
  set.listening.forEach((r, i) => {
    cek(!!r.audio && r.naskah.length > 0, `Listening rekaman ${i + 1}: kosong`);
    r.soal.forEach((s) =>
      cek(!!s.tanya && !!s.audio, `Listening ${s.no}: pertanyaan kosong`),
    );
  });

  // Structure: 15 kalimat rumpang, lalu 25 kalimat dengan bagian yang salah
  cek(
    set.structure.length === JUMLAH_STRUCTURE,
    `Structure: ${set.structure.length} soal, harus ${JUMLAH_STRUCTURE}`,
  );
  set.structure.forEach((s, i) => {
    const tipe = i < JUMLAH_RUMPANG ? "rumpang" : "salah";
    cek(s.tipe === tipe, `Structure ${s.no}: harus tipe ${tipe}`);
    if (s.tipe === "rumpang") {
      cek(
        s.kalimat.split("___").length === 2,
        `Structure ${s.no}: harus ada satu ___`,
      );
    } else {
      cek(
        (s.kalimat.match(/\[[^[\]]+\]/g) ?? []).length === 4,
        `Structure ${s.no}: harus ada empat [bagian]`,
      );
      cek(!!s.betul, `Structure ${s.no}: perbaikannya kosong`);
    }
  });

  // Reading: 5 bacaan, 8–11 soal tiap bacaan, total 50
  cek(
    set.reading.length === 5,
    `Reading: ${set.reading.length} bacaan, harus 5`,
  );
  set.reading.forEach((b, i) => {
    const nama = `Reading bacaan ${i + 1}`;
    const kata = teksBacaan(b.paragraf).split(/\s+/).filter(Boolean).length;
    cek(
      kata >= KATA_BACAAN[0] && kata <= KATA_BACAAN[1],
      `${nama}: ${kata} kata, harus ${KATA_BACAAN.join("–")}`,
    );
    cek(
      b.soal.length >= 8 && b.soal.length <= 11,
      `${nama}: ${b.soal.length} soal, harus 8–11`,
    );
    kembar(b.soal.map((s) => polos(s.tanya))).forEach((t) =>
      masalah.push(`${nama}: pertanyaan kembar "${t}"`),
    );
    b.paragraf
      .flat()
      .forEach((baris, n) =>
        cek(
          baris.length <= KARAKTER_BARIS,
          `${nama}: baris ${n + 1} ${baris.length} karakter, paling banyak ${KARAKTER_BARIS}`,
        ),
      );
    const jumlahBaris = b.paragraf.flat().length;
    b.soal.forEach((s) => {
      cek(!!s.tanya, `Reading ${s.no}: pertanyaan kosong`);
      const baris = BARIS.exec(s.tanya);
      if (baris) {
        cek(
          +baris[1] >= 1 && +baris[1] <= jumlahBaris,
          `Reading ${s.no}: baris ${baris[1]} tidak ada`,
        );
        cek(!!s.tanyaHp, `Reading ${s.no}: menyebut baris tanpa versi HP`);
      }
      cek(
        !s.tanyaHp || !BARIS.test(s.tanyaHp),
        `Reading ${s.no}: versi HP masih menyebut baris`,
      );
    });
  });

  // Berlaku di semua bagian: nomor, kunci, pilihan, pembahasan
  const bagian = {
    Listening: set.listening.flatMap((r) => r.soal),
    Structure: set.structure,
    Reading: set.reading.flatMap((b) => b.soal),
  };
  cek(
    bagian.Reading.length === JUMLAH_READING,
    `Reading: ${bagian.Reading.length} soal, harus ${JUMLAH_READING}`,
  );
  Object.entries(bagian).forEach(([nama, soal]) => {
    cek(
      soal.every((s, i) => s.no === i + 1),
      `${nama}: nomor soal tidak urut`,
    );
    soal.forEach((s) => {
      cek([0, 1, 2, 3].includes(s.kunci), `${nama} ${s.no}: kunci salah`);
      cek(!!s.jenis && !!s.bahas, `${nama} ${s.no}: jenis/pembahasan kosong`);
      if ("pilihan" in s) {
        const p = s.pilihan.map((x) => x.trim().toLowerCase());
        cek(
          p.length === 4 && p.every(Boolean) && !kembar(p).length,
          `${nama} ${s.no}: harus empat pilihan yang berbeda`,
        );
        cek(
          s.kenapaSalah.length === 4 &&
            s.kenapaSalah.every((x, k) => (k === s.kunci) === !x.trim()),
          `${nama} ${s.no}: alasan salah harus ada di tiap pengecoh, kosong di kunci`,
        );
      }
    });
    "ABCD".split("").forEach((huruf, k) => {
      const pct = soal.filter((s) => s.kunci === k).length / soal.length;
      cek(
        pct >= 0.15 && pct <= 0.35,
        `${nama}: kunci ${huruf} ${Math.round(pct * 100)}%, harus 15–35%`,
      );
    });
  });

  return [...masalah, ...soalKembarItp([set])];
};

/** Rekaman, kalimat, atau bacaan yang muncul lebih dari sekali antar set. */
export const soalKembarItp = (sets: SetItp[]): string[] =>
  kembar(
    sets.flatMap((s) => [
      ...s.listening.map((r) => polos(r.naskah.map((n) => n.teks).join(" "))),
      ...s.structure.map((q) => polos(q.kalimat)),
      ...s.reading.map((b) => polos(teksBacaan(b.paragraf))),
    ]),
  ).map((t) => `Kembar: "${t.slice(0, 60)}"`);
