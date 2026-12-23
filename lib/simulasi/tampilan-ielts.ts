import type { TugasAi, Versi } from "@/lib/simulasi/data";
import type {
  BagianAi,
  BagianIelts,
  KelompokIelts,
  PartBaca,
  PartDengar,
  TeksBaca,
} from "@/lib/simulasi/ielts.types";
import type { TahapIelts } from "@/lib/simulasi/jadwal-ielts";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import {
  daftarPilihan,
  LABEL_BENAR,
  nomorPart,
  tandaPilihan,
} from "@/lib/simulasi/soal-ielts";
import { type IsiBagian, jam, teksRentang } from "@/lib/simulasi/tampilan-itp";
import type { IsiJawaban } from "@/lib/simulasi/ujian";

// Teks untuk layar IELTS.

export const NAMA_VERSI: Record<Versi, string> = {
  academic: "Academic",
  umum: "General Training",
};

const LISTENING: IsiBagian = {
  nama: "Listening",
  isi: "4 rekaman, termasuk 2 menit untuk memeriksa",
  soal: 40,
  menit: 32,
};

const SPEAKING: IsiBagian = {
  nama: "Speaking",
  isi: "Wawancara, bicara 2 menit, diskusi",
  soal: 3,
  satuan: "bagian",
  menit: 14,
  lama: "11–14 menit",
};
const TULIS = { soal: 2, satuan: "tugas", menit: 60 };

/** Isi satu set di halaman depan dan halaman set, sama di semua set rilis
 * (dijaga periksaSetIelts). Lama Listening sebenarnya mengikuti audionya,
 * 30–36 menit. */
export const ISI_BAGIAN_IELTS: Record<
  Versi,
  Record<BagianIelts | BagianAi, IsiBagian>
> = {
  academic: {
    listening: LISTENING,
    reading: {
      nama: "Academic Reading",
      isi: "3 teks panjang",
      soal: 40,
      menit: 60,
    },
    writing: {
      ...TULIS,
      nama: "Academic Writing",
      isi: "Jelaskan grafik, lalu tulis esai",
    },
    speaking: SPEAKING,
  },
  umum: {
    listening: LISTENING,
    reading: {
      nama: "General Training Reading",
      isi: "Teks pendek, 2 teks dunia kerja, 1 teks panjang",
      soal: 40,
      menit: 60,
    },
    writing: {
      ...TULIS,
      nama: "General Training Writing",
      isi: "Tulis surat, lalu tulis esai",
    },
    speaking: SPEAKING,
  },
};

/** Kalimat ketiga di "aturan" halaman set. */
export const aturanAi = (teruji: boolean) =>
  teruji
    ? "Writing dan Speaking dinilai AI, jadi hasilnya perkiraan."
    : "Writing dan Speaking mendapat catatan AI, belum ada skornya.";

/** "6,5–7" */
export const teksBand = (r: Rentang): string =>
  teksRentang(r).replaceAll(".", ",");

/** Sisi kotak huruf di denah, dalam satuan viewBox-nya. */
export const SISI_HURUF = 34;

/** Tab di halaman catatan AI. */
export const NAMA_TUGAS: Record<TugasAi, string> = {
  "writing-1": "Part 1",
  "writing-2": "Part 2",
  speaking: "Speaking",
};

/** Nama kriteria penilai: resminya, dan yang pendek untuk rincian hasil. */
export const NAMA_KRITERIA: Record<string, { resmi: string; pendek: string }> =
  {
    "task-achievement": { resmi: "Task Achievement", pendek: "Isi" },
    "task-response": { resmi: "Task Response", pendek: "Isi" },
    coherence: { resmi: "Coherence and Cohesion", pendek: "Susunan" },
    lexical: { resmi: "Lexical Resource", pendek: "Kosakata" },
    grammar: { resmi: "Grammatical Range and Accuracy", pendek: "Grammar" },
    fluency: { resmi: "Fluency and Coherence", pendek: "Kelancaran" },
    pronunciation: { resmi: "Pronunciation", pendek: "Pelafalan" },
  };

// ── Layar ujian ──────────────────────────────────────────────────────────────

/** "Questions 1–5", atau "Question 16" kalau hanya satu. */
export const judulNomor = (nomor: number[]): string =>
  nomor.length > 1
    ? `Questions ${nomor[0]}–${nomor.at(-1)}`
    : `Question ${nomor[0]}`;

/** Baris di atas soal, hanya di desktop. Kumpulan pengumuman dihitung sebagai
 * beberapa teks. */
export const petunjukPart = (part: PartDengar | PartBaca): string => {
  const nomor = nomorPart(part);
  const soal = judulNomor(nomor).toLowerCase();
  if (!("teks" in part)) return `Listen and answer ${soal}.`;
  const banyak =
    part.teks.length > 1 ||
    (part.teks[0].isi.length > 1 &&
      part.teks[0].isi.every((x) => typeof x !== "string"));
  return `Read the ${banyak ? "texts" : "text"} and answer ${soal}.`;
};

const TEBAL_BATAS =
  /(NO MORE THAN (?:ONE WORD|TWO WORDS|THREE WORDS)(?: AND\/OR A NUMBER)?|ONE WORD (?:ONLY|AND\/OR A NUMBER)|\bTWO\b)/;
const TEBAL_BENAR = /\b(True|False|Not given|Yes|No)\b/;

/** Perintah yang dipotong di batas kata dan nama pilihannya, yang ditulis
 * tebal. */
export const pecahPerintah = (
  k: KelompokIelts,
  perintah: string,
): { teks: string; tebal: boolean }[] =>
  perintah
    .split(k.bentuk === "benar" ? TEBAL_BENAR : TEBAL_BATAS)
    .map((teks, i) => ({ teks, tebal: i % 2 === 1 }))
    .filter((p) => p.teks);

/** Huruf paragraf yang sedikit memakai deretan tombol, bukan Select. */
export const pakaiTombolHuruf = (k: KelompokIelts, teks?: TeksBaca): boolean =>
  k.bentuk === "cocok" &&
  k.pilihan === "paragraf" &&
  daftarPilihan(k, teks).length <= 4;

/** Reading di HP: panelnya hanya memuat soal yang terbuka, bukan satu
 * kelompok. */
export const satuPerSatu = (k: KelompokIelts, teks?: TeksBaca): boolean =>
  k.bentuk === "pilihan" ||
  k.bentuk === "dua" ||
  k.bentuk === "benar" ||
  pakaiTombolHuruf(k, teks);

/** Lanjutan judul panel soal di HP: "True, False, Not given". Kosong kalau
 * perintahnya tertulis utuh di dalam panel. */
export const ringkasPerintah = (k: KelompokIelts, teks?: TeksBaca): string => {
  if (k.bentuk === "benar") return LABEL_BENAR[k.jenis].join(", ");
  return pakaiTombolHuruf(k, teks) && /^[^.?]*[.?]$/.test(k.perintah)
    ? k.perintah.replace(/( the following)?[.?]$/, "")
    : "";
};

/** Jawaban yang tertulis di panel yang ditutup. */
export const teksJawaban = (
  k: KelompokIelts,
  isi: IsiJawaban | undefined,
): string => {
  if (isi === undefined || typeof isi === "string") return isi ?? "";
  return k.bentuk === "benar"
    ? LABEL_BENAR[k.jenis][isi]
    : tandaPilihan(k, isi);
};

/** Tulisan di samping bola suara. `part` = part yang sedang terbuka: kalau
 * audionya sedang di part lain, itu disebut. */
export const kabarAudio = (
  tahap: TahapIelts,
  part: number,
): { judul: string; ket?: string } => {
  const lain = tahap.part !== part;
  if (tahap.jenis === "putar")
    return { judul: `Playing${lain ? ` Part ${tahap.part}` : ""}, once only` };
  const [a, b] = tahap.nomor;
  const soal = `questions ${a}–${b}`;
  const sisa = jam(tahap.sisa);
  if (tahap.jenis === "baca")
    return {
      judul: lain ? `Read ${soal}` : "Read the questions",
      ket: `The recording starts in ${sisa}`,
    };
  return {
    judul: lain && !tahap.akhir ? `Check ${soal}` : "Check your answers",
    ket: tahap.akhir
      ? `Listening ends in ${sisa}`
      : `Part ${tahap.part + 1} starts in ${sisa}`,
  };
};
