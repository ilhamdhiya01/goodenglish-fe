import type { HasilPenilai, NilaiKriteria } from "@/lib/simulasi/data";
import { hitungKata } from "@/lib/simulasi/ketik";
import type { Penilai } from "@/stores/usePenilaianStore";

// Pengganti endpoint penilaian IELTS di app/dev/simulasi. Isinya seperti mock
// IeltsNilai, dan bentuknya sama dengan jawaban server.

const kriteria = (
  ...isi: [id: string, band: number, catatan: string][]
): NilaiKriteria[] => isi.map(([id, band, catatan]) => ({ id, band, catatan }));

const nilai = (
  k: NilaiKriteria[],
  contoh: HasilPenilai["contoh"],
  jumlahKata?: number,
): HasilPenilai => ({
  band: k.reduce((n, x) => n + x.band, 0) / k.length,
  kriteria: k,
  contoh,
  ...(jumlahKata !== undefined && { jumlahKata }),
});

const contoh = (
  kutipan: string,
  potongan: [teks: string, berubah?: true][],
  nomor?: number,
): HasilPenilai["contoh"] => ({
  kutipan,
  perbaikan: potongan.map(([t]) => t).join(" "),
  potongan: potongan.map(([teks, berubah]) => ({ teks, berubah: !!berubah })),
  ...(nomor && { nomor }),
});

const task1 = (kata: number) =>
  nilai(
    kriteria(
      [
        "task-achievement",
        5.5,
        "Dua garis sudah dibandingkan, tetapi angka tahun 2025 tidak disebut.",
      ],
      [
        "coherence",
        5.5,
        "Paragraf ketiga langsung ke data tanpa kalimat penghubung.",
      ],
      ["lexical", 6, "Kata untuk tren sudah bervariasi: rose, fell steadily."],
      ["grammar", 5.5, "Kalimat majemuk masih sedikit."],
    ),
    contoh(
      "In 1995, more than half of commuters took the bus, compared with only 22 percent who went by train.",
      [
        ["In 1995, more than half of commuters took the bus,"],
        ["while", true],
        ["only 22 percent went by train."],
        ["By 2025, this had reversed.", true],
      ],
    ),
    kata,
  );

const task2 = (kata: number) =>
  nilai(
    kriteria(
      [
        "task-response",
        6,
        "Pendapatmu jelas, tetapi alasan keduanya belum diberi contoh.",
      ],
      [
        "coherence",
        5.5,
        "Gagasan sudah jelas, tetapi kalimat antar paragraf belum tersambung.",
      ],
      ["lexical", 6, "Kosakatanya cukup, tetapi kata good terlalu sering."],
      ["grammar", 6, "Kalimatnya benar, tetapi kebanyakan pendek."],
    ),
    contoh("Many people work at home. It is good for them.", [
      ["Many people work at home,"],
      ["which gives them more time with their families.", true],
    ]),
    kata,
  );

const kosong = (task: "task-achievement" | "task-response") =>
  nilai(
    kriteria(
      ...[task, "coherence", "lexical", "grammar"].map(
        (id): [string, number, string] => [id, 0, "Soal ini tidak dijawab."],
      ),
    ),
    null,
    0,
  );

const speaking = () =>
  nilai(
    kriteria(
      ["fluency", 6, "Bicaramu lancar, tetapi sering berhenti mencari kata."],
      ["lexical", 6, "Kata tentang tempat sudah bervariasi."],
      ["grammar", 6, "Bentuk lampau kadang tertukar dengan bentuk sekarang."],
      ["pronunciation", 6.5, "Mudah dipahami, hanya akhiran -ed kurang jelas."],
    ),
    contoh(
      "Last year I go to the harbour with my friend.",
      [["Last year I"], ["went", true], ["to the harbour with my friend."]],
      1,
    ),
  );

/** Kode kesalahan yang bisa dicoba lewat &ai=. */
const GAGAL: Record<string, string> = {
  habis: "ai_quota_exceeded",
  gagal: "ai_failed",
};

/** `keadaan`: "habis", "gagal", "lama" (tidak selesai), selain itu berhasil. */
export const penilaiTiruan = (keadaan = ""): Penilai => {
  const jawab = async (isi: HasilPenilai) => {
    await new Promise((ok) =>
      setTimeout(ok, keadaan === "lama" ? 3_600_000 : 1500),
    );
    const kode = GAGAL[keadaan];
    if (kode)
      throw {
        response: { status: 429, data: { errors: [{ message: kode }] } },
      };
    return { data: isi };
  };
  return {
    writing: ({ tugas, jawaban }) => {
      const kata = hitungKata(jawaban);
      if (tugas === "task2")
        return jawab(kata ? task2(kata) : kosong("task-response"));
      return jawab(kata ? task1(kata) : kosong("task-achievement"));
    },
    speaking: () => jawab(speaking()),
  };
};
