import type { MistakeInput } from "@/lib/types/mistake.types";
import type { LevelId } from "@/lib/types/session.types";

/** Jenis soal → kategori Buku kesalahanku. Yang tidak ada di sini: "Lainnya". */
const KATEGORI: Record<string, string> = {
  Klausa: "aturan-dasar",
  "Kata kerja": "aturan-dasar",
  "Susunan kata": "urutan-kata",
  "Kata benda": "jamak",
  "Kata depan": "preposisi",
};

/** Satu jawaban salah di kalimat rumpang, untuk Buku kesalahanku. */
export const kesalahanRumpang = ({
  kalimat,
  salah,
  betul,
  options,
  soal,
  level,
  refId,
}: {
  /** Tempat kosongnya "___". */
  kalimat: string;
  salah: string;
  betul: string;
  options: string[];
  soal: { jenis: string; bahas: string };
  level: LevelId;
  refId: string;
}): MistakeInput => ({
  source: "Simulasi",
  wrong: kalimat.replace("___", () => salah),
  correct: kalimat.replace("___", () => betul),
  explanation_id: soal.bahas,
  category: KATEGORI[soal.jenis] ?? "kesalahan",
  level,
  refId,
  form: { kind: "mc", prompt: kalimat, options },
});
