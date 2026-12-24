import type { Jadwal, LangkahDengar } from "@/lib/simulasi/jadwal";
import { type Langkah, WAKTU_ITP } from "@/lib/simulasi/jadwal-itp";
import type {
  Bacaan,
  BagianItp,
  BagianTes,
  SetItp,
} from "@/lib/simulasi/simulasi.types";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import type { Jawaban } from "@/lib/simulasi/ujian";

// Hitungan dan teks untuk layar ujian ITP; sebagian juga dipakai TOEIC.
// Semuanya fungsi murni.

export const HURUF = ["A", "B", "C", "D"] as const;

/** Nama bagian di layar, urut seperti tesnya. `seksi` hanya dipakai ITP. */
export const NAMA_BAGIAN: Record<
  BagianTes,
  { seksi: string; pendek: string; panjang: string }
> = {
  listening: {
    seksi: "Section 1",
    pendek: "Listening",
    panjang: "Listening",
  },
  structure: {
    seksi: "Section 2",
    pendek: "Structure",
    panjang: "Structure & Written Expression",
  },
  reading: { seksi: "Section 3", pendek: "Reading", panjang: "Reading" },
  writing: { seksi: "", pendek: "Writing", panjang: "Writing" },
  speaking: { seksi: "", pendek: "Speaking", panjang: "Speaking" },
};

export interface IsiBagian {
  nama: string;
  isi: string;
  soal: number;
  /** Sebutan `soal` kalau bukan "soal": "tugas" di Writing. */
  satuan?: string;
  menit: number;
  /** Kalau lamanya tidak pasti: "11–14 menit". */
  lama?: string;
}

/** Isi satu set di halaman depan dan halaman set. Sama di semua set rilis
 * (dijaga periksaSetItp), jadi isi soalnya tidak perlu dimuat di sana. */
export const ISI_BAGIAN: Record<BagianItp, IsiBagian> = {
  listening: {
    nama: "Listening Comprehension",
    isi: "30 percakapan pendek, 2 percakapan panjang, 3 kuliah",
    soal: 50,
    menit: WAKTU_ITP.listening / 60,
  },
  structure: {
    nama: "Structure & Written Expression",
    isi: "15 kalimat rumpang, 25 cari bagian yang salah",
    soal: 40,
    menit: WAKTU_ITP.structure / 60,
  },
  reading: {
    nama: "Reading Comprehension",
    isi: "5 bacaan akademik",
    soal: 50,
    menit: WAKTU_ITP.reading / 60,
  },
};

/** "490–500"; satu angka saja kalau batasnya sama. */
export const teksRentang = ([rendah, tinggi]: Rentang): string =>
  rendah === tinggi ? `${rendah}` : `${rendah}–${tinggi}`;

/** Untuk kata di tengah kalimat. */
export const awalKecil = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export const nomorBagian = (set: SetItp, bagian: BagianItp): number[] => {
  if (bagian === "structure") return set.structure.map((s) => s.no);
  return set[bagian].flatMap((x) => x.soal.map((s) => s.no));
};

export const jumlahTerjawab = (nomor: number[], jawaban: Jawaban) =>
  nomor.filter((no) => jawaban[no] !== undefined).length;

/** Indeks soal kosong pertama; soal terakhir kalau semuanya sudah terisi. */
export const kosongPertama = (nomor: number[], jawaban: Jawaban): number => {
  const i = nomor.findIndex((no) => jawaban[no] === undefined);
  return i < 0 ? nomor.length - 1 : i;
};

const detikBulat = (ms: number) => Math.max(0, Math.ceil(ms / 1000));

/** "41:08" */
export const jam = (ms: number): string => {
  const d = detikBulat(ms);
  return `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
};

/** "14 menit 32 detik", untuk dialog keluar. */
export const lamaTepat = (ms: number): string => {
  const d = detikBulat(ms);
  const [m, s] = [Math.floor(d / 60), d % 60];
  return [m && `${m} menit`, (s || !m) && `${s} detik`]
    .filter(Boolean)
    .join(" ");
};

/** "6 menit"; di bawah satu menit "40 detik". */
export const lamaKasar = (ms: number): string => {
  const d = detikBulat(ms);
  return d < 60 ? `${d} detik` : `${Math.floor(d / 60)} menit`;
};

/** Lama satu bagian dalam menit bulat; set contoh kurang dari semenit. */
export const menit = (ms: number) => Math.max(1, Math.round(ms / 60_000));

/**
 * Sisa waktu untuk pembaca layar. Isinya hanya berubah di menit ke-10, 5, dan
 * 1, jadi tidak dibacakan tiap detik.
 */
export const kabarSisa = (ms: number): string => {
  const batas = [1, 5, 10].find((m) => ms <= m * 60_000);
  if (!batas || ms <= 0) return "";
  return batas === 1 ? "1 minute left" : `${batas} minutes left`;
};

/** [13, 14, 15, 18] → "13–15, 18" */
export const rentangNomor = (nomor: number[]): string => {
  const kelompok: number[][] = [];
  [...nomor]
    .sort((a, b) => a - b)
    .forEach((no) => {
      const akhir = kelompok.at(-1);
      if (akhir?.at(-1) === no - 1) akhir.push(no);
      else kelompok.push([no]);
    });
  return kelompok
    .map((k) => (k.length > 1 ? `${k[0]}–${k.at(-1)}` : `${k[0]}`))
    .join(", ");
};

/** Soal yang sedang atau berikutnya ditanyakan; null kalau sudah tidak ada. */
export const soalBerikut = (jadwal: Jadwal, lewat: number): number | null =>
  jadwal.langkah.find((l) => l.selesai > lewat && l.no !== null)?.no ?? null;

/** Yang datang setelah satu jeda, untuk "Next … in 7 seconds". */
export const sesudahJeda = (jadwal: Jadwal, jeda: LangkahDengar): string => {
  const l = jadwal.langkah.find((x) => x.mulai >= jeda.selesai);
  if (!l) return "Section ends";
  if (l.jenis === "petunjuk") return "Next part";
  if (l.no !== null) return "Next question";
  // Percakapan ada di ITP Part B dan TOEIC Part 3.
  return l.part === "B" || l.part === 3 ? "Next conversation" : "Next talk";
};

/** Potongan kalimat Written Expression; `pilihan` = 0–3 untuk yang bergaris. */
export const pecahKalimat = (
  kalimat: string,
): { teks: string; pilihan: 0 | 1 | 2 | 3 | null }[] =>
  kalimat
    .split(/\[([^[\]]+)\]/)
    .map((teks, i) => ({
      teks,
      pilihan: i % 2 ? (((i - 1) / 2) as 0 | 1 | 2 | 3) : null,
    }))
    .filter((p) => p.teks);

/** Potongan teks yang disorot di satu paragraf (barisnya disambung spasi). */
export interface Sorot {
  paragraf: number;
  mulai: number;
  akhir: number;
}

/**
 * Kata yang disebut soal ("The word "brace" in line 10 …"), dicari mulai dari
 * barisnya. Null kalau soalnya tidak mengutip kata, atau katanya tidak ada di
 * bacaan.
 */
export const sorotKata = (bacaan: Bacaan, tanya: string): Sorot | null => {
  const kata = /\b(?:word|phrase|expression)s?\b[^"“]*["“]([^"”]+)["”]/i
    .exec(tanya)?.[1]
    .replace(/[.,;:!?]+$/, "");
  if (!kata) return null;
  const mulaiBaris = Number(/\blines?\s+(\d+)/i.exec(tanya)?.[1] ?? 1);
  const pola = new RegExp(
    `(?<![\\w-])${kata.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`,
    "gi",
  );
  let nomor = 1;
  for (const [paragraf, baris] of bacaan.paragraf.entries()) {
    const lompat = Math.max(0, mulaiBaris - nomor);
    nomor += baris.length;
    if (lompat >= baris.length) continue;
    // Panjang baris-baris sebelumnya, masing-masing dengan satu spasi.
    pola.lastIndex = baris
      .slice(0, lompat)
      .reduce((n, b) => n + b.length + 1, 0);
    const m = pola.exec(baris.join(" "));
    if (m) return { paragraf, mulai: m.index, akhir: pola.lastIndex };
  }
  return null;
};

/** Petunjuk tiap part. Suaranya (petunjuk-a/b/c.mp3) membacakan teks ini. */
export const TEKS_PETUNJUK: Record<Langkah["part"], string> = {
  A: "You will hear short conversations between two people. After each conversation, you will hear a question about it. Each is played once, and the question is not written on the screen. Choose the best answer, A, B, C, or D.",
  B: "You will hear longer conversations. After each conversation, you will hear several questions. Each is played once, and the questions are not written on the screen. Choose the best answer, A, B, C, or D.",
  C: "You will hear several short talks. After each talk, you will hear some questions. Each is played once, and the questions are not written on the screen. Choose the best answer, A, B, C, or D.",
};
