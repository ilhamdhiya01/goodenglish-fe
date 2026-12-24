import type { HasilSimulasi } from "@/lib/simulasi/data";
import type {
  BagianIelts,
  KelompokCocok,
  KelompokDenah,
  KelompokIelts,
  PotonganDengar,
  SetIelts,
  TeksBaca,
} from "@/lib/simulasi/ielts.types";
import { dalamBatas, teksBatas } from "@/lib/simulasi/ketik";
import {
  LABEL_BENAR,
  nilaiKelompok,
  partIelts,
  potonganTeks,
  tandaPilihan,
  teksPolos,
} from "@/lib/simulasi/soal-ielts";
import { type Sorotan, tambahSorotan } from "@/lib/simulasi/sorotan";
import { bagianUjian, type IsiJawaban } from "@/lib/simulasi/ujian";

/** Satu soal IELTS di pembahasan. "Pilih dua" satu soal dengan dua nomor. */
export interface SoalBahasIelts {
  bagian: BagianIelts;
  /** "Listening, Part 1" */
  letak: string;
  nomor: number[];
  k: KelompokIelts;
  /** Urutannya di `k.soal`; 0 di "pilih dua". */
  i: number;
  /** Urut `nomor`; undefined kalau tidak dijawab. */
  jawab: (IsiJawaban | undefined)[];
  /** Berapa nomornya yang salah atau tidak dijawab. */
  salah: number;
  /** Listening: potongan yang memuat jawabannya. */
  rekaman?: PotonganDengar;
  /** Reading: teks yang ditanyakan. */
  teks?: TeksBaca;
}

/** Semua soal Listening dan Reading satu hasil, urut seperti saat ujian. */
export const soalBahasIelts = (
  set: SetIelts,
  hasil: HasilSimulasi,
): SoalBahasIelts[] =>
  bagianUjian(hasil.mode, "ielts").flatMap((bagian) => {
    if (bagian !== "listening" && bagian !== "reading") return [];
    const jawaban = hasil.jawaban[bagian] ?? {};
    return partIelts(set, hasil.versi!, bagian).flatMap((p, iPart) =>
      p.kelompok.flatMap((k) => {
        const nilai = nilaiKelompok(k, jawaban);
        const butir = k.bentuk === "dua" ? [nilai] : nilai.map((n) => [n]);
        return butir.map((ns, i): SoalBahasIelts => {
          const nomor = ns.map((n) => n.no);
          return {
            bagian,
            letak: `${bagian === "listening" ? "Listening" : "Reading"}, Part ${iPart + 1}`,
            nomor,
            k,
            i,
            jawab: nomor.map((no) => jawaban[no]),
            salah: ns.filter((n) => !n.benar).length,
            ...("teks" in p
              ? { teks: p.teks[k.teks ?? 0] }
              : {
                  rekaman: p.rekaman.find((r) => nomor[0] <= r.nomor[1]),
                }),
          };
        });
      }),
    );
  });

/** Jawaban benarnya, untuk "Kenapa …": "B", "A dan D", "iv", "Garden". */
export const kunciBahas = ({ k, i }: SoalBahasIelts): string => {
  switch (k.bentuk) {
    case "dua":
      return k.kunci.map((x) => tandaPilihan(k, x)).join(" dan ");
    case "benar":
      return LABEL_BENAR[k.jenis][k.soal[i].kunci];
    case "isian":
      return `“${k.soal[i].jawaban[0]}”`;
    default:
      return tandaPilihan(k, k.soal[i].kunci);
  }
};

export const alasanBahas = ({
  k,
  i,
}: SoalBahasIelts): { bahas: string; bukti: string[] } => {
  if (k.bentuk === "dua") return { bahas: k.bahas, bukti: k.bukti };
  const { bahas, bukti } = k.soal[i];
  return { bahas, bukti: bukti ? [bukti] : [] };
};

/** Kenapa pilihan ini bukan jawabannya. Pilihan yang menjadi jawaban soal lain
 * tidak punya alasan sendiri di setnya. */
export const alasanPilihan = (
  k: KelompokCocok | KelompokDenah,
  pilihan: number,
): string => {
  const lain = k.soal.filter((s) => s.kunci === pilihan).map((s) => s.no);
  return lain.length
    ? `Ini jawaban soal ${lain.join(lain.length > 2 ? ", " : " dan ")}.`
    : (k.kenapaSalah[pilihan] ?? "");
};

/** Kenapa ketikan yang salah tidak diterima. */
export const alasanKetikan = (
  k: Extract<KelompokIelts, { bentuk: "isian" }>,
  ketikan: string,
): string =>
  dalamBatas(ketikan, k.batas)
    ? "Tidak sama dengan jawaban yang diterima. Salah eja juga dihitung salah."
    : `Melewati batas kata: ${teksBatas(k.batas)}.`;

/** Awal paragraf yang menjadi jawaban, atau yang ditanyakan di soal judul;
 * 0 kalau soalnya tidak menunjuk paragraf. */
const awalParagraf = ({ k, i }: SoalBahasIelts, teks: TeksBaca): number => {
  if (k.bentuk !== "cocok") return 0;
  const huruf = /^(?:Paragraph|Section) ([A-Z])$/.exec(k.soal[i].tanya)?.[1];
  const ke =
    k.pilihan === "paragraf"
      ? k.soal[i].kunci
      : k.jenis === "Judul" && huruf
        ? huruf.charCodeAt(0) - 65
        : 0;
  return potonganTeks({ ...teks, isi: teks.isi.slice(0, ke) }).join("\n")
    .length;
};

/** Letak kutipan bukti di teks polosnya. Kutipan satu baris tabel melewati
 * beberapa sel, jadi pergantian barisnya disamakan dengan spasi. */
export const letakBukti = (s: SoalBahasIelts, teks: TeksBaca): Sorotan[] => {
  const rata = (x: string) => x.replaceAll("\n", " ");
  const polos = rata(teksPolos(teks));
  const awal = awalParagraf(s, teks);
  return alasanBahas(s).bukti.reduce<Sorotan[]>((daftar, b) => {
    const mulai = polos.indexOf(rata(b), awal);
    return mulai < 0
      ? daftar
      : tambahSorotan(daftar, { mulai, akhir: mulai + b.length });
  }, []);
};

/** Kutipan bukti di tiap baris naskah, atau di tiap paragraf. */
export const letakBuktiNaskah = (
  naskah: { teks: string }[],
  bukti: string[],
): Sorotan[][] => {
  const hasil: Sorotan[][] = naskah.map(() => []);
  bukti.forEach((b) => {
    const i = naskah.findIndex((n) => n.teks.includes(b));
    if (i < 0) return;
    const mulai = naskah[i].teks.indexOf(b);
    hasil[i] = tambahSorotan(hasil[i], { mulai, akhir: mulai + b.length });
  });
  return hasil;
};
