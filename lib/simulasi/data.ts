import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import type { Jawaban, Mode } from "@/lib/simulasi/ujian";

// Bentuk dokumen progres `simulasi` (hasil, nilai AI, dan tujuan), cara membacanya, dan
// cara menggabungkannya dari dua perangkat. Dimuat di semua halaman lewat
// sinkron progres, jadi jangan mengimpor tabel skor atau soal di sini.

export type Tes = "itp" | "toeic" | "ielts" | "ibt";

/** Versi IELTS: Academic atau General Training. Tes lain tidak punya versi. */
export type Versi = "academic" | "umum";

export const adalahVersi = (x: unknown): x is Versi =>
  x === "academic" || x === "umum";

/** Modul 2 iBT Reading dan Listening. */
export type Jalur = "mudah" | "sulit";

export const adalahJalur = (x: unknown): x is Jalur =>
  x === "mudah" || x === "sulit";

export interface HasilSimulasi {
  /** Dari set, mode, dan waktu mulainya: ujian yang sama selalu ber-id sama. */
  id: string;
  tes: Tes;
  set: string;
  mode: Mode;
  /** Selalu ada di IELTS. */
  versi?: Versi;
  /** Selalu ada di iBT, untuk tiap bagian bermodul yang dikerjakan. */
  jalur?: Partial<Record<BagianTes, Jalur>>;
  /** Kapan bagian pertama dimulai dan bagian terakhir ditutup (milidetik). */
  mulai: number;
  selesai: number;
  /** Per bagian yang dikerjakan, untuk membuka pembahasannya lagi. Writing:
   * nomor tugas → tulisannya. Speaking: nomor pertanyaan → lama jawabannya
   * dalam detik; rekamannya tidak pernah ada di sini. */
  jawaban: Partial<Record<BagianTes, Jawaban>>;
  /** Jumlah benar, supaya skornya bisa tampil tanpa memuat soalnya. iBT
   * Writing: hanya Build a Sentence. */
  benar: Partial<Record<BagianTes, number>>;
}

/** Satu panggilan ke penilai AI IELTS. */
export type TugasAi = "writing-1" | "writing-2" | "speaking";
export const SEMUA_TUGAS_AI: TugasAi[] = ["writing-1", "writing-2", "speaking"];

export interface NilaiKriteria {
  /** "task-achievement", "task-response", "coherence", "lexical", "grammar",
   * "fluency", atau "pronunciation". */
  id: string;
  band: number;
  catatan: string;
}

/** Jawaban endpoint penilaian. */
export interface HasilPenilai {
  /** Rata-rata kriterianya, tidak dibulatkan. */
  band: number;
  kriteria: NilaiKriteria[];
  contoh: {
    kutipan: string;
    perbaikan: string;
    potongan: { teks: string; berubah: boolean }[];
    /** Speaking: nomor pertanyaannya. */
    nomor?: number;
  } | null;
  /** Hanya Writing. */
  jumlahKata?: number;
}

interface Dinilai {
  dinilai: number;
  /** Speaking: pertanyaan yang dijawab tetapi rekamannya sudah tidak ada saat
   * dinilai, jadi dinilai seperti tidak dijawab. */
  hilang?: number[];
}
export interface NilaiAi extends HasilPenilai, Dinilai {}

/** Satu panggilan ke penilai AI iBT. */
export type TugasAiIbt = "email" | "discussion" | "speaking-ibt";

/** Kriteria iBT hanya komentar: nilainya satu per tugas, 0–5. */
interface DasarPenilaiIbt extends Pick<HasilPenilai, "contoh"> {
  /** Email: isi, variasi, kesopanan, grammar. Discussion: isi, variasi,
   * sumbangan, grammar. Speaking: pengulangan, isi, kelancaran, bahasa. */
  kriteria: Pick<NilaiKriteria, "id" | "catatan">[];
}
/** Jawaban endpoint penilaian iBT. */
export interface HasilTulisIbt extends DasarPenilaiIbt {
  nilai: number;
  jumlahKata?: number;
}
export interface HasilBicaraIbt extends DasarPenilaiIbt {
  /** Per kalimat dan pertanyaan, bernomor 1–11. */
  soal: { nomor: number; nilai: number }[];
}
export interface NilaiTulisIbt extends HasilTulisIbt, Dinilai {}
export interface NilaiBicaraIbt extends HasilBicaraIbt, Dinilai {}

/** Nilai per tugas dari semua tes. */
export type NilaiTugas = Record<TugasAi, NilaiAi> &
  Record<"email" | "discussion", NilaiTulisIbt> &
  Record<"speaking-ibt", NilaiBicaraIbt>;
export type SemuaTugasAi = keyof NilaiTugas;

/**
 * Id hasil → tugas → nilainya. Terpisah dari `hasil`, karena datang belakangan
 * sedangkan isi hasil tidak boleh berubah.
 */
export type SemuaNilaiAi = Partial<Record<string, Partial<NilaiTugas>>>;

export interface TujuanTersimpan {
  /** Id di daftar tujuan tesnya (simulasi-tujuan.constant.ts). */
  id: string;
  /** Hanya untuk tujuan "isi sendiri"; angka lainnya dibaca dari daftarnya. */
  isi: number | null;
  /** IELTS: versi yang dipilih, untuk tujuan yang membolehkan keduanya. */
  versi?: Versi;
  diubah: number;
}

export interface DataSimulasi {
  hasil: HasilSimulasi[];
  tujuan: Partial<Record<Tes, TujuanTersimpan>>;
  nilaiAi: SemuaNilaiAi;
}

type Objek = Record<string, unknown>;

/** Dokumen apa adanya, termasuk isi dari versi aplikasi yang lebih baru. */
export type DokumenSimulasi = Objek & {
  hasil: (Objek & { id: string })[];
  tujuan: Objek;
  /** Belum ada di dokumen lama. */
  nilaiAi?: Record<string, Objek>;
};

const objek = (x: unknown): x is Objek =>
  !!x && typeof x === "object" && !Array.isArray(x);
const angka = (x: unknown): x is number =>
  typeof x === "number" && Number.isFinite(x);

/** Tanpa jalurnya, soal modul 2 yang dikerjakan tidak diketahui. */
const jalurUtuh = (jawaban: Objek, jalur: unknown): boolean =>
  ["reading", "listening"].every(
    (b) => !(b in jawaban) || (objek(jalur) && adalahJalur(jalur[b])),
  );

const hasilUtuh = (x: unknown): x is HasilSimulasi =>
  objek(x) &&
  [x.id, x.tes, x.set, x.mode].every((s) => typeof s === "string") &&
  angka(x.mulai) &&
  angka(x.selesai) &&
  objek(x.jawaban) &&
  objek(x.benar) &&
  (x.tes !== "ielts" || adalahVersi(x.versi)) &&
  (x.tes !== "ibt" || jalurUtuh(x.jawaban, x.jalur));

const tujuanUtuh = (x: unknown): x is TujuanTersimpan =>
  objek(x) &&
  typeof x.id === "string" &&
  (x.isi === null || angka(x.isi)) &&
  angka(x.diubah);

const kriteriaUtuh = (x: unknown): x is NilaiKriteria =>
  objek(x) &&
  typeof x.id === "string" &&
  angka(x.band) &&
  typeof x.catatan === "string";

const contohUtuh = (x: unknown): boolean =>
  x === null ||
  (objek(x) &&
    typeof x.kutipan === "string" &&
    typeof x.perbaikan === "string" &&
    Array.isArray(x.potongan) &&
    x.potongan.every((p) => objek(p) && typeof p.teks === "string"));

/** Bentuk jawaban penilai yang bisa dipakai. */
export const penilaiUtuh = (x: unknown): x is HasilPenilai =>
  objek(x) &&
  angka(x.band) &&
  Array.isArray(x.kriteria) &&
  x.kriteria.length > 0 &&
  x.kriteria.every(kriteriaUtuh) &&
  contohUtuh(x.contoh);

const nol5 = (x: unknown): boolean => angka(x) && x >= 0 && x <= 5;

const dasarIbtUtuh = (x: unknown): x is Objek =>
  objek(x) &&
  Array.isArray(x.kriteria) &&
  x.kriteria.length > 0 &&
  x.kriteria.every(
    (k) =>
      objek(k) && typeof k.id === "string" && typeof k.catatan === "string",
  ) &&
  contohUtuh(x.contoh);

export const tulisIbtUtuh = (x: unknown): x is HasilTulisIbt =>
  dasarIbtUtuh(x) && nol5(x.nilai);

export const bicaraIbtUtuh = (x: unknown): x is HasilBicaraIbt =>
  dasarIbtUtuh(x) &&
  Array.isArray(x.soal) &&
  x.soal.length > 0 &&
  x.soal.every((s) => objek(s) && angka(s.nomor) && nol5(s.nilai));

const UTUH_IBT: Record<TugasAiIbt, (x: unknown) => boolean> = {
  email: tulisIbtUtuh,
  discussion: tulisIbtUtuh,
  "speaking-ibt": bicaraIbtUtuh,
};

const nilaiUtuh = ([tugas, x]: [string, unknown]): boolean =>
  (tugas in UTUH_IBT ? UTUH_IBT[tugas as TugasAiIbt](x) : penilaiUtuh(x)) &&
  angka((x as Objek).dinilai);

/** Yang bisa ditampilkan versi ini. Hanya untuk dibaca: yang disimpan lagi
 * harus dokumennya (bacaDokumen), supaya isi yang tidak dikenal tetap ada. */
export const bacaData = (x: unknown): DataSimulasi => {
  const d = bacaDokumen(x);
  return {
    hasil: (d.hasil as unknown[]).filter(hasilUtuh),
    tujuan: Object.fromEntries(
      Object.entries(d.tujuan).filter(([, t]) => tujuanUtuh(t)),
    ),
    nilaiAi: Object.fromEntries(
      Object.entries(d.nilaiAi ?? {}).map(([id, x]) => [
        id,
        Object.fromEntries(Object.entries(x).filter(nilaiUtuh)),
      ]),
    ),
  };
};

export const bacaDokumen = (x: unknown): DokumenSimulasi => {
  const { nilaiAi, ...d } = objek(x) ? x : {};
  return {
    ...d,
    ...(objek(nilaiAi) && {
      nilaiAi: Object.fromEntries(
        Object.entries(nilaiAi).filter((e): e is [string, Objek] =>
          objek(e[1]),
        ),
      ),
    }),
    hasil: Array.isArray(d.hasil)
      ? d.hasil.filter((h) => objek(h) && typeof h.id === "string")
      : [],
    tujuan: objek(d.tujuan) ? d.tujuan : {},
  };
};

const diubah = (t: unknown) => (objek(t) && angka(t.diubah) ? t.diubah : 0);

const dinilai = (n: unknown) =>
  objek(n) && angka(n.dinilai) ? n.dinilai : Infinity;

/** Per hasil dan per tugas. Kalau dua perangkat sama-sama menilai, yang lebih
 * dulu dipakai, jadi hasilnya sama dari arah mana pun digabung. */
const gabungNilai = (
  sini: Record<string, Objek>,
  server: Record<string, Objek>,
): Record<string, Objek> => {
  const semua = { ...sini, ...server };
  for (const [id, m] of Object.entries(sini)) {
    const t = server[id];
    if (!t) continue;
    semua[id] = { ...m, ...t };
    for (const [tugas, n] of Object.entries(m))
      if (dinilai(n) < dinilai(t[tugas])) semua[id][tugas] = n;
  }
  return semua;
};

/**
 * Gabungan dua perangkat: semua hasil dari kedua sisi menurut id (isinya tidak
 * pernah berubah), nilai AI per hasil dan per tugas, dan per tes tujuan yang
 * terakhir diubah. Isi lain yang tidak dikenal versi ini diambil dari server:
 * perangkat ini tidak mungkin mengubahnya.
 */
export const gabungSimulasi = (
  sini: unknown,
  server: unknown,
): DokumenSimulasi => {
  const m = bacaDokumen(sini);
  const t = bacaDokumen(server);
  const ada = new Set(t.hasil.map((h) => h.id));
  const tujuan = { ...m.tujuan, ...t.tujuan };
  for (const [tes, x] of Object.entries(m.tujuan))
    if (diubah(x) > diubah(t.tujuan[tes])) tujuan[tes] = x;
  const adaNilai = m.nilaiAi || t.nilaiAi;
  return {
    ...m,
    ...t,
    hasil: [...t.hasil, ...m.hasil.filter((h) => !ada.has(h.id))],
    tujuan,
    ...(adaNilai && { nilaiAi: gabungNilai(m.nilaiAi ?? {}, t.nilaiAi ?? {}) }),
  };
};
