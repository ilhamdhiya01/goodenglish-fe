import type { NilaiBagianIbt, NilaiIbt } from "@/lib/simulasi/nilai-ibt";
import {
  kalimatLetak,
  kalimatSebagian,
  type Potong,
  salahTerbanyak,
} from "@/lib/simulasi/saran-ielts";
import { skalaLama } from "@/lib/simulasi/skor-ibt";
import { NAMA_TUGAS_IBT } from "@/lib/simulasi/tampilan-ibt";
import { NAMA_BAGIAN, teksRentang } from "@/lib/simulasi/tampilan-itp";

// Kalimat target dan saran di halaman hasil iBT.

/** Satu kiat per jenis tugas. Yang Academic Talk dari mock. */
const KIAT: Record<string, string> = {
  [NAMA_TUGAS_IBT.kata.nama]:
    "Baca kalimatnya sampai habis dulu, lalu cocokkan jumlah huruf yang hilang.",
  [NAMA_TUGAS_IBT.harian.nama]:
    "Baca pertanyaannya dulu, lalu cari tanggal, tempat, atau permintaannya di teks.",
  [NAMA_TUGAS_IBT.akademik.nama]:
    "Tentukan dulu maksud tiap paragraf, baru jawab soalnya.",
  [NAMA_TUGAS_IBT.respons.nama]:
    "Dengarkan kata pertamanya, karena jawaban yang tepat sering tidak langsung.",
  [NAMA_TUGAS_IBT.percakapan.nama]:
    "Perhatikan masalahnya dan apa yang akan dilakukan pembicaranya.",
  [NAMA_TUGAS_IBT.pengumuman.nama]:
    "Catat waktu, tempat, dan apa yang diminta dari pendengarnya.",
  [NAMA_TUGAS_IBT.kuliah.nama]:
    "Catat dulu garis besarnya sambil mendengarkan.",
};

interface RingkasanIbt {
  /** Satu kalimat di bawah skor. Ujian penuh: padanannya di skala lama, atau
   * letak targetnya di tiap bagian selama skor total belum ada. Null kalau
   * tidak ada yang bisa disebut. */
  kalimat: string | null;
  /** Null kalau semuanya benar. */
  saran: Potong | null;
  /** Nama bagian yang disebut di saran, atau jenis tugasnya di mode per bagian. */
  sorot: string | null;
}

const tinggi = ({ skor }: NilaiBagianIbt) => skor[0] + skor[1];
const salah = (n: NilaiBagianIbt) => n.jumlah - n.benar;

export const ringkasanIbt = (
  { bagian, ai, skor }: NilaiIbt,
  penuh: boolean,
  target: number | null,
): RingkasanIbt => {
  const kalimat =
    penuh && skor
      ? `Setara ${teksRentang(skalaLama(skor))} di skala lama 0–120`
      : target === null
        ? null
        : skor
          ? kalimatLetak(target, skor)
          : penuh
            ? kalimatSebagian(
                target,
                [...bagian, ...ai].flatMap((n) =>
                  n.skor ? [{ bagian: n.bagian, skor: n.skor }] : [],
                ),
              )
            : null;
  // Band terendah, lalu yang paling banyak salah.
  const [n] = [...bagian].sort(
    (a, b) => tinggi(a) - tinggi(b) || salah(b) - salah(a),
  );
  // Mode Writing dan Speaking tidak punya bagian yang dihitung benar.
  const s = n && salahTerbanyak(n);
  if (!s) return { kalimat, saran: null, sorot: null };
  return penuh
    ? {
        kalimat,
        saran: [
          { teks: "Paling cepat naik lewat " },
          { teks: NAMA_BAGIAN[n.bagian].pendek, tebal: true },
          {
            teks: `: ${n.benar} dari ${n.jumlah} benar, paling banyak salah di ${s.kelompok}.`,
          },
        ],
        sorot: n.bagian,
      }
    : {
        kalimat,
        saran: [
          { teks: "Paling banyak salah di " },
          { teks: s.kelompok, tebal: true },
          { teks: `. ${KIAT[s.kelompok]}` },
        ],
        sorot: s.kelompok,
      };
};
