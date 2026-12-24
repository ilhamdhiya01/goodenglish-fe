import type { Jalur, NilaiTugas, TugasAiIbt } from "@/lib/simulasi/data";
import type { BagianIbt, SetIbt } from "@/lib/simulasi/ibt.types";
import type { BagianAi } from "@/lib/simulasi/ielts.types";
import {
  type Hitungan,
  hitungBenar,
  type Letak,
  letakPatokan,
} from "@/lib/simulasi/nilai";
import {
  BAND_AI_IBT_TERUJI,
  bandAiIbt,
  bandIbt,
} from "@/lib/simulasi/skor-ibt";
import { skorTotalIelts } from "@/lib/simulasi/skor-ielts";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { soalDinilaiIbt } from "@/lib/simulasi/soal-ibt";
import { NAMA_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { JUMLAH_ULANG, nilaiSusun } from "@/lib/simulasi/tulis-bicara-ibt";
import {
  bagianUjian,
  type Jawaban,
  jawabanUjian,
  type Mode,
  sudahSelesai,
  type Ujian,
} from "@/lib/simulasi/ujian";

/** Hanya soal berskor. Di `perJenis`, `kelompok` = jenis tugasnya ("Academic
 * Talk") dan `jenis` = "Modul 1" atau "Modul 2". */
export interface NilaiBagianIbt extends Hitungan {
  bagian: BagianIbt;
  jalur: Jalur;
  skor: Rentang;
  /** Letak target terhadap band bagian ini; hanya di mode per bagian. */
  letak: Letak | null;
}

/** Nilai AI satu ujian; tugas yang belum dinilai tidak ada. */
export type NilaiAiIbt = Partial<Pick<NilaiTugas, TugasAiIbt>>;

export interface NilaiBagianAiIbt {
  bagian: BagianAi;
  /** Writing: Build a Sentence, dinilai tanpa AI. */
  susun?: { benar: number; jumlah: number };
  /** Null selama belum dinilai lengkap, atau penilainya belum teruji. */
  skor: Rentang | null;
  letak: Letak | null;
}

export interface NilaiIbt {
  /** Reading dan Listening. */
  bagian: NilaiBagianIbt[];
  /** Writing dan Speaking yang dikerjakan. Ujian lama hanya punya Reading dan
   * Listening. */
  ai: NilaiBagianAiIbt[];
  /** Mode per bagian: band bagian itu. Ujian penuh: rata-rata keempatnya. Null
   * selama band Writing atau Speaking belum ada. */
  skor: Rentang | null;
}

const rata = (n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;

/** Band Writing atau Speaking. `susun` = jumlah benar Build a Sentence. */
export const bandBagianAi = (
  bagian: BagianAi,
  susun: number,
  nilai: NilaiAiIbt,
  teruji = BAND_AI_IBT_TERUJI,
): Rentang | null => {
  if (!teruji) return null;
  const { email, discussion, "speaking-ibt": speaking } = nilai;
  if (bagian === "speaking")
    return speaking
      ? bandAiIbt(
          "speaking",
          speaking.soal.reduce((n, s) => n + s.nilai, 0),
        )
      : null;
  return email && discussion
    ? bandAiIbt("writing", susun + email.nilai + discussion.nilai)
    : null;
};

/** Nilai 0–5 per tugas yang boleh tampil; null selama belum dinilai atau
 * penilainya belum teruji. Listen and Repeat dan Interview: rata-ratanya. */
export const nilaiTugasIbt = (
  { email, discussion, "speaking-ibt": speaking }: NilaiAiIbt,
  teruji = BAND_AI_IBT_TERUJI,
): Record<"email" | "discussion" | "ulang" | "wawancara", number | null> => {
  const bicara = (ulang: boolean) =>
    teruji && speaking
      ? rata(
          speaking.soal
            .filter((s) => s.nomor <= JUMLAH_ULANG === ulang)
            .map((s) => s.nilai),
        )
      : null;
  return {
    email: teruji && email ? email.nilai : null,
    discussion: teruji && discussion ? discussion.nilai : null,
    ulang: bicara(true),
    wawancara: bicara(false),
  };
};

type JalurBagian = Partial<Record<BagianIbt, Jalur>>;

export const nilaiBagianIbt = (
  set: SetIbt,
  bagian: BagianIbt,
  jalur: Jalur,
  jawaban: Jawaban,
  target: number | null = null,
): NilaiBagianIbt => {
  const hitungan = hitungBenar(
    soalDinilaiIbt(set, bagian, jalur, jawaban)
      .filter((s) => !s.tanpaSkor)
      .map(({ no, modul, tugas, benar }) => ({
        kelompok: NAMA_TUGAS_IBT[tugas].nama,
        jenis: `Modul ${modul}`,
        soal: { no },
        benar,
      })),
    jawaban,
  );
  const skor = bandIbt(jalur, hitungan.benar);
  return {
    bagian,
    jalur,
    ...hitungan,
    skor,
    letak: target === null ? null : letakPatokan(target, skor),
  };
};

/** Nilai dari jawaban dan jalur tiap bagian di satu mode. */
export const nilaiJawabanIbt = (
  set: SetIbt,
  mode: Mode,
  jawaban: Partial<Record<BagianIbt | BagianAi, Jawaban>>,
  jalur: JalurBagian,
  target: number | null,
  nilaiAi: NilaiAiIbt = {},
  teruji = BAND_AI_IBT_TERUJI,
): NilaiIbt => {
  const penuh = mode === "penuh";
  // Di mode per bagian patokannya target itu sendiri (RENCANA bagian 4).
  const patokan = penuh ? null : target;
  const urutan = bagianUjian(mode, "ibt") as (BagianIbt | BagianAi)[];
  const bagian = urutan.flatMap((b) =>
    b === "writing" || b === "speaking"
      ? []
      : [nilaiBagianIbt(set, b, jalur[b]!, jawaban[b] ?? {}, patokan)],
  );
  const ai = urutan.flatMap((b): NilaiBagianAiIbt[] => {
    if ((b !== "writing" && b !== "speaking") || !jawaban[b]) return [];
    const isi = jawaban[b];
    const { susun } = set.writing;
    const benar = susun.filter((s) => nilaiSusun(s, isi[s.no])).length;
    const skor = bandBagianAi(b, benar, nilaiAi, teruji);
    return [
      {
        bagian: b,
        ...(b === "writing" && { susun: { benar, jumlah: susun.length } }),
        skor,
        letak: patokan === null || !skor ? null : letakPatokan(patokan, skor),
      },
    ];
  });
  const skor = [...bagian, ...ai].flatMap((n) => (n.skor ? [n.skor] : []));
  return {
    bagian,
    ai,
    skor:
      skor.length < urutan.length
        ? null
        : penuh
          ? skorTotalIelts(skor)
          : skor[0],
  };
};

export const jalurUjian = ({ bagian }: Ujian): JalurBagian => ({
  ...(bagian.reading?.modul?.dua && {
    reading: bagian.reading.modul.dua.jalur,
  }),
  ...(bagian.listening?.modul?.dua && {
    listening: bagian.listening.modul.dua.jalur,
  }),
});

/** Nilai ujian yang semua bagiannya sudah ditutup; selain itu null. */
export const nilaiIbt = (
  set: SetIbt,
  ujian: Ujian,
  target: number | null,
): NilaiIbt | null =>
  set.id === ujian.set && sudahSelesai(ujian)
    ? nilaiJawabanIbt(
        set,
        ujian.mode,
        jawabanUjian(ujian),
        jalurUjian(ujian),
        target,
      )
    : null;
