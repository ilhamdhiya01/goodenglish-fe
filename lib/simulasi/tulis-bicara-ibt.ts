import type {
  DiskusiIbt,
  EmailIbt,
  SetIbt,
  SoalSusun,
  TugasBicara,
  TugasTulis,
} from "@/lib/simulasi/ibt.types";
import { hitungKata } from "@/lib/simulasi/ketik";

// Writing dan Speaking TOEFL iBT: nomor soalnya, menilai Build a Sentence, lama
// rekaman, dan teks tugasnya untuk penilai.

// ── Writing ──────────────────────────────────────────────────────────────────

/** Nomor di Writing: 1–10 Build a Sentence, 11 email, 12 diskusi. */
export const NO_EMAIL = 11;
export const NO_DISKUSI = 12;
export const NOMOR_TULIS = Array.from({ length: NO_DISKUSI }, (_, i) => i + 1);

export type TahapTulis = 1 | 2 | 3;

/** Tiap tugas punya jamnya sendiri: tugas ke berapa dari tiga. */
export const tahapTulis = (no: number): TahapTulis =>
  no < NO_EMAIL ? 1 : no === NO_EMAIL ? 2 : 3;

export const TUGAS_TULIS: Record<TahapTulis, TugasTulis> = {
  1: "susun",
  2: "email",
  3: "diskusi",
};

/** Detik per tugas. ETS hanya menyebut 23 menit untuk ketiganya, dan 7 dan 10
 * menit untuk dua yang terakhir. */
const WAKTU_TULIS: [number, number, number] = [6 * 60, 7 * 60, 10 * 60];

/** Milidetik per tugas. */
export const waktuTulisIbt = (set: SetIbt): [number, number, number] => {
  const [a, b, c] = set.waktu?.writing ?? WAKTU_TULIS;
  return [a * 1000, b * 1000, c * 1000];
};

/** Kata paling sedikit di Academic Discussion. */
export const MIN_DISKUSI = 100;

/**
 * Jawaban Build a Sentence disimpan sebagai deret indeks potongannya: "201" =
 * potongan ke-3, ke-1, lalu ke-2. Satu angka per potongan cukup, karena paling
 * banyak tujuh.
 */
export const bacaSusunan = (x: unknown): string | undefined =>
  typeof x === "string" &&
  /^[0-6]{1,7}$/.test(x) &&
  new Set(x).size === x.length
    ? x
    : undefined;

export const potonganDari = (jawaban: unknown): number[] =>
  [...(bacaSusunan(jawaban) ?? "")].map(Number);

/** Kalimat dari urutan ini, tanpa tanda baca penutupnya. */
export const kalimatSusun = (
  { potongan }: Pick<SoalSusun, "potongan">,
  urutan: number[],
): string => urutan.map((i) => potongan[i]).join(" ");

/** Semua kalimat yang benar. Dibandingkan sebagai kalimat, jadi dua potongan
 * yang sama boleh bertukar tempat. */
export const kalimatBenar = (
  s: Pick<SoalSusun, "potongan" | "lain">,
): string[] =>
  [s.potongan.map((_, i) => i), ...(s.lain ?? [])].map((u) =>
    kalimatSusun(s, u),
  );

/** Hanya benar kalau seluruh urutannya benar. */
export const nilaiSusun = (s: SoalSusun, jawaban: unknown): boolean => {
  const urutan = potonganDari(jawaban);
  return (
    urutan.length === s.potongan.length &&
    kalimatBenar(s).includes(kalimatSusun(s, urutan))
  );
};

// ── Kalimat tetap ────────────────────────────────────────────────────────────

export const KALIMAT_EMAIL =
  "Write as much as you can and in complete sentences.";
export const kalimatKelas = (kelas: string) =>
  `Your professor is teaching a class on ${kelas}. Write a post responding to the professor’s question.`;
export const POIN_DISKUSI = [
  "Express and support your opinion",
  "Make a contribution to the discussion in your own words",
];
export const KALIMAT_DISKUSI = `An effective response will contain at least ${MIN_DISKUSI} words.`;

/** Tugasnya sebagai teks, untuk penilai. */
export const teksEmail = ({ situasi, perintah, poin }: EmailIbt): string =>
  [situasi, perintah, ...poin.map((p) => `- ${p}`)].join("\n");

export const teksDiskusi = ({ kelas, dosen, siswa }: DiskusiIbt): string =>
  [
    kalimatKelas(kelas),
    ...[dosen, ...siswa].map((x) => `${x.nama}: ${x.teks}`),
  ].join("\n");

// ── Speaking ─────────────────────────────────────────────────────────────────

/** Rekaman paling lama untuk satu kalimat Listen and Repeat, dalam detik. Sama
 * dengan batas di server (12). */
export const detikUlang = (kalimat: string): number => {
  const n = hitungKata(kalimat);
  return n <= 8 ? 8 : n <= 13 ? 10 : 12;
};
const DETIK_WAWANCARA = 45;

/** Nomor 1–7 Listen and Repeat, sesudahnya Take an Interview. */
export const JUMLAH_ULANG = 7;

export interface SoalBicaraIbt {
  /** 1–7 kalimat, 8–11 pertanyaan; juga nomornya di penilai dan rekaman. */
  no: number;
  tugas: TugasBicara;
  /** Urutan di tugasnya: "Sentence 4 of 7". */
  ke: number;
  dari: number;
  audio: string;
  teks: string;
  konteks: string;
  /** Rekaman berhenti sendiri setelah sekian detik. */
  detik: number;
}

export const soalBicaraIbt = (set: SetIbt): SoalBicaraIbt[] =>
  (["ulang", "wawancara"] as const)
    .flatMap((tugas) => {
      const { konteks, soal } = set.speaking[tugas];
      return soal.map((s, i) => ({
        ...s,
        tugas,
        konteks,
        ke: i + 1,
        dari: soal.length,
        detik:
          tugas === "ulang"
            ? detikUlang(s.teks)
            : (set.waktu?.wawancara ?? DETIK_WAWANCARA),
      }));
    })
    .map((s, i) => ({ ...s, no: i + 1 }));
