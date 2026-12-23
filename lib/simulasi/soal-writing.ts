import type { Versi } from "@/lib/simulasi/data";
import type {
  Grafik,
  SetIelts,
  TugasEsai,
  TugasGrafik,
  TugasSurat,
  WritingAcademic,
  WritingUmum,
} from "@/lib/simulasi/ielts.types";

// Membaca tugas IELTS Writing: kalimat tetapnya, teks lengkapnya untuk penilai,
// dan data grafik sebagai teks.

export type NomorTugas = 1 | 2;
export const TUGAS: NomorTugas[] = [1, 2];

export const MIN_KATA: Record<NomorTugas, number> = { 1: 150, 2: 250 };
export const MENIT_TUGAS: Record<NomorTugas, number> = { 1: 20, 2: 40 };

export const KALIMAT_GRAFIK =
  "Summarise the information by selecting and reporting the main features, and make comparisons where relevant.";
export const KALIMAT_ALAMAT = "You do not need to write any addresses.";
export const KALIMAT_ESAI =
  "Give reasons for your answer and include relevant examples.";

export const kalimatMinimal = (no: NomorTugas) =>
  `Write at least ${MIN_KATA[no]} words.`;
export const kalimatWaktu = (no: NomorTugas) =>
  `You should spend about ${MENIT_TUGAS[no]} minutes on this task.`;

export const tugasWriting = (
  set: SetIelts,
  versi: Versi,
): WritingAcademic | WritingUmum =>
  versi === "academic" ? set.writingAcademic : set.writingUmum;

export type TugasWriting = TugasGrafik | TugasSurat | TugasEsai;

/** Tugas lengkap seperti di layar, untuk penilai. */
export const teksTugas = (t: TugasWriting, no: NomorTugas): string => {
  const isi =
    "grafik" in t
      ? [t.soal, KALIMAT_GRAFIK]
      : "situasi" in t
        ? [
            t.situasi,
            t.perintah,
            ...t.poin.map((p) => `- ${p}`),
            KALIMAT_ALAMAT,
            `Begin your letter: ${t.sapaan}`,
          ]
        : [t.pernyataan, t.tanya, KALIMAT_ESAI];
  return [...isi, kalimatMinimal(no)].join("\n");
};

const NAMA_GRAFIK: Record<Grafik["jenis"], string> = {
  garis: "Line graph",
  batang: "Bar chart",
  lingkaran: "Pie chart",
  tabel: "Table",
};

/** "Line graph: Train and Bus", nama gambarnya untuk pembaca layar. */
export const namaGrafikIelts = ({ jenis, seri }: Grafik): string => {
  const nama = seri.map((s) => s.nama);
  const akhir = nama.pop();
  return `${NAMA_GRAFIK[jenis]}: ${nama.length ? `${nama.join(", ")} and ` : ""}${akhir}`;
};

/** Data grafik sebagai teks: penilai tidak melihat gambarnya. */
export const teksGrafik = (g: Grafik): string =>
  [
    `${NAMA_GRAFIK[g.jenis]}${g.satuan && `, unit: ${g.satuan}`}`,
    [g.namaKategori, ...g.seri.map((s) => s.nama)].join(" | "),
    ...g.kategori.map((k, i) =>
      [k, ...g.seri.map((s) => s.nilai[i])].join(" | "),
    ),
  ].join("\n");

/** Angka dengan satuannya kalau satuannya menempel. Koma ribuan mulai dari
 * 10,000, supaya tahun tetap 1904. */
export const angkaGrafik = (n: number, satuan: string): string =>
  `${n.toLocaleString("en-GB", { useGrouping: "min2" })}${satuan === "%" ? "%" : ""}`;

/** Garis sumbu tegak dari 0: kelipatan bulat, paling banyak lima jarak. */
export const sumbuGrafik = (g: Grafik): number[] => {
  const maks = Math.max(...g.seri.flatMap((s) => s.nilai));
  if (!(maks > 0)) return [0, 1];
  const kasar = maks / 4;
  const pangkat = 10 ** Math.floor(Math.log10(kasar));
  const langkah =
    [1, 2, 2.5, 5, 10].find((n) => n * pangkat >= kasar * (1 - 1e-9))! *
    pangkat;
  const banyak = Math.ceil(maks / langkah - 1e-9);
  return Array.from({ length: banyak + 1 }, (_, i) =>
    // 0.1 × 3 = 0.30000000000000004
    Number((i * langkah).toPrecision(10)),
  );
};

/**
 * Letak nama garis di ujung kanannya: "atas" atau "bawah" per seri, seperti di
 * mock. Null kalau namanya bisa menimpa garis, jadi dipakai keterangan warna:
 * lebih dari dua garis, garis atas menurun, atau garis bawah menaik.
 */
export const letakNama = ({
  jenis,
  seri,
}: Grafik): ("atas" | "bawah")[] | null => {
  if (jenis !== "garis" || seri.length > 2) return null;
  const [a, b] = seri.map(({ nilai }) => ({
    akhir: nilai.at(-1)!,
    naik: nilai.at(-1)! - (nilai.at(-2) ?? nilai.at(-1)!),
  }));
  if (!b) return [a.naik >= 0 ? "atas" : "bawah"];
  const [atas, bawah] = a.akhir >= b.akhir ? [a, b] : [b, a];
  if (atas.naik < 0 || bawah.naik > 0) return null;
  return a === atas ? ["atas", "bawah"] : ["bawah", "atas"];
};
