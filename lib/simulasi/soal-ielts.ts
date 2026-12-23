import type { Versi } from "@/lib/simulasi/data";
import type {
  BagianIelts,
  KelompokCocok,
  KelompokDenah,
  KelompokIelts,
  PartBaca,
  PartDengar,
  SetIelts,
  TeksBaca,
} from "@/lib/simulasi/ielts.types";
import { nilaiKetikan, teksBatas } from "@/lib/simulasi/ketik";
import { isiBlok } from "@/lib/simulasi/soal-toeic";
import type { KunciTeks } from "@/lib/simulasi/sorotan";
import type { Blok } from "@/lib/simulasi/toeic.types";
import type { IsiJawaban, Jawaban } from "@/lib/simulasi/ujian";

// Membaca isi satu set IELTS: soal per part dan per kelompok, daftar pilihan
// dan perintahnya, menilai jawaban, dan teks polos bacaannya.

/** Part Reading versi ini. */
export const partReading = (set: SetIelts, versi: Versi): PartBaca[] =>
  versi === "academic" ? set.readingAcademic : set.readingUmum;

export const partIelts = (
  set: SetIelts,
  versi: Versi,
  bagian: BagianIelts,
): (PartDengar | PartBaca)[] =>
  bagian === "listening" ? set.listening : partReading(set, versi);

export const nomorKelompok = (k: KelompokIelts): number[] =>
  k.bentuk === "dua" ? k.no : k.soal.map((s) => s.no);

export const nomorPart = (part: { kelompok: KelompokIelts[] }): number[] =>
  part.kelompok.flatMap(nomorKelompok);

// ── Pilihan dan perintah ─────────────────────────────────────────────────────

const HURUF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const ROMAWI = "i ii iii iv v vi vii viii ix x xi xii".split(" ");

/** Tanda satu pilihan: "iv" di daftar judul, "D" di tempat lain. */
export const tandaPilihan = (k: KelompokIelts, i: number): string =>
  k.bentuk === "cocok" && k.jenis === "Judul" ? ROMAWI[i] : HURUF[i];

/** Daftar pilihan bersama; "" kalau pilihannya hanya huruf (huruf paragraf dan
 * denah). `teks` = teks yang ditanyakan kelompoknya. */
export const daftarPilihan = (
  k: KelompokCocok | KelompokDenah,
  teks?: TeksBaca,
): string[] => {
  if (k.bentuk === "denah") return k.denah.huruf.map(() => "");
  return k.pilihan === "paragraf" ? (teks?.isi.map(() => "") ?? []) : k.pilihan;
};

export const LABEL_BENAR = {
  "True/False": ["True", "False", "Not given"],
  "Yes/No": ["Yes", "No", "Not given"],
} as const;

/** Perintah lengkap di layar. Batas katanya dibuat dari data yang juga dipakai
 * menilai, jadi keduanya tidak bisa berbeda. */
export const perintahKelompok = (
  k: KelompokIelts,
  bagian: BagianIelts,
): string => {
  if (k.bentuk !== "isian") return k.perintah;
  const batas = teksBatas(k.batas);
  return `${k.perintah} ${
    bagian === "listening"
      ? `Write ${batas} for each answer.`
      : `Choose ${batas} from the text for each answer.`
  }`;
};

// ── Penilaian ────────────────────────────────────────────────────────────────

/**
 * Jumlah atau letak jawaban benar di kelompok ini: nomor → benar. Di "pilih
 * dua" tiap huruf benar satu nilai, di nomor mana pun; huruf yang sama dua kali
 * hanya dihitung di nomor pertama.
 */
export const nilaiKelompok = (
  k: KelompokIelts,
  jawaban: Jawaban,
): { no: number; benar: boolean }[] => {
  if (k.bentuk === "dua") {
    const [a, b] = k.no.map((no) => jawaban[no]);
    const kunci: (IsiJawaban | undefined)[] = k.kunci;
    return [
      { no: k.no[0], benar: kunci.includes(a) },
      { no: k.no[1], benar: kunci.includes(b) && a !== b },
    ];
  }
  if (k.bentuk === "isian")
    return k.soal.map((s) => {
      const j = jawaban[s.no];
      return {
        no: s.no,
        benar: typeof j === "string" && nilaiKetikan(j, s, k.batas),
      };
    });
  return k.soal.map((s) => ({ no: s.no, benar: jawaban[s.no] === s.kunci }));
};

/**
 * Yang disimpan setelah satu huruf di "pilih dua" diketuk: huruf yang sudah
 * dipilih dilepas (`isi` null), yang baru mengisi nomor kosong. Null kalau dua
 * huruf lain sudah dipilih.
 */
export const ketukDua = (
  no: [number, number],
  jawaban: Jawaban,
  pilihan: number,
): { no: number; isi: number | null } | null => {
  const ada = no.find((n) => jawaban[n] === pilihan);
  if (ada !== undefined) return { no: ada, isi: null };
  const kosong = no.find((n) => jawaban[n] === undefined);
  return kosong === undefined ? null : { no: kosong, isi: pilihan };
};

export interface SoalDinilai {
  part: number;
  no: number;
  /** Untuk rincian hasil: "Mencocokkan", lalu "Judul" di dalamnya. */
  kelompok: string;
  jenis: string;
  benar: boolean;
}

/** Bentuk soal di rincian hasil. Dibaca dari isinya, tidak ditulis di set. */
const bentukHasil = (
  k: KelompokIelts,
  i: number,
): Pick<SoalDinilai, "kelompok" | "jenis"> => {
  switch (k.bentuk) {
    case "pilihan":
      return { kelompok: "Pilihan ganda", jenis: "Satu jawaban" };
    case "dua":
      return { kelompok: "Pilihan ganda", jenis: "Dua jawaban" };
    case "cocok":
      return { kelompok: "Mencocokkan", jenis: k.jenis };
    case "denah":
      return { kelompok: "Mencocokkan", jenis: "Denah" };
    case "benar":
      return {
        kelompok: `${k.jenis}/Not Given`,
        jenis: LABEL_BENAR[k.jenis][k.soal[i].kunci],
      };
    case "isian":
      return { kelompok: "Isian", jenis: k.jenis };
  }
};

/** Semua soal satu bagian yang sudah dinilai, urut nomor. */
export const soalDinilai = (
  set: SetIelts,
  versi: Versi,
  bagian: BagianIelts,
  jawaban: Jawaban,
): SoalDinilai[] =>
  partIelts(set, versi, bagian).flatMap((p, i) =>
    p.kelompok.flatMap((k) =>
      nilaiKelompok(k, jawaban).map((n, j) => ({
        part: i + 1,
        ...n,
        ...bentukHasil(k, j),
      })),
    ),
  );

// ── Teks bacaan ──────────────────────────────────────────────────────────────

/** Semua tulisan di teksnya, urut seperti di layar; huruf paragrafnya tidak
 * ikut. */
export const potonganTeks = (teks: TeksBaca): string[] => [
  teks.judul,
  ...teks.isi.flatMap((x) => (typeof x === "string" ? [x] : isiBlok(x))),
];

/** Teks polos tempat sorotan dihitung: potongannya disambung baris baru. */
export const teksPolos = (teks: TeksBaca): string =>
  potonganTeks(teks).join("\n");

/** Letak tiap potongan di teks polosnya, untuk menggambar sorotan. */
export const letakPotongan = (
  teks: TeksBaca,
): { teks: string; mulai: number }[] => {
  let mulai = 0;
  return potonganTeks(teks).map((t) => {
    const p = { teks: t, mulai };
    mulai += t.length + 1;
    return p;
  });
};

/** Kunci sorotan satu teks. `part` mulai 1, `teks` indeksnya mulai 0. */
export const kunciTeks = (part: number, teks = 0): KunciTeks =>
  `${part}:${teks}`;

/** Tempat kosong di dalam blok. */
export const jumlahKosong = (isi: Blok[]): number =>
  isiBlok(isi).join(" ").split("___").length - 1;
