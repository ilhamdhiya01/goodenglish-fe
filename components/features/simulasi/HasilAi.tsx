import classNames from "classnames";
import React from "react";

import type { HasilSimulasi, SemuaTugasAi } from "@/lib/simulasi/data";
import type { BagianAi } from "@/lib/simulasi/ielts.types";
import { tidakDijawab, tulisanTugas } from "@/lib/simulasi/penilaian";
import type { Potong } from "@/lib/simulasi/saran-ielts";
import { NAMA_BAGIAN } from "@/lib/simulasi/tampilan-itp";

import { TEBAL } from "./Bagian";
import KabarNilai from "./KabarNilai";
import { BarisHasil } from "./KerangkaHasil";
import type { TugasDinilai } from "./usePenilaian";

// Potongan hasil tes yang Writing dan Speaking-nya dinilai AI, dipakai
// HasilIelts dan HasilIbt.

/** Tempat skor selama skor itu belum ada. */
export const TanpaSkor = ({ judul, teks }: { judul: string; teks: string }) => (
  <>
    <h2
      className={classNames(
        "m-0 pt-1 text-xl leading-7 md:text-[22px] md:leading-[30px]",
        TEBAL,
      )}
    >
      {judul}
    </h2>
    <p className="m-0 pb-1 text-ink-2">{teks}</p>
  </>
);

/** Paket Basic: Writing dan Speaking di hasil ini tidak dinilai. */
export const tanpaAi = (penilaian: TugasDinilai[]) =>
  penilaian.some((t) => t.status?.jenis === "tanpa-ai");

/** Catatan di bawah hasil Writing atau Speaking yang tidak dinilai. */
export const TANPA_NILAI = "Simulasi untuk latihan, bukan penilaian resmi.";

/** Kenapa skor total atau band satu bagian belum ada. */
export const sebabTanpaSkor = (
  h: HasilSimulasi,
  penilaian: TugasDinilai[],
  teruji: boolean,
): string => {
  const penuh = h.mode === "penuh";
  const ibt = h.tes === "ibt";
  if (tanpaAi(penilaian))
    return penuh
      ? `Writing dan Speaking dinilai AI, dan itu hanya ada di Premium. Yang ada di sini skor ${ibt ? "Reading dan Listening" : "Listening dan Reading"}.`
      : `Bagian ini dinilai AI, dan itu hanya ada di Premium.${ibt && h.mode === "writing" ? " Yang ada di sini jumlah benar Build a Sentence." : ""}`;
  if (!teruji)
    return penuh
      ? `Penilai AI untuk Writing dan Speaking masih diuji. Sekarang yang ada baru skor ${ibt ? "Reading dan Listening" : "Listening dan Reading"}.`
      : `Penilai AI masih diuji. Sekarang yang ada baru ${ibt && h.mode === "writing" ? "jumlah benar Build a Sentence dan catatannya" : "catatannya"}.`;
  const yang = penuh ? "skor total" : "band-nya";
  const belum = penilaian.filter((t) => !t.nilai);
  if (
    belum.some(
      (t) => tulisanTugas(h, t.tugas) === null && tidakDijawab(h, t.tugas),
    )
  )
    return `Speaking tidak dijawab, jadi ${yang} tidak bisa dihitung.`;
  if (belum.some((t) => t.status?.jenis === "tanpa-rekaman"))
    return `Speaking belum bisa dinilai, jadi ${yang} belum bisa dihitung.`;
  return `${penuh ? "Skor total" : "Band-nya"} muncul setelah ${penuh ? "Writing dan Speaking" : NAMA_BAGIAN[h.mode as BagianAi].pendek} selesai dinilai AI.`;
};

/** Tugas yang catatannya, atau tulisannya, bisa dibuka. */
export const bisaDibuka = (
  h: HasilSimulasi,
  tugas: TugasDinilai[],
): TugasDinilai | undefined => {
  const ada = tugas.filter((t) => !tidakDijawab(h, t.tugas));
  return ada.find((t) => t.nilai) ?? ada.find((t) => tulisanTugas(h, t.tugas));
};

export const labelBuka = (t: TugasDinilai) =>
  t.nilai ? "Lihat catatan AI" : "Lihat jawabanmu";

/** Baris Writing atau Speaking, atau satu tugasnya di mode per bagian. */
export const BarisAi = ({
  hasil,
  tugas,
  onNilai,
  children,
  ...baris
}: Omit<React.ComponentProps<typeof BarisHasil>, "children"> & {
  hasil: HasilSimulasi;
  tugas: TugasDinilai[];
  /** Membuka catatan AI satu tugas. */
  onNilai: (tugas: SemuaTugasAi) => void;
  /** Di atas kabar penilaiannya. */
  children?: React.ReactNode;
}) => {
  const buka = bisaDibuka(hasil, tugas);
  return (
    <BarisHasil {...baris}>
      {children}
      <KabarNilai hasil={hasil} penilaian={tugas} />
      {buka && (
        <button
          type="button"
          onClick={() => onNilai(buka.tugas)}
          className="relative cursor-pointer self-start rounded-sm text-sm leading-5 font-bold text-ink underline underline-offset-[3px] focus-ring after:absolute after:-inset-3"
        >
          {labelBuka(buka)}
          <span className="sr-only"> {baris.nama}</span>
        </button>
      )}
    </BarisHasil>
  );
};

/** Saran dengan sebagian katanya tebal; null kalau tidak ada. */
export const teksSaran = (saran: Potong | null): React.ReactNode =>
  saran?.map((p, i) =>
    p.tebal ? (
      <b key={i}>{p.teks}</b>
    ) : (
      <React.Fragment key={i}>{p.teks}</React.Fragment>
    ),
  ) ?? null;
