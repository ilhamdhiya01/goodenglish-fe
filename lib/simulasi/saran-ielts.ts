import type { NilaiAi } from "@/lib/simulasi/data";
import type { BagianIelts } from "@/lib/simulasi/ielts.types";
import { type Letak, letakPatokan } from "@/lib/simulasi/nilai";
import type {
  NilaiAiUjian,
  NilaiBagianIelts,
  NilaiIelts,
} from "@/lib/simulasi/nilai-ielts";
import type { BagianTes } from "@/lib/simulasi/simulasi.types";
import type { Rentang } from "@/lib/simulasi/skor-itp";
import { awalKecil, NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";

// Kalimat target dan saran di halaman hasil IELTS. Yang dipakai hanya band yang
// boleh tampil: selama penilai AI belum teruji berarti Listening dan Reading.

/** Kalimat yang sebagian katanya ditulis tebal. */
export type Potong = { teks: string; tebal?: boolean }[];

export const koma = (n: number) => n.toLocaleString("id-ID");

/** "Listening", "Listening dan Reading", "Listening, Reading, dan Writing" */
export const sebutkan = (nama: string[]): string =>
  nama.length < 3
    ? nama.join(" dan ")
    : `${nama.slice(0, -1).join(", ")}, dan ${nama.at(-1)}`;

// ── Salah terbanyak ──────────────────────────────────────────────────────────

export interface SalahTerbanyak {
  kelompok: string;
  jenis: string;
  benar: number;
  jumlah: number;
}

const banyak = (x: { benar: number; jumlah: number }) => x.jumlah - x.benar;

/** Kelompok soal dengan salah terbanyak, lalu jenis dengan salah terbanyak di
 * dalamnya. Null kalau semuanya benar. */
export const salahTerbanyak = ({
  perJenis,
}: Pick<NilaiBagianIelts, "perJenis">): SalahTerbanyak | null => {
  const jumlah = (kelompok: string) =>
    perJenis
      .filter((j) => j.kelompok === kelompok)
      .reduce((n, j) => n + banyak(j), 0);
  const terbanyak = [...perJenis].sort(
    (a, b) =>
      jumlah(b.kelompok) - jumlah(a.kelompok) ||
      // Kelompok yang sama banyaknya tidak boleh tercampur.
      perJenis.findIndex((j) => j.kelompok === a.kelompok) -
        perJenis.findIndex((j) => j.kelompok === b.kelompok) ||
      banyak(b) - banyak(a),
  )[0];
  return terbanyak && banyak(terbanyak) ? terbanyak : null;
};

const NAMA_COCOK: Record<string, string> = {
  Judul: "mencocokkan judul",
  Informasi: "mencocokkan informasi",
  Nama: "mencocokkan nama",
  "Akhir kalimat": "melengkapi akhir kalimat",
  "Kotak kata": "ringkasan dengan daftar kata",
  Pernyataan: "mencocokkan pernyataan",
  Denah: "denah",
};
const KIAT_COCOK: Record<string, string> = {
  Judul: "Baca kalimat pertama dan terakhir tiap paragraf dulu.",
  Informasi:
    "Cari maksud yang sama, karena kata di soal jarang sama dengan kata di teks.",
  Nama: "Cari dulu tiap nama di teks, lalu baca pendapat di dekatnya.",
  "Akhir kalimat":
    "Pilih akhir yang sesuai dengan isi teks, bukan yang hanya enak dibaca.",
  "Kotak kata":
    "Tentukan dulu yang dibutuhkan: kata benda, kata kerja, atau kata sifat.",
  Pernyataan:
    "Baca daftar pilihannya sebelum mencari jawabannya, karena katanya biasanya diganti dengan kata lain.",
  Denah: "Cari titik awal dan arah utaranya sebelum audio mulai.",
};

/** Nama jenis soal di tengah kalimat, dan satu kiat untuknya. */
export const jenisIelts = (
  bagian: BagianIelts,
  { kelompok, jenis }: Pick<SalahTerbanyak, "kelompok" | "jenis">,
): { nama: string; kiat: string } => {
  if (kelompok === "Mencocokkan")
    return { nama: NAMA_COCOK[jenis], kiat: KIAT_COCOK[jenis] };
  if (kelompok === "Pilihan ganda")
    return jenis === "Dua jawaban"
      ? {
          nama: "pilihan ganda dua jawaban",
          kiat: "Kedua jawaban dinilai sendiri-sendiri, jadi isi dua-duanya.",
        }
      : {
          nama: "pilihan ganda",
          kiat:
            bagian === "listening"
              ? "Baca semua pilihannya sebelum audio mulai. Pilihan yang salah sering ikut disebut."
              : "Cari dulu bagian teks yang membahasnya, baru bandingkan pilihannya.",
        };
  if (kelompok === "Isian")
    return {
      nama:
        jenis === "Jawaban singkat"
          ? "jawaban singkat"
          : `isian ${awalKecil(jenis)}`,
      kiat:
        bagian === "listening"
          ? "Tebak dulu jenis katanya sebelum audio mulai, lalu periksa ejaan dan jumlah katanya."
          : "Salin katanya persis dari teks, lalu periksa jumlah katanya.",
    };
  // "True/False/Not Given" atau "Yes/No/Not Given".
  return {
    nama: kelompok,
    kiat: `Kalau teks tidak membahasnya sama sekali, jawabannya Not given, bukan ${kelompok.split("/")[1]}.`,
  };
};

// ── Target ───────────────────────────────────────────────────────────────────

/** Letak satu band terhadap target, juga dipakai iBT. */
export const kalimatLetak = (target: number, skor: Rentang): string =>
  ({
    bawah: `Target ${koma(target)} tercapai`,
    dalam: "Batas atasnya menyentuh target",
    atas: `Kurang sekitar ${koma(target - skor[1])} band dari target`,
  })[letakPatokan(target, skor)];

const ANGKA = ["", "Satu", "Dua", "Tiga", "Empat"];
const AKHIR: Record<Letak, string> = {
  bawah: "sudah tercapai",
  dalam: "belum pasti",
  atas: "belum tercapai",
};

/** Teks di bawah satu bagian: "Target 6 belum pasti tercapai". */
export const kabarTarget = (target: number, letak: Letak): string =>
  `Target ${koma(target)} ${{ bawah: "tercapai", dalam: "belum pasti tercapai", atas: "belum tercapai" }[letak]}`;

const PER_LETAK = ["bawah", "dalam", "atas"] as const;

/** Sebagian band belum ada: hanya bagian yang sudah ada yang disebut. "Target
 * 6,5: Listening sudah tercapai, Reading belum pasti". Juga dipakai iBT. */
export const kalimatSebagian = (
  target: number,
  ada: { bagian: BagianTes; skor: Rentang }[],
): string | null => {
  const isi = PER_LETAK.flatMap((l) => {
    const xs = ada.filter((x) => letakPatokan(target, x.skor) === l);
    return xs.length
      ? [`${sebutkan(xs.map((x) => NAMA_BAGIAN[x.bagian].pendek))} ${AKHIR[l]}`]
      : [];
  });
  return isi.length ? `Target ${koma(target)}: ${isi.join(", ")}` : null;
};

// ── Gabungannya ──────────────────────────────────────────────────────────────

interface RingkasanIelts {
  /** Satu kalimat di bawah skor; null kalau tanpa target. */
  kalimat: string | null;
  saran: Potong | null;
  /** Bagian yang disebut di saran, atau kelompok soalnya di mode per bagian. */
  sorot: string[];
}

/** Catatan AI yang nilainya paling rendah. */
const catatanTerendah = (nilai: (NilaiAi | undefined)[]): string => {
  const kriteria = nilai
    .flatMap((n) => (n ? [n] : []))
    .sort((a, b) => a.band - b.band)[0].kriteria;
  return [...kriteria].sort((a, b) => a.band - b.band)[0].catatan;
};

export const ringkasanIelts = (
  nilai: NilaiIelts,
  penuh: boolean,
  { target, tiapBagian }: { target: number | null; tiapBagian?: boolean },
  nilaiAi: NilaiAiUjian,
): RingkasanIelts => {
  const ada: { bagian: BagianTes; skor: Rentang }[] = [
    ...nilai.bagian,
    ...nilai.ai,
  ].flatMap(({ bagian, skor }) => (skor ? [{ bagian, skor }] : []));
  const nama = (xs: { bagian: BagianTes }[]) =>
    xs.map((x) => NAMA_BAGIAN[x.bagian].pendek);

  if (!penuh) {
    const kalimat =
      target === null || !nilai.skor ? null : kalimatLetak(target, nilai.skor);
    const [n] = nilai.bagian;
    const s = n ? salahTerbanyak(n) : null;
    if (!s) return { kalimat, saran: null, sorot: [] };
    const { nama: jenis, kiat } = jenisIelts(n.bagian, s);
    return {
      kalimat,
      saran: [
        { teks: "Paling banyak salah di " },
        { teks: jenis, tebal: true },
        { teks: `. ${kiat}` },
      ],
      // Baris hasilnya per jenis kalau hanya ada satu kelompok (barisNilai).
      sorot: [s.kelompok, s.jenis],
    };
  }

  const letak = (l: Letak) =>
    target === null
      ? []
      : ada.filter((x) => letakPatokan(target, x.skor) === l);
  const kalimat = (): string | null => {
    if (target === null) return null;
    if (nilai.skor && !tiapBagian) return kalimatLetak(target, nilai.skor);
    if (nilai.skor) {
      const [belum, ragu] = [letak("atas").length, letak("dalam").length];
      if (!belum && !ragu)
        return `Target ${koma(target)} tercapai di semua bagian`;
      if (!belum) return `${ANGKA[ragu]} bagian belum pasti mencapai target`;
      return `${ANGKA[belum]} bagian belum mencapai target${ragu ? `, ${awalKecil(ANGKA[ragu])} belum pasti` : ""}`;
    }
    return kalimatSebagian(target, ada);
  };

  if (tiapBagian && target !== null) {
    const cukup = letak("bawah");
    const kurang = ada.filter((x) => !cukup.includes(x));
    if (!kurang.length) return { kalimat: kalimat(), saran: null, sorot: [] };
    const tebal = nama(kurang).flatMap((n, i, semua): Potong => [
      ...(i
        ? [
            {
              teks:
                i < semua.length - 1
                  ? ", "
                  : semua.length > 2
                    ? ", dan "
                    : " dan ",
            },
          ]
        : []),
      { teks: n, tebal: true },
    ]);
    return {
      kalimat: kalimat(),
      saran: [
        { teks: "Yang menahan targetmu " },
        ...tebal,
        {
          teks: cukup.length
            ? `. ${nilai.skor ? "Bagian lain" : sebutkan(nama(cukup))} sudah cukup.`
            : ".",
        },
      ],
      sorot: kurang.map((x) => x.bagian),
    };
  }

  const tinggi = (x: { skor: Rentang }) => x.skor[0] + x.skor[1];
  const salah = (b: BagianTes) => {
    const n = nilai.bagian.find((x) => x.bagian === b);
    return n ? banyak(n) : 0;
  };
  const [rendah, lain] = [...ada].sort(
    (a, b) => tinggi(a) - tinggi(b) || salah(b.bagian) - salah(a.bagian),
  );
  if (!rendah) return { kalimat: kalimat(), saran: null, sorot: [] };
  const tebal = { teks: NAMA_BAGIAN[rendah.bagian].pendek, tebal: true };
  const n = nilai.bagian.find((x) => x.bagian === rendah.bagian);
  const s = n && salahTerbanyak(n);
  if (n && !s) return { kalimat: kalimat(), saran: null, sorot: [] };
  const seri = !!lain && tinggi(lain) === tinggi(rendah);
  return {
    kalimat: kalimat(),
    saran: s
      ? [
          { teks: seri ? "Paling banyak salah di " : "Paling rendah di " },
          tebal,
          {
            teks: `, terutama ${jenisIelts(n.bagian, s).nama}: ${s.benar} dari ${s.jumlah} benar.`,
          },
        ]
      : [
          { teks: "Paling rendah di " },
          tebal,
          {
            teks: `. Mulai dari catatan AI: ${awalKecil(
              catatanTerendah(
                rendah.bagian === "speaking"
                  ? [nilaiAi.speaking]
                  : [nilaiAi["writing-1"], nilaiAi["writing-2"]],
              ),
            )}`,
          },
        ],
    sorot: [rendah.bagian],
  };
};
